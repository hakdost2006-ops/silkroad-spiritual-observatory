import type { LessonText, ParsaText } from "./types";
import { ruOrientation } from "./ru-orientation";
import { ruHoja } from "./ru-hoja";
import { ruFoundation } from "./ru-foundation";
import { ruLetters } from "./ru-letters";
import { ruParsa1 } from "./ru-parsa-1";
import { ruParsa2 } from "./ru-parsa-2";
import { ruParsa3 } from "./ru-parsa-3";
import { ruParsa4 } from "./ru-parsa-4";

export const ruLessons: Record<string, LessonText> = { ...ruOrientation, ...ruFoundation, ...ruHoja, ...ruLetters };
export const ruParsa: Record<string, ParsaText> = { ...ruParsa1, ...ruParsa2, ...ruParsa3, ...ruParsa4 };
