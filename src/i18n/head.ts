import {
  chrome,
  localeHref,
  localizedPaths,
  resolveLocale,
  type Locale,
  type TranslatedLocale,
} from "./locale";
import { pageCopy } from "./copy";
import { translationIndexCopy } from "./translation-index";
import { isLocalizedTranslationSlug } from "./translation-detail";
import { aboutSupplement } from "./about";
import { homeSections } from "./home-sections";
import { libraryPageCopy } from "./library";

export function localizedHead(locale: TranslatedLocale, path: string) {
  const copy = pageCopy[locale];
  const slug = path.startsWith("/translations/") ? path.slice("/translations/".length) : "";
  const project = isLocalizedTranslationSlug(slug)
    ? translationIndexCopy[locale].projects[slug]
    : undefined;
  const title = project
    ? project.title
    : path === "/translations"
      ? translationIndexCopy[locale].library
      : path === "/"
        ? copy.homeTitle
        : path === "/about"
          ? aboutSupplement[locale].metadataTitle
          : path === "/orders"
            ? copy.ordersTitle
            : path === "/masters"
              ? copy.mastersTitle
              : path === "/library"
                ? libraryPageCopy[locale].metadataTitle
                : copy.yasawiTitle;
  const description = project
    ? project.rationale
    : path === "/translations"
      ? translationIndexCopy[locale].metadata
      : path === "/"
        ? homeSections[locale].description
        : path === "/about"
          ? aboutSupplement[locale].description
          : path === "/orders"
            ? copy.ordersIntro
            : path === "/masters"
              ? copy.mastersIntro
              : path === "/library"
                ? libraryPageCopy[locale].description
                : copy.yasawiIntro;
  const pageTitle =
    path === "/" ? `${title} | ${chrome[locale].subtitle}` : `${title} | Sufi Atlas`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      {
        property: "og:title",
        content: path === "/" ? pageTitle : path === "/library" ? copy.libraryTitle : title,
      },
      {
        property: "og:description",
        content:
          path === "/about"
            ? aboutSupplement[locale].socialDescription
            : path === "/library"
              ? libraryPageCopy[locale].socialDescription
              : description,
      },
      { property: "og:locale", content: locale === "uz" ? "uz_UZ" : "ru_RU" },
      { property: "og:url", content: `https://sufiatlas.com${localeHref(path, locale)}` },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: description },
      ...(path === "/"
        ? [{ property: "og:image:alt", content: homeSections[locale].socialImageAlt }]
        : []),
    ],
    links: siteLinks(localeHref(path, locale)),
  };
}

export function siteLinks(pathname: string) {
  const { locale, path } = resolveLocale(pathname);
  const hasTranslations = localizedPaths.some((candidate) => candidate === path);
  const alternates: Locale[] = hasTranslations ? ["en", "uz", "ru"] : ["en"];

  return [
    { rel: "canonical", href: `https://sufiatlas.com${localeHref(path, locale)}` },
    ...alternates.map((code) => ({
      rel: "alternate",
      hrefLang: code,
      href: `https://sufiatlas.com${localeHref(path, code)}`,
    })),
    { rel: "alternate", hrefLang: "x-default", href: `https://sufiatlas.com${path}` },
  ];
}

export const localeLinks = (path: string, locale: Locale = "en") =>
  siteLinks(localeHref(path, locale));

export function localizedErrorTitle(locale: TranslatedLocale) {
  return `${pageCopy[locale].notFound} | ${chrome[locale].subtitle}`;
}
