import type { Locale } from "./locale";
import { courses as enCourses, lessons as orientation, type Lesson } from "../data/turaniya-lessons";
import { lettersLessons } from "../data/letters-course";
import { hojaLessons } from "../data/hoja-course";
import { foundationLessons } from "../data/foundation-course";
import { parsaLessons, type ReadingLesson } from "../data/parsa-lessons";
import type { LessonText, ParsaText } from "./academy/types";
import { uzLessons, uzParsa } from "./academy/uz";
import { ruLessons, ruParsa } from "./academy/ru";

const lessonText: Record<Exclude<Locale, "en">, Record<string, LessonText>> = { uz: uzLessons, ru: ruLessons };
const parsaText: Record<Exclude<Locale, "en">, Record<string, ParsaText>> = { uz: uzParsa, ru: ruParsa };

export const allLessons: Lesson[] = [...orientation, ...foundationLessons, ...lettersLessons, ...hojaLessons];

export const englishLessonsOf = (course: string) =>
  allLessons.filter((entry) => entry.course === course).sort((a, b) => a.number - b.number);

function mergeChecks<T extends { answer: number }>(english: T[], text?: { prompt: string; options: string[]; explanation: string }[]) {
  if (!text || text.length !== english.length) return english;
  return english.map((check, i) => ({ ...check, ...text[i] }));
}

export function localizeLesson(lesson: Lesson, locale: Locale): { lesson: Lesson; translated: boolean } {
  if (locale === "en") return { lesson, translated: true };
  const text = lessonText[locale][`${lesson.course}/${lesson.slug}`];
  if (!text) return { lesson, translated: false };
  return { lesson: { ...lesson, ...text, checks: mergeChecks(lesson.checks, text.checks) }, translated: true };
}

export const localizedLessonsOf = (course: string, locale: Locale) =>
  englishLessonsOf(course).map((lesson) => localizeLesson(lesson, locale).lesson);

export function localizeParsa(lesson: ReadingLesson, locale: Locale): { lesson: ReadingLesson; translated: boolean } {
  if (locale === "en") return { lesson, translated: true };
  const text = parsaText[locale][lesson.slug];
  if (!text) return { lesson, translated: false };
  return { lesson: { ...lesson, ...text, checks: mergeChecks(lesson.checks, text.checks) }, translated: true };
}

export const localizedParsa = (locale: Locale) =>
  parsaLessons.map((lesson) => localizeParsa(lesson, locale).lesson);

type CourseKey = keyof typeof enCourses;
export const courseNames: Record<Locale, Record<CourseKey, { title: string; short: string }>> = {
  en: enCourses,
  uz: {
    orientation: { title: "Kirish: Darvozadan ichkariga", short: "Kirish" },
    foundation: { title: "Tasavvuf nima: Markaziy Osiyo yo‘li", short: "Tasavvuf nima" },
    hoja: { title: "Xo‘janing ko‘zgusi", short: "Xo‘janing ko‘zgusi" },
    letters: { title: "Yigirma sakkiz harf", short: "Arab harflari" },
  },
  ru: {
    orientation: { title: "Вводный курс: Путь внутрь", short: "Вводный курс" },
    foundation: { title: "Что такое суфизм: среднеазиатский путь", short: "Что такое суфизм" },
    hoja: { title: "Зеркало Ходжи", short: "Зеркало Ходжи" },
    letters: { title: "Двадцать восемь букв", short: "Арабские буквы" },
  },
};

export const parsaCourseName: Record<Locale, string> = {
  en: "The Decisive Discourse",
  uz: "Fasl ul-xitob",
  ru: "Решающее слово",
};
