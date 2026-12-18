
export default function Radio() {
  return (
    <group position={[0, 1.62, -0.45]}>

      {/* Main Radio Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.85, 0.65]} />
        <meshStandardMaterial
          color="#302b22"
          roughness={1}
        />
      </mesh>

      {/* Top Panel */}
      <mesh position={[0, 0.43, 0]}>
        <boxGeometry args={[1.35, 0.06, 0.55]} />
        <meshStandardMaterial color="#40382c" roughness={1} />
      </mesh>

      {/* Speaker Panel */}
      <mesh position={[-0.38, 0, 0.335]}>
        <boxGeometry args={[0.58, 0.58, 0.025]} />
        <meshStandardMaterial color="#171713" roughness={1} />
      </mesh>

      {/* Speaker Grille Lines */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[-0.62 + i * 0.08, 0, 0.36]}
        >
          <boxGeometry args={[0.025, 0.48, 0.015]} />
          <meshStandardMaterial color="#71634b" />
        </mesh>
      ))}

      {/* Frequency Display */}
      <mesh position={[0.38, 0.18, 0.34]}>
        <boxGeometry args={[0.55, 0.18, 0.025]} />
        <meshStandardMaterial
          color="#a17b36"
          emissive="#a17b36"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Tuning Dial */}
      <mesh
        position={[0.38, -0.08, 0.36]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.11, 0.11, 0.07, 12]} />
        <meshStandardMaterial
          color="#171512"
          metalness={0.4}
          roughness={0.7}
        />
      </mesh>

      {/* Volume Knob */}
      <mesh
        position={[0.68, -0.08, 0.36]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.075, 0.075, 0.07, 12]} />
        <meshStandardMaterial color="#9a8158" />
      </mesh>

      {/* Antenna */}
      <mesh
        position={[-0.5, 0.75, -0.1]}
        rotation={[0, 0, -0.2]}
        castShadow
      >
        <cylinderGeometry args={[0.012, 0.02, 0.65, 6]} />
        <meshStandardMaterial
          color="#77736b"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* Antenna Tip */}
      <mesh position={[-0.57, 1.07, -0.1]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshStandardMaterial color="#aaa08b" />
      </mesh>

    </group>
  );
}
