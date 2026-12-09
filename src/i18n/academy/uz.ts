import type { LessonText, ParsaText } from "./types";
import { uzOrientation } from "./uz-orientation";

export const uzLessons: Record<string, LessonText> = { ...uzOrientation };
export const uzParsa: Record<string, ParsaText> = {};
