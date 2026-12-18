
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import Room from "./Room";
import Table from "./Table";
import Chair from "./Chair";
import Radio from "./Radio";
import Revolver from "./Revolver";
import Lighting from "./Lighting";
import CameraController from "./CameraController";

function SceneContents({ gamePhase, cameraView }) {
  return (
    <>
      {/* Environment */}
      <Room />

      {/* Lighting */}
      <Lighting />

      {/* Main furniture */}
      <Table />

      {/* Player chairs */}
      <Chair
        position={[0, 0, 2.1]}
        rotation={[0, Math.PI, 0]}
        color="#38251b"
      />

      <Chair
        position={[0, 0, -2.1]}
        rotation={[0, 0, 0]}
        color="#38251b"
      />

      {/* Game objects */}
      <Radio />
      <Revolver spinning={gamePhase === "spinning"} />

      

      {/* Camera animation */}
      <CameraController view={cameraView} />
    </>
  );
}

export default function GameScene({
  gamePhase = "intro",
  cameraView = "overview",
}) {
  return (
    <Canvas
      shadows="basic"
      camera={{
        position: [0, 5.2, 5.2],
        fov: 68,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: false,
      }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#080807"]} />

      <fog
        attach="fog"
        args={["#080807", 12, 30]}
      />

      <Suspense fallback={null}>
        <SceneContents
          gamePhase={gamePhase}
          cameraView={cameraView}
        />
      </Suspense>
    </Canvas>
  );
}
