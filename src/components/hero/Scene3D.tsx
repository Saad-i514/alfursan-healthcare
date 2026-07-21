"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const NODE_COUNT = 6;

function Node({ radius, speed, offset, color }: { radius: number; speed: number; offset: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.8) * radius * 0.45, Math.sin(t) * radius);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.11, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
    </mesh>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.getElapsedTime() * 0.15 + pointer.x * 0.4;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.25, 0.05);
  });

  const nodes = useMemo(
    () =>
      Array.from({ length: NODE_COUNT }, (_, i) => ({
        radius: 1.7,
        speed: 0.3 + (i % 3) * 0.08,
        offset: (i / NODE_COUNT) * Math.PI * 2,
        color: i % 2 === 0 ? "#2be06b" : "#22c55e",
      })),
    []
  );

  return (
    <group ref={group}>
      {/* central dashboard slab */}
      <RoundedBox args={[1.6, 1, 0.12]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color="#141414" metalness={0.3} roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[1.62, 1.02, 0.12]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color="#22c55e" wireframe transparent opacity={0.15} />
      </RoundedBox>
      {nodes.map((n, i) => (
        <Node key={i} {...n} />
      ))}
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#2be06b" />
      <pointLight position={[-4, -2, 2]} intensity={15} color="#ffffff" />
      <Rig />
    </Canvas>
  );
}
