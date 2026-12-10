import type { LessonText, ParsaText } from "./types";
import { uzOrientation } from "./uz-orientation";
import { uzHoja } from "./uz-hoja";
import { uzFoundation } from "./uz-foundation";
import { uzLetters } from "./uz-letters";
import { uzParsa1 } from "./uz-parsa-1";
import { uzParsa2 } from "./uz-parsa-2";
import { uzParsa3 } from "./uz-parsa-3";
import { uzParsa4 } from "./uz-parsa-4";

export const uzLessons: Record<string, LessonText> = { ...uzOrientation, ...uzFoundation, ...uzHoja, ...uzLetters };
export const uzParsa: Record<string, ParsaText> = { ...uzParsa1, ...uzParsa2, ...uzParsa3, ...uzParsa4 };
