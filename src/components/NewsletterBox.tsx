import { siteConfig } from "../data/site-config";
import type { Locale } from "../i18n/locale";

const copy = {
  en: {
    eyebrow: "The weekly letter",
    title: "One master, one text, every week",
    text: "A short letter from the Sufi Atlas: a passage from the Library, the master behind it, and why it still matters. Free. Unsubscribe any time.",
  },
  uz: {
    eyebrow: "Haftalik maktub",
    title: "Har hafta bir ustoz, bir matn",
    text: "Sufi Atlasdan qisqa maktub: Kutubxonadan bir parcha, uning ortidagi ustoz va nega u hamon muhim. Bepul. Istalgan vaqtda obunani bekor qilishingiz mumkin. Maktub ingliz tilida.",
  },
  ru: {
    eyebrow: "Еженедельное письмо",
    title: "Каждую неделю — один мастер, один текст",
    text: "Короткое письмо Sufi Atlas: отрывок из Библиотеки, мастер, стоящий за ним, и почему это важно сегодня. Бесплатно. Отписаться можно в любой момент. Письмо на английском языке.",
  },
} satisfies Record<Locale, unknown>;

export function NewsletterBox({ locale, tone = "light" }: { locale: Locale; tone?: "light" | "dark" }) {
  const sub = siteConfig.newsletterSubstack;
  if (!sub) return null;
  const c = copy[locale];
  const dark = tone === "dark";
  return (
    <section
      aria-label={c.title}
      className={`grid gap-6 border p-6 md:grid-cols-[1fr_minmax(0,26rem)] md:items-center ${dark ? "border-gold/40 bg-lapis-deep text-ivory" : "border-gold/40 bg-parchment"}`}
    >
      <div>
        <div className="text-[10px] uppercase tracking-[0.26em] text-gold">{c.eyebrow}</div>
        <h2 className={`mt-2 font-serif text-3xl leading-tight ${dark ? "text-gold-soft" : "text-lapis-deep"}`}>{c.title}</h2>
        <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-ivory/75" : "text-stone"}`}>{c.text}</p>
      </div>
      <iframe
        title={c.title}
        src={`https://${sub}.substack.com/embed`}
        className="h-[150px] w-full border-0 bg-white"
        loading="lazy"
      />
    </section>
  );
}
