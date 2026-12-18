
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Revolver({ spinning = false }) {
  const revolverRef = useRef();

  // Spin animation
  useFrame((state, delta) => {
    if (!revolverRef.current) return;

    if (spinning) {
      revolverRef.current.rotation.y += delta * 8;
    }
  });

  return (
    <group
      ref={revolverRef}
      position={[0.4, 1.64, 0.35]}
      rotation={[0, 0, 0]}
    >

      {/* Main Body */}
      <mesh castShadow>
        <boxGeometry args={[0.65, 0.16, 0.2]} />
        <meshStandardMaterial
          color="#48473f"
          metalness={0.35}
          roughness={0.5}
        />
      </mesh>

      {/* Barrel */}
      <mesh
        position={[0.42, 0.02, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.065, 0.065, 0.65, 8]} />
        <meshStandardMaterial
          color="#625f54"
          metalness={0.45}
          roughness={0.55}
        />
      </mesh>

      {/* Cylinder */}
      <mesh
        position={[-0.05, 0.02, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.14, 0.14, 0.2, 8]} />
        <meshStandardMaterial
          color="#706d60"
          metalness={0.35}
          roughness={0.5}
        />
      </mesh>

      {/* Grip */}
      <mesh
        position={[-0.28, -0.22, 0]}
        rotation={[0, 0, -0.35]}
        castShadow
      >
        <boxGeometry args={[0.2, 0.45, 0.18]} />
        <meshStandardMaterial
          color="#493023"
          roughness={0.9}
        />
      </mesh>

      {/* Trigger Guard */}
      <mesh
        position={[-0.05, -0.12, 0.02]}
        castShadow
      >
        <torusGeometry args={[0.09, 0.018, 6, 8]} />
        <meshStandardMaterial color="#646157" />
      </mesh>

      {/* Hammer */}
      <mesh
        position={[-0.27, 0.12, 0]}
        rotation={[0, 0, -0.5]}
        castShadow
      >
        <boxGeometry args={[0.12, 0.15, 0.1]} />
        <meshStandardMaterial color="#646157" />
      </mesh>

    </group>
  );
}
