'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function TowerCore() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.0015;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 1.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 3.4, 1.6]} />
        <meshStandardMaterial color="#0D1B2A" metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.7, 2.3]} />
        <meshStandardMaterial color="#16283C" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 3.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.35, 1.1]} />
        <meshStandardMaterial color="#213A57" metalness={0.35} roughness={0.4} />
      </mesh>
    </group>
  );
}

function SpecCutSection() {
  const grp = useRef<THREE.Group>(null);
  useFrame(() => {
    if (grp.current) grp.current.rotation.y += 0.004;
  });

  return (
    <group ref={grp} position={[0, 0.2, 0]}>
      <mesh>
        <boxGeometry args={[2.4, 2.1, 1.2]} />
        <meshStandardMaterial color="#0D1B2A" metalness={0.55} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.61]}>
        <boxGeometry args={[2.1, 1.8, 0.03]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.1} />
      </mesh>
      {[-0.45, 0.15].map((level) => (
        <mesh key={level} position={[0, level, 0]}>
          <boxGeometry args={[2.2, 0.04, 1.1]} />
          <meshStandardMaterial color="#294A6A" />
        </mesh>
      ))}
    </group>
  );
}

function IsometricResidence({ activeTab }: { activeTab: 'typeA' | 'typeB' }) {
  const rooms = useMemo(
    () =>
      activeTab === 'typeA'
        ? [
            { pos: [-0.95, 0, 0], size: [1.2, 0.08, 2.3], color: '#17314A' },
            { pos: [0.35, 0, 0.65], size: [1.4, 0.08, 1], color: '#2A4F73' },
            { pos: [0.35, 0, -0.7], size: [1.4, 0.08, 1.3], color: '#1C3D59' },
          ]
        : [
            { pos: [-1.05, 0, 0], size: [1, 0.08, 2.3], color: '#2A4F73' },
            { pos: [0.15, 0, -0.65], size: [1.3, 0.08, 1.35], color: '#17314A' },
            { pos: [0.9, 0, 0.8], size: [0.8, 0.08, 0.9], color: '#355F86' },
            { pos: [0.25, 0, 0.8], size: [0.9, 0.08, 0.9], color: '#1C3D59' },
          ],
    [activeTab]
  );

  return (
    <group>
      <mesh receiveShadow position={[0, -0.06, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.4]} />
        <meshStandardMaterial color="#101820" />
      </mesh>
      {rooms.map((room, idx) => (
        <Float key={idx} speed={2} floatIntensity={0.18} rotationIntensity={0.06}>
          <mesh position={room.pos as [number, number, number]}>
            <boxGeometry args={room.size as [number, number, number]} />
            <meshStandardMaterial color={room.color} metalness={0.3} roughness={0.45} />
          </mesh>
        </Float>
      ))}
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[3.2, 1, 0.04]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export function HeroVisual3D() {
  return (
    <Canvas camera={{ position: [2.3, 1.8, 4.2], fov: 36 }} dpr={[1, 2]}>
      <color attach="background" args={['#0A0A0A']} />
      <fog attach="fog" args={['#0A0A0A', 7, 14]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={1} color="#CCD9EA" />
      <pointLight position={[-3, 2, -1]} intensity={0.8} color="#2C4A66" />
      <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.2}>
        <TowerCore />
      </Float>
      <Environment preset="night" />
    </Canvas>
  );
}

export function SpecsVisual3D() {
  return (
    <Canvas camera={{ position: [2.7, 1.7, 3.4], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} />
      <SpecCutSection />
      <Environment preset="city" />
    </Canvas>
  );
}

export function FloorPlanVisual3D({ activeTab }: { activeTab: 'typeA' | 'typeB' }) {
  return (
    <Canvas camera={{ position: [3, 3, 3.2], fov: 42 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 6, 5]} intensity={1.2} />
      <IsometricResidence activeTab={activeTab} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={7} autoRotate autoRotateSpeed={0.4} />
      <Environment preset="warehouse" />
    </Canvas>
  );
}
