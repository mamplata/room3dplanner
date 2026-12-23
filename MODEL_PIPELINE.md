# 3D Model Pipeline

## The Honest Workflow

Image generation is useful for visual direction, but it does not create a reliable interactive 3D model for this planner.

1. Use image generation to create a 2D concept reference for the building's shape, colors, landscaping, and overall style.
2. Build the actual low-poly model with the code generator in `scripts/generate-campus-glb.mjs` or in Blender when visual editing is needed.
3. Give important objects stable names in the authoring tool.
4. Export the model as `.glb`.
5. Load the `.glb` in the application with Three.js `GLTFLoader`, or React Three Fiber's `useGLTF`.
6. Use the stable object names to select buildings, floors, rooms, and other interactive areas.

An image can be used as a reference image or background, but it cannot provide dependable depth, object boundaries, camera movement, or room selection by itself.

## Recommended Pipeline for This Repository

```text
Image generation
  ↓ 2D concept reference
Code generator or Blender
  ↓ low-poly interactive campus/building model
Stable node names and metadata
  ↓
Export public/models/campus.glb
  ↓
React Three Fiber + useGLTF
  ↓
Clickable building, floor, and room navigation
```

The current MVP generates the campus model from code:

```bash
npm run generate:model
```

That command writes `public/models/campus.glb`. The generator keeps building and floor names stable so the application can select them without depending on mesh indexes.

For the first real asset:

- Create one stylized sample school building before modeling the whole campus.
- Keep geometry low-poly and use simple materials so the model loads quickly.
- Separate the building, floors, rooms, roof, paths, trees, and other selectable objects.
- Export one `.glb` file with embedded materials and textures where practical.
- Test the exported file in the app before adding more decorative detail.
- Keep room information in the repository's TypeScript data model; use model nodes for visual selection targets.

Example stable node names:

```text
Campus
├── Building_Main
│   ├── Floor_01
│   │   ├── Room_101
│   │   ├── Room_102
│   │   └── Hallway_01
│   ├── Floor_02
│   │   ├── Room_201
│   │   └── Laboratory_201
│   └── Roof
├── Paths
└── Landscaping
```

Do not rename these nodes casually after the application starts depending on them. If a name changes, model selection and metadata mapping can stop working.

## Loading the Asset

React Three Fiber is the recommended integration for this repo:

```tsx
import { useGLTF } from "@react-three/drei";

export function CampusModel() {
  const { scene } = useGLTF("/models/campus.glb");

  return <primitive object={scene} />;
}

useGLTF.preload("/models/campus.glb");
```

The equivalent Three.js approach uses `GLTFLoader`. Either approach can traverse the loaded scene and find nodes by their stable names. Selection should remain tied to those names, not to fragile mesh array indexes.

## Visual-Style Checklist

Use the provided reference as the target for a stylized campus asset:

- Isometric, three-quarter camera-friendly proportions.
- Low-poly geometry with clean, simplified silhouettes.
- Bold color blocks: warm orange upper walls, dark plum lower walls, bright green landscaping, and a dark roof or ground backdrop.
- White architectural trim around roof edges, floor bands, windows, and the site boundary.
- Flat or lightly shaded materials with soft shadows; avoid photorealistic textures.
- Clear, readable windows, doors, roof equipment, paths, trees, bins, and service details.
- A simple rectangular site platform that separates the model from the background.
- Enough contrast that a selected building can be highlighted without hiding its original colors.
- Detail the main building first; add vehicles and small props only if they remain readable at the normal camera distance.

## Asset Rules for Interaction

- Buildings must have a selectable root node such as `Building_Main`.
- Floors must have separate parent nodes such as `Floor_01` and `Floor_02`.
- Rooms that users can select must have unique names such as `Room_101`.
- Decorative meshes should not intercept clicks intended for their parent building unless they are intentionally interactive.
- Keep names ASCII, unique, and stable across exports.
- Validate the final `.glb` by opening it in a model viewer and by selecting its nodes in the application.

## Scope

The MVP needs one dependable low-poly `.glb` asset and stable selection names. It does not need generated textures, photorealism, BIM data, a procedural modeling system, or an AI-generated 3D mesh pipeline yet.
