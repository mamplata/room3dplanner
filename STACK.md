# Recommended Stack

## Decision

Build the first version as a web application using **TypeScript, React, Vite, and Three.js**.

This stack fits the project because the planner needs an interactive browser UI, a clickable 3D building, floor selection, and room details without requiring a mobile app or backend for the first milestone.

## Core Stack

| Concern | Choice | Purpose |
| --- | --- | --- |
| Language | TypeScript | Safer building, floor, and room data |
| UI | React | Floor selector, room details, and application layout |
| Build tool | Vite | Fast development and simple production builds |
| 3D engine | Three.js | Building, floors, rooms, lighting, and camera |
| React 3D integration | React Three Fiber | Use Three.js through React components |
| 3D helpers | Drei | Orbit controls, model loading, and common helpers |
| Styling | Plain CSS | Keep the MVP small and dependency-free |
| Data | Local TypeScript or JSON files | Store the sample building without a backend |
| 3D model format | `.glb` or `.gltf` | Load building models efficiently in the browser |
| 3D authoring | Blender | Create or edit the sample school model |

## Initial Dependencies

```bash
npm create vite@latest room-planner -- --template react-ts
cd room-planner
npm install three @react-three/fiber @react-three/drei
```

## Application Shape

```text
src/
├── components/       Shared UI components
├── data/             Sample building and floor data
├── features/
│   ├── building/     Building view and model loading
│   ├── floors/       Floor selector and floor layout
│   └── spaces/       Room selection and details
├── scene/            Three.js scene components
├── types/            Building, floor, and room types
├── App.tsx           Main application flow
└── main.tsx         Application entry point
```

## MVP Architecture

```text
Building data
      ↓
React application state
      ↓
Building view → Floor selector → Floor layout → Room details
      ↓
Three.js / React Three Fiber scene
```

Use React state first for the selected building, floor, and room. Add a state library only if the application becomes difficult to manage with local state.

## Data Approach

Start with a local file such as `src/data/school.ts`:

```ts
type Space = {
  id: string;
  name: string;
  type: string;
  description: string;
  position: [number, number, number];
  size: [number, number, number];
};

type Floor = {
  id: string;
  name: string;
  level: number;
  spaces: Space[];
};

type Building = {
  id: string;
  name: string;
  floors: Floor[];
};
```

This makes the sample building editable without changing the rendering code.

## 3D Approach

1. Start with simple box meshes for rooms and floors.
2. Add camera rotation, pan, zoom, and room selection.
3. Add a real `.glb` school model after the interaction flow works.
4. Keep room metadata separate from the model so rooms remain searchable and selectable.

## Testing

- Use **Vitest** for building-data and floor-selection logic when that logic becomes non-trivial.
- Use **React Testing Library** for selectors and room-detail behavior.
- Add **Playwright** later for the main user flow: open building → select floor → select room.

Do not add testing dependencies until the corresponding application code exists.

## Deployment

Deploy the first static build to **Vercel** or **Netlify**. No server is required while the building data is local.

Add a backend only when the project needs saved buildings, user accounts, collaborative editing, or room availability that changes over time. At that point, use a PostgreSQL-backed service such as Supabase rather than building a custom API first.

## Deliberately Not in the MVP

- Native mobile application.
- Custom backend and database.
- User authentication.
- Real-time collaboration.
- Full building-layout editor.
- Advanced physics, BIM, or engineering calculations.

These can be added later without changing the initial frontend foundation.
