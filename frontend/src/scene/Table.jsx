
export default function Table() {
  return (
    <group position={[0, 0, 0]}>

      {/* Main Tabletop */}
      <mesh
        position={[0, 1.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3.5, 0.2, 2]} />
        <meshStandardMaterial
          color="#493020"
          roughness={0.95}
        />
      </mesh>

      {/* Front Wooden Edge */}
      <mesh position={[0, 1.5, 1.02]} castShadow>
        <boxGeometry args={[3.5, 0.25, 0.08]} />
        <meshStandardMaterial color="#302016" roughness={1} />
      </mesh>

      {/* Back Wooden Edge */}
      <mesh position={[0, 1.5, -1.02]} castShadow>
        <boxGeometry args={[3.5, 0.25, 0.08]} />
        <meshStandardMaterial color="#302016" roughness={1} />
      </mesh>

      {/* Left Wooden Edge */}
      <mesh position={[-1.77, 1.5, 0]} castShadow>
        <boxGeometry args={[0.08, 0.25, 2]} />
        <meshStandardMaterial color="#302016" roughness={1} />
      </mesh>

      {/* Right Wooden Edge */}
      <mesh position={[1.77, 1.5, 0]} castShadow>
        <boxGeometry args={[0.08, 0.25, 2]} />
        <meshStandardMaterial color="#302016" roughness={1} />
      </mesh>

      {/* Table Legs */}
      {[
        [-1.5, 0.7, -0.8],
        [1.5, 0.7, -0.8],
        [-1.5, 0.7, 0.8],
        [1.5, 0.7, 0.8],
      ].map((position, index) => (
        <mesh
          key={index}
          position={position}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.2, 1.4, 0.2]} />
          <meshStandardMaterial
            color="#302016"
            roughness={1}
          />
        </mesh>
      ))}

      {/* Wooden Support Underneath */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[3, 0.15, 1.5]} />
        <meshStandardMaterial
          color="#382519"
          roughness={1}
        />
      </mesh>

    </group>
  );
}
