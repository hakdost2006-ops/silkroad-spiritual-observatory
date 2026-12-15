import { ArrowRight } from "lucide-react";
import turaniyaHeader from "../../assets/turaniya-academy-header.webp";
import { academyUi } from "../../i18n/academy-ui";
import { fortyDaysMeta } from "../../data/forty-days";
import { localeHref, type Locale } from "../../i18n/locale";

// Homepage preview of the Turaniya Academy: what it is and four ways in.
const spotlightCopy = {
  en: {
    eyebrow: "Turaniya · the Sufi Atlas Academy",
    title: "Learn the masters from their own texts",
    enter: "Enter Turaniya",
    free: "Free, self-paced, no account needed. Every lesson shows its review status and the pages it draws on.",
    orientationLabel: "Start here · four short lessons",
    fortyLabel: "Daily · five minutes a day",
    nafasLabel: "Free class · breath",
    doorsLabel: "Four doors",
    doorsText: "Each door has a free foundation course, deeper study, and an Advanced School.",
  },
  uz: {
    eyebrow: "Turaniya · Sufi Atlas akademiyasi",
    title: "Ustozlarni o‘z matnlari orqali o‘rganing",
    enter: "Turaniyaga kirish",
    free: "Bepul, o‘z sur’atingizda, hisob ochish shart emas. Har bir dars tahrir holatini va tayangan sahifalarini ko‘rsatadi.",
    orientationLabel: "Shu yerdan boshlang · to‘rtta qisqa dars",
    fortyLabel: "Har kuni · kuniga besh daqiqa",
    nafasLabel: "Bepul dars · nafas",
    doorsLabel: "To‘rt eshik",
    doorsText: "Har bir eshikda bepul asosiy kurs, chuqurroq tahsil va Oliy maktab bor.",
  },
  ru: {
    eyebrow: "Турания · академия Sufi Atlas",
    title: "Изучайте учителей по их собственным текстам",
    enter: "Войти в Туранию",
    free: "Бесплатно, в своём темпе, без регистрации. У каждого урока указан статус проверки и страницы источника.",
    orientationLabel: "Начните здесь · четыре коротких урока",
    fortyLabel: "Каждый день · пять минут",
    nafasLabel: "Бесплатный урок · дыхание",
    doorsLabel: "Четыре двери",
    doorsText: "В каждой двери есть бесплатный базовый курс, углублённое изучение и Высшая школа.",
  },
} as const;

export function AcademySpotlight({ locale }: { locale: Locale }) {
  const ui = academyUi[locale];
  const copy = spotlightCopy[locale];
  const paths = [
    {
      href: "/academy#begin",
      label: copy.orientationLabel,
      title: ui.orientationTitle,
      text: ui.orientationIntro,
    },
    {
      href: "/academy/forty-days",
      label: copy.fortyLabel,
      title: fortyDaysMeta.title[locale],
      text: fortyDaysMeta.description[locale],
    },
    { href: "/academy/nafas", label: copy.nafasLabel, title: ui.nafasTitle, text: ui.nafasText },
    { href: "/academy#doors", label: copy.doorsLabel, title: ui.doorsTitle, text: copy.doorsText },
  ];
  return (
    <section
      aria-labelledby="turaniya-spotlight"
      className="border-y border-gold/35 bg-[#123430] text-ivory"
    >
      <img
        src={turaniyaHeader}
        alt={ui.headerAlt}
        width={2100}
        height={900}
        loading="lazy"
        className="mx-auto block h-auto w-full max-w-[1600px]"
      />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{copy.eyebrow}</p>
            <h2
              id="turaniya-spotlight"
              className="mt-3 font-serif text-4xl leading-tight md:text-5xl"
            >
              {copy.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ivory/80">{ui.heroText}</p>
            <p className="mt-3 text-sm text-ivory/60">{copy.free}</p>
          </div>
          <a
            href={localeHref("/academy", locale)}
            className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-lapis-deep transition-colors hover:bg-gold-soft"
          >
            {copy.enter} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((path) => (
            <li key={path.href}>
              <a
                href={localeHref(path.href, locale)}
                className="group flex h-full flex-col border border-gold/30 p-6 transition-colors hover:border-gold hover:bg-ivory/5"
              >
                <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  {path.label}
                </span>
                <span className="mt-3 font-serif text-2xl leading-tight">{path.title}</span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-ivory/70">
                  {path.text}
                </span>
                <ArrowRight className="mt-5 h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
