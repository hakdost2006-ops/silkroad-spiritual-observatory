// Shared shape for Turaniya text courses rendered by components/academy/WorkWealthPages.tsx.
export type CourseLesson = {
  number: number | string;
  slug: string;
  title: string;
  question: string;
  body: string;
  module?: string;
};

export type CourseDef = {
  base: string;
  meta: { title: string; eyebrow: string; intro: string; description: string; lessonsLabel?: string };
  about: string;
  lessons: CourseLesson[];
};
