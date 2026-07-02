"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import { Suspense } from "react";
import type { Group } from "three";

interface DrinkCard3DProps {
  items: { name: string; color: string }[];
}

function Carousel({ items }: DrinkCard3DProps) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {items.map((item, i) => {
        const angle = (i / items.length) * Math.PI * 2;
        const radius = 2.5;
        return (
          <Float key={item.name} speed={1.5} floatIntensity={0.3}>
            <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]}>
              <mesh rotation={[0, -angle + Math.PI, 0]}>
                <boxGeometry args={[1.2, 1.6, 0.1]} />
                <meshStandardMaterial color={item.color} roughness={0.4} />
              </mesh>
              <Text
                position={[0, 0, 0.06]}
                fontSize={0.12}
                color="#F5EDE3"
                anchorX="center"
                anchorY="middle"
                maxWidth={1}
              >
                {item.name}
              </Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

export function MenuCarousel3D({ items }: DrinkCard3DProps) {
  return (
    <Canvas camera={{ position: [0, 1, 6], fov: 50 }} dpr={[1, 1.5]} style={{ height: "100%" }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Carousel items={items} />
      </Suspense>
    </Canvas>
  );
}
