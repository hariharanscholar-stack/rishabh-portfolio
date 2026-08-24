import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { GLOBAL_UNIFORMS, SIMULATION_TIMING } from './HeroState';

export default function Droplet({ onImpact }: { onImpact: () => void }) {
  const dropletRef = useRef<THREE.Mesh>(null);

  // Generate realistic teardrop geometry points
  const teardropGeometry = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const y = -1 + t * 3.5;
      let x = 0;
      if (y <= 0) {
        x = Math.sqrt(1 - y * y);
      } else {
        x = Math.pow(1 - y / 2.5, 1.5);
      }
      points.push(new THREE.Vector2(x * SIMULATION_TIMING.DROPLET_RADIUS, y * SIMULATION_TIMING.DROPLET_RADIUS));
    }
    return new THREE.LatheGeometry(points, 64);
  }, []);

  useFrame(() => {
    if (!dropletRef.current) return;
    
    const time = GLOBAL_UNIFORMS.uTime.value;
    const impactTime = GLOBAL_UNIFORMS.uImpactTime.value;
    
    if (impactTime < 0) {
      // Phase 1: Hover then Free Fall
      const hoverDuration = 0.4;
      
      if (time < hoverDuration) {
        // Just hover in place for a moment so the user sees it
        dropletRef.current.position.y = SIMULATION_TIMING.DROPLET_START_HEIGHT;
      } else {
        const fallTime = time - hoverDuration;
        const startY = SIMULATION_TIMING.DROPLET_START_HEIGHT;
        const fallSpeed = fallTime * 15; // smooth gravity-like acceleration
        dropletRef.current.position.y = startY - fallSpeed;
        
        // Intense aerodynamic stretching
        dropletRef.current.scale.y = 1 + (fallTime * 1.5);
        dropletRef.current.scale.x = 1 - (fallTime * 0.2);
        dropletRef.current.scale.z = 1 - (fallTime * 0.2);
      }
      
      // Impact trigger
      if (dropletRef.current.position.y <= 0.05) {
        GLOBAL_UNIFORMS.uImpactTime.value = time;
        onImpact();
      }
    } else {
      // Phase 2: Squish and vanish
      const t = time - impactTime;
      if (t < 0.1) {
        // Flatten aggressively upon impact to simulate merging with ground
        dropletRef.current.scale.y = THREE.MathUtils.lerp(dropletRef.current.scale.y, 0, 0.5);
        dropletRef.current.scale.x = THREE.MathUtils.lerp(dropletRef.current.scale.x, 3, 0.5);
        dropletRef.current.scale.z = THREE.MathUtils.lerp(dropletRef.current.scale.z, 3, 0.5);
      } else {
        dropletRef.current.visible = false;
      }
    }
  });

  return (
    <mesh ref={dropletRef} position={[0, SIMULATION_TIMING.DROPLET_START_HEIGHT, 0]} geometry={teardropGeometry} castShadow>
      <MeshTransmissionMaterial 
        transmission={1}
        thickness={0.5}
        roughness={0.05}
        ior={1.33}
        chromaticAberration={0.04}
        color="#ffffff"
      />
    </mesh>
  );
}
