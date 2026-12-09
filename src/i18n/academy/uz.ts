import type { LessonText, ParsaText } from "./types";
import { uzOrientation } from "./uz-orientation";
import { uzHoja } from "./uz-hoja";
import { uzLetters } from "./uz-letters";

export const uzLessons: Record<string, LessonText> = { ...uzOrientation, ...uzHoja, ...uzLetters };
export const uzParsa: Record<string, ParsaText> = {};
