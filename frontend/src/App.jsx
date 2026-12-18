
import { useState } from "react";
import GameScene from "./scene/GameScene";

export default function App() {
  const [gamePhase, setGamePhase] = useState("intro");
  const [cameraView, setCameraView] = useState("overview");

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <GameScene
        gamePhase={gamePhase}
        cameraView={cameraView}
      />

      {/* Temporary testing controls */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          display: "flex",
          gap: 10,
        }}
      >
        <button onClick={() => setGamePhase("spinning")}>
          Spin
        </button>

        <button onClick={() => setGamePhase("intro")}>
          Stop
        </button>

        <button onClick={() => setCameraView("radio")}>
          Radio View
        </button>

        <button onClick={() => setCameraView("revolver")}>
          Revolver View
        </button>

        <button onClick={() => setCameraView("overview")}>
          Overview
        </button>
      </div>
    </div>
  );
}
