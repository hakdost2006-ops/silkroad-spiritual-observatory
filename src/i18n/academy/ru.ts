import type { LessonText, ParsaText } from "./types";
import { ruOrientation } from "./ru-orientation";

export const ruLessons: Record<string, LessonText> = { ...ruOrientation };
export const ruParsa: Record<string, ParsaText> = {};
