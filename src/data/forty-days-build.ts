// Builds a day of 40 Days with the Masters from a compact spec, with the same nine cards as Day 1:
// opening, saying, meaning, visual, context, reflection, practice, recall, closing.
import type { Locale } from "../i18n/locale";
import { fortyDaysMeta, type DayCard, type FortyDay, type Visual } from "./forty-days";

type T = Record<Locale, string>;

export const L = {
  saying: { en: "The saying", uz: "So‘z", ru: "Изречение" } as T,
  meaning: { en: "What it means", uz: "Mazmuni", ru: "О чём это" } as T,
  history: { en: "In history", uz: "Tarixda", ru: "В истории" } as T,
  reflect: { en: "Reflect", uz: "Tafakkur", ru: "Размышление" } as T,
  practice: { en: "Today's practice", uz: "Bugungi amal", ru: "Практика дня" } as T,
  recall: { en: "Recall", uz: "Eslash", ru: "Вспомнить" } as T,
  end: { en: "End of the day", uz: "Kun yakuni", ru: "Конец дня" } as T,
  hint: {
    en: "No need to answer quickly, or to anyone. Carry the question with you.",
    uz: "Tez javob berish shart emas, hech kimga ham. Savolni o‘zingiz bilan olib yuring.",
    ru: "Не нужно отвечать сразу и никому. Просто носите этот вопрос с собой.",
  } as T,
  gentle: {
    en: "Gentle and short. If a practice does not suit your health or your day, leave it: the intention is enough.",
    uz: "Yengil va qisqa. Agar amal sog‘lig‘ingizga yoki kuningizga to‘g‘ri kelmasa, qoldiring: niyatning o‘zi kifoya.",
    ru: "Мягко и коротко. Если практика не подходит вашему здоровью или дню, оставьте её: достаточно намерения.",
  } as T,
  breath: {
    en: "Natural breath only, as in the Nafas class: no breath holds, no counting. If you feel unwell, stop and rest.",
    uz: "Nafas darsidagidek faqat tabiiy nafas: nafasni ushlab turish ham, sanash ham yo‘q. O‘zingizni yomon his qilsangiz, to‘xtang va dam oling.",
    ru: "Только естественное дыхание, как в занятии «Нафас»: без задержек и без счёта. Если почувствуете себя плохо, остановитесь и отдохните.",
  } as T,
  recallIntro: {
    en: "From Day {n}. Try to finish the saying from memory, then tap to check.",
    uz: "{n}-kundan. So‘zni yoddan davom ettirib ko‘ring, so‘ng tekshirish uchun bosing.",
    ru: "Из дня {n}. Попробуйте закончить изречение по памяти, затем нажмите, чтобы проверить.",
  } as T,
  carry: {
    en: "Carry today's saying with you. It will come back on a later day.",
    uz: "Bugungi so‘zni o‘zingiz bilan olib yuring. U keyingi kunlarning birida qaytadi.",
    ru: "Носите сегодняшнее изречение с собой. Оно вернётся в один из следующих дней.",
  } as T,
};

export type DaySpec = {
  day: number;
  master: T;
  title: T;
  dates: T;
  lead: T[];
  quote: T;
  speaker?: T;
  original?: { text: string; note: T };
  source: T;
  meaning: T[];
  meaningQuote?: T;
  meaningQuoteSource?: T;
  visual: Visual;
  context: T[];
  question: T;
  practiceTitle: T;
  steps: T[];
  breath?: boolean;
  recallFrom: number;
  recall: { prompt: T; answer: T };
  sources: T[];
  links?: { label: T; to: string }[];
};

export function buildDay(s: DaySpec): FortyDay {
  const cards: DayCard[] = [
    { kind: "opening", title: s.title, text: s.lead },
    { kind: "saying", label: L.saying, quote: s.quote, source: s.source, speaker: s.speaker, original: s.original },
    { kind: "meaning", label: L.meaning, text: s.meaning, quote: s.meaningQuote, quoteSource: s.meaningQuoteSource },
    s.visual,
    { kind: "context", label: L.history, text: s.context },
    { kind: "reflection", label: L.reflect, question: s.question, hint: L.hint },
    { kind: "practice", label: L.practice, title: s.practiceTitle, steps: s.steps, limit: s.breath ? L.breath : L.gentle },
    { kind: "recall", label: L.recall, intro: L.recallIntro, prompt: s.recall.prompt, answer: s.recall.answer, fromDay: s.recallFrom },
    { kind: "closing", label: L.end, text: L.carry, sources: s.sources, links: s.links ?? [] },
  ];
  return { day: s.day, master: s.master, title: s.title, dates: s.dates, cards, recall: s.recall };
}

const fill = (t: T, n: number): T => ({ en: t.en.replace("{n}", String(n)), uz: t.uz.replace("{n}", String(n)), ru: t.ru.replace("{n}", String(n)) });

// Recall cards show the saying of an earlier day. Fill them in once every day is known.
export function resolveRecalls(days: FortyDay[]): FortyDay[] {
  const byDay = new Map(days.map((d) => [d.day, d]));
  return days.map((d) => ({
    ...d,
    cards: d.cards.map((c) => {
      if (c.kind !== "recall" || c.fromDay === d.day) return c;
      const from = byDay.get(c.fromDay);
      return from ? { ...c, intro: fill(c.intro, c.fromDay), prompt: from.recall.prompt, answer: from.recall.answer } : c;
    }),
  }));
}

export const credit = fortyDaysMeta.credit;
