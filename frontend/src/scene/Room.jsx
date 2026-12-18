
export default function Room() {
  return (
    <group>
      {/* Floor */}
      <mesh
        position={[0, -0.1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#292722" roughness={1} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 3, -6]} receiveShadow>
        <boxGeometry args={[12, 6, 0.2]} />
        <meshStandardMaterial color="#292b27" roughness={1} />
      </mesh>

      {/* Front Wall */}
      <mesh position={[0, 3, 6]} receiveShadow>
        <boxGeometry args={[12, 6, 0.2]} />
        <meshStandardMaterial color="#242521" roughness={1} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-6, 3, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 12]} />
        <meshStandardMaterial color="#30312b" roughness={1} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[6, 3, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 12]} />
        <meshStandardMaterial color="#30312b" roughness={1} />
      </mesh>

      {/* Ceiling */}
      <mesh
        position={[0, 6, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial
          color="#171814"
          side={2}
          roughness={1}
        />
      </mesh>
    </group>
  );
}
