"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";
import type { Group, Mesh } from "three";

function SteamParticle({ position }: { position: [number, number, number] }) {
  const ref = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 2 + position[0]) * 0.1;
      ref.current.scale.setScalar(0.8 + Math.sin(clock.elapsedTime * 3) * 0.2);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#F5EDE3" transparent opacity={0.4} />
    </mesh>
  );
}

function CoffeeCup({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = mouseY * 0.3;
      groupRef.current.rotation.z = mouseX * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
        <mesh castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.7, 0.55, 1.1, 32]} />
          <meshStandardMaterial color="#8B6B4D" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <torusGeometry args={[0.65, 0.04, 16, 32]} />
          <meshStandardMaterial color="#D4A574" roughness={0.2} metalness={0.4} />
        </mesh>
        <mesh position={[0.85, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.25, 0.04, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#8B6B4D" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.6, 32]} />
          <meshStandardMaterial color="#2C1810" roughness={0.1} metalness={0.1} />
        </mesh>
      </Float>

      {[
        [-0.1, 1.0, 0],
        [0.1, 1.1, 0.05],
        [0, 1.2, -0.05],
      ].map((pos, i) => (
        <SteamParticle key={i} position={pos as [number, number, number]} />
      ))}

      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <Float key={i} speed={1 + i * 0.2} floatIntensity={0.5}>
            <mesh position={[Math.cos(angle) * 2, Math.sin(i) * 0.5, Math.sin(angle) * 2]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <MeshDistortMaterial color="#2C1810" distort={0.2} speed={2} roughness={0.8} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

interface CoffeeCupSceneProps {
  mouseX?: number;
  mouseY?: number;
}

export function CoffeeCupScene({ mouseX = 0, mouseY = 0 }: CoffeeCupSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#D4A574" />
        <CoffeeCup mouseX={mouseX} mouseY={mouseY} />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
}
