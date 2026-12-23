import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((result) => {
      this.result = result;
      this.onloadend?.();
    });
  }
};

const buildings = [
  { id: "main-academic", position: [0, 1.5, -2], size: [12, 3, 7], floors: 3, color: "#e35a45", accent: "#f4b24f" },
  { id: "administration", position: [-10.4, 1, -2], size: [7, 2, 6], floors: 2, color: "#8e687f", accent: "#8bc0d1" },
  { id: "library", position: [10.35, 1, -2], size: [7, 2, 6], floors: 2, color: "#d08b32", accent: "#f4d27c" },
  { id: "science-center", position: [-8.8, 1, 9], size: [8, 2, 6], floors: 2, color: "#55a878", accent: "#f2e4ae" },
  { id: "sports-hall", position: [9.8, 1.9, 6.5], size: [9.2, 3.8, 8], floors: 1, color: "#df8b43", accent: "#f6c866" },
];

const palette = {
  trim: "#f5f0e8",
  glass: "#75b7d4",
  frame: "#f4f1e9",
  door: "#284354",
  solar: "#173b62",
  metal: "#ddd8cc",
};

function material(color, options = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.78, ...options });
}

function box(parent, name, size, position, color, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, options));
  mesh.name = name;
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function windowUnit(parent, name, position, size, rotation = [0, 0, 0]) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  group.rotation.set(...rotation);
  box(group, `${name}-frame`, [size[0] + 0.12, size[1] + 0.12, 0.08], [0, 0, -0.025], palette.frame);
  box(group, `${name}-glass`, [size[0], size[1], 0.1], [0, 0, 0], palette.glass, { metalness: 0.15, roughness: 0.25 });
  box(group, `${name}-vertical`, [0.045, size[1], 0.025], [0, 0, 0.06], palette.frame);
  box(group, `${name}-horizontal`, [size[0], 0.045, 0.025], [0, 0, 0.065], palette.frame);
  parent.add(group);
}

function solarPanel(parent, name, position) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  box(group, `${name}-base`, [1.35, 0.06, 0.72], [0, 0, 0], palette.frame);
  box(group, `${name}-surface`, [1.16, 0.025, 0.58], [0, 0.045, 0], palette.solar, { metalness: 0.25, roughness: 0.28 });
  box(group, `${name}-vertical`, [0.025, 0.012, 0.58], [0, 0.06, 0], palette.frame);
  box(group, `${name}-horizontal`, [0.025, 0.012, 1.16], [0, 0.062, 0], palette.frame).rotation.z = Math.PI / 2;
  parent.add(group);
}

function hvacUnit(parent, name, position) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  box(group, `${name}-body`, [0.72, 0.3, 0.48], [0, 0, 0], palette.metal);
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.035, 12), material("#727b80", { roughness: 0.6 }));
  fan.name = `${name}-fan`;
  fan.position.set(0, 0.16, 0);
  group.add(fan);
  parent.add(group);
}

function flatCircle(parent, name, radius, position, color) {
  const circle = new THREE.Mesh(new THREE.RingGeometry(radius - 0.025, radius, 32), material(color));
  circle.name = name;
  circle.rotation.x = Math.PI / 2;
  circle.position.set(...position);
  parent.add(circle);
}

function addEntrance(root, name, width, depth, height, zDirection) {
  const entrance = new THREE.Group();
  entrance.name = `${root.name}-${name}`;
  entrance.position.set(0, -height / 2, zDirection * (depth / 2 + 0.3));
  entrance.rotation.y = zDirection < 0 ? 0 : Math.PI;
  box(entrance, `${entrance.name}-canopy`, [1.45, 0.12, 0.85], [0, 0.72, 0.25], palette.trim);
  box(entrance, `${entrance.name}-glass`, [1.22, 0.06, 0.62], [0, 0.7, 0.22], "#5c7c91", { roughness: 0.3, metalness: 0.15 });
  box(entrance, `${entrance.name}-door`, [0.92, 0.7, 0.1], [0, 0.35, 0.02], palette.door, { roughness: 0.35 });
  box(entrance, `${entrance.name}-step`, [1.55, 0.12, 0.75], [0, -0.04, 0.35], palette.trim);
  root.add(entrance);
}

function addSportsField(parent, name, position, width, depth) {
  const field = new THREE.Group();
  field.name = name;
  field.position.set(...position);
  parent.add(field);

  box(field, `${name}-surface`, [width, 0.06, depth], [0, 0, 0], "#3f9b5b", { roughness: 1 });
  const lineColor = "#f5f2df";
  box(field, `${name}-line-top`, [width - 0.35, 0.025, 0.06], [0, 0.045, -depth / 2 + 0.2], lineColor);
  box(field, `${name}-line-bottom`, [width - 0.35, 0.025, 0.06], [0, 0.045, depth / 2 - 0.2], lineColor);
  box(field, `${name}-line-left`, [0.06, 0.025, depth - 0.35], [-width / 2 + 0.2, 0.045, 0], lineColor);
  box(field, `${name}-line-right`, [0.06, 0.025, depth - 0.35], [width / 2 - 0.2, 0.045, 0], lineColor);
  box(field, `${name}-center-line`, [0.045, 0.025, depth - 0.35], [0, 0.045, 0], lineColor);
  flatCircle(field, `${name}-center-circle`, 1.1, [0, 0.05, 0], lineColor);
  box(field, `${name}-box-left`, [2.1, 0.025, 0.06], [-width / 2 + 1.25, 0.045, 0], lineColor);
  box(field, `${name}-box-right`, [2.1, 0.025, 0.06], [width / 2 - 1.25, 0.045, 0], lineColor);

  const trackColor = "#d86d58";
  const trackThickness = 0.42;
  const trackMargin = 0.72;
  const trackX = width / 2 + trackMargin - trackThickness / 2;
  const trackZ = depth / 2 + trackMargin - trackThickness / 2;
  box(field, `${name}-track-top`, [width + trackMargin * 2, 0.04, trackThickness], [0, -0.01, -trackZ], trackColor);
  box(field, `${name}-track-bottom`, [width + trackMargin * 2, 0.04, trackThickness], [0, -0.01, trackZ], trackColor);
  box(field, `${name}-track-left`, [trackThickness, 0.04, depth + trackMargin * 2], [-trackX, -0.01, 0], trackColor);
  box(field, `${name}-track-right`, [trackThickness, 0.04, depth + trackMargin * 2], [trackX, -0.01, 0], trackColor);
}

function addParkingLot(parent, name, position, width, depth) {
  const lot = new THREE.Group();
  lot.name = name;
  lot.position.set(...position);
  parent.add(lot);
  box(lot, `${name}-surface`, [width, 0.04, depth], [0, 0, 0], "#46515a", { roughness: 1 });

  for (let x = -width / 2 + 0.8; x < width / 2; x += 1.5) {
    box(lot, `${name}-bay-${x}`, [0.035, 0.025, depth - 0.35], [x, 0.04, 0], "#e9e2cf");
  }
  box(lot, `${name}-edge`, [width - 0.3, 0.025, 0.04], [0, 0.04, -depth / 2 + 0.2], "#e9e2cf");
  box(lot, `${name}-edge-back`, [width - 0.3, 0.025, 0.04], [0, 0.04, depth / 2 - 0.2], "#e9e2cf");

  for (const x of [-width * 0.28, 0, width * 0.28]) {
    const car = new THREE.Group();
    car.name = `${name}-car-${x}`;
    car.position.set(x, 0.18, 0);
    box(car, "body", [0.72, 0.2, 1.35], [0, 0, 0], x < 0 ? "#f0a24d" : "#e9e8df");
    box(car, "cabin", [0.54, 0.16, 0.58], [0, 0.17, 0], "#75a9bd");
    for (const wheelOffset of [-0.38, 0.38]) {
      for (const axleOffset of [-0.42, 0.42]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 8), material("#20252a"));
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wheelOffset, -0.08, axleOffset);
        car.add(wheel);
      }
    }
    lot.add(car);
  }
}

function addStreetLight(parent, name, position) {
  const light = new THREE.Group();
  light.name = name;
  light.position.set(...position);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.8, 8), material("#59636a"));
  pole.position.y = 0.9;
  light.add(pole);
  box(light, `${name}-head`, [0.28, 0.08, 0.16], [0, 1.82, 0], "#f5e6aa", { emissive: "#f5c95d", emissiveIntensity: 0.25 });
  parent.add(light);
}

function addBench(parent, name, position, rotation = 0) {
  const bench = new THREE.Group();
  bench.name = name;
  bench.position.set(...position);
  bench.rotation.y = rotation;
  box(bench, `${name}-seat`, [1.25, 0.1, 0.28], [0, 0.35, 0], "#b87445");
  box(bench, `${name}-leg-a`, [0.08, 0.35, 0.08], [-0.45, 0.16, 0], "#59636a");
  box(bench, `${name}-leg-b`, [0.08, 0.35, 0.08], [0.45, 0.16, 0], "#59636a");
  parent.add(bench);
}

function addFlag(parent, name, position) {
  const flag = new THREE.Group();
  flag.name = name;
  flag.position.set(...position);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 2.2, 8), material("#68737a"));
  pole.position.y = 1.1;
  flag.add(pole);
  box(flag, `${name}-cloth`, [0.72, 0.34, 0.025], [0.34, 1.75, 0], "#e35a45");
  box(flag, `${name}-stripe`, [0.72, 0.07, 0.03], [0.34, 1.75, 0.02], "#f4b24f");
  parent.add(flag);
}

function addConifer(parent, name, position, scale = 1) {
  const tree = new THREE.Group();
  tree.name = name;
  tree.position.set(...position);
  tree.scale.setScalar(scale);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.9, 8), material("#725034"));
  trunk.position.y = 0.45;
  tree.add(trunk);
  const canopyLayers = [
    [0, 1.02, 0, 0.68, "#376f4c"],
    [-0.32, 1.43, 0.02, 0.5, "#4f9658"],
    [0.32, 1.48, -0.02, 0.48, "#5da764"],
    [0, 1.82, 0, 0.36, "#79b963"],
  ];
  for (const [x, y, z, radius, color] of canopyLayers) {
    const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 1), material(color, { roughness: 1 }));
    canopy.position.set(x, y, z);
    canopy.scale.y = 0.86;
    tree.add(canopy);
  }
  parent.add(tree);
}

function addGlassBay(parent, name, position, size, rotation = [0, 0, 0]) {
  const bay = new THREE.Group();
  bay.name = name;
  bay.position.set(...position);
  bay.rotation.set(...rotation);
  parent.add(bay);
  box(bay, `${name}-glass`, size, [0, 0, 0], palette.glass, { metalness: 0.2, roughness: 0.2 });
  box(bay, `${name}-top`, [size[0] + 0.18, 0.12, size[2] + 0.18], [0, size[1] / 2, 0], palette.trim);
  box(bay, `${name}-left`, [0.12, size[1], size[2] + 0.08], [-size[0] / 2, 0, 0], palette.frame);
  box(bay, `${name}-right`, [0.12, size[1], size[2] + 0.08], [size[0] / 2, 0, 0], palette.frame);
  box(bay, `${name}-middle`, [0.08, size[1], size[2] + 0.08], [0, 0, 0], palette.frame);
}

function addSkylight(parent, name, position, width, depth) {
  const skylight = new THREE.Group();
  skylight.name = name;
  skylight.position.set(...position);
  parent.add(skylight);
  box(skylight, `${name}-frame`, [width, 0.08, depth], [0, 0, 0], palette.frame);
  box(skylight, `${name}-glass`, [width - 0.18, 0.035, depth - 0.18], [0, 0.06, 0], palette.solar, { metalness: 0.2, roughness: 0.25 });
  box(skylight, `${name}-bar`, [0.05, 0.08, depth - 0.12], [0, 0.08, 0], palette.frame);
}

function addBuildingSignature(root, definition, width, height, depth) {
  const roofY = height / 2;
  const visibleZ = depth / 2 + 0.08;
  const visibleX = width / 2 + 0.08;

  box(root, `${root.name}-accent-back`, [width - 0.35, 0.12, 0.08], [0, height * 0.08, visibleZ], definition.accent);
  box(root, `${root.name}-accent-right`, [0.08, 0.12, depth - 0.35], [visibleX, height * 0.08, 0], definition.accent);
  box(root, `${root.name}-roof-accent-back`, [width - 0.35, 0.1, 0.08], [0, roofY + 0.09, visibleZ], definition.accent);
  addSkylight(root, `${root.name}-skylight-a`, [-width * 0.22, roofY + 0.12, -depth * 0.08], 1.3, 0.7);
  addSkylight(root, `${root.name}-skylight-b`, [width * 0.22, roofY + 0.12, depth * 0.12], 1.3, 0.7);

  if (definition.id === "main-academic") {
    addGlassBay(root, `${root.name}-atrium`, [0, -0.05, visibleZ + 0.08], [3.1, 2.45, 0.14]);
    box(root, `${root.name}-atrium-canopy`, [3.8, 0.14, 1.05], [0, 1.18, visibleZ + 0.42], definition.accent);
    box(root, `${root.name}-atrium-tower`, [0.22, 3.0, 0.22], [-1.45, 0.25, visibleZ + 0.12], palette.trim);
    box(root, `${root.name}-atrium-tower-right`, [0.22, 3.0, 0.22], [1.45, 0.25, visibleZ + 0.12], palette.trim);
  }

  if (definition.id === "administration") {
    box(root, `${root.name}-entry-canopy`, [3.8, 0.14, 1.15], [0, -0.25, visibleZ + 0.45], definition.accent);
    box(root, `${root.name}-entry-sign`, [1.55, 1.2, 0.12], [0, 0.45, visibleZ + 0.12], palette.door);
    addGlassBay(root, `${root.name}-corner-bay`, [visibleX + 0.08, -0.05, 0.3], [2.1, 1.65, 0.14], [0, Math.PI / 2, 0]);
  }

  if (definition.id === "library") {
    addGlassBay(root, `${root.name}-reading-bay`, [visibleX + 0.08, -0.05, 0], [2.4, 1.7, 0.14], [0, Math.PI / 2, 0]);
    box(root, `${root.name}-reading-canopy`, [0.7, 0.12, 4.0], [visibleX + 0.25, 0.92, 0], definition.accent);
    box(root, `${root.name}-roof-monitor`, [2.8, 0.65, 1.25], [0, roofY + 0.42, 0], palette.trim);
    box(root, `${root.name}-roof-monitor-glass`, [2.35, 0.28, 1.28], [0, roofY + 0.58, 0], palette.glass, { metalness: 0.2, roughness: 0.2 });
  }

  if (definition.id === "science-center") {
    addGlassBay(root, `${root.name}-lab-bay`, [0, -0.05, visibleZ + 0.08], [2.8, 1.7, 0.14]);
    for (const x of [-1.45, -0.72, 0, 0.72, 1.45]) {
      box(root, `${root.name}-lab-fin-${x}`, [0.08, 1.85, 0.12], [x, -0.05, visibleZ + 0.16], definition.accent);
    }
    box(root, `${root.name}-greenhouse-roof`, [3.5, 0.12, 1.2], [0, 0.95, visibleZ + 0.3], palette.trim);
    box(root, `${root.name}-greenhouse-glass`, [3.15, 0.05, 0.9], [0, 1.04, visibleZ + 0.3], palette.glass, { metalness: 0.2, roughness: 0.2 });
  }

  if (definition.id === "sports-hall") {
    const frontZ = -depth / 2 - 0.08;
    box(root, `${root.name}-entry-canopy`, [4.8, 0.16, 1.4], [0, -0.72, -depth / 2 - 0.55], definition.accent);
    addGlassBay(root, `${root.name}-lobby`, [0, -0.25, frontZ], [4.0, 2.2, 0.14]);
    box(root, `${root.name}-roof-spine`, [2.2, 0.55, depth - 0.7], [0, roofY + 0.4, 0], palette.trim);
    box(root, `${root.name}-roof-spine-glass`, [1.7, 0.24, depth - 1.0], [0, roofY + 0.68, 0], palette.glass, { metalness: 0.2, roughness: 0.2 });
  }
}

function createBuilding(definition) {
  const [width, height, depth] = definition.size;
  const floorCount = Math.max(1, definition.floors);
  const floorHeight = height / floorCount;
  const root = new THREE.Group();
  root.name = `building-${definition.id}`;
  root.position.set(...definition.position);
  root.userData = { buildingId: definition.id };

  box(root, `${root.name}-base`, [width + 0.5, 0.24, depth + 0.5], [0, -height / 2 - 0.18, 0], palette.trim);

  for (let floorIndex = 0; floorIndex < floorCount; floorIndex += 1) {
    const floor = new THREE.Group();
    const floorNumber = floorIndex + 1;
    const floorName = `${root.name}-floor-${floorNumber}`;
    floor.name = floorName;
    floor.userData = { buildingId: definition.id, floorId: `${definition.id}-floor-${floorNumber}` };
    floor.position.y = -height / 2 + floorHeight * (floorIndex + 0.5);
    root.add(floor);

    box(floor, `${floorName}-body`, [width, floorHeight - 0.1, depth], [0, 0, 0], floorIndex === 0 ? "#51344d" : definition.color);
    box(floor, `${floorName}-trim`, [width + 0.18, 0.1, depth + 0.18], [0, floorHeight / 2 - 0.05, 0], palette.trim);
    box(floor, `${floorName}-accent-back`, [width - 0.35, 0.12, 0.08], [0, -floorHeight * 0.3, depth / 2 + 0.06], definition.accent);
    box(floor, `${floorName}-accent-right`, [0.08, 0.12, depth - 0.35], [width / 2 + 0.06, -floorHeight * 0.3, 0], definition.accent);

    const windowWidth = Math.min(0.95, Math.max(0.55, width / 7));
    const windowHeight = Math.min(0.7, Math.max(0.48, floorHeight * 0.46));
    const spacing = width / 5;
    for (const [index, offset] of [-1.5, -0.5, 0.5, 1.5].entries()) {
      windowUnit(floor, `${floorName}-window-front-${index}`, [offset * spacing, 0, -depth / 2 - 0.055], [windowWidth, windowHeight]);
      windowUnit(floor, `${floorName}-window-back-${index}`, [offset * spacing, 0, depth / 2 + 0.055], [windowWidth, windowHeight], [0, Math.PI, 0]);
    }
    windowUnit(floor, `${floorName}-window-side-a`, [-width / 2 - 0.055, 0, -depth * 0.2], [windowWidth, windowHeight], [0, Math.PI / 2, 0]);
    windowUnit(floor, `${floorName}-window-side-b`, [-width / 2 - 0.055, 0, depth * 0.2], [windowWidth, windowHeight], [0, Math.PI / 2, 0]);
    windowUnit(floor, `${floorName}-window-right-a`, [width / 2 + 0.055, 0, -depth * 0.2], [windowWidth, windowHeight], [0, -Math.PI / 2, 0]);
    windowUnit(floor, `${floorName}-window-right-b`, [width / 2 + 0.055, 0, depth * 0.2], [windowWidth, windowHeight], [0, -Math.PI / 2, 0]);
  }

  const front = -depth / 2;
  addEntrance(root, "entrance-front", width, depth, height, -1);
  addEntrance(root, "entrance-back", width, depth, height, 1);

  box(root, `${root.name}-roof`, [width, 0.12, depth], [0, height / 2 + 0.03, 0], palette.trim);
  const parapetHeight = 0.22;
  const parapetY = height / 2 + 0.18;
  box(root, `${root.name}-parapet-front`, [width, parapetHeight, 0.16], [0, parapetY, -depth / 2], palette.trim);
  box(root, `${root.name}-parapet-back`, [width, parapetHeight, 0.16], [0, parapetY, depth / 2], palette.trim);
  box(root, `${root.name}-parapet-left`, [0.16, parapetHeight, depth], [-width / 2, parapetY, 0], palette.trim);
  box(root, `${root.name}-parapet-right`, [0.16, parapetHeight, depth], [width / 2, parapetY, 0], palette.trim);
  solarPanel(root, `${root.name}-solar-a`, [-width * 0.2, height / 2 + 0.28, -depth * 0.13]);
  solarPanel(root, `${root.name}-solar-b`, [width * 0.2, height / 2 + 0.28, depth * 0.13]);
  hvacUnit(root, `${root.name}-hvac-a`, [width * 0.28, height / 2 + 0.2, depth * 0.28]);
  hvacUnit(root, `${root.name}-hvac-b`, [width * 0.08, height / 2 + 0.2, depth * 0.28]);
  addBuildingSignature(root, definition, width, height, depth);
  return root;
}

const campus = new THREE.Scene();
campus.name = "Campus";

box(campus, "site-ground", [34, 0.1, 30], [0, -0.12, 0], "#78b85a", { roughness: 1 });
box(campus, "site-border", [35, 0.16, 31], [0, -0.2, 0], "#f3ead7");

const roads = new THREE.Group();
roads.name = "roads";
campus.add(roads);
box(roads, "road-north", [34, 0.05, 1.6], [0, -0.04, -14], "#46515a", { roughness: 1 });
box(roads, "road-south", [34, 0.05, 1.6], [0, -0.04, 14], "#46515a", { roughness: 1 });
box(roads, "road-west", [1.6, 0.05, 26], [-16.2, -0.04, 0], "#46515a", { roughness: 1 });
box(roads, "road-east", [1.6, 0.05, 26], [16.2, -0.04, 0], "#46515a", { roughness: 1 });
box(roads, "sidewalk-north", [34, 0.035, 0.45], [0, 0.01, -12.9], "#ded7c5");
box(roads, "sidewalk-south", [34, 0.035, 0.45], [0, 0.01, 12.9], "#ded7c5");
box(roads, "sidewalk-west", [0.45, 0.035, 26], [-14.9, 0.01, 0], "#ded7c5");
box(roads, "sidewalk-east", [0.45, 0.035, 26], [14.9, 0.01, 0], "#ded7c5");
for (const offset of [-14, -11, -8, -5, -2, 1, 4, 7, 10, 13]) {
  box(roads, `road-north-mark-${offset}`, [1.2, 0.02, 0.05], [offset, 0, -14], "#d8cda9");
  box(roads, `road-south-mark-${offset}`, [1.2, 0.02, 0.05], [offset, 0, 14], "#d8cda9");
  box(roads, `road-west-mark-${offset}`, [0.05, 0.02, 1.2], [-16.2, 0, offset], "#d8cda9");
  box(roads, `road-east-mark-${offset}`, [0.05, 0.02, 1.2], [16.2, 0, offset], "#d8cda9");
}

const pathways = new THREE.Group();
pathways.name = "walkways";
campus.add(pathways);
box(pathways, "walkway-entry", [2.1, 0.04, 1.8], [0, -0.02, -6.1], "#d8d1bd");
box(pathways, "walkway-cross", [27, 0.04, 0.8], [0, -0.02, 3.1], "#d8d1bd");
box(pathways, "walkway-administration", [1.4, 0.04, 1.2], [-10, -0.02, 2.1], "#d8d1bd");
box(pathways, "walkway-library", [1.4, 0.04, 1.2], [10, -0.02, 2.1], "#d8d1bd");
box(pathways, "walkway-science", [1.4, 0.04, 2.5], [-8, -0.02, 4.25], "#d8d1bd");
box(pathways, "walkway-sports", [1.4, 0.04, 0.4], [9.8, -0.02, 2.65], "#d8d1bd");

const sharedSpaces = new THREE.Group();
sharedSpaces.name = "shared-spaces";
campus.add(sharedSpaces);
box(sharedSpaces, "entry-plaza", [8, 0.06, 3.2], [0, 0.02, -7.3], "#e8dfca");
box(sharedSpaces, "entry-plaza-inlay", [4.8, 0.025, 0.08], [0, 0.06, -7.3], "#d37d55");
addBench(sharedSpaces, "bench-left", [-2.1, 0.04, -7.3], Math.PI / 2);
addBench(sharedSpaces, "bench-right", [2.1, 0.04, -7.3], -Math.PI / 2);
addFlag(sharedSpaces, "campus-flag", [0, 0.04, -8.35]);
addSportsField(sharedSpaces, "sports-field", [-0.25, 0.04, 7.3], 7, 5.6);
addParkingLot(sharedSpaces, "parking-west", [-12.3, 0.03, -10.7], 4.6, 3.3);
addParkingLot(sharedSpaces, "parking-east", [12.3, 0.03, -10.7], 4.6, 3.3);

const landscaping = new THREE.Group();
landscaping.name = "landscaping";
campus.add(landscaping);
[
  [-7.3, 0, -8.8], [7.3, 0, -8.8],
  [-5.25, 0, -9.45], [5.25, 0, -9.45],
  [-5.25, 0, -11.3], [5.25, 0, -11.3],
].forEach((position, index) => addConifer(landscaping, `tree-${String(index + 1).padStart(2, "0")}`, position, [0.95, 0.95, 0.82, 0.82, 0.9, 0.9][index]));

const streetFurniture = new THREE.Group();
streetFurniture.name = "street-furniture";
campus.add(streetFurniture);
[
  [-5, 0, -11.7], [5, 0, -11.7], [-5, 0, 11.7], [5, 0, 11.7],
].forEach((position, index) => addStreetLight(streetFurniture, `street-light-${index + 1}`, position));

for (const definition of buildings) campus.add(createBuilding(definition));

const result = await new GLTFExporter().parseAsync(campus, { binary: true, trs: true });
const outputPath = resolve("public/models/campus.glb");
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, Buffer.from(result));

const header = new DataView(result).getUint32(0, true);
if (header !== 0x46546c67) throw new Error("Generated file is not a valid GLB");
console.log(`Generated ${outputPath} (${result.byteLength} bytes)`);
