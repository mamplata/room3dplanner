import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CampusScene } from "./components/CampusScene";
import { sampleCampusBuildings, type CampusBuilding } from "./data/campus";

function App() {
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedBuilding = sampleCampusBuildings.find(
    (building) => building.id === selectedBuildingId,
  ) as CampusBuilding | undefined;

  useEffect(() => {
    if (!selectedBuilding) return;

    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedBuildingId(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedBuilding]);

  return (
    <main className="app-shell">
      <Canvas
        className="map-canvas"
        camera={{ position: [26, 23, 30], fov: 42 }}
        dpr={[1, 2]}
        onPointerMissed={() => setSelectedBuildingId(null)}
        aria-label="Interactive 3D campus map"
      >
        <CampusScene
          onSelectBuilding={setSelectedBuildingId}
        />
      </Canvas>

      {selectedBuilding && (
        <aside className="info-popup" role="dialog" aria-label="Building information">
          <button
            className="popup-close"
            type="button"
            ref={closeButtonRef}
            aria-label="Close building information"
            onClick={() => setSelectedBuildingId(null)}
          >
            ×
          </button>
          <p className="popup-kicker">{selectedBuilding.type}</p>
          <h1 className="popup-title">{selectedBuilding.name}</h1>
          <div className="popup-meta">
            <span>{selectedBuilding.floors} floors</span>
            <span>Campus building</span>
          </div>
          <p className="popup-description">{selectedBuilding.description}</p>
          <div className="popup-grid" aria-hidden="true">
            <span className="popup-grid-line" />
            <span className="popup-grid-line" />
            <span className="popup-grid-line" />
          </div>
        </aside>
      )}
    </main>
  );
}

export default App;
