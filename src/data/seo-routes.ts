import { masters } from "./masters";
import { orders } from "./orders";
import { translationProjects } from "./translations";
import { sites } from "./sites";
import { letterLessons } from "./letters";
import { publishedArticles } from "./journal";
import { localeHref, isLocalizedPath as isTranslatedPath, type Locale } from "../i18n/locale";
import { lessons as orientationLessons } from "./turaniya-lessons";
import { lettersLessons } from "./letters-course";
import { hojaLessons } from "./hoja-course";
import { foundationLessons } from "./foundation-course";
import { parsaLessons } from "./parsa-lessons";
import { workWealthLessons } from "./work-and-wealth";
import { halalEnterpriseLessons } from "./halal-enterprise";
import { libraryWorks } from "./atlas-library";
import { nasoyimSaints } from "./nasoyim-saints";

export const siteOrigin = "https://sufiatlas.com";
export const defaultSocialImage = `${siteOrigin}/og/sufi-atlas.jpg`;

const staticEnglishPaths = [
  "/",
  "/about",
  "/academy",
  "/academy/vird",
  "/academy/nafas",
  "/academy/forty-days",
  "/academy/forty-days/1",
  "/academy/forty-days/2",
  "/academy/forty-days/3",
  "/academy/forty-days/4",
  "/academy/forty-days/5",
  "/academy/forty-days/6",
  "/academy/forty-days/7",
  "/academy/forty-days/8",
  "/academy/forty-days/9",
  "/academy/forty-days/10",
  "/academy/women",
  "/academy/work-and-wealth",
  "/academy/halal-enterprise",
  "/editions",
  "/golden-sufi-center",
  "/journal",
  "/library",
  "/library/idries-shah",
  "/lineage/naqshbandiyya",
  "/map",
  "/masters",
  "/saints",
  "/women",
  "/women/bibi-seshanba",
  "/women/agha-yi-buzurg",
  "/nursafardiyya",
  "/orders",
  "/lineages",
  "/sciences",
  "/sciences/letters",
  "/studies",
  "/study/ahmad-yasawi",
  "/study/najm-al-din-kubra",
  "/timeline",
  "/translations",
] as const;

const dynamicEnglishPaths = [
  ...masters.map((master) => `/masters/${master.slug}`),
  ...orders.map((order) => `/orders/${order.slug}`),
  ...sites.map((site) => `/sites/${site.slug}`),
  ...translationProjects.map((project) => `/translations/${project.slug}`),
  ...letterLessons.map((lesson) => `/sciences/letters/${lesson.slug}`),
  ...publishedArticles.map((article) => `/journal/${article.slug}`),
  ...[...orientationLessons, ...foundationLessons, ...lettersLessons, ...hojaLessons].map(
    (lesson) => `/academy/${lesson.course}/${lesson.slug}`,
  ),
  ...parsaLessons.map((lesson) => `/academy/parsa/${lesson.slug}`),
  ...workWealthLessons.map((lesson) => `/academy/work-and-wealth/${lesson.slug}`),
  ...halalEnterpriseLessons.map((lesson) => `/academy/halal-enterprise/${lesson.slug}`),
  ...libraryWorks.map((work) => `/editions/${work.slug}`),
  ...nasoyimSaints.map((saint) => `/saints/${saint.slug}`),
];

export const indexableEnglishPaths = Array.from(
  new Set<string>([...staticEnglishPaths, ...dynamicEnglishPaths]),
).sort();

export function isLocalizedPath(path: string): boolean {
  return isTranslatedPath(path);
}

export function canonicalUrl(path: string, locale: Locale = "en") {
  return `${siteOrigin}${localeHref(path, locale)}`;
}

export function alternateUrls(path: string) {
  const locales: Locale[] = isLocalizedPath(path) ? ["en", "uz", "ru"] : ["en"];
  return locales.map((locale) => ({ locale, href: canonicalUrl(path, locale) }));
}

export type SitemapEntry = {
  path: string;
  locale: Locale;
  alternates: ReturnType<typeof alternateUrls>;
};

export const sitemapEntries: SitemapEntry[] = indexableEnglishPaths.flatMap((path) => {
  const alternates = alternateUrls(path);
  return alternates.map(({ locale }) => ({ path, locale, alternates }));
});
