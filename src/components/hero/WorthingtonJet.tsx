import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { GLOBAL_UNIFORMS } from './HeroState';

export default function WorthingtonJet() {
  const jetRef = useRef<THREE.Mesh>(null);
  const capDropletRef = useRef<THREE.Mesh>(null);

  // Build the jet geometry as a narrow cylinder with more vertices for narrowing effect
  const jetGeometry = useMemo(() => {
    const h = 1.0;
    const radii: number[] = [];
    const points: THREE.Vector2[] = [];
    const segments = 20;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * h;
      // Jet narrows from base (0.06) toward tip (0.01)
      const r = THREE.MathUtils.lerp(0.07, 0.012, Math.pow(t, 0.7));
      radii.push(r);
      points.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(points, 24);
  }, []);

  useFrame(() => {
    if (!jetRef.current || !capDropletRef.current) return;

    const impactTime = GLOBAL_UNIFORMS.uImpactTime.value;
    if (impactTime < 0) {
      jetRef.current.visible = false;
      capDropletRef.current.visible = false;
      return;
    }

    const t = GLOBAL_UNIFORMS.uTime.value - impactTime;
    const JET_START = 0.18;    // earlier start
    const JET_PEAK = 0.42;     // peaks faster
    const JET_END = 0.75;      // collapses faster

    if (t < JET_START) {
      jetRef.current.visible = false;
      capDropletRef.current.visible = false;
      return;
    }

    const jt = t - JET_START;
    const duration = JET_END - JET_START;
    const progress = Math.min(jt / duration, 1.0);

    // Jet height follows a rise-and-fall arc
    const maxHeight = 0.9;
    const phase = jt / (JET_PEAK - JET_START);
    const rising = phase <= 1.0;
    let jetHeight = 0;

    if (rising) {
      jetHeight = maxHeight * Math.sin(phase * Math.PI * 0.5);
    } else {
      const fallPhase = (jt - (JET_PEAK - JET_START)) / (JET_END - JET_PEAK);
      jetHeight = maxHeight * Math.max(0, 1.0 - fallPhase * fallPhase);
    }

    jetRef.current.visible = jetHeight > 0.01;
    jetRef.current.scale.y = jetHeight;
    jetRef.current.scale.x = THREE.MathUtils.lerp(1, 0.3, progress);
    jetRef.current.scale.z = THREE.MathUtils.lerp(1, 0.3, progress);
    // Fade the jet as it collapses
    if (jetRef.current.material) {
      const opacity = Math.max(0, 1.0 - Math.max(0, progress - 0.7) / 0.3);
      (jetRef.current.material as THREE.Material).opacity = opacity;
    }

    // Cap droplet: forms at the tip of the jet
    capDropletRef.current.visible = jetHeight > 0.1;
    capDropletRef.current.position.y = jetHeight * 1.0;

    // As the jet collapses, the cap droplet detaches and falls freely
    if (!rising) {
      const fallTime = jt - (JET_PEAK - JET_START);
      const g = 9.8;
      const capVelY = 1.5; // initial velocity upward
      capDropletRef.current.position.y = Math.max(0, jetHeight + capVelY * fallTime - 0.5 * g * fallTime * fallTime * 0.15);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Worthington Jet body */}
      <mesh ref={jetRef} geometry={jetGeometry} visible={false} castShadow>
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.4}
          roughness={0.05}
          ior={1.33}
          chromaticAberration={0.02}
          color="#aaddff"
          transparent
          opacity={1}
        />
      </mesh>

      {/* Cap Droplet at the top of the jet */}
      <mesh ref={capDropletRef} visible={false} castShadow>
        <sphereGeometry args={[0.025, 32, 32]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.3}
          roughness={0.05}
          ior={1.33}
          color="#ffffff"
        />
      </mesh>
    </group>
  );
}
