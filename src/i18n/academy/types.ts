import type { Lesson } from "../../data/turaniya-lessons";
import type { ReadingLesson } from "../../data/parsa-lessons";

// The translatable part of a lesson. Structure (course, slug, number, minutes,
// status, and each quiz's answer index) always comes from the English lesson.
export type LessonText = Pick<
  Lesson,
  "title" | "question" | "passage" | "reading" | "terms" | "evidence" | "today" | "further"
> & { checks: { prompt: string; options: string[]; explanation: string }[] };

export type ParsaText = Pick<ReadingLesson, "title" | "body"> & {
  checks: { prompt: string; options: string[]; explanation: string }[];
};
