
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Lighting() {
  const bulbLight = useRef();

  useFrame(({ clock }) => {
    if (!bulbLight.current) return;

    const t = clock.getElapsedTime();

    // Gentle flickering effect
    const flicker =
      Math.sin(t * 8) * 2 +
      Math.sin(t * 17) * 1.5;

    bulbLight.current.intensity = 48 + flicker;
  });

  return (
    <>
      {/* Base illumination */}
      <ambientLight intensity={0.55} color="#d6c9a8" />

      {/* Soft environmental light */}
      <hemisphereLight
        skyColor="#b9c5d0"
        groundColor="#30251b"
        intensity={0.8}
      />

      {/* Main hanging bulb */}
      <group position={[0, 4.8, 0]}>
        {/* Wire */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
          <meshStandardMaterial color="#111111" />
        </mesh>

        {/* Bulb holder */}
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.12, 0.1, 0.2, 8]} />
          <meshStandardMaterial color="#222222" />
        </mesh>

        {/* Glowing bulb */}
        <mesh position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color="#fff0b0"
            emissive="#ffbb55"
            emissiveIntensity={3}
          />
        </mesh>

        {/* Actual light source */}
        <pointLight
          ref={bulbLight}
          position={[0, -0.3, 0]}
          color="#ffcc77"
          intensity={48}
          distance={18}
          decay={2}
          castShadow
        />
      </group>

      {/* Front fill light */}
      <directionalLight
        position={[0, 5, 6]}
        intensity={0.9}
        color="#b5c4d8"
      />

      {/* Back fill light */}
      <pointLight
        position={[0, 3, -4]}
        intensity={3.5}
        color="#8799aa"
        distance={12}
        decay={2}
      />
    </>
  );
}
