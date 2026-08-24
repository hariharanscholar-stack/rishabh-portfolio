import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { injectWaterShader } from './WaterShader';
import { GLOBAL_UNIFORMS } from './HeroState';

export default function WaterSurface({ tier }: { tier: number }) {
  const materialRef = useRef<any>(null);

  useFrame(() => {
    // We don't need to update uniforms here if we pass the reference,
    // but just to be safe if Drei regenerates the material:
    if (materialRef.current && materialRef.current.uniforms) {
      if (!materialRef.current.uniforms.uTime) {
        materialRef.current.uniforms.uTime = GLOBAL_UNIFORMS.uTime;
        materialRef.current.uniforms.uImpactTime = GLOBAL_UNIFORMS.uImpactTime;
      }
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      {/* Mesh density scales with GPU performance tier */}
      <planeGeometry args={[40, 40, tier === 2 ? 256 : tier === 1 ? 128 : 64, tier === 2 ? 256 : tier === 1 ? 128 : 64]} />
      
      <MeshTransmissionMaterial
        ref={materialRef}
        transmission={1}
        thickness={2.0}
        roughness={0.05}
        ior={1.33}
        chromaticAberration={0.03}
        clearcoat={1}
        clearcoatRoughness={0.1}
        color="#88ccff" // Slight blue tint for deep water feel
        resolution={tier === 2 ? 1024 : 512} // Scale transmission resolution based on tier
        onBeforeCompile={(shader) => injectWaterShader(shader, GLOBAL_UNIFORMS)}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
