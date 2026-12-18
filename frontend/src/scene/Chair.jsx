
export default function Chair({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = "#38251b"
}) {
  return (
    <group position={position} rotation={rotation}>

      {/* Seat */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.16, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={1}
        />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 1.65, -0.42]} castShadow>
        <boxGeometry args={[1.1, 1.3, 0.14]} />
        <meshStandardMaterial
          color={color}
          roughness={1}
        />
      </mesh>

      {/* Backrest Horizontal Detail */}
      <mesh position={[0, 1.65, -0.33]}>
        <boxGeometry args={[0.85, 0.12, 0.08]} />
        <meshStandardMaterial color="#251810" />
      </mesh>

      {/* Front Left Leg */}
      <mesh position={[-0.42, 0.43, 0.38]} castShadow>
        <boxGeometry args={[0.14, 0.9, 0.14]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

      {/* Front Right Leg */}
      <mesh position={[0.42, 0.43, 0.38]} castShadow>
        <boxGeometry args={[0.14, 0.9, 0.14]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

      {/* Back Left Leg */}
      <mesh position={[-0.42, 0.43, -0.38]} castShadow>
        <boxGeometry args={[0.14, 0.9, 0.14]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

      {/* Back Right Leg */}
      <mesh position={[0.42, 0.43, -0.38]} castShadow>
        <boxGeometry args={[0.14, 0.9, 0.14]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

      {/* Side Supports */}
      <mesh position={[-0.42, 0.55, 0]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.75]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

      <mesh position={[0.42, 0.55, 0]} castShadow>
        <boxGeometry args={[0.1, 0.12, 0.75]} />
        <meshStandardMaterial color="#261910" />
      </mesh>

    </group>
  );
}
