'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Line, Sphere } from '@react-three/drei';

function Node({ position, color }) {
  return (
    <Sphere args={[0.15, 32, 32]} position={position}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
    </Sphere>
  );
}

function NetworkCluster() {
  const group = useRef();

  useFrame(() => {
    if (group.current) group.current.rotation.y += 0.002;
  });

  const positions = [
    [0, 0, 0],
    [1, 0.5, 0],
    [-1, -0.5, 0.3],
    [0.5, -1, -0.6],
    [-0.7, 1, 0.5],
  ];

  const lines = [
    [positions[0], positions[1]],
    [positions[0], positions[2]],
    [positions[1], positions[3]],
    [positions[2], positions[4]],
    [positions[3], positions[4]],
  ];

  // Use a consistent color that works for both themes
  const themeColor = '#a855f7'; // purple color that works well in both themes

  return (
    <group ref={group} scale={1.2}>
      {positions.map((pos, i) => (
        <Node key={i} position={pos} color={themeColor} />
      ))}

      {lines.map((line, i) => (
        <Line key={i} points={line} color={themeColor} lineWidth={1.5} dashed={false} />
      ))}
    </group>
  );
}

export default function ThreeDNetworkCluster() {
  return (
    <div className="h-[300px] w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <NetworkCluster />
      </Canvas>
    </div>
  );
}
