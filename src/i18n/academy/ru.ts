import type { LessonText, ParsaText } from "./types";
import { ruOrientation } from "./ru-orientation";
import { ruHoja } from "./ru-hoja";

export const ruLessons: Record<string, LessonText> = { ...ruOrientation, ...ruHoja };
export const ruParsa: Record<string, ParsaText> = {};
