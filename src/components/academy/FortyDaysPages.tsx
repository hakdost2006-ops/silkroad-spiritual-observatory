import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { FieldLabel, PageHeader } from "../ui-primitives";
import { AcademyLink } from "./TuraniyaPage";
import { fortyDaysArc, fortyDaysMeta, fortyDaysUi, type ChainNode, type DayCard, type FortyDay, type MapBounds, type MapPlace, type MapRoute, type Motif } from "../../data/forty-days";
import { fortyDays } from "../../data/forty-days-days";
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

        <h2 className="font-serif text-3xl text-lapis-deep">{ui.howHeading}</h2>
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
          {fortyDaysArc.map((a) => (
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
  const nextDay = fortyDays.find((d) => d.day === day.day + 1);

  // A new day opens at its first card, even when the router reuses this component.
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setIndex(0);
  }, [day.day]);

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
          data-scroll-restoration-id={`forty-days-${locale}-${day.day}`}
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
          {index < total - 1 ? (
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="inline-flex h-12 items-center gap-2 bg-lapis-deep px-6 text-ivory hover:bg-lapis"
            >
              {ui.next} <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <AcademyLink
              href={localeHref(nextDay ? `/academy/forty-days/${nextDay.day}` : "/academy/forty-days", locale)}
              className="inline-flex h-12 items-center gap-2 bg-lapis-deep px-6 text-ivory hover:bg-lapis"
            >
              {nextDay ? `${ui.day} ${nextDay.day}` : ui.allDays} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          )}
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
          {card.original && (
            <div className="mt-5 border-l-2 border-gold/60 pl-3">
              <p className="font-serif text-lg italic leading-snug text-lapis">{card.original.text}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-stone">{card.original.note[locale]}</p>
            </div>
          )}
          <p className="mt-6 text-sm font-semibold text-lapis-deep">— {(card.speaker ?? day.master)[locale]}</p>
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
          <JourneyMap places={card.places} routes={card.routes} bounds={card.bounds} locale={locale} />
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
    case "chain":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <ChainDiagram tiers={card.tiers} locale={locale} />
          <p className="mt-4 text-sm leading-relaxed text-stone">{card.caption[locale]}</p>
        </div>
      );
    case "star":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <EightWords lit={card.lit} locale={locale} />
          <p className="mt-3 text-sm leading-relaxed text-stone">{card.caption[locale]}</p>
        </div>
      );
    case "motif":
      return (
        <div className="flex flex-1 flex-col justify-center">
          <Label>{card.label[locale]}</Label>
          <MotifArt motif={card.motif} />
          <p className="mt-4 text-center font-serif text-xl leading-snug text-lapis-deep">{card.caption[locale]}</p>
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
  const next = fortyDays.find((d) => d.day === day.day + 1);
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
      {next && (
        <AcademyLink
          href={localeHref(`/academy/forty-days/${next.day}`, locale)}
          className="mt-6 flex items-center justify-between gap-3 border border-gold/50 bg-parchment px-4 py-3 text-lapis-deep hover:border-ruby"
        >
          <span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-gold">
              {ui.day} {next.day} · {next.master[locale]}
            </span>
            <span className="font-serif text-xl">{next.title[locale]}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </AcademyLink>
      )}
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
      </div>
    </div>
  );
}

// ---------- Visuals ----------

type LonLat = [number, number];
const DEFAULT_BOUNDS: MapBounds = { west: 42, east: 71, south: 32, north: 46 };

// Simplified coastlines and rivers (lon, lat), enough to orient the eye; not a survey map.
const CASPIAN: LonLat[] = [
  [49, 46.8], [47.5, 45.5], [47, 44], [47.5, 43], [48.5, 41.8], [49.2, 40.5], [49.5, 39], [48.9, 38.4], [49, 37.5], [50.5, 37], [52, 36.8], [53.9, 37],
  [53.9, 38.5], [53, 39.5], [53, 40.8], [52.8, 41.7], [52.5, 42.8], [51.5, 43.3], [51.2, 44.5], [50.3, 44.6], [51, 45.3], [53, 45.3], [53, 46.5], [51.5, 47],
];
const ARAL: LonLat[] = [[58.3, 46.5], [59.8, 45.8], [61, 45], [61, 44], [59.9, 43.6], [58.6, 44.1], [58.1, 45.2]];
const RIVERS: { name: string; pts: LonLat[] }[] = [
  { name: "Amu Darya", pts: [[67.5, 37.2], [65.6, 37.9], [63.6, 39], [62, 40.5], [60.6, 41.6], [59.6, 42.5], [59, 43.4], [59.8, 44.4]] },
  { name: "Syr Darya", pts: [[71, 40.9], [69.6, 40.3], [68.8, 40.9], [68, 42], [67.8, 43], [66.5, 44], [65.5, 44.8], [63.5, 45.5], [61.5, 46]] },
  { name: "Zarafshan", pts: [[68.5, 39.4], [67, 39.65], [65.6, 40], [64.4, 39.8]] },
];

function projector(b: MapBounds) {
  const W = 560;
  const midLat = ((b.north + b.south) / 2) * (Math.PI / 180);
  const H = Math.round((W * (b.north - b.south)) / ((b.east - b.west) * Math.cos(midLat)));
  const xy = ([lon, lat]: LonLat): [number, number] => [((lon - b.west) / (b.east - b.west)) * W, ((b.north - lat) / (b.north - b.south)) * H];
  return { W, H, xy };
}

function smoothPath(pts: [number, number][], closed: boolean) {
  if (pts.length < 2) return "";
  const p = closed ? [...pts, pts[0], pts[1]] : pts;
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2;
    const my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  if (!closed) d += ` L${p[p.length - 1][0].toFixed(1)} ${p[p.length - 1][1].toFixed(1)}`;
  return closed ? `${d} Z` : d;
}

function JourneyMap({ places, routes, bounds, locale }: { places: MapPlace[]; routes: MapRoute[]; bounds?: MapBounds; locale: Locale }) {
  const b = bounds ?? DEFAULT_BOUNDS;
  const { W, H, xy } = projector(b);
  const at = (id: string) => {
    const p = places.find((q) => q.id === id)!;
    return xy([p.lon, p.lat]);
  };
  // Scale labels with the map: a small region gets the same visual weight as the wide one.
  const fs = Math.max(19, Math.min(24, H / 13));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full border border-gold/30 bg-parchment" role="img" aria-label={places.map((p) => p.label[locale]).join(", ")}>
      {[1, 2, 3].map((i) => (
        <line key={`h${i}`} x1="0" x2={W} y1={(H * i) / 4} y2={(H * i) / 4} stroke="currentColor" className="text-gold/20" strokeWidth="0.5" />
      ))}
      {[1, 2, 3].map((i) => (
        <line key={`v${i}`} y1="0" y2={H} x1={(W * i) / 4} x2={(W * i) / 4} stroke="currentColor" className="text-gold/20" strokeWidth="0.5" />
      ))}
      <path d={smoothPath(CASPIAN.map(xy), true)} className="fill-lapis/10" />
      <path d={smoothPath(ARAL.map(xy), true)} className="fill-lapis/10" />
      {RIVERS.map((r) => (
        <path key={r.name} d={smoothPath(r.pts.map(xy), false)} fill="none" stroke="currentColor" className="text-turquoise/60" strokeWidth="2" strokeLinecap="round" />
      ))}
      {routes.map((r) => {
        const [ax, ay] = at(r.from);
        const [bx, by] = at(r.to);
        const len = Math.hypot(bx - ax, by - ay);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2 - Math.min(24, len / 5);
        return (
          <path
            key={`${r.from}-${r.to}`}
            d={`M${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`}
            fill="none"
            stroke="currentColor"
            className={r.dashed ? "text-ruby/70" : "text-lapis-deep"}
            strokeWidth={r.dashed ? 2.5 : 3}
            strokeDasharray={r.dashed ? "6 6" : undefined}
          />
        );
      })}
      {places.map((p) => {
        const [x, y] = xy([p.lon, p.lat]);
        return (
          <g key={p.id}>
            <circle cx={x} cy={y} r={p.key ? 8 : 5.5} className={p.key ? "fill-ruby" : "fill-lapis-deep"} stroke="white" strokeWidth="1.5" />
            <text x={x + (p.dx ?? 8)} y={y + (p.dy ?? 4)} textAnchor={p.anchor ?? "start"} className="fill-lapis-deep font-serif" fontSize={fs} paintOrder="stroke" stroke="#f6efe0" strokeWidth="4" strokeLinejoin="round">
              {p.label[locale]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ChainDiagram({ tiers, locale }: { tiers: ChainNode[][]; locale: Locale }) {
  const node = (n: ChainNode, key: string) => (
    <div key={key} className={`px-3 py-2 text-center ${n.lit ? "border-2 border-ruby bg-ivory shadow-sm" : "border border-gold/50 bg-parchment"}`}>
      <div className={`font-serif text-lg leading-tight ${n.lit ? "text-ruby" : "text-lapis-deep"}`}>{n.label[locale]}</div>
      {n.sub && <div className="mt-0.5 text-[11px] uppercase tracking-[0.15em] text-stone">{n.sub[locale]}</div>}
    </div>
  );
  return (
    <div className="mt-4 border border-gold/30 bg-ivory/60 p-4">
      {tiers.map((tier, ti) => (
        <div key={ti}>
          {ti > 0 && (
            <div className="flex flex-col items-center" aria-hidden>
              <div className="h-4 w-px bg-gold" />
              <div className="h-px w-3/4 bg-gold" />
              <div className="h-3 w-px bg-gold/0" />
            </div>
          )}
          <div className={tier.length === 1 ? "mx-auto max-w-[16rem]" : "grid grid-cols-2 gap-2"}>{tier.map((n, i) => node(n, `${ti}-${i}`))}</div>
        </div>
      ))}
    </div>
  );
}

const EIGHT: { name: Record<Locale, string>; gloss: Record<Locale, string> }[] = [
  { name: { en: "Hush dar dam", uz: "Hush dar dam", ru: "Хуш дар дам" }, gloss: { en: "awareness in the breath", uz: "har nafasda hushyorlik", ru: "осознанность в дыхании" } },
  { name: { en: "Nazar bar qadam", uz: "Nazar bar qadam", ru: "Назар бар кадам" }, gloss: { en: "eyes on the step", uz: "nazar qadamda", ru: "взгляд на шаг" } },
  { name: { en: "Safar dar watan", uz: "Safar dar vatan", ru: "Сафар дар ватан" }, gloss: { en: "journey at home", uz: "vatanda safar", ru: "путешествие на родине" } },
  { name: { en: "Khalwat dar anjuman", uz: "Xilvat dar anjuman", ru: "Халват дар анджуман" }, gloss: { en: "solitude in the crowd", uz: "jamoa ichida xilvat", ru: "уединение среди людей" } },
  { name: { en: "Yad kard", uz: "Yodkard", ru: "Яд кард" }, gloss: { en: "remembering", uz: "yod etish", ru: "поминание" } },
  { name: { en: "Baz gasht", uz: "Bozgasht", ru: "Баз гашт" }, gloss: { en: "returning", uz: "qaytish", ru: "возвращение" } },
  { name: { en: "Nigah dasht", uz: "Nigohdosht", ru: "Нигах дашт" }, gloss: { en: "watchfulness", uz: "ko‘z-quloq bo‘lish", ru: "бдительность" } },
  { name: { en: "Yad dasht", uz: "Yoddosht", ru: "Яд дашт" }, gloss: { en: "abiding remembrance", uz: "doimiy yod", ru: "непрерывная память" } },
];

function EightWords({ lit, locale }: { lit: number[]; locale: Locale }) {
  const c = 120;
  const R = 84;
  const pt = (k: number, r: number): [number, number] => {
    const a = ((-90 + 45 * k) * Math.PI) / 180;
    return [c + r * Math.cos(a), c + r * Math.sin(a)];
  };
  const sq = (offset: number) => [0, 2, 4, 6].map((k) => pt(k + offset, R).join(",")).join(" ");
  return (
    <div className="mt-4 border border-gold/30 bg-parchment">
      <svg viewBox="0 0 240 240" className="mx-auto block w-1/2 max-w-[11rem] pt-3" role="img" aria-label={lit.map((i) => EIGHT[i].name[locale]).join(", ")}>
        <polygon points={sq(0)} fill="none" stroke="currentColor" className="text-gold/70" strokeWidth="2" />
        <polygon points={sq(1)} fill="none" stroke="currentColor" className="text-gold/70" strokeWidth="2" />
        <circle cx={c} cy={c} r={R * 0.4} fill="none" stroke="currentColor" className="text-gold/40" strokeWidth="1.5" />
        <circle cx={c} cy={c} r={5} className="fill-lapis-deep" />
        {EIGHT.map((_, k) => {
          const on = lit.includes(k);
          const [x, y] = pt(k, R);
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={on ? 15 : 12} className={on ? "fill-ruby" : "fill-ivory"} stroke="currentColor" strokeWidth="1.5" />
              <text x={x} y={y + 6} textAnchor="middle" fontSize="17" className={`font-serif ${on ? "fill-ivory" : "fill-stone"}`}>
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-gold/30 px-4 py-3 text-[13px] leading-snug">
        {EIGHT.map((w, k) => {
          const on = lit.includes(k);
          return (
            <li key={k} className={on ? "text-lapis-deep" : "text-stone/60"}>
              <span className={`font-serif ${on ? "text-ruby" : ""}`}>{k + 1}.</span>{" "}
              <span className={on ? "font-semibold" : ""}>{w.name[locale]}</span>
              {on && <span className="block pl-4 text-xs text-stone">{w.gloss[locale]}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Line art in the site's palette. Each motif is a quiet emblem for the day's idea.
function MotifArt({ motif }: { motif: Motif }) {
  const gold = "text-gold";
  const ink = "text-lapis-deep";
  const art: Partial<Record<Motif, React.ReactNode>> = {
    scale: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="160" y1="40" x2="160" y2="250" className={ink} />
        <path d="M120 250 h80" className={ink} />
        <circle cx="160" cy="36" r="7" className={gold} />
        <line x1="70" y1="78" x2="250" y2="78" className={ink} />
        <path d="M70 78 L40 150 M70 78 L100 150" className={gold} />
        <path d="M250 78 L220 150 M250 78 L280 150" className={gold} />
        <path d="M34 150 Q70 182 106 150 Z" className={gold} />
        <path d="M214 150 Q250 182 286 150 Z" className={gold} />
        <circle cx="62" cy="144" r="5" className="text-ruby" fill="currentColor" />
        <circle cx="76" cy="144" r="5" className="text-ruby" fill="currentColor" />
        <path d="M238 146 q12 -14 24 0" className="text-turquoise" />
      </g>
    ),
    scroll: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 60 h170 a20 20 0 0 1 0 40 h-10 v120 a20 20 0 0 1 -20 20 h-170 a20 20 0 0 1 0 -40 h10 v-120" className={ink} />
        <path d="M70 60 a20 20 0 0 0 0 40 h10" className={ink} />
        <path d="M40 200 a20 20 0 0 0 0 40" className={ink} />
        {[118, 140, 162, 184].map((y, i) => (
          <path key={y} d={`M100 ${y} q 30 -8 60 0 t ${i % 2 ? 40 : 55} 0`} className={i === 0 ? "text-ruby" : gold} />
        ))}
        <circle cx="205" cy="212" r="10" className="text-ruby" />
      </g>
    ),
    lamp: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 190 q80 40 160 0 q-20 -30 -80 -30 q-60 0 -80 30 z" className={ink} />
        <path d="M240 190 q30 -10 40 -40" className={ink} />
        <path d="M160 160 q-14 -30 0 -60 q14 30 0 60 z" className="text-ruby" />
        <path d="M120 250 h80" className={gold} />
        <path d="M160 222 v28" className={gold} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="160" cy="120" r={40 + i * 22} className="text-gold/40" strokeWidth="1.5" />
        ))}
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 320 280" className="mx-auto mt-4 w-full max-w-sm border border-gold/30 bg-parchment" aria-hidden>
      {art[motif] ?? art.lamp}
    </svg>
  );
}
