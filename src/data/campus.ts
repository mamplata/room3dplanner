export type CampusBuilding = {
  id: string;
  name: string;
  type: "academic" | "administration" | "library" | "science" | "sports";
  description: string;
  floors: number;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  accentColor: string;
};

export const sampleCampusBuildings: CampusBuilding[] = [
  {
    id: "main-academic",
    name: "Main Academic Building",
    type: "academic",
    description: "Classrooms and student services for daily lessons.",
    floors: 3,
    position: [0, 1.5, -2],
    size: [12, 3, 7],
    color: "#94a3b8",
    accentColor: "#2563eb",
  },
  {
    id: "administration",
    name: "Administration Building",
    type: "administration",
    description: "Main offices for school administration and admissions.",
    floors: 2,
    position: [-10.4, 1, -2],
    size: [7, 2, 6],
    color: "#cbd5e1",
    accentColor: "#7c3aed",
  },
  {
    id: "library",
    name: "Campus Library",
    type: "library",
    description: "Quiet study areas, books, and digital learning resources.",
    floors: 2,
    position: [10.35, 1, -2],
    size: [7, 2, 6],
    color: "#d6d3d1",
    accentColor: "#ca8a04",
  },
  {
    id: "science-center",
    name: "Science Center",
    type: "science",
    description: "Science laboratories and preparation rooms.",
    floors: 2,
    position: [-8.8, 1, 9],
    size: [8, 2, 6],
    color: "#a7f3d0",
    accentColor: "#059669",
  },
  {
    id: "sports-hall",
    name: "Sports Hall",
    type: "sports",
    description: "Indoor court and changing facilities for school activities.",
    floors: 1,
    position: [9.8, 1.9, 6.5],
    size: [9.2, 3.8, 8],
    color: "#fed7aa",
    accentColor: "#ea580c",
  },
];
