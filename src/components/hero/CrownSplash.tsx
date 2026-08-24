import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { GLOBAL_UNIFORMS } from './HeroState';

const SPIKE_COUNT = 14;

function SatelliteDroplets({ impacted }: { impacted: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const droplets = useMemo(() => {
    return Array.from({ length: SPIKE_COUNT }).map((_, i) => {
      const angle = (i / SPIKE_COUNT) * Math.PI * 2;
      const radius = 0.3;
      const xOffset = (Math.random() - 0.5) * 0.15;
      const zOffset = (Math.random() - 0.5) * 0.15;
      const speedH = 1.8 + Math.random() * 1.0;
      const speedV = 3.5 + Math.random() * 2.0;
      return {
        startX: Math.cos(angle) * radius + xOffset,
        startZ: Math.sin(angle) * radius + zOffset,
        velX: Math.cos(angle) * speedH,
        velZ: Math.sin(angle) * speedH,
        velY: speedV,
        size: 0.01 + Math.random() * 0.02,
      };
    });
  }, []);

  useFrame(() => {
    if (!groupRef.current || !impacted) return;

    const t = GLOBAL_UNIFORMS.uTime.value - GLOBAL_UNIFORMS.uImpactTime.value;
    const launchTime = 0.12; 

    groupRef.current.children.forEach((child, i) => {
      const d = droplets[i];
      const dt = t - launchTime;

      if (dt > 0) {
        const gravity = 9.8;
        child.position.set(
          d.startX + d.velX * dt * 0.2,
          Math.max(0, d.velY * dt * 0.2 - 0.5 * gravity * dt * dt * 0.04),
          d.startZ + d.velZ * dt * 0.2
        );
        child.visible = dt < 1.5 && child.position.y >= 0;
      } else {
        child.visible = false;
      }
    });
  });

  if (!impacted) return null;

  return (
    <group ref={groupRef}>
      {droplets.map((d, i) => (
        <mesh key={i} visible={false}>
          <sphereGeometry args={[d.size, 8, 8]} />
          <MeshTransmissionMaterial
            transmission={1}
            thickness={0.3}
            roughness={0.02}
            ior={1.33}
            color="#ffffff"
          />
        </mesh>
      ))}
    </group>
  );
}

const injectCrownShader = (shader: any) => {
  shader.uniforms.uTime = GLOBAL_UNIFORMS.uTime;
  shader.uniforms.uImpactTime = GLOBAL_UNIFORMS.uImpactTime;
  
  shader.vertexShader = `
    uniform float uTime;
    uniform float uImpactTime;
    
    float random(float x) {
      return fract(sin(x * 127.1) * 43758.5453);
    }
  ` + shader.vertexShader;

  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `
    vec3 pos = position;
    float t = max(0.0, uTime - uImpactTime);
    
    float waveSpeed = 12.0;
    float crownRadius = t * waveSpeed;
    
    float spikeAngle = atan(pos.z, pos.x);
    float spikeCount = 14.0;
    float spikeAmp = pow(max(0.0, sin(spikeAngle * spikeCount)), 5.0);
    float noise = random(floor(spikeAngle * spikeCount / 6.2831));
    float spikeHeight = spikeAmp * (0.3 + noise * 0.3) * exp(-t * 6.0);
    
    float sheetExpand = crownRadius * 0.95;
    float sheetLift = max(0.0, 0.2 + spikeHeight) * exp(-t * 6.0);
    float taper = (pos.y) * (1.2 + spikeHeight);
    
    pos.x = (pos.x / (length(pos.xz) + 0.0001)) * sheetExpand;
    pos.z = (pos.z / (length(pos.xz) + 0.0001)) * sheetExpand;
    pos.y = taper * sheetLift;
    
    vec3 transformed = pos;
    `
  );
};

function CrownSheet() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);

  useFrame(() => {
    if (!meshRef.current) return;
    const impactTime = GLOBAL_UNIFORMS.uImpactTime.value;
    if (impactTime < 0) {
      meshRef.current.visible = false;
      return;
    }
    const t = GLOBAL_UNIFORMS.uTime.value - impactTime;
    meshRef.current.visible = t > 0 && t < 0.6; // Fade out quickly
    
    if (materialRef.current && meshRef.current.visible) {
      // Fade opacity as it expands
      const opacity = Math.max(0, 1.0 - (t / 0.6));
      materialRef.current.opacity = opacity;
    }
  });

  return (
    <mesh ref={meshRef} visible={false} castShadow>
      <torusGeometry args={[0.3, 0.04, 32, 96]} />
      <MeshTransmissionMaterial
        ref={materialRef}
        transmission={1}
        thickness={0.2}
        roughness={0.05}
        ior={1.33}
        color="#aaddff"
        transparent
        onBeforeCompile={injectCrownShader}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function CrownSplash({ impacted }: { impacted: boolean }) {
  return (
    <group>
      <CrownSheet />
      <SatelliteDroplets impacted={impacted} />
    </group>
  );
}
