// Screenshot ids used by the product pages. Dependency-free so node tests can import it.
export const SHOT_NAMES = [
  "meetings-list", "room", "recap", "transcript", "tasks", "ask", "webinar",
  "upload", "notetaker-status", "integrations",
  "m-recording", "m-recap", "m-transcript", "m-ask", "m-notetaker", "watch",
] as const;
export type ShotName = (typeof SHOT_NAMES)[number];
