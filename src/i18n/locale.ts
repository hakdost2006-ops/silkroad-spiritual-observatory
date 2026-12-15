import { useRouterState } from "@tanstack/react-router";

export type Locale = "en" | "uz" | "ru";
export type TranslatedLocale = Exclude<Locale, "en">;
export const localizedPaths = [
  "/",
  "/about",
  "/orders",
  "/masters",
  "/library",
  "/translations",
  "/translations/nursafardiyya-nafasiyoti",
  "/translations/nursafardiyya-sufiy-jang-sanati",
  "/translations/zurmergan-illustrated-introduction",
  "/orders/yasaviyya",
] as const;

// Pages that exist in Uzbek and Russian: the fixed list plus the whole Turaniya academy.
export function isLocalizedPath(path: string): boolean {
  return (
    localizedPaths.some((candidate) => candidate === path) ||
    path === "/academy" ||
    path.startsWith("/academy/") ||
    path === "/editions" ||
    path.startsWith("/editions/")
  );
}

export function resolveLocale(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(/^\/(uz|ru)(\/.*)?$/);
  return match
    ? { locale: match[1] as Locale, path: (match[2] || "/").replace(/\/$/, "") || "/" }
    : { locale: "en", path: pathname.replace(/\/$/, "") || "/" };
}

export function localeHref(path: string, locale: Locale): string {
  const target = new URL(path, "https://sufiatlas.com");
  if (target.origin !== "https://sufiatlas.com") return path;
  const normalized = target.pathname.replace(/\/$/, "") || "/";
  const suffix = target.search + target.hash;
  if (locale === "en" || !isLocalizedPath(normalized))
    return normalized + suffix;
  return `/${locale}${normalized === "/" ? "" : normalized}${suffix}`;
}

export function useLocale() {
  return resolveLocale(useRouterState({ select: (state) => state.location.pathname }));
}

export const localeNames: Record<Locale, string> = {
  en: "English",
  uz: "O‘zbekcha",
  ru: "Русский",
};

export const chrome = {
  en: {
    subtitle: "Central Asian Sufism",
    skip: "Skip to content",
    menu: "Menu",
    language: "Language",
    portals: "Portals",
    explore: "Explore",
    about: "About the Atlas",
    footer:
      "A living archive of Central Asian Sufi orders, masters, sacred geography, manuscripts, and contemporary practice, gathered with scholarly care and reverence.",
    copyright: "an educational and cultural archive",
    steward: "Stewarded by the International Navoi Society, a program of Vatandosh Connect.",
    licence: "The Atlas's own translations and texts are licensed CC BY-NC 4.0 unless marked otherwise. Memoir excerpts by Munir Samarkandi remain © the author. Books still in copyright are never hosted.",
    licenceLink: "Licence",
    notice: "AI-assisted translation; editorial language review pending.",
    english: "English source",
    fallback: "This page is currently available in English.",
    nav: [
      "Orders",
      "Masters",
      "Khwajagan",
      "Silsila",
      "Library",
      "Translations",
      "Sacred Sites",
      "Timeline",
      "Map",
      "Nursafardiyya",
      "About",
      "Academy",
    ],
  },
  uz: {
    subtitle: "Markaziy Osiyo tasavvufi",
    skip: "Asosiy mazmunga o‘tish",
    menu: "Menyu",
    language: "Til",
    portals: "Bo‘limlar",
    explore: "Kashf eting",
    about: "Atlas haqida",
    footer:
      "Markaziy Osiyo tariqatlari, ustozlari, muqaddas maskanlari, qo‘lyozmalari va bugungi an’analariga bag‘ishlangan, ilmiy e’tibor va ehtirom bilan tuzilgan tirik arxiv.",
    copyright: "ta’limiy va madaniy arxiv",
    steward: "Loyiha Xalqaro Navoiy jamiyati tomonidan yuritiladi (Vatandosh Connect dasturi).",
    licence: "Atlasning o‘z tarjimalari va matnlari, boshqacha ko‘rsatilmagan bo‘lsa, CC BY-NC 4.0 litsenziyasi ostida. Munir Samarqandiy xotiralaridan parchalar muallifning mulki (©). Mualliflik huquqi amaldagi kitoblar saytga joylanmaydi.",
    licenceLink: "Litsenziya",
    notice: "Sun’iy intellekt yordamidagi tarjima; adabiy tahrir va til tekshiruvi kutilmoqda.",
    english: "Inglizcha asl matn",
    fallback: "Bu sahifa hozircha ingliz tilida mavjud.",
    nav: [
      "Tariqatlar",
      "Ustozlar",
      "Xojagon",
      "Silsila",
      "Kutubxona",
      "Tarjimalar",
      "Muqaddas maskanlar",
      "Davrlar",
      "Xarita",
      "Nursafardiya",
      "Atlas haqida",
      "Akademiya",
    ],
  },
  ru: {
    subtitle: "Суфизм Центральной Азии",
    skip: "Перейти к содержанию",
    menu: "Меню",
    language: "Язык",
    portals: "Разделы",
    explore: "Исследуйте",
    about: "Об Атласе",
    footer:
      "Живой архив суфийских орденов, наставников, священной географии, рукописей и современных традиций Центральной Азии, составленный с научным вниманием и уважением.",
    copyright: "образовательный и культурный архив",
    steward: "Проект ведёт Международное общество Навои, программа Vatandosh Connect.",
    licence: "Собственные переводы и тексты Атласа распространяются по лицензии CC BY-NC 4.0, если не указано иное. Фрагменты воспоминаний Мунира Самарканди © автор. Книги, охраняемые авторским правом, на сайте не размещаются.",
    licenceLink: "Лицензия",
    notice: "Перевод с помощью ИИ; редакционная языковая проверка ещё предстоит.",
    english: "Английский оригинал",
    fallback: "Эта страница пока доступна на английском языке.",
    nav: [
      "Тарикаты",
      "Наставники",
      "Хваджаган",
      "Силсила",
      "Библиотека",
      "Переводы",
      "Священные места",
      "Хронология",
      "Карта",
      "Нурсафардийя",
      "Об Атласе",
      "Академия",
    ],
  },
} as const;
