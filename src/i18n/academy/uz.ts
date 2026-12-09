import type { LessonText, ParsaText } from "./types";
import { uzOrientation } from "./uz-orientation";
import { uzHoja } from "./uz-hoja";

export const uzLessons: Record<string, LessonText> = { ...uzOrientation, ...uzHoja };
export const uzParsa: Record<string, ParsaText> = {};
