import React from "react";
import { useCurrentFrame } from "remotion";
import { CameraRig, Key } from "./components/CameraRig";

// PLACEHOLDER WORLD so the project renders. Replace per topic: canyon, water, structure, figurines, heat slab.
// Build everything from the reference sheet (shapes, colours, signature features) made in the image-search step.
// Rules: low-poly flat shading, procedural water driven by the frame number, no Math.random without a seed.
const KEYS: Key[] = [
  { t: 0, pos: [0, 3, 26], look: [0, 6, 0], fov: 55 },
  { t: 7, pos: [-8, 5, 14], look: [0, 3, 0], fov: 50 },
  { t: 20, pos: [10, 12, 18], look: [0, 2, 0], fov: 48 },
  { t: 56, pos: [0, 30, 40], look: [0, 0, 0], fov: 60 },
];

export const World: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <CameraRig keys={KEYS} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, Math.sin(frame / 20) * 0.05, 0]}>
        <planeGeometry args={[120, 120, 1, 1]} />
        <meshStandardMaterial color="#3d5a80" flatShading />
      </mesh>
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[18, 12, 3]} />
        <meshStandardMaterial color="#d9c7a0" flatShading />
      </mesh>
    </>
  );
};
