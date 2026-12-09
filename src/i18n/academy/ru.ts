import type { LessonText, ParsaText } from "./types";
import { ruOrientation } from "./ru-orientation";
import { ruHoja } from "./ru-hoja";
import { ruLetters } from "./ru-letters";

export const ruLessons: Record<string, LessonText> = { ...ruOrientation, ...ruHoja, ...ruLetters };
export const ruParsa: Record<string, ParsaText> = {};
