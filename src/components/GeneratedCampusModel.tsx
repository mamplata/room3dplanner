import type { ThreeEvent } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Object3D } from "three";

type GeneratedCampusModelProps = {
  onSelectBuilding: (id: string) => void;
};

function findBuildingId(object: Object3D | null) {
  let current = object;

  while (current) {
    if (typeof current.userData.buildingId === "string") {
      return current.userData.buildingId;
    }
    if (current.parent?.name === "Campus" && current.name.startsWith("building-")) {
      return current.name.slice("building-".length);
    }
    current = current.parent;
  }

  return null;
}

export function GeneratedCampusModel({ onSelectBuilding }: GeneratedCampusModelProps) {
  const { scene } = useGLTF("/models/campus.glb");

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    const buildingId = findBuildingId(event.object);
    if (buildingId) onSelectBuilding(buildingId);
  }

  return <primitive object={scene} onClick={handleClick} />;
}

useGLTF.preload("/models/campus.glb");

export default GeneratedCampusModel;
