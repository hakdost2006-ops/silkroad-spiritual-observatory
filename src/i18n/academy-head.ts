import { academyUi } from "./academy-ui";
import { siteLinks } from "./head";
import { localeHref, type Locale } from "./locale";

const ogLocale: Record<Locale, string> = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

export function academyHead(locale: Locale, path: string, title: string, description: string) {
  const href = localeHref(path, locale);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:locale", content: ogLocale[locale] },
      { property: "og:url", content: `https://sufiatlas.com${href}` },
    ],
    links: siteLinks(href),
  };
}

export const academyIndexHead = (locale: Locale) =>
  academyHead(locale, "/academy", academyUi[locale].metaTitle, academyUi[locale].metaDescription);
