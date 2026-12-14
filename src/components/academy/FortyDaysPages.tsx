import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { FieldLabel, PageHeader } from "../ui-primitives";
import { AcademyLink } from "./TuraniyaPage";
import { fortyDays, fortyDaysArc, fortyDaysMeta, fortyDaysUi, type DayCard, type FortyDay, type MapPlace } from "../../data/forty-days";
import { academyUi } from "../../i18n/academy-ui";
import { chrome, localeHref, type Locale } from "../../i18n/locale";

const KEPT_KEY = "sufiatlas.fortyDays.kept";

function useKeptDays() {
  const [kept, setKept] = useState<number[]>([]);
  useEffect(() => {
    try {
      setKept(JSON.parse(localStorage.getItem(KEPT_KEY) || "[]"));
    } catch {
      setKept([]);
    }
  }, []);
  const keep = useCallback((day: number) => {
    setKept((prev) => {
      const next = prev.includes(day) ? prev : [...prev, day].sort((a, b) => a - b);
      try {
        localStorage.setItem(KEPT_KEY, JSON.stringify(next));
      } catch {
        /* private mode: nothing to keep */
      }
      return next;
    });
  }, []);
  return { kept, keep };
}

/* ---------- course page ---------- */

export function FortyDaysCoursePage({ locale }: { locale: Locale }) {
  const ui = fortyDaysUi[locale];
  const { kept } = useKeptDays();
  return (
    <div>
      <PageHeader eyebrow={`${academyUi[locale].brand} · ${fortyDaysMeta.eyebrow[locale]}`} title={fortyDaysMeta.title[locale]} intro={fortyDaysMeta.description[locale]} />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        {locale !== "en" && <p className="mb-8 text-xs text-stone">{chrome[locale].notice}</p>}
        <p className="border-l-2 border-gold bg-parchment px-5 py-4 text-sm text-stone">
          <span className="font-semibold text-lapis-deep">{ui.status}. </span>
          {fortyDaysMeta.status[locale]}
        </p>

        <h2 className="mt-12 font-serif text-3xl text-lapis-deep">{ui.howHeading}</h2>
        {fortyDaysMeta.how.map((p) => (
          <p key={p.en.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-stone">
            {p[locale]}
          </p>
        ))}

        <AcademyLink
          href={localeHref("/academy/forty-days/1", locale)}
          className="mt-8 inline-flex items-center gap-2 bg-lapis-deep px-6 py-3 text-ivory hover:bg-lapis"
        >
          {ui.open} <ArrowRight className="h-4 w-4" />
        </AcademyLink>

        <h2 className="mt-14 font-serif text-3xl text-lapis-deep">{ui.daysHeading}</h2>
        <ol className="mt-6 space-y-3">
          {fortyDays.map((d) => (
            <li key={d.day}>
              <AcademyLink
                href={localeHref(`/academy/forty-days/${d.day}`, locale)}
                className="flex items-center gap-4 border border-gold/40 bg-card p-4 hover:border-gold"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-xl text-lapis-deep">
                  {kept.includes(d.day) ? <Check className="h-5 w-5 text-gold" /> : d.day}
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-gold">{d.master[locale]}</span>
                  <span className="block font-serif text-xl text-lapis-deep">{d.title[locale]}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-lapis-deep" />
              </AcademyLink>
            </li>
          ))}
        </ol>
        <ul className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
          {fortyDaysArc.slice(1).map((a) => (
            <li key={a.range} className="flex items-baseline gap-4 py-3 text-stone">
              <span className="w-16 shrink-0 font-serif text-lg text-lapis-deep">{a.range}</span>
              <span className="flex-1">{a.title[locale]}</span>
              <span className="text-xs uppercase tracking-[0.15em] text-stone/70">{ui.soon}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-xs text-stone">{fortyDaysMeta.credit[locale]}</p>
        <a href={`${localeHref("/academy", locale)}#doors`} className="mt-6 inline-block text-lapis-deep hover:text-ruby">
          ← {ui.back}
        </a>
      </article>
    </div>
  );
}

/* ---------- one day: swipeable card stack ---------- */

export function FortyDayLesson({ day, locale }: { day: FortyDay; locale: Locale }) {
  const ui = fortyDaysUi[locale];
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = day.cards.length;

  const go = useCallback(
    (to: number) => {
      const el = track.current;
      if (!el) return;
      const target = Math.max(0, Math.min(total - 1, to));
      el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
    },
    [total],
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  return (
    <div className="bg-ivory">
      <div className="mx-auto flex h-[calc(100dvh-7.5rem)] min-h-[540px] max-w-xl flex-col px-3 pb-3 pt-3 md:h-[calc(100dvh-6rem)] md:max-h-[860px]">
        {/* top bar: segmented progress, like the pages of a small book */}
        <div className="flex items-center gap-3 px-1">
          <AcademyLink href={localeHref("/academy/forty-days", locale)} className="text-lapis-deep hover:text-ruby" >
            <span className="sr-only">{ui.allDays}</span>
            <X className="h-5 w-5" />
          </AcademyLink>
          <div className="flex flex-1 gap-1" aria-hidden>
            {day.cards.map((_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= index ? "bg-gold" : "bg-gold/20"}`} />
            ))}
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-gold">
            {ui.day} {day.day} {ui.of}
          </span>
        </div>

        <div
          ref={track}
          className="mt-3 flex flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-roledescription="carousel"
        >
          {day.cards.map((card, i) => (
            <section
              key={i}
              className="relative flex w-full shrink-0 snap-center flex-col overflow-y-auto border border-gold/40 bg-card px-6 py-8 shadow-sm sm:px-8"
              aria-roledescription="slide"
              aria-label={`${ui.card} ${i + 1} / ${total}`}
            >
              <div className="absolute inset-0 bg-star-tile opacity-[0.04]" aria-hidden />
              <div className="relative flex flex-1 flex-col">
                <CardBody card={card} day={day} locale={locale} />
              </div>
            </section>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="inline-flex h-12 items-center gap-2 px-4 text-lapis-deep disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" /> {ui.prev}
          </button>
          <span className="hidden text-xs text-stone sm:inline">{ui.swipe}</span>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === total - 1}
            className="inline-flex h-12 items-center gap-2 bg-lapis-deep px-6 text-ivory hover:bg-lapis disabled:opacity-30"
          >
            {ui.next} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <FieldLabel>{children}</FieldLabel>;
}

function CardBody({ card, day, locale }: { card: DayCard; day: FortyDay; locale: Locale }) {
  switch (card.kind) {
    case "opening":
      return (
        <div className="flex flex-1 flex-col justify-center text-center">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">
            {fortyDaysUi[locale].day} {day.day} · {day.master[locale]}
          </div>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-lapis-deep sm:text-5xl text-balance">{card.title[locale]}</h1>
          <div className="mx-auto my-6 h-px w-16 bg-gold/60" />
          {card.text.map((p) => (
            <p key={p.en.slice(0, 20)} className="mt-2 text-lg leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
          <p className="mt-8 text-xs text-stone/70">{fortyDaysMeta.status[locale].split(".").slice(0, 2).join(".")}.</p>
        </div>
      );
    case "saying":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <blockquote className="mt-4 font-serif text-3xl leading-snug text-lapis-deep sm:text-4xl text-balance">
            <span className="text-gold">“</span>
            {card.quote[locale]}
            <span className="text-gold">”</span>
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-lapis-deep">— {day.master[locale]}</p>
          <p className="mt-2 text-xs leading-relaxed text-stone">{card.source[locale]}</p>
        </div>
      );
    case "meaning":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          {card.text.map((p) => (
            <p key={p.en.slice(0, 20)} className="mt-4 text-lg leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
          {card.quote && (
            <blockquote className="mt-6 border-l-2 border-gold pl-4 font-serif text-2xl leading-snug text-lapis-deep">
              {card.quote[locale]}
              {card.quoteSource && <span className="mt-2 block font-sans text-xs text-stone">{card.quoteSource[locale]}</span>}
            </blockquote>
          )}
        </div>
      );
    case "map":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <JourneyMap places={card.places} routes={card.routes} locale={locale} />
          <ul className="mt-3 space-y-1 text-sm text-lapis-deep">
            {card.legend.map((l) => (
              <li key={l.en} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-ruby" /> {l[locale]}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-stone">{card.caption[locale]}</p>
        </div>
      );
    case "context":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          {card.text.map((p) => (
            <p key={p.en.slice(0, 20)} className="mt-4 text-lg leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
        </div>
      );
    case "reflection":
      return (
        <div className="flex flex-1 flex-col justify-center text-center">
          <Label>{card.label[locale]}</Label>
          <p className="mt-6 font-serif text-3xl leading-snug text-lapis-deep text-balance">{card.question[locale]}</p>
          <p className="mt-6 text-sm text-stone">{card.hint[locale]}</p>
        </div>
      );
    case "practice":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <h2 className="font-serif text-3xl text-lapis-deep">{card.title[locale]}</h2>
          <ol className="mt-4 space-y-3">
            {card.steps.map((s, i) => (
              <li key={s.en.slice(0, 20)} className="flex gap-3 text-stone">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-lapis-deep">{i + 1}</span>
                <span className="leading-relaxed">{s[locale]}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-l-2 border-gold bg-parchment px-4 py-3 text-sm text-stone">{card.limit[locale]}</p>
        </div>
      );
    case "recall":
      return <RecallCard card={card} locale={locale} />;
    case "closing":
      return <ClosingCard card={card} day={day} locale={locale} />;
  }
}

function RecallCard({ card, locale }: { card: Extract<DayCard, { kind: "recall" }>; locale: Locale }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Label>
        {card.label[locale]} · {fortyDaysUi[locale].day} {card.fromDay}
      </Label>
      <p className="mt-3 text-stone">{card.intro[locale]}</p>
      <p className="mt-6 font-serif text-3xl leading-snug text-lapis-deep">{card.prompt[locale]}</p>
      <button
        type="button"
        onClick={() => setShown(true)}
        aria-expanded={shown}
        className={`mt-6 min-h-24 border border-dashed border-gold p-4 text-left transition-colors ${shown ? "bg-parchment" : "hover:bg-parchment/60"}`}
      >
        {shown ? (
          <span className="font-serif text-2xl leading-snug text-lapis-deep">{card.answer[locale]}</span>
        ) : (
          <span className="text-sm uppercase tracking-[0.2em] text-gold">{fortyDaysUi[locale].reveal}</span>
        )}
      </button>
    </div>
  );
}

function ClosingCard({ card, day, locale }: { card: Extract<DayCard, { kind: "closing" }>; day: FortyDay; locale: Locale }) {
  const ui = fortyDaysUi[locale];
  const { kept, keep } = useKeptDays();
  const done = kept.includes(day.day);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Label>{card.label[locale]}</Label>
      <button
        type="button"
        onClick={() => keep(day.day)}
        className={`mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 ${done ? "border border-gold text-lapis-deep" : "bg-lapis-deep text-ivory hover:bg-lapis"}`}
      >
        <Check className="h-4 w-4" /> {done ? ui.keptDone : ui.kept}
      </button>
      <p className="mt-6 font-serif text-2xl leading-snug text-lapis-deep">{card.text[locale]}</p>
      <ul className="mt-6 space-y-2">
        {card.links.map((l) => (
          <li key={l.to}>
            <AcademyLink href={localeHref(l.to, locale)} className="inline-flex items-center gap-2 text-lapis-deep underline decoration-gold/50 hover:text-ruby">
              {l.label[locale]} <ArrowRight className="h-3.5 w-3.5" />
            </AcademyLink>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-gold/30 pt-4 text-xs leading-relaxed text-stone">
        {card.sources.map((s) => (
          <p key={s.en.slice(0, 20)} className="mt-1">
            {s[locale]}
          </p>
        ))}
        <p className="mt-2">{fortyDaysMeta.credit[locale]}</p>
        <p className="mt-1 font-semibold text-lapis-deep">{fortyDaysMeta.status[locale]}</p>
      </div>
    </div>
  );
}

function JourneyMap({
  places,
  routes,
  locale,
}: {
  places: MapPlace[];
  routes: { from: string; to: string; dashed?: boolean }[];
  locale: Locale;
}) {
  const at = (id: string) => places.find((p) => p.id === id)!;
  return (
    <svg viewBox="0 0 560 320" className="mt-4 w-full border border-gold/30 bg-parchment" role="img" aria-label={places.map((p) => p.label[locale]).join(", ")}>
      {/* faint graticule */}
      {[80, 160, 240].map((y) => (
        <line key={`h${y}`} x1="0" x2="560" y1={y} y2={y} stroke="currentColor" className="text-gold/20" strokeWidth="0.5" />
      ))}
      {[140, 280, 420].map((x) => (
        <line key={`v${x}`} y1="0" y2="320" x1={x} x2={x} stroke="currentColor" className="text-gold/20" strokeWidth="0.5" />
      ))}
      {/* Caspian Sea and Aral Sea, as simple shapes */}
      <path d="M170 0 C 140 40, 125 90, 150 120 C 170 140, 175 170, 195 200 C 215 205, 230 190, 220 160 C 205 120, 230 80, 215 40 C 205 15, 195 0, 170 0 Z" className="fill-lapis/10" />
      <path d="M335 2 C 360 -2, 388 6, 386 22 C 384 36, 360 40, 342 32 C 328 26, 324 8, 335 2 Z" className="fill-lapis/10" />
      {routes.map((r) => {
        const a = at(r.from);
        const b = at(r.to);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 18;
        return (
          <path
            key={`${r.from}-${r.to}`}
            d={`M${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
            fill="none"
            stroke="currentColor"
            className={r.dashed ? "text-ruby/70" : "text-lapis-deep"}
            strokeWidth={r.dashed ? 2.5 : 3}
            strokeDasharray={r.dashed ? "6 6" : undefined}
          />
        );
      })}
      {places.map((p) => (
        <g key={p.id}>
          <circle cx={p.x} cy={p.y} r={p.key ? 8 : 5.5} className={p.key ? "fill-ruby" : "fill-lapis-deep"} stroke="white" strokeWidth="1.5" />
          <text
            x={p.x + (p.dx ?? 8)}
            y={p.y + (p.dy ?? 4)}
            textAnchor={p.anchor ?? "start"}
            className="fill-lapis-deep font-serif"
            fontSize="23"
          >
            {p.label[locale]}
          </text>
        </g>
      ))}
    </svg>
  );
}
