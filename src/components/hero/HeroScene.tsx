import { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree, invalidate } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';

import { GLOBAL_UNIFORMS, SIMULATION_TIMING, PERFORMANCE_STATE } from './HeroState';
import WaterSurface from './WaterSurface';
import Droplet from './Droplet';
import CrownSplash from './CrownSplash';
import WorthingtonJet from './WorthingtonJet';

function SceneCamera({ impacted }: { impacted: boolean }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.9, 3.0));
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (PERFORMANCE_STATE.idle) return;

    const time = GLOBAL_UNIFORMS.uTime.value;
    const impactTime = GLOBAL_UNIFORMS.uImpactTime.value;

    if (!impacted) {
      targetPos.current.set(0.3, 0.6, 2.5);
      lookTarget.current.set(0, SIMULATION_TIMING.DROPLET_START_HEIGHT, 0);
    } else {
      const t = time - impactTime;
      const shake = t < 0.15 ? (0.15 - t) * 0.06 : 0;

      targetPos.current.set(
        0.4 * Math.sin(t * 0.3) + (Math.random() - 0.5) * shake,
        0.35 + (Math.random() - 0.5) * shake,
        2.8 + (Math.random() - 0.5) * shake
      );
      lookTarget.current.set(0, 0.1, 0);
    }

    camera.position.lerp(targetPos.current, 0.03);

    const currentLook = new THREE.Vector3();
    currentLook.lerpVectors(
      camera.position.clone().add(new THREE.Vector3(0, -1, -3)),
      lookTarget.current,
      0.05
    );
    camera.lookAt(lookTarget.current);
  });

  return null;
}

function GlobalUniformUpdater() {
  useFrame((state) => {
    if (PERFORMANCE_STATE.idle) return;

    GLOBAL_UNIFORMS.uTime.value = state.clock.elapsedTime;
    const impactTime = GLOBAL_UNIFORMS.uImpactTime.value;

    // After 3 seconds post-impact, stop continuous rendering
    if (impactTime > 0 && state.clock.elapsedTime - impactTime > 3.0) {
      PERFORMANCE_STATE.idle = true;
    } else {
      // Force continuous rendering while animating
      invalidate();
    }
  });

  return null;
}

function Simulation({ onImpact, impacted, tier }: { onImpact: () => void; impacted: boolean; tier: number }) {
  return (
    <>
      <GlobalUniformUpdater />
      <SceneCamera impacted={impacted} />

      <Environment preset="studio" environmentIntensity={tier >= 1 ? 1.2 : 0.8} />

      <ambientLight intensity={0.2} color="#e0f0ff" />
      <directionalLight position={[2, 3, 2]} intensity={1.2} color="#ffffff" castShadow={tier === 2} />
      <directionalLight position={[-2, 2, -2]} intensity={0.3} color="#99ccff" />
      <pointLight position={[0, -0.5, 0]} intensity={0.3} color="#44aaff" />

      <WaterSurface tier={tier} />
      <Droplet onImpact={onImpact} />
      <CrownSplash impacted={impacted} />
      <WorthingtonJet />

      {/* Progressive enhancement: Only apply expensive post-processing on High/Mid tiers */}
      {tier === 2 && (
        <EffectComposer multisampling={4}>
          <Bloom luminanceThreshold={0.7} luminanceSmoothing={0.9} intensity={0.5} mipmapBlur />
          <DepthOfField focusDistance={0.01} focalLength={0.08} bokehScale={1.5} />
        </EffectComposer>
      )}
      {tier === 1 && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.7} luminanceSmoothing={0.9} intensity={0.5} mipmapBlur={false} />
        </EffectComposer>
      )}
    </>
  );
}

export default function HeroScene({ onImpact, onReveal }: { onImpact: () => void; onReveal: () => void }) {
  const [impacted, setImpacted] = useState(false);
  const [dpr, setDpr] = useState(1);
  const [tier, setTier] = useState(2); // 2: High, 1: Mid, 0: Low
  
  // Track viewport visibility to suspend everything when out of view
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleImpact = () => {
    setImpacted(true);
    onImpact();
    setTimeout(onReveal, 1200);
  };

  return (
    <div ref={containerRef} className="w-full h-full">
      {isVisible && (
        <Canvas
          frameloop="demand"
          dpr={dpr}
          camera={{ position: [0.3, 0.6, 2.5], fov: 50, near: 0.01, far: 100 }}
          gl={{
            antialias: tier === 2,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
          shadows={tier === 2}
        >
          <PerformanceMonitor
            onIncline={() => { setDpr(2); setTier(2); PERFORMANCE_STATE.tier = 2; }}
            onDecline={() => { setDpr(1); setTier(1); PERFORMANCE_STATE.tier = 1; }}
            onFallback={() => { setDpr(1); setTier(0); PERFORMANCE_STATE.tier = 0; }}
          />

          <color attach="background" args={['#04090f']} />
          <fog attach="fog" args={['#04090f', 5, 20]} />

          <Suspense fallback={null}>
            <Simulation onImpact={handleImpact} impacted={impacted} tier={tier} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
