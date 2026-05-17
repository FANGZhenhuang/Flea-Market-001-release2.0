import React, { Suspense, useMemo, useEffect, useRef } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, Center } from '@react-three/drei';
// @ts-ignore
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import * as THREE from 'three';

interface ModelProps {
  url: string;
  mousePx: React.MutableRefObject<THREE.Vector2>;
}

const PLYModel: React.FC<ModelProps> = ({ url, mousePx }) => {
  const geometry = useLoader(PLYLoader, url);
  const meshRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const uniforms = useRef({
    uTime: { value: 0 },
    uIntensity: { value: 0 },
    uMouse: { value: new THREE.Vector2(1500, 500) },
    uMouseTrail: { value: new THREE.Vector2(1500, 500) }, // Lagging trail position
    uResolution: { value: new THREE.Vector2(0, 0) },
    uRotationVelocity: { value: 0 }
  });
  
  const targetIntensity = useRef(0);
  const currentIntensity = useRef(0);
  const lastScrollY = useRef(window.scrollY);
  const lastCameraAngle = useRef(0);
  const firstMove = useRef(true);
  const tempV3 = useMemo(() => new THREE.Vector3(), []);
  const planeZ0 = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const diff = Math.abs(currentScroll - lastScrollY.current);
      targetIntensity.current = Math.min(targetIntensity.current + diff * 0.005, 1.2);
      lastScrollY.current = currentScroll;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // 1. 平滑强度（水波）
    currentIntensity.current = THREE.MathUtils.lerp(currentIntensity.current, targetIntensity.current, 0.05);
    targetIntensity.current = THREE.MathUtils.lerp(targetIntensity.current, 0, 0.02);

    // 2. 旋转速度控制
    const cameraAngle = Math.atan2(state.camera.position.x, state.camera.position.z);
    const rotationDiff = cameraAngle - lastCameraAngle.current;
    
    let normalizedDiff = rotationDiff;
    if (normalizedDiff > Math.PI) normalizedDiff -= Math.PI * 2;
    if (normalizedDiff < -Math.PI) normalizedDiff += Math.PI * 2;
    
    lastCameraAngle.current = cameraAngle;
    const rotVel = normalizedDiff * 30.0; 

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
      meshRef.current.position.y = Math.sin(time * 0.5) * 0.03;
    }

    // 3. 屏幕空间鼠标位置处理 (双重采样实现丝滑路径)
    if (firstMove.current && mousePx.current.x > -500) {
      uniforms.current.uMouse.value.copy(mousePx.current);
      uniforms.current.uMouseTrail.value.copy(mousePx.current);
      firstMove.current = false;
    } else {
      // uMouse 代表当前焦点，uMouseTrail 代表滞后的残影
      uniforms.current.uMouse.value.lerp(mousePx.current, 0.12);
      uniforms.current.uMouseTrail.value.lerp(uniforms.current.uMouse.value, 0.08);
    }
    
    // 更新分辨率 uniform
    uniforms.current.uResolution.value.set(state.size.width, state.size.height);
    
    // 更新着色器变量
    uniforms.current.uTime.value = time;
    uniforms.current.uIntensity.value = currentIntensity.current;
    uniforms.current.uRotationVelocity.value = THREE.MathUtils.lerp(uniforms.current.uRotationVelocity.value, rotVel, 0.1);
  });

  const isPointCloud = useMemo(() => !geometry.index, [geometry]);
  useMemo(() => { if (!isPointCloud) geometry.computeVertexNormals(); }, [geometry, isPointCloud]);

  const circleTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const context = canvas.getContext('2d');
    if (context) {
      context.beginPath();
      context.arc(32, 32, 30, 0, 2 * Math.PI);
      context.fillStyle = 'white';
      context.fill();
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  // 注入顶点着色器逻辑（实现点的水波动画、鼠标避让、旋转惯性）
  const onBeforeCompile = (shader: any) => {
    shader.uniforms.uTime = uniforms.current.uTime;
    shader.uniforms.uIntensity = uniforms.current.uIntensity;
    shader.uniforms.uMouse = uniforms.current.uMouse; 
    shader.uniforms.uMouseTrail = uniforms.current.uMouseTrail;
    shader.uniforms.uResolution = uniforms.current.uResolution;
    shader.uniforms.uRotationVelocity = uniforms.current.uRotationVelocity;
    
    shader.vertexShader = `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec2 uMouse;
      uniform vec2 uMouseTrail;
      uniform vec2 uResolution;
      uniform float uRotationVelocity;

      // 伪随机函数
      float noise(vec3 co) {
        return fract(sin(dot(co.xyz, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
      }

      // 计算点到线段的最短距离
      float distToSegment(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }
    ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      
      // 1. 基础波动
      float dist = length(transformed.xz);
      float wave1 = sin(dist * 2.0 - uTime * 2.5) * 0.015;
      float wave2 = sin(transformed.x * 5.0 + uTime * 1.5) * 0.008;
      float wave3 = cos(transformed.z * 3.0 + uTime * 2.0) * 0.008;
      float wave4 = sin((transformed.x + transformed.z) * 6.0 + uTime * 3.0) * 0.005;
      transformed.y += (wave1 + wave2 + wave3 + wave4) * uIntensity;
 
      // 2. 屏幕空间避让 (引入随机抗性，使边缘更自然)
      vec4 mvPos = modelViewMatrix * vec4(transformed, 1.0);
      vec4 clipPos = projectionMatrix * mvPos;
      vec2 ndcPos = clipPos.xy / clipPos.w;
      vec2 screenPos = (ndcPos * 0.5 + 0.5) * uResolution;
      
      float distPx = distToSegment(screenPos, uMouse, uMouseTrail);
      
      // 引入每个粒子特有的随机抗性 (0.0 到 1.0)
      float pNoise = noise(position.xyz); 
      
      // 让避让半径在 77 像素的基础上产生微小波动
      float dynamicRadius = 77.0 * (0.85 + pNoise * 0.3);
      float repulseFactor = smoothstep(dynamicRadius, 0.0, distPx);
      
      if (repulseFactor > 0.0) {
        // 让大约 15% 的粒子拥有极强的“抗性”，它们会留在圆圈内部或移动极其缓慢
        float resistance = smoothstep(0.85, 1.0, pNoise);
        repulseFactor *= (1.0 - resistance * 0.9); 

        // 进一步羽化边缘
        repulseFactor = pow(repulseFactor, 1.7);
        
        vec2 dir2D = normalize(screenPos - uMouse + vec2(0.001));
        
        float h = -mvPos.z;
        float pushStrength = repulseFactor * h * 0.0001; 
        
        mvPos.x += dir2D.x * pushStrength * uResolution.x;
        mvPos.y += dir2D.y * pushStrength * uResolution.y;
        
        transformed = (inverse(modelViewMatrix) * mvPos).xyz;
      }

      // 3. 旋转动感位移 (切向惯性偏移)
      vec3 tangent = normalize(vec3(-transformed.z, 0.0, transformed.x));
      float rotStrength = uRotationVelocity * (1.0 + length(transformed.xyz)) * 0.04;
      transformed.xyz += tangent * rotStrength;
      `
    );
  };

  return (
    <Center ref={meshRef}>
      <group scale={1.5}> 
        {isPointCloud ? (
          <points geometry={geometry}>
            <pointsMaterial 
              ref={materialRef}
              size={0.08}
              vertexColors={geometry.hasAttribute('color')}
              transparent={true}
              opacity={0.8}
              map={circleTexture}
              alphaTest={0.1}
              onBeforeCompile={onBeforeCompile}
            />
          </points>
        ) : (
          <mesh geometry={geometry}>
            <meshStandardMaterial 
              vertexColors={geometry.hasAttribute('color')} 
              roughness={0.6} metalness={0.1} side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>
    </Center>
  );
};

interface PLYViewerProps {
  url: string;
  className?: string;
}

const ResetController = ({ controlsRef }: { controlsRef: any }) => {
  const lastScrollTime = useRef(0);
  const [isScrolling, setIsScrolling] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      lastScrollTime.current = Date.now();
      setIsScrolling(true);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    if (controlsRef.current) {
      const now = Date.now();
      const initialDistance = 5;
      const currentPos = controlsRef.current.object.position;
      const currentDistance = currentPos.length();

      // 如果正在滚动或者刚刚结束滚动（500ms内），触发重置
      if (now - lastScrollTime.current < 500) {
        if (Math.abs(currentDistance - initialDistance) > 0.01) {
          const targetPos = new THREE.Vector3().copy(currentPos).normalize().multiplyScalar(initialDistance);
          controlsRef.current.object.position.lerp(targetPos, 0.1);
          controlsRef.current.update();
        }
      } else if (isScrolling) {
        setIsScrolling(false);
      }
    }
  });
  return null;
};

/**
 * PLYViewer 组件 - 实现基于背景中心对齐的全宽渲染
 */
const PLYViewer: React.FC<PLYViewerProps> = ({ url, className }) => {
  const backgroundUrl = "/wormbg.png";
  const containerRef = useRef<HTMLDivElement>(null);
  const interactionRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<any>(null);
  const mousePx = useRef(new THREE.Vector2(-1000, -1000));

  // 全局鼠标监听，用于更新避让效果（不受交互区域限制）
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const canvasContainer = containerRef.current.querySelector('.canvas-render-wrap');
      if (!canvasContainer) return;
      
      const rect = canvasContainer.getBoundingClientRect();
      // 计算相对于 Canvas 左上角的像素坐标
      const x = e.clientX - rect.left;
      // WebGL 坐标系 Y 轴向上，所以像素 Y 需要翻转：height - (clientY - rect.top)
      const y = rect.height - (e.clientY - rect.top);
      
      mousePx.current.set(x, y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className={`w-full h-full relative overflow-visible ${className}`}>
      {/* 1. 模型背景图：占据左侧区域。作为交互源。 */}
      <div 
        ref={interactionRef}
        className="absolute top-0 left-0 h-full z-0 pointer-events-auto"
        style={{ 
          width: '49.44%', // (712 / 1440) * 100
          backgroundImage: `url(${backgroundUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* 2. Canvas 渲染区域 */}
      <div 
        className="canvas-render-wrap absolute top-0 z-10 overflow-visible pointer-events-none"
        style={{ 
          width: '208.33vw', // 3000px / 1440px
          height: '100%',
          left: '-79.44vw',  // (356 - 1500) / 1440 * 100
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <Canvas 
          shadows={{ type: THREE.PCFShadowMap }}
          // 限制缩放等交互仅在背景图片区域
          eventSource={interactionRef as any}
          camera={{ position: [0, 0.5, 5], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <Suspense fallback={null}>
            <SceneContent url={url} mousePx={mousePx} controlsRef={controlsRef} />
          </Suspense>
          <OrbitControls 
            ref={controlsRef}
            makeDefault 
            enableDamping 
            dampingFactor={0.05}
            autoRotate={true} 
            autoRotateSpeed={0.3}
            minDistance={0.15} 
            maxDistance={15}
            target={[0, 0, 0]}
          />
        </Canvas>
      </div>
    </div>
  );
};

// 抽离 Scene 内容以便更好地传递 refs
const SceneContent = ({ url, mousePx, controlsRef }: { url: string, mousePx: React.MutableRefObject<THREE.Vector2>, controlsRef: any }) => {
  return (
    <>
      <Stage environment="city" intensity={0.4} shadows={false} adjustCamera={false}>
        <PLYModel url={url} mousePx={mousePx} />
      </Stage>
      <ResetController controlsRef={controlsRef} />
    </>
  );
};

export default PLYViewer;
