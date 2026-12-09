import type { LessonText, ParsaText } from "./types";
import { ruOrientation } from "./ru-orientation";
import { ruHoja } from "./ru-hoja";
import { ruLetters } from "./ru-letters";
import { ruParsa1 } from "./ru-parsa-1";
import { ruParsa2 } from "./ru-parsa-2";

export const ruLessons: Record<string, LessonText> = { ...ruOrientation, ...ruHoja, ...ruLetters };
export const ruParsa: Record<string, ParsaText> = { ...ruParsa1, ...ruParsa2 };
