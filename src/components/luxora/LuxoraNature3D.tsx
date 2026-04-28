'use client';

import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

type PlotType = 'A' | 'B' | 'C';

interface Plot {
  id: string;
  type: PlotType;
  position: [number, number, number];
  size: [number, number, number];
}

const plots: Plot[] = [
  { id: 'plot-a1', type: 'A', position: [-2.1, 0.12, -0.8], size: [1.3, 0.15, 1.1] },
  { id: 'plot-a2', type: 'A', position: [-0.5, 0.12, -1], size: [1.3, 0.15, 1.1] },
  { id: 'plot-b1', type: 'B', position: [1.2, 0.12, -0.35], size: [1.4, 0.15, 1.15] },
  { id: 'plot-b2', type: 'B', position: [2.4, 0.12, 0.9], size: [1.35, 0.15, 1.2] },
  { id: 'plot-c1', type: 'C', position: [-1.1, 0.12, 1.2], size: [1.5, 0.15, 1.3] },
  { id: 'plot-c2', type: 'C', position: [0.8, 0.12, 1.35], size: [1.45, 0.15, 1.25] },
];

function ForestDecor() {
  const trees = useMemo(
    () => [
      [-3.2, 0.35, -1.8],
      [-2.7, 0.35, 2.3],
      [-1.9, 0.35, -2.6],
      [2.9, 0.35, -1.9],
      [3.4, 0.35, 1.6],
      [1.9, 0.35, 2.5],
      [0.3, 0.35, -2.4],
    ],
    []
  );

  return (
    <group>
      {trees.map((pos, i) => (
        <Float key={i} speed={1.3} rotationIntensity={0.05} floatIntensity={0.12}>
          <mesh position={pos as [number, number, number]}>
            <coneGeometry args={[0.26, 0.7, 5]} />
            <meshStandardMaterial color="#0F3D2E" roughness={0.85} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function TerrainBase() {
  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[9, 7, 20, 20]} />
        <meshStandardMaterial color="#102131" roughness={0.95} metalness={0.02} />
      </mesh>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[9, 0.14, 7]} />
        <meshStandardMaterial color="#0D1B2A" roughness={1} />
      </mesh>
      <mesh position={[3.2, 0.04, -2.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7, 30]} />
        <meshStandardMaterial color="#1A374A" transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

function CameraFocus({ selectedPlot }: { selectedPlot: Plot | null }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(() => {
    if (selectedPlot) {
      target.current.set(selectedPlot.position[0], 0.12, selectedPlot.position[2]);
      camera.position.lerp(
        new THREE.Vector3(selectedPlot.position[0] + 2.1, 2.2, selectedPlot.position[2] + 2.4),
        0.03
      );
    } else {
      target.current.set(0, 0.2, 0);
      camera.position.lerp(new THREE.Vector3(4.8, 3.1, 4.2), 0.03);
    }
    camera.lookAt(target.current);
  });

  return null;
}

function InteractivePlots({
  selectedPlotId,
  setSelectedPlotId,
}: {
  selectedPlotId: string | null;
  setSelectedPlotId: (id: string | null) => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group>
      {plots.map((plot) => {
        const hovered = hoveredId === plot.id;
        const selected = selectedPlotId === plot.id;
        return (
          <mesh
            key={plot.id}
            position={plot.position}
            onPointerEnter={() => setHoveredId(plot.id)}
            onPointerLeave={() => setHoveredId(null)}
            onClick={() => setSelectedPlotId(selected ? null : plot.id)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={plot.size} />
            <meshStandardMaterial
              color={selected ? '#165A43' : '#0F3D2E'}
              transparent
              opacity={hovered || selected ? 0.95 : 0.82}
              emissive={hovered || selected ? '#1D7B5A' : '#000000'}
              emissiveIntensity={hovered || selected ? 0.22 : 0}
              metalness={0.2}
              roughness={0.6}
            />
            {(hovered || selected) && (
              <Html position={[0, 0.24, 0]} center distanceFactor={13}>
                <div className="rounded-md border border-white/15 bg-black/85 px-2 py-1 text-[11px] text-white">
                  Type {plot.type}
                </div>
              </Html>
            )}
          </mesh>
        );
      })}
    </group>
  );
}

export default function LuxoraNature3D({
  mode = 'hero',
  selectedPlotId,
  setSelectedPlotId,
}: {
  mode?: 'hero' | 'map';
  selectedPlotId?: string | null;
  setSelectedPlotId?: (id: string | null) => void;
}) {
  const selectedPlot = plots.find((p) => p.id === selectedPlotId) ?? null;

  return (
    <Canvas camera={{ position: mode === 'hero' ? [4.8, 3.1, 4.2] : [4.6, 3, 4], fov: 42 }} shadows dpr={[1, 2]}>
      <color attach="background" args={['#0A0A0A']} />
      <fog attach="fog" args={['#0A0A0A', 6, 13]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 7, 2]} intensity={1.2} color="#DCE6F3" castShadow />
      <pointLight position={[-4, 2, -3]} intensity={0.85} color="#0F3D2E" />

      <group position={[0, 0, 0]}>
        <TerrainBase />
        <ForestDecor />
        {mode === 'map' && setSelectedPlotId ? (
          <InteractivePlots selectedPlotId={selectedPlotId ?? null} setSelectedPlotId={setSelectedPlotId} />
        ) : (
          <group>
            {plots.slice(0, 4).map((plot) => (
              <mesh key={plot.id} position={plot.position}>
                <boxGeometry args={plot.size} />
                <meshStandardMaterial color="#0F3D2E" transparent opacity={0.8} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {mode === 'map' ? (
        <>
          <CameraFocus selectedPlot={selectedPlot} />
          <OrbitControls
            enablePan={false}
            minDistance={3.5}
            maxDistance={7}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.2}
          />
        </>
      ) : (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
      )}
    </Canvas>
  );
}
