'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function AnimatedBar({ height, delay, color, position }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scale = 1 + 0.2 * Math.sin(t * 2 + delay);
    meshRef.current.scale.y = scale;
  });

  return (
    <mesh ref={meshRef} position={[position[0], height / 2, position[1]]}>
      <boxGeometry args={[0.4, height, 0.4]} />
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
    </mesh>
  );
}

export default function Chart3DSection() {
  const bars = [
    { height: 1.2, delay: 0, color: '#8b5cf6', pos: [-1.5, 0] },
    { height: 2.0, delay: 1, color: '#c084fc', pos: [-0.5, 0] },
    { height: 1.5, delay: 2, color: '#a78bfa', pos: [0.5, 0] },
    { height: 1.8, delay: 3, color: '#ddd6fe', pos: [1.5, 0] },
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-white/10 to-purple-50/10 dark:from-purple-900/5 dark:to-black backdrop-blur-sm rounded-xl">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-300 dark:from-purple-300 dark:to-purple-100">
        Animated Analytics Overview
      </h2>
      <p className="mb-6 text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto text-center">
        A 3D representation of key analytics KPIs to monitor and optimize.
      </p>
      <div className="h-[240px] md:h-[300px] max-w-xl mx-auto rounded-xl overflow-hidden shadow-inner">
        <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[2, 2, 2]} />
          <Suspense fallback={null}>
            {bars.map((bar, i) => (
              <AnimatedBar
                key={i}
                height={bar.height}
                delay={bar.delay}
                color={bar.color}
                position={bar.pos}
              />
            ))}
            <OrbitControls enableZoom={false} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
