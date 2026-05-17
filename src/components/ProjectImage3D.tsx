import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ProjectImage3DProps {
  imageUrl: string;
  depthMapUrl: string;
  width: string;
  height: string;
  threshold?: number;
}

const ProjectImage3D: React.FC<ProjectImage3DProps> = ({
  imageUrl,
  depthMapUrl,
  width,
  height,
  threshold = 0.05,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const isHoveredRef = useRef(false);
  const isInViewRef = useRef(false);
  
  const mouse = useRef(new THREE.Vector2(0, 0));
  const targetMouse = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let texture: THREE.Texture | null = null;
    let depthMap: THREE.Texture | null = null;
    let animationId: number;
    let isInitialized = false;

    const cleanup = () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (renderer) {
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (texture) texture.dispose();
      if (depthMap) depthMap.dispose();
    };

    const handleResize = () => {
      if (!renderer || !material || !container) return;
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      material.uniforms.uResolution.value.set(rect.width, rect.height);
    };

    const init = () => {
      if (isInitialized) return;
      isInitialized = true;

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
      rendererRef.current = renderer;
      
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Lower pixel ratio for performance
      container.appendChild(renderer.domElement);

      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      
      let renderedCount = 0;
      const triggerRender = () => {
        if (renderer && scene && camera) {
          renderer.render(scene, camera);
          renderedCount++;
        }
      };

      texture = loader.load(imageUrl, () => triggerRender());
      depthMap = depthMapUrl ? loader.load(depthMapUrl, () => triggerRender()) : null;

      // 在此处修改视差幅度 (Modify parallax intensity here)
      // 修改此值可以调整鼠标移动时的图片视差剧烈程度
      const PARALLAX_INTENSITY = 0.4; 

      material = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: texture },
          uDepthMap: { value: depthMap || new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, THREE.RGBAFormat) },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uHasDepth: { value: !!depthMapUrl },
          uThreshold: { value: threshold * PARALLAX_INTENSITY },
          uResolution: { value: new THREE.Vector2(rect.width, rect.height) },
          uImageResolution: { value: new THREE.Vector2(680, 382.5) },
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
          uniform bool uHasDepth;
          uniform float uThreshold;
          uniform vec2 uResolution;
          uniform vec2 uImageResolution;
          varying vec2 vUv;

          void main() {
            // Visual Compensation: Slightly zoom in the image to provide "leakage room" for parallax
            float zoom = 1.05;
            
            vec2 ratio = vec2(
              min((uResolution.x / uResolution.y) / (uImageResolution.x / uImageResolution.y), 1.0),
              min((uResolution.y / uResolution.x) / (uImageResolution.y / uImageResolution.x), 1.0)
            );

            // Focused UV with zoom factor
            vec2 uv = vec2(
              (vUv.x - 0.5) * ratio.x / zoom + 0.5,
              (vUv.y - 0.5) * ratio.y / zoom + 0.5
            );

            // Fetch depth
            float depth = uHasDepth ? texture2D(uDepthMap, uv).r : 0.5;
            
            // Calculate parallax offset
            vec2 offset = uMouse * (depth - 0.5) * uThreshold;
            
            // Multi-sampling for "Elegant Blur" to hide artifacts
            // We sample multiple times along the offset vector to create a motion-blur like effect
            // which hides the "stretching" or "tearing" at the edges of depth layers.
            const int SAMPLES = 8;
            vec4 color = vec4(0.0);
            float totalWeight = 0.0;
            
            // The blur intensity increases with the displacement magnitude
            float blurStrength = length(uMouse) * 0.5; 
            
            for(int i = 0; i < SAMPLES; i++) {
              float t = float(i) / float(SAMPLES - 1);
              // Gaussian-like weight
              float weight = 1.0 - abs(t - 0.5) * 2.0; 
              weight = pow(weight, 0.5); 
              
              // Sample with slightly distributed offset to create blur
              // We also blend between simple offset and a slightly blurred version
              vec2 sampleUv = uv + offset * t;
              color += texture2D(uTexture, sampleUv) * weight;
              totalWeight += weight;
            }
            
            color /= totalWeight;

            // Visual Compensation: Subtle vignette to hide edge artifacts and focus attention
            float dist = distance(vUv, vec2(0.5));
            float vignette = smoothstep(0.8, 0.4, dist);
            color.rgb *= mix(0.85, 1.0, vignette);

            gl_FragColor = color;
          }
        `,
      });

      geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      window.addEventListener('resize', handleResize);

      const animate = () => {
        animationId = requestAnimationFrame(animate);

        if (!isInViewRef.current || !renderer || !scene || !camera || !material) return;

        const isReturning = !isHoveredRef.current && mouse.current.lengthSq() > 0.0001;
        
        if (isHoveredRef.current || isReturning || renderedCount < 2) {
          if (!isHoveredRef.current) {
            targetMouse.current.lerp(new THREE.Vector2(0, 0), 0.1);
          }
          mouse.current.lerp(targetMouse.current, 0.1);
          material.uniforms.uMouse.value.copy(mouse.current);
          renderer.render(scene, camera);
          renderedCount++;
        }
      };

      animate();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasInView = isInViewRef.current;
        isInViewRef.current = entry.isIntersecting;
        
        if (entry.isIntersecting) {
          if (!isInitialized) {
            init();
          }
        } else if (wasInView && isInitialized) {
          // Optional: we could cleanup when out of view to save context, 
          // but textures taking time to reload is bad.
          // For now, let's just make sure we only animate when in view.
        }
      },
      { threshold: 0.05, rootMargin: '200px' }
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      cleanup();
    };
  }, [imageUrl, depthMapUrl, threshold]);

  return (
    <div 
      ref={containerRef} 
      className="relative overflow-hidden"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
      onMouseMove={(e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        targetMouse.current.set(x, y);
      }}
      style={{ width, height }}
    >
      {/* Fallback Image */}
      <img 
        src={imageUrl} 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ zIndex: -1 }}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default ProjectImage3D;
