"use client";

import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1.4} color="#8b5cf6" />
      <pointLight position={[-8, -6, -6]} intensity={1.2} color="#22d3ee" />
      <Stars radius={120} depth={40} count={900} factor={4} saturation={0} fade speed={1.2} />
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.3}>
        <mesh>
          <torusKnotGeometry args={[1.2, 0.3, 160, 32]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#5b21b6" roughness={0.2} metalness={0.75} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh position={[2.4, -1.4, -1.8]}>
          <icosahedronGeometry args={[0.5, 1]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0f172a" roughness={0.4} metalness={0.7} />
        </mesh>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </>
  );
}

export function Hero3DScene() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60 sm:h-[420px]">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  );
}