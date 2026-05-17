import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ParallaxBackgroundProps {
  imageUrl: string;
  depthMapUrl: string;
  threshold?: number;
}

const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({
  imageUrl,
  depthMapUrl,
  threshold = 0.05,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    
    // Load textures
    const texture = loader.load(imageUrl);
    const depthMap = loader.load(depthMapUrl);

    // Shader material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uDepthMap: { value: depthMap },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uThreshold: { value: threshold },
        uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
        uImageResolution: { value: new THREE.Vector2(1440, 810) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform sampler2D uDepthMap;
        uniform vec2 uMouse;
        uniform float uThreshold;
        uniform vec2 uResolution;
        uniform vec2 uImageResolution;
        varying vec2 vUv;

        void main() {
          // Calculate aspect ratio for cover effect
          vec2 ratio = vec2(
            min((uResolution.x / uResolution.y) / (uImageResolution.x / uImageResolution.y), 1.0),
            min((uResolution.y / uResolution.x) / (uImageResolution.y / uImageResolution.x), 1.0)
          );

          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );

          // Get depth from depth map (usually grayscale)
          float depth = texture2D(uDepthMap, uv).r;
          
          // Calculate parallax offset
          vec2 offset = uMouse * depth * uThreshold;
          
          // Sample original texture with offset
          vec4 color = texture2D(uTexture, uv + offset);
          
          gl_FragColor = color;
        }
      `,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to -1 to 1
      targetMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      material.uniforms.uResolution.value.set(width, height);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth mouse movement
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

      material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      depthMap.dispose();
    };
  }, [imageUrl, depthMapUrl, threshold]);

  return (
    <div 
      ref={containerRef} 
      id="parallax-container"
      className="absolute inset-0 w-full h-full -z-10 overflow-hidden"
    />
  );
};

export default ParallaxBackground;
