# Dynamic 3D School Building Planner

## Project Overview

This project will be a dynamic 3D campus planner for a sample school. Users will be able to navigate a full-screen campus model, click a building, and view its basic information.

The first version is intended as a clear visual prototype rather than a full building-management system.

## Main User Experience

1. Open the full-screen campus model.
2. Orbit, pan, and zoom around the campus.
3. Click a building to open a small information popup.
4. Close the popup or click another building.
5. Add floor and room navigation after the campus interaction is stable.

## MVP Scope

The minimum working version will include:

- One sample school campus.
- Several clickable 3D campus buildings.
- Full-screen map-first navigation.
- Orbit, pan, and zoom controls.
- A building information popup shown only after selection.
- Basic building information, such as name, type, number of floors, and description.

The current campus asset is generated from Three.js code and exported as `public/models/campus.glb`.

```bash
npm run generate:model
```

## Example Building Structure

```text
School Building
├── Ground Floor
│   ├── Lobby
│   ├── Principal's Office
│   ├── Classrooms
│   ├── Clinic
│   ├── Restrooms
│   └── Stairs
├── Second Floor
│   ├── Classrooms
│   ├── Science Laboratory
│   ├── Faculty Room
│   ├── Restrooms
│   └── Stairs
└── Third Floor
    ├── Classrooms
    ├── Computer Laboratory
    ├── Library
    ├── Restrooms
    └── Stairs
```

## Planned Features

### Campus View

- Render the campus as a 3D model.
- Allow users to rotate, pan, and zoom the view.
- Highlight a building when the user points to or selects it.
- Open a building information popup when it is clicked.

### Future Floor View

- List all available floors.
- Show the selected floor's layout.
- Highlight rooms when the user points to or selects them.
- Show room labels where they are readable.
- Provide a way to switch to another floor.

### Room Details

Each room can show:

- Room name.
- Room type.
- Floor.
- Short description.
- Optional capacity or other sample information.

## Basic Data Model

The building should be represented as data instead of hard-coded interaction logic so that more buildings, floors, and rooms can be added later.

```text
Building
├── id
├── name
├── description
└── floors[]

Floor
├── id
├── name
├── level
├── layout or model reference
└── spaces[]

Space
├── id
├── name
├── type
├── description
├── position or shape
└── optional capacity
```

## Interaction States

The application should support these main states:

- **Building view:** The full school building is visible.
- **Floor selection:** The user chooses which floor to inspect.
- **Floor layout:** The selected floor's rooms and spaces are visible.
- **Space selected:** A room or space is highlighted and its details are shown.

## Suggested Build Phases

### Phase 1: Project Foundation

- Set up the application structure.
- Create the sample school building data.
- Add basic navigation and layout.

### Phase 2: Building Visualization

- Add the 3D school building.
- Add camera controls such as rotate, pan, and zoom.
- Make the building clickable.

### Phase 3: Floors and Layouts

- Add multiple floors.
- Add the floor selector.
- Render the selected floor layout.
- Add rooms and other spaces to each floor.

### Phase 4: Selection and Details

- Make rooms clickable.
- Add highlighting for selected spaces.
- Show room information in a details panel.

### Phase 5: Usability and Testing

- Make labels and controls easy to understand.
- Test changing floors and selecting rooms.
- Check the layout on common screen sizes.
- Add loading and empty-state messages where needed.

## Initial Success Criteria

The MVP is complete when a user can:

- See the sample school building in 3D.
- Click the building.
- Select any available floor.
- See the rooms and other spaces on that floor.
- Select a room and read its basic information.
- Move between floors without losing the application state.

## Not Included in the First Version

The first version will not include user accounts, real school data, building editing, structural engineering calculations, indoor navigation, or multi-building management. These can be considered after the basic planner experience works.

## Future Ideas

- Add more school buildings.
- Add search for rooms.
- Add filters by room type.
- Add room availability or occupancy status.
- Add measurements and dimensions.
- Add accessibility information and accessible routes.
- Add an editor for creating or changing floor layouts.
- Save and load building data from a database.
