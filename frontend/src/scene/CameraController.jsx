
import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";

const CAMERA_PRESETS = {
  overview: {
    position: [0, 5.2, 5.2],
    target: [0, 1.6, 0],
  },

  radio: {
    position: [2.5, 3, 3],
    target: [0, 1.8, -0.4],
  },

  revolver: {
    position: [2.8, 2.8, 2.8],
    target: [0.4, 1.7, 0.35],
  },
};

export default function CameraController({
  view = "overview",
}) {
  const { camera, controls } = useThree();

  useEffect(() => {
    const preset = CAMERA_PRESETS[view];

    if (!preset) return;

    const positionTween = gsap.to(camera.position, {
      x: preset.position[0],
      y: preset.position[1],
      z: preset.position[2],
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: () => {
        if (!controls) camera.lookAt(...preset.target);
      },
    });

    let targetTween;
    if (controls) {
      targetTween = gsap.to(controls.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: () => controls.update(),
      });
    } else {
      camera.lookAt(...preset.target);
    }

    return () => {
      positionTween.kill();
      targetTween?.kill();
    };
  }, [view, camera, controls]);

  return null;
}
