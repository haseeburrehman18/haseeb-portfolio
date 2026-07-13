"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";

function TechSphere() {
  return (
    <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.3}>
      <Icosahedron args={[1.45, 6]}>
        <MeshDistortMaterial
          color="#6C63FF"
          emissive="#2b1d6b"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.55}
          distort={0.42}
          speed={1.8}
        />
      </Icosahedron>
      {/* faint wireframe shell for a technical read */}
      <Icosahedron args={[1.7, 1]}>
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.12} />
      </Icosahedron>
    </Float>
  );
}

function Orbiter({
  position,
  scale,
  color,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
}) {
  return (
    <Float speed={2.2} rotationIntensity={2} floatIntensity={2.5}>
      <mesh position={position} scale={scale}>
        <dodecahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.6}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 4]} intensity={1.6} color="#c4b5fd" />
      <pointLight position={[-4, -2, -2]} intensity={3} color="#6C63FF" />
      <TechSphere />
      <Orbiter position={[2.6, 1.3, -1]} scale={0.8} color="#8b5cf6" />
      <Orbiter position={[-2.7, -1.2, -0.5]} scale={0.6} color="#a855f7" />
    </Canvas>
  );
}
