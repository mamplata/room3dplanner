import { OrbitControls } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useState } from "react";
import type { Floor, Space } from "../types";

type BuildingSceneProps = {
  floors: Floor[];
  view: "building" | "floor";
  activeFloorId: string;
  selectedSpaceId: string | null;
  onSelectSpace: (spaceId: string) => void;
  onSelectFloor: (floorId: string) => void;
};

const FLOOR_HEIGHT = 0.25;
const FLOOR_GAP = 0.35;

function SpaceMesh({
  space,
  floorY,
  selected,
  onSelect,
}: {
  space: Space;
  floorY: number;
  selected: boolean;
  onSelect: (spaceId: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { width, height, depth } = space.size;
  const { x, y, z } = space.position;

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(space.id);
  };

  return (
    <mesh
      position={[x, floorY + y, z]}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial
        color={selected ? "#f59e0b" : hovered ? "#38bdf8" : space.color}
        opacity={selected || hovered ? 1 : 0.82}
        transparent
      />
    </mesh>
  );
}

function FloorMesh({
  floor,
  floorY,
  selectedSpaceId,
  onSelectFloor,
  onSelectSpace,
}: {
  floor: Floor;
  floorY: number;
  selectedSpaceId: string | null;
  onSelectFloor: (floorId: string) => void;
  onSelectSpace: (spaceId: string) => void;
}) {
  return (
    <group
      onClick={() => onSelectFloor(floor.id)}
      userData={{ floorId: floor.id }}
    >
      <mesh position={[0, floorY - FLOOR_HEIGHT / 2, 0]}>
        <boxGeometry args={[10, FLOOR_HEIGHT, 8]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.35} />
      </mesh>
      {floor.spaces.map((space) => (
        <SpaceMesh
          key={space.id}
          space={space}
          floorY={floorY}
          selected={space.id === selectedSpaceId}
          onSelect={onSelectSpace}
        />
      ))}
    </group>
  );
}

export function BuildingScene({
  floors,
  view,
  activeFloorId,
  selectedSpaceId,
  onSelectSpace,
  onSelectFloor,
}: BuildingSceneProps) {
  const showAllFloors = view === "building";
  const visibleFloors = showAllFloors
    ? floors
    : floors.filter((floor) => floor.id === activeFloorId);

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[8, 12, 8]} intensity={1.5} />
      <group position={[0, -0.5, 0]}>
        {visibleFloors.map((floor) => {
          const floorIndex = floors.indexOf(floor);
          const floorY = showAllFloors
            ? floor.elevation || floorIndex * (FLOOR_HEIGHT + FLOOR_GAP)
            : 0;

          return (
            <FloorMesh
              key={floor.id}
              floor={floor}
              floorY={floorY}
              selectedSpaceId={selectedSpaceId}
              onSelectFloor={onSelectFloor}
              onSelectSpace={onSelectSpace}
            />
          );
        })}
      </group>
      <OrbitControls makeDefault enableDamping />
    </>
  );
}

export default BuildingScene;
