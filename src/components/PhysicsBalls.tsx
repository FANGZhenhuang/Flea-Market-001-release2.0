import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import Matter from 'matter-js';

export interface PhysicsBallsRef {
  explode: (x: number, y: number) => void;
  handleMouseMove: (x: number, y: number, movementX: number, movementY: number) => void;
  clearAllWithAnimation: () => void;
}

interface PhysicsBallsProps {
  isAtFooter: boolean;
  vw: (v: number) => number;
  onRewardTriggered?: () => void;
  isRewardEarned?: boolean;
}

const BALL_COLORS = ['#e50065', '#63d740', '#0091b3'];

/**
 * 合成大苹果-组 (Synthetic Big Apple Group)
 * Physics-based falling balls simulation in the footer.
 */
export const PhysicsBalls = forwardRef<PhysicsBallsRef, PhysicsBallsProps>(({ isAtFooter, vw, onRewardTriggered, isRewardEarned }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const ballRadius = vw(8); // 小球: Diameter 16
  const smallStarRadius = vw(16); // 小星: Diameter 32
  const mediumBallRadius = vw(21); // 中球: Diameter 42
  const mediumStarRadius = vw(32); // 中星: Diameter 64
  const largeBallRadius = vw(40); // 大球: Diameter 80
  const largeStarRadius = vw(56); // 大星: Diameter 112
  const bigAppleRadius = vw(66); // 大苹果: Diameter 128

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, points: number, outerRadius: number, innerRadius: number, rotation: number) => {
    ctx.beginPath();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points;
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      const x = r * Math.sin(angle);
      const y = r * Math.cos(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const APPLE_PATH = new Path2D("M61.73,18.01c7,1.1,12.8,4.4,17.3,9.9,4.2,5.2,6.2,11.2,6.1,18-.1,4.8-.7,9.4-2,14-2.8,10.1-7.9,18.9-15.7,26-4.7,4.2-10.3,5.6-16.5,4.7-2.6-.4-5.1-1.2-7.6-1.8-.5-.1-1-.1-1.6,0-1.9.5-3.8,1-5.7,1.5-6.5,1.5-12.5.2-17.8-4-2-1.6-3.7-3.6-5.3-5.5-5-6-8.6-12.7-10.7-20.1-1.2-4-1.9-8.2-2.1-12.4-.2-2.5-.2-5.1.2-7.6,1.1-6.4,4-11.8,8.9-16.1,6.1-5.4,13.4-7.3,21.4-6.8,3,.2,6,.7,8.9,1.4.5.1.6,0,.6-.5,0-1.1-.1-2.2-.4-3.3-1.1-4.4-3.5-7.8-7.4-10q-.8-.5-.4-1.4c.5-1.1,1.1-2.1,1.5-3.2.2-.4.5-.5.9-.3.7.4,1.4.8,2.1,1.3,2.8,1.9,4.9,4.4,6.5,7.4.3.5.4.5.7,0,.5-.8,1.2-1.6,1.9-2.3C49.93,2.41,55.23.21,61.53,0c3.7-.1,7,1,10.4,2.3.4.2.4.4.2.7-1.7,2.6-3.4,5.1-5.8,7.1-4.1,3.3-8.7,5.2-14,5.3-2.4.1-4.7-.3-7-1-.3-.1-.6-.2-.5.3.3,1.3.5,2.7.4,4.1,0,.4.1.4.5.3,3.9-1,7.8-1.5,12.5-1.5.6.1,2.1.2,3.5.4Z");

  const drawApple = (ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, color: string, rotation: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    
    // The SVG viewbox is roughly 85x91. 
    // We want the apple to fill the circular collision bounds (radius).
    // The diameter is 2 * radius.
    // Scale factor: (2 * radius) / roughly 85.
    const scale = (radius * 2.1) / 85.13; 
    ctx.scale(scale, scale);
    
    // Center the path (viewbox 85.13 x 90.91)
    ctx.translate(-42.565, -45.455);
    
    ctx.fillStyle = color;
    ctx.fill(APPLE_PATH);

    ctx.restore();
  };

  useImperativeHandle(ref, () => ({
    explode: (cx: number, cy: number) => {
      if (!engineRef.current) return;

      const items = [
        { type: 'ball', count: 5, radius: ballRadius },
        { type: 'smallStar', count: 4, radius: smallStarRadius },
        { type: 'mediumBall', count: 1, radius: mediumBallRadius },
      ];

      const now = Date.now();
      items.forEach(item => {
        for (let i = 0; i < item.count; i++) {
          const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
          const body = Matter.Bodies.circle(cx, cy, item.radius, {
            restitution: 0.8,
            friction: 0.1,
            label: item.type,
            angle: Math.random() * Math.PI * 2
          });

          (body as any).renderColor = color;
          (body as any).spawnTime = now; // Add spawn time to prevent immediate merging
          
          Matter.Composite.add(engineRef.current.world, body);

          // Apply a radial velocity for a "firework" effect
          const speed = (Math.random() * 5 + 5) * (vw(1) / 10 + 0.5); 
          const angle = Math.random() * Math.PI * 2;
          Matter.Body.setVelocity(body, {
            x: Math.cos(angle) * speed,
            y: Math.sin(angle) * speed
          });
        }
      });
    },
    handleMouseMove: (x: number, y: number, movementX: number, movementY: number) => {
      if (!engineRef.current) return;
      const engine = engineRef.current;
      const bodies = Matter.Composite.allBodies(engine.world);
      
      const mousePos = { x, y };
      const influenceRadius = vw(112); // Distance mouse affects objects
      const forceScale = 0.0005; // Base force multiplier

      bodies.forEach(body => {
        if (body.isStatic) return;

        const distanceSq = Math.pow(body.position.x - mousePos.x, 2) + Math.pow(body.position.y - mousePos.y, 2);
        if (distanceSq < Math.pow(influenceRadius, 2)) {
          // Calculate force based on mouse velocity
          const force = {
            x: movementX * forceScale * body.mass,
            y: movementY * forceScale * body.mass
          };

          // Attenuate force by distance
          const distance = Math.sqrt(distanceSq);
          const attenuation = 1 - (distance / influenceRadius);
          
          Matter.Body.applyForce(body, body.position, {
            x: force.x * attenuation,
            y: force.y * attenuation
          });
        }
      });
    },
    clearAllWithAnimation: () => {
      if (!engineRef.current) return;
      const bodies = Matter.Composite.allBodies(engineRef.current.world).filter(b => !b.isStatic);
      bodies.forEach(body => {
        // If already clearing, don't jump again (avoids repeated jumping if called multiple times)
        if ((body as any).isClearing) return;

        // Jump animation: apply upward velocity
        Matter.Body.setVelocity(body, { 
          x: (Math.random() - 0.5) * 10, 
          y: -15 - Math.random() * 10 
        });
        // Mark for shrinking
        (body as any).isClearing = true;
        (body as any).scaleFactor = 1.0;
      });
    }
  }));

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    // Initialize Matter.js
    const engine = Matter.Engine.create();
    engineRef.current = engine;

    const runner = Matter.Runner.create();
    runnerRef.current = runner;

    // Get dimensions and sync canvas
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    canvasRef.current.width = width;
    canvasRef.current.height = height;

    // Setup walls
    const wallOptions = { isStatic: true, friction: 0.5, restitution: 0.5 };
    const ground = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions);
    const leftWall = Matter.Bodies.rectangle(-25, height / 2, 50, height, wallOptions);
    const rightWall = Matter.Bodies.rectangle(width + 25, height / 2, 50, height, wallOptions);

    Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

    // Collision detection for synthesis
    Matter.Events.on(engine, 'collisionStart', (event) => {
      const pairs = event.pairs;
      const now = Date.now();
      const GRACE_PERIOD = 500; // 500ms protection

      pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair;
        
        const canMergeA = !(bodyA as any).isMerging && (now - ((bodyA as any).spawnTime || 0) > GRACE_PERIOD);
        const canMergeB = !(bodyB as any).isMerging && (now - ((bodyB as any).spawnTime || 0) > GRACE_PERIOD);

        if (!canMergeA || !canMergeB) return;

        // 小球 + 小球 -> 小星
        if (bodyA.label === 'ball' && bodyB.label === 'ball') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const smallStar = Matter.Bodies.circle(midX, midY, smallStarRadius, {
              restitution: 0.6,
              friction: 0.1,
              label: 'smallStar',
              angle: 0
            });
            (smallStar as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, smallStar);
          }, 0);
        }
        
        // 小星 + 小星 -> 中球
        else if (bodyA.label === 'smallStar' && bodyB.label === 'smallStar') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const mediumBall = Matter.Bodies.circle(midX, midY, mediumBallRadius, {
              restitution: 0.6,
              friction: 0.1,
              label: 'mediumBall'
            });
            (mediumBall as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, mediumBall);
          }, 0);
        }
        
        // 中球 + 中球 -> 中星 (64x64)
        else if (bodyA.label === 'mediumBall' && bodyB.label === 'mediumBall') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const mediumStar = Matter.Bodies.circle(midX, midY, mediumStarRadius, {
              restitution: 0.6,
              friction: 0.1,
              label: 'mediumStar',
              angle: 0
            });
            (mediumStar as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, mediumStar);
          }, 0);
        }
        
        // 中星 + 中星 -> 大球 (80x80)
        else if (bodyA.label === 'mediumStar' && bodyB.label === 'mediumStar') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const largeBall = Matter.Bodies.circle(midX, midY, largeBallRadius, {
              restitution: 0.6,
              friction: 0.1,
              label: 'largeBall'
            });
            (largeBall as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, largeBall);
          }, 0);
        }
        
        // 大球 + 大球 -> 大星 (96x96)
        else if (bodyA.label === 'largeBall' && bodyB.label === 'largeBall') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const largeStar = Matter.Bodies.circle(midX, midY, largeStarRadius, {
              restitution: 0.6,
              friction: 0.1,
              label: 'largeStar',
              angle: 0
            });
            (largeStar as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, largeStar);
          }, 0);
        }
        
        // 大星 + 大星 -> 大苹果
        else if (bodyA.label === 'largeStar' && bodyB.label === 'largeStar') {
          (bodyA as any).isMerging = true;
          (bodyB as any).isMerging = true;

          setTimeout(() => {
            if (!engineRef.current) return;
            const midX = (bodyA.position.x + bodyB.position.x) / 2;
            const midY = (bodyA.position.y + bodyB.position.y) / 2;
            const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
            Matter.Composite.remove(engineRef.current.world, [bodyA, bodyB]);
            const bigApple = Matter.Bodies.circle(midX, midY, bigAppleRadius, {
              restitution: 0.5,
              friction: 0.2,
              label: 'bigApple'
            });
            (bigApple as any).renderColor = color;
            Matter.Composite.add(engineRef.current.world, bigApple);
          }, 0);
        }
      });
    });

    let animationId: number;
    const render = () => {
      if (!canvasRef.current || !engineRef.current) return;
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      const bodies = Matter.Composite.allBodies(engine.world);

      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      bodies.forEach(body => {
        const isClearing = (body as any).isClearing;
        let scale = 1.0;
        if (isClearing) {
          (body as any).scaleFactor *= 0.92; // Shrink speed
          scale = (body as any).scaleFactor;
          if (scale < 0.01) {
            Matter.Composite.remove(engineRef.current!.world, body);
            return;
          }
        }

        if (body.label === 'ball') {
          ctx.beginPath();
          ctx.arc(body.position.x, body.position.y, ballRadius * scale, 0, Math.PI * 2);
          ctx.fillStyle = (body as any).renderColor;
          ctx.fill();
        } else if (body.label === 'smallStar') {
          ctx.fillStyle = (body as any).renderColor;
          const outerR = smallStarRadius * scale;
          const innerR = outerR * (1 - 0.45);
          drawStar(ctx, body.position.x, body.position.y, 8, outerR, innerR, body.angle);
        } else if (body.label === 'mediumBall') {
          ctx.beginPath();
          ctx.arc(body.position.x, body.position.y, mediumBallRadius * scale, 0, Math.PI * 2);
          ctx.fillStyle = (body as any).renderColor;
          ctx.fill();
        } else if (body.label === 'mediumStar') {
          ctx.fillStyle = (body as any).renderColor;
          const outerR = mediumStarRadius * scale;
          const innerR = outerR * (1 - 0.45);
          drawStar(ctx, body.position.x, body.position.y, 8, outerR, innerR, body.angle);
        } else if (body.label === 'largeBall') {
          ctx.beginPath();
          ctx.arc(body.position.x, body.position.y, largeBallRadius * scale, 0, Math.PI * 2);
          ctx.fillStyle = (body as any).renderColor;
          ctx.fill();
        } else if (body.label === 'largeStar') {
          ctx.fillStyle = (body as any).renderColor;
          const outerR = largeStarRadius * scale;
          const innerR = outerR * (1 - 0.45);
          drawStar(ctx, body.position.x, body.position.y, 8, outerR, innerR, body.angle);
        } else if (body.label === 'bigApple') {
          drawApple(ctx, body.position.x, body.position.y, bigAppleRadius * scale, (body as any).renderColor, body.angle);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    Matter.Runner.run(runner, engine);
    render();

    return () => {
      Matter.Engine.clear(engine);
      Matter.Runner.stop(runner);
      cancelAnimationFrame(animationId);
      engineRef.current = null;
      runnerRef.current = null;
    };
  }, [vw, ballRadius, smallStarRadius, mediumBallRadius, mediumStarRadius, largeBallRadius, largeStarRadius, bigAppleRadius]);

  // Handle spawning
  useEffect(() => {
    let timeoutId: number | undefined;
    
    const spawn = () => {
      if (!engineRef.current || !containerRef.current || !isAtFooter || isRewardEarned) return;

      const width = containerRef.current.clientWidth;
      const spawnCount = Math.floor(Math.random() * 8) + 1; // Random 1-8 balls

      for (let i = 0; i < spawnCount; i++) {
        const x = Math.random() * (width - ballRadius * 2) + ballRadius;
        const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];

        const ball = Matter.Bodies.circle(x, -vw(20) - (i * vw(10)), ballRadius, {
          restitution: 0.6,
          friction: 0.1,
          label: 'ball'
        });

        (ball as any).renderColor = color;
        Matter.Composite.add(engineRef.current.world, ball);
      }

      // Cleanup logic: only remove bodies if they fall way below the ground or if count is extremely high
      const bodies = Matter.Composite.allBodies(engineRef.current.world).filter(b => 
        b.label === 'ball' || b.label === 'smallStar' || b.label === 'mediumBall' || b.label === 'mediumStar' || b.label === 'largeBall' || b.label === 'largeStar' || b.label === 'bigApple'
      );
      
      const maxHeight = containerRef.current.clientHeight;
      bodies.forEach(body => {
        if (body.position.y > maxHeight + 500) {
          Matter.Composite.remove(engineRef.current.world, body);
        }
      });

      if (bodies.length > 500) { // Keep up to 500 bodies for performance
        Matter.Composite.remove(engineRef.current.world, bodies[0]);
      }

      // Reward trigger check: 26 Big Apples
      const appleCount = bodies.filter(b => b.label === 'bigApple').length;
      if (appleCount >= 26 && onRewardTriggered) {
        onRewardTriggered();
      }

      // Schedule next spawn with random interval between 1s and 2s
      const nextInterval = 1000 + Math.random() * 1000;
      timeoutId = window.setTimeout(spawn, nextInterval);
    };

    if (isAtFooter) {
      spawn();
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isAtFooter, vw, ballRadius]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      <canvas 
        ref={canvasRef}
        width={window.innerWidth}
        height={vw(810)}
        className="w-full h-full"
      />
    </div>
  );
});
