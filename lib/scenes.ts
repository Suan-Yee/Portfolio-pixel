export type SceneId = "lake" | "harbor" | "village" | "forest";

export const SCENE_KEY = "pixel-scene";

export type SceneInfo = {
  id: SceneId;
  name: string;
  note: string;
  caption: string;
  day: string;
  night: string;
  thumbDay: string;
  thumbNight: string;
};

export const scenes: SceneInfo[] = [
  {
    id: "lake",
    name: "Quiet lake",
    note: "The original lakeside road, with rippling water and a passing car.",
    caption: "SCENE 001 — THE QUIET COAST",
    day: "/wallpaper/day-lake-background.png",
    night: "/wallpaper/night-lake-background.png",
    thumbDay: "/wallpaper/thumb-day-lake.jpg",
    thumbNight: "/wallpaper/thumb-night-lake.jpg",
  },
  {
    id: "harbor",
    name: "Harbor town",
    note: "Sailboats on a calm harbor, with a little lighthouse town.",
    caption: "SCENE 002 — HARBOR TOWN",
    day: "/wallpaper/day-harbor-background.png",
    night: "/wallpaper/night-harbor-background.png",
    thumbDay: "/wallpaper/thumb-day-harbor.jpg",
    thumbNight: "/wallpaper/thumb-night-harbor.jpg",
  },
  {
    id: "village",
    name: "Mountain village",
    note: "Cottages below snowy peaks, with chimney smoke.",
    caption: "SCENE 003 — MOUNTAIN VILLAGE",
    day: "/wallpaper/day-village-background.png",
    night: "/wallpaper/night-village-background.png",
    thumbDay: "/wallpaper/thumb-day-village.jpg",
    thumbNight: "/wallpaper/thumb-night-village.jpg",
  },
  {
    id: "forest",
    name: "Forest pond",
    note: "A quiet pond in a forest clearing.",
    caption: "SCENE 004 — FOREST POND",
    day: "/wallpaper/day-forest-background.png",
    night: "/wallpaper/night-forest-background.png",
    thumbDay: "/wallpaper/thumb-day-forest.jpg",
    thumbNight: "/wallpaper/thumb-night-forest.jpg",
  },
];

export function isSceneId(value: unknown): value is SceneId {
  return value === "lake" || value === "harbor" || value === "village" || value === "forest";
}

export function readScene(): SceneId {
  try {
    const stored = localStorage.getItem(SCENE_KEY);
    if (isSceneId(stored)) return stored;
  } catch {}
  return "lake";
}

export function saveScene(scene: SceneId) {
  try {
    localStorage.setItem(SCENE_KEY, scene);
  } catch {}
}

export function sceneInfo(scene: SceneId) {
  return scenes.find((item) => item.id === scene) ?? scenes[0];
}
