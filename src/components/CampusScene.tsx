import { useEffect } from "react";
import { OrbitControls } from "@react-three/drei";
import { GeneratedCampusModel } from "./GeneratedCampusModel";
import { useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";

type CampusSceneProps = {
  onSelectBuilding: (id: string) => void;
};

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const perspectiveCamera = camera as PerspectiveCamera;
    const isCompact = size.width < 700;

    if (isCompact) {
      perspectiveCamera.position.set(36, 44, 42);
    } else {
      perspectiveCamera.position.set(26, 23, 30);
    }
    perspectiveCamera.fov = isCompact ? 52 : 42;
    perspectiveCamera.updateProjectionMatrix();
  }, [camera, size.width]);

  return null;
}

export function CampusScene({
  onSelectBuilding,
}: CampusSceneProps) {
  return (
    <>
      <ResponsiveCamera />
      <color attach="background" args={["#dbe7ef"]} />
      <ambientLight intensity={1.6} />
      <directionalLight position={[8, 14, 10]} intensity={2} />

      <GeneratedCampusModel onSelectBuilding={onSelectBuilding} />

      <OrbitControls
        makeDefault
        enableDamping
        enablePan={false}
        minDistance={24}
        maxDistance={52}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.8, 0]}
      />
    </>
  );
}

export default CampusScene;
