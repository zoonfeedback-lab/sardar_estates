'use client';

import { useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls } from '@react-three/drei';
import { EffectComposer, DepthOfField } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

export type UnitType = 'studio' | 'oneBed' | 'twoBed' | 'penthouse';

const ROOM_DATA: Record<
  UnitType,
  { id: string; label: string; pos: [number, number, number]; size: [number, number, number]; color: string }[]
> = {
  studio: [
    { id: 'living', label: 'Living Area', pos: [-0.7, 0.1, 0], size: [1.5, 0.2, 1.8], color: '#1C3D59' },
    { id: 'kitchen', label: 'Kitchen', pos: [0.85, 0.1, -0.4], size: [1.1, 0.2, 1], color: '#2A4F73' },
    { id: 'bed', label: 'Bedroom', pos: [0.8, 0.1, 0.8], size: [1.1, 0.2, 0.9], color: '#355F86' },
  ],
  oneBed: [
    { id: 'living', label: 'Living Area', pos: [-0.9, 0.1, 0.15], size: [1.6, 0.2, 1.7], color: '#1C3D59' },
    { id: 'kitchen', label: 'Kitchen', pos: [0.6, 0.1, -0.65], size: [1.1, 0.2, 1], color: '#2A4F73' },
    { id: 'bed', label: 'Bedroom', pos: [0.95, 0.1, 0.75], size: [1, 0.2, 1], color: '#355F86' },
    { id: 'bath', label: 'Bath', pos: [0.1, 0.1, 0.75], size: [0.6, 0.2, 0.8], color: '#284A69' },
  ],
  twoBed: [
    { id: 'living', label: 'Living Area', pos: [-0.95, 0.1, 0.2], size: [1.4, 0.2, 1.6], color: '#1C3D59' },
    { id: 'kitchen', label: 'Kitchen', pos: [0.55, 0.1, -0.65], size: [0.9, 0.2, 0.95], color: '#2A4F73' },
    { id: 'bed1', label: 'Bedroom 1', pos: [1, 0.1, 0.6], size: [0.95, 0.2, 0.9], color: '#355F86' },
    { id: 'bed2', label: 'Bedroom 2', pos: [0.2, 0.1, 0.7], size: [0.8, 0.2, 0.9], color: '#2E567A' },
  ],
  penthouse: [
    { id: 'living', label: 'Living Lounge', pos: [-0.8, 0.1, 0], size: [1.8, 0.2, 1.9], color: '#204766' },
    { id: 'kitchen', label: 'Island Kitchen', pos: [0.9, 0.1, -0.55], size: [1.2, 0.2, 1], color: '#37648A' },
    { id: 'suite', label: 'Master Suite', pos: [0.95, 0.1, 0.7], size: [1.2, 0.2, 1.1], color: '#4E7BA0' },
  ],
};

function RoomsModel({ unitType }: { unitType: UnitType }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const floorRef = useRef<THREE.Mesh>(null);
  const rooms = useMemo(() => ROOM_DATA[unitType], [unitType]);

  return (
    <group>
      <mesh ref={floorRef} receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[3.4, 0.12, 2.6]} />
        <meshStandardMaterial color="#111827" roughness={0.6} metalness={0.1} />
      </mesh>

      {rooms.map((room) => {
        const isHovered = hovered === room.id;
        return (
          <mesh
            key={room.id}
            position={room.pos}
            castShadow
            receiveShadow
            onPointerEnter={() => setHovered(room.id)}
            onPointerLeave={() => setHovered(null)}
          >
            <boxGeometry args={room.size} />
            <meshStandardMaterial
              color={room.color}
              emissive={isHovered ? '#5D7A99' : '#000000'}
              emissiveIntensity={isHovered ? 0.25 : 0}
              metalness={0.28}
              roughness={0.45}
            />
            {isHovered && (
              <Html position={[0, 0.3, 0]} center distanceFactor={10}>
                <div className="rounded-md border border-white/20 bg-black/80 px-2 py-1 text-xs text-white shadow-[0_0_14px_rgba(13,27,42,0.7)]">
                  {room.label}
                </div>
              </Html>
            )}
          </mesh>
        );
      })}
    </group>
  );
}

export default function FloorPlansUnits3D({ unitType }: { unitType: UnitType }) {
  return (
    <Canvas camera={{ position: [3.4, 2.6, 3.8], fov: 42 }} dpr={[1, 2]}>
      <color attach="background" args={['#0A0A0A']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} castShadow />
      <pointLight position={[-3, 3, -2]} intensity={0.6} color="#355F86" />

      <group position={[0, 0.2, 0]}>
        <RoomsModel unitType={unitType} />
      </group>

      <ContactShadows position={[0, -0.12, 0]} opacity={0.45} scale={9} blur={2.2} far={4} />
      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={3}
        maxDistance={6.5}
        autoRotate
        autoRotateSpeed={0.45}
      />

      <EffectComposer>
        <DepthOfField
          focusDistance={0.025}
          focalLength={0.03}
          bokehScale={2}
          height={360}
          blendFunction={BlendFunction.NORMAL}
        />
      </EffectComposer>
    </Canvas>
  );
}
