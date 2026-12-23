import type { ThreeEvent } from "@react-three/fiber";
import { useMemo, useState } from "react";
import type { CampusBuilding } from "../data/campus";

type StylizedBuildingProps = {
  building: CampusBuilding;
  selected: boolean;
  onSelect: (id: string) => void;
};

type WindowProps = {
  position: [number, number, number];
  size: [number, number];
  rotation?: [number, number, number];
};

function Window({ position, size, rotation = [0, 0, 0] }: WindowProps) {
  const [width, height] = size;

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[width + 0.12, height + 0.12, 0.08]} />
        <meshStandardMaterial color="#f4f1e9" roughness={0.75} />
      </mesh>
      <mesh>
        <boxGeometry args={[width, height, 0.1]} />
        <meshStandardMaterial color="#75b7d4" metalness={0.15} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.045, height, 0.025]} />
        <meshStandardMaterial color="#f4f1e9" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0, 0.065]}>
        <boxGeometry args={[width, 0.045, 0.025]} />
        <meshStandardMaterial color="#f4f1e9" roughness={0.75} />
      </mesh>
    </group>
  );
}

function WallAc({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[0.42, 0.28, 0.16]} />
        <meshStandardMaterial color="#f2eee5" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.09]}>
        <boxGeometry args={[0.23, 0.12, 0.025]} />
        <meshStandardMaterial color="#4d5963" roughness={0.45} />
      </mesh>
      <mesh position={[0.29, -0.03, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.22, 8]} />
        <meshStandardMaterial color="#d88936" roughness={0.8} />
      </mesh>
    </group>
  );
}

function SolarPanel({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[1.35, 0.06, 0.72]} />
        <meshStandardMaterial color="#e9e8df" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.045, 0]}>
        <boxGeometry args={[1.16, 0.025, 0.58]} />
        <meshStandardMaterial color="#173b62" metalness={0.25} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.025, 0.012, 0.58]} />
        <meshStandardMaterial color="#d9e2e8" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.062, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.025, 0.012, 1.16]} />
        <meshStandardMaterial color="#d9e2e8" roughness={0.5} />
      </mesh>
    </group>
  );
}

function HvacUnit({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.72, 0.3, 0.48]} />
        <meshStandardMaterial color="#ddd8cc" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.035, 12]} />
        <meshStandardMaterial color="#727b80" roughness={0.6} />
      </mesh>
      <mesh position={[0.28, 0, 0.25]}>
        <boxGeometry args={[0.05, 0.16, 0.05]} />
        <meshStandardMaterial color="#c58d35" roughness={0.75} />
      </mesh>
    </group>
  );
}

function RoofParapet({ width, depth, y }: { width: number; depth: number; y: number }) {
  const wallHeight = 0.22;
  const thickness = 0.16;

  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, 0, -depth / 2]}>
        <boxGeometry args={[width, wallHeight, thickness]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0, depth / 2]}>
        <boxGeometry args={[width, wallHeight, thickness]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.75} />
      </mesh>
      <mesh position={[-width / 2, 0, 0]}>
        <boxGeometry args={[thickness, wallHeight, depth]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.75} />
      </mesh>
      <mesh position={[width / 2, 0, 0]}>
        <boxGeometry args={[thickness, wallHeight, depth]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.75} />
      </mesh>
    </group>
  );
}

function Entrance({ width, depth, bottom }: { width: number; depth: number; bottom: number }) {
  const front = -depth / 2;

  return (
    <group position={[0, bottom, front - 0.3]}>
      <mesh position={[0, 0.72, 0.25]}>
        <boxGeometry args={[1.45, 0.12, 0.85]} />
        <meshStandardMaterial color="#f4f0e8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.7, 0.22]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[1.22, 0.06, 0.62]} />
        <meshStandardMaterial color="#5c7c91" roughness={0.3} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.35, 0.02]}>
        <boxGeometry args={[0.92, 0.7, 0.1]} />
        <meshStandardMaterial color="#284354" roughness={0.35} />
      </mesh>
      <mesh position={[-0.25, 0.35, 0.08]}>
        <boxGeometry args={[0.045, 0.62, 0.025]} />
        <meshStandardMaterial color="#d9e7ea" roughness={0.5} />
      </mesh>
      <mesh position={[0.25, 0.35, 0.08]}>
        <boxGeometry args={[0.045, 0.62, 0.025]} />
        <meshStandardMaterial color="#d9e7ea" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.08, 0.2]}>
        <boxGeometry args={[1.25, 0.14, 0.58]} />
        <meshStandardMaterial color="#e9e4d9" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.04, 0.35]}>
        <boxGeometry args={[1.55, 0.12, 0.75]} />
        <meshStandardMaterial color="#f3eee5" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function StylizedBuilding({ building, selected, onSelect }: StylizedBuildingProps) {
  const [hovered, setHovered] = useState(false);
  const [width, rawHeight, depth] = building.size;
  const floorCount = Math.max(1, Math.min(3, building.floors));
  const height = Math.max(rawHeight, floorCount * 1.45);
  const floorHeight = height / floorCount;
  const bottom = -height / 2;
  const front = -depth / 2;
  const highlight = selected || hovered;
  const floorColors = useMemo(
    () => ["#51344d", building.color, "#e35a45"],
    [building.color],
  );
  const windowWidth = Math.min(0.72, Math.max(0.42, width / 8));
  const windowHeight = Math.min(0.62, Math.max(0.42, floorHeight * 0.42));
  const windowSpacing = width / 5;
  const windowY = bottom + floorHeight * 0.55;

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(building.id);
  }

  return (
    <group
      position={building.position}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      userData={{ buildingId: building.id, buildingName: building.name }}
    >
      <mesh position={[0, bottom - 0.18, 0]}>
        <boxGeometry args={[width + 0.5, 0.24, depth + 0.5]} />
        <meshStandardMaterial color="#f2eee7" roughness={0.85} />
      </mesh>

      {Array.from({ length: floorCount }, (_, floorIndex) => {
        const y = bottom + floorHeight * (floorIndex + 0.5);
        return (
          <group key={floorIndex}>
            <mesh position={[0, y, 0]}>
              <boxGeometry args={[width, floorHeight - 0.1, depth]} />
              <meshStandardMaterial
                color={floorColors[floorIndex]}
                emissive={highlight ? building.accentColor : "#000000"}
                emissiveIntensity={highlight ? 0.08 : 0}
                roughness={0.78}
              />
            </mesh>
            <mesh position={[0, bottom + floorHeight * (floorIndex + 1) - 0.05, 0]}>
              <boxGeometry args={[width + 0.18, 0.1, depth + 0.18]} />
              <meshStandardMaterial color="#f5f0e8" roughness={0.75} />
            </mesh>
            {[-1.5, -0.5, 0.5, 1.5].map((offset) => (
              <Window
                key={`front-${floorIndex}-${offset}`}
                position={[offset * windowSpacing, y, front - 0.055]}
                size={[windowWidth, windowHeight]}
                rotation={[0, 0, 0]}
              />
            ))}
            <Window
              position={[-width / 2 - 0.055, y, -depth * 0.2]}
              size={[windowWidth, windowHeight]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Window
              position={[-width / 2 - 0.055, y, depth * 0.2]}
              size={[windowWidth, windowHeight]}
              rotation={[0, Math.PI / 2, 0]}
            />
          </group>
        );
      })}

      <Entrance width={width} depth={depth} bottom={bottom} />
      <WallAc position={[width * 0.28, bottom + floorHeight * 0.5, front - 0.12]} />
      {floorCount > 1 && (
        <WallAc position={[-width * 0.28, bottom + floorHeight * 1.5, front - 0.12]} />
      )}

      <mesh position={[0, height / 2 + 0.03, 0]}>
        <boxGeometry args={[width, 0.12, depth]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.8} />
      </mesh>
      <RoofParapet width={width} depth={depth} y={height / 2 + 0.18} />
      <SolarPanel position={[-width * 0.2, height / 2 + 0.28, -depth * 0.13]} rotation={[-0.12, 0, 0]} />
      <SolarPanel position={[width * 0.2, height / 2 + 0.28, depth * 0.13]} rotation={[-0.12, 0, 0]} />
      <HvacUnit position={[width * 0.28, height / 2 + 0.2, depth * 0.28]} />
      <HvacUnit position={[width * 0.08, height / 2 + 0.2, depth * 0.28]} />

      {highlight && (
        <mesh>
          <boxGeometry args={[width + 0.28, height + 0.42, depth + 0.28]} />
          <meshBasicMaterial
            color={selected ? "#ffd166" : "#72d6ff"}
            transparent
            opacity={0.8}
            wireframe
          />
        </mesh>
      )}
    </group>
  );
}

export default StylizedBuilding;
