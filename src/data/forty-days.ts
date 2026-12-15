// 40 Days with the Masters: a free micro-learning chilla of the Turaniya academy (prototype, December 2026).
// One master a day, one idea per screen, about five minutes. Every saying is quoted from a Sufi Atlas
// translation made from the Persian / Arabic / Chagatai original, never from a copyrighted translation.
// Practices follow the limits of the Nafas class: natural breath only, no breath holds.
// Status: AI-assisted draft, awaiting the editor's review (Munir Samarkandi).
import type { Locale } from "../i18n/locale";

type T = Record<Locale, string>;

export type MapPlace = { id: string; label: T; lon: number; lat: number; dx?: number; dy?: number; anchor?: "start" | "end" | "middle"; key?: boolean };
export type MapRoute = { from: string; to: string; dashed?: boolean };
export type MapBounds = { west: number; east: number; south: number; north: number };
export type ChainNode = { label: T; sub?: T; parent?: number; lit?: boolean };
export type Motif = "scale" | "scroll" | "loom" | "bazaar" | "door" | "lamp" | "stone" | "cap" | "hourglass" | "vessels" | "footprints" | "wheel" | "sunflower" | "bread" | "rain" | "story";

export type Visual =
  | { kind: "map"; label: T; caption: T; places: MapPlace[]; routes: MapRoute[]; legend: T[]; bounds?: MapBounds }
  | { kind: "chain"; label: T; caption: T; tiers: ChainNode[][] }
  | { kind: "star"; label: T; caption: T; lit: number[] }
  | { kind: "motif"; label: T; caption: T; motif: Motif };

export type DayCard =
  | { kind: "opening"; title: T; text: T[] }
  | { kind: "saying"; label: T; quote: T; source: T; speaker?: T; original?: { text: string; note: T } }
  | { kind: "meaning"; label: T; text: T[]; quote?: T; quoteSource?: T }
  | Visual
  | { kind: "context"; label: T; text: T[] }
  | { kind: "reflection"; label: T; question: T; hint: T }
  | { kind: "practice"; label: T; title: T; steps: T[]; limit: T }
  | { kind: "recall"; label: T; intro: T; prompt: T; answer: T; fromDay: number }
  | { kind: "closing"; label: T; text: T; sources: T[]; links: { label: T; to: string }[] };

export type FortyDay = {
  day: number;
  master: T;
  title: T;
  dates: T;
  cards: DayCard[];
  // How this day's saying is split for later recall cards.
  recall: { prompt: T; answer: T };
};

export const RUTBAT_SOURCE: T = {
  en: "Yusuf Hamadani, Rutbat al-ḥayāt (The Rank of Life), ch. 1, printed p. 27. Persian text ed. M. A. Riyahi, Tehran 1983. Sufi Atlas translation.",
  uz: "Yusuf Hamadoniy, «Rutbat ul-hayot» (Hayot martabasi), 1-bob, nashrning 27-sahifasi. Fors matni: M. A. Riyohiy nashri, Tehron, 1983. Sufi Atlas tarjimasi.",
  ru: "Юсуф Хамадани, «Рутбат аль-хайат» («Степень жизни»), гл. 1, с. 27 печатного издания. Персидский текст под ред. М. А. Рияхи, Тегеран, 1983. Перевод Sufi Atlas.",
};

export const fortyDaysMeta = {
  title: { en: "40 Days with the Masters", uz: "Ustozlar bilan 40 kun", ru: "40 дней с учителями" } as T,
  eyebrow: { en: "Free daily course · a chilla in five-minute steps", uz: "Bepul kundalik kurs · besh daqiqalik qadamlarda chilla", ru: "Бесплатный ежедневный курс · чилла по пять минут" } as T,
  description: {
    en: "A forty-day retreat in small steps: each day one saying of a Central Asian master, translated by the Atlas from the original, with a map, a line of history, a question and a gentle practice. About five minutes a day.",
    uz: "Kichik qadamlardagi qirq kunlik chilla: har kuni Markaziy Osiyo ustozlaridan birining asl nusxadan Atlas tomonidan tarjima qilingan bitta so‘zi, xarita, bir-ikki jumla tarix, savol va yumshoq amal. Kuniga taxminan besh daqiqa.",
    ru: "Сорокадневное уединение малыми шагами: каждый день одно изречение одного из учителей Центральной Азии в переводе Атласа с оригинала, карта, строка истории, вопрос и мягкая практика. Около пяти минут в день.",
  } as T,
  how: [
    {
      en: "The Sufis taught in short forms: a saying, a hikmet, a daily wird. This course keeps that form. Each day is a short stack of cards: swipe, or tap the arrows, one idea per screen.",
      uz: "So‘fiylar qisqa shakllarda ta’lim berganlar: bir so‘z, bir hikmat, kundalik vird. Bu kurs shu shaklni saqlaydi. Har kun bir dasta qisqa kartadan iborat: barmog‘ingiz bilan suring yoki strelkalarni bosing, har ekranda bitta fikr.",
      ru: "Суфии учили короткими формами: изречение, хикмет, ежедневный вирд. Курс сохраняет эту форму. Каждый день — короткая стопка карточек: листайте пальцем или нажимайте стрелки, одна мысль на экран.",
    },
    {
      en: "The forty days follow the chain: Yusuf Hamadani, then Ghijduvani and the Khwajagan, then Naqshband and Ahrar, with the Turkic shaykhs of Yassavi's line, Kubra and his heirs, and the women masters woven in.",
      uz: "Qirq kun silsila bo‘ylab boradi: Yusuf Hamadoniy, so‘ng G‘ijduvoniy va Xojagon, so‘ng Naqshband va Ahror; ular orasida Yassaviy yo‘lidagi turk mashoyixi, Kubro va uning vorislari hamda ayol ustozlar ham bor.",
      ru: "Сорок дней следуют цепи: Юсуф Хамадани, затем Гиждувани и Ходжаган, затем Накшбанд и Ахрар; между ними — тюркские шейхи линии Ясави, Кубра и его наследники, а также женщины-наставницы.",
    },
    {
      en: "There are no points, streaks or leaderboards. A recall card brings back an earlier saying now and then, as remembrance returns to what it loves. Miss a day and simply continue: adab first.",
      uz: "Bu yerda ball, ketma-ketlik hisobi yoki reyting yo‘q. Vaqti-vaqti bilan eslatma karta avvalgi so‘zni qaytaradi — zikr sevganiga qaytgani kabi. Bir kun qolib ketsa, shunchaki davom eting: avvalo odob.",
      ru: "Здесь нет баллов, серий и рейтингов. Время от времени карточка-напоминание возвращает прежнее изречение — как поминание возвращается к любимому. Пропустили день — просто продолжайте: прежде всего адаб.",
    },
  ] as T[],
  status: {
    en: "Prototype. AI-assisted draft, awaiting the editor's review. Days 1–10 are open; Days 11–40 are in preparation.",
    uz: "Sinov nusxasi. Sun’iy intellekt yordamida tayyorlangan qoralama, muharrir ko‘rigini kutmoqda. 1–10-kunlar ochiq; 11–40-kunlar tayyorlanmoqda.",
    ru: "Прототип. Черновик, подготовленный с помощью ИИ, ожидает проверки редактора. Дни 1–10 открыты; дни 11–40 готовятся.",
  } as T,
  credit: {
    en: "Translations: Munir Samarkandi and the Navoi Society, with AI assistance · CC BY-NC 4.0",
    uz: "Tarjimalar: Munir Samarqandiy va Navoiy jamiyati, sun’iy intellekt yordamida · CC BY-NC 4.0",
    ru: "Переводы: Мунир Самарканди и Общество Навои, с помощью ИИ · CC BY-NC 4.0",
  } as T,
};

export const fortyDaysUi = {
  en: {
    day: "Day",
    of: "of 40",
    open: "Begin Day 1",
    openDay: "Open",
    soon: "In preparation",
    next: "Next",
    prev: "Back",
    reveal: "Tap to remember",
    kept: "Keep this day",
    keptDone: "Kept. Return tomorrow, or whenever you can.",
    allDays: "All forty days",
    swipe: "Swipe or use the arrows",
    back: "Back to Turaniya",
    howHeading: "How it works",
    daysHeading: "The forty days",
    status: "Status",
    card: "Card",
  },
  uz: {
    day: "Kun",
    of: "/ 40",
    open: "1-kunni boshlash",
    openDay: "Ochish",
    soon: "Tayyorlanmoqda",
    next: "Keyingi",
    prev: "Orqaga",
    reveal: "Eslash uchun bosing",
    kept: "Bu kunni saqlash",
    keptDone: "Saqlandi. Ertaga yoki imkon bo‘lganda qayting.",
    allDays: "Barcha qirq kun",
    swipe: "Suring yoki strelkalardan foydalaning",
    back: "Turaniyaga qaytish",
    howHeading: "Qanday ishlaydi",
    daysHeading: "Qirq kun",
    status: "Holati",
    card: "Karta",
  },
  ru: {
    day: "День",
    of: "из 40",
    open: "Начать день 1",
    openDay: "Открыть",
    soon: "Готовится",
    next: "Далее",
    prev: "Назад",
    reveal: "Нажмите, чтобы вспомнить",
    kept: "Сохранить этот день",
    keptDone: "Сохранено. Возвращайтесь завтра или когда сможете.",
    allDays: "Все сорок дней",
    swipe: "Листайте или используйте стрелки",
    back: "Вернуться в Туранию",
    howHeading: "Как это устроено",
    daysHeading: "Сорок дней",
    status: "Статус",
    card: "Карточка",
  },
} satisfies Record<Locale, Record<string, string>>;

export const places = {
  baghdad: { id: "baghdad", label: { en: "Baghdad", uz: "Bag‘dod", ru: "Багдад" }, lon: 44.4, lat: 33.3, dx: 0, dy: 26, anchor: "middle" },
  hamadan: { id: "hamadan", label: { en: "Hamadan", uz: "Hamadon", ru: "Хамадан" }, lon: 48.5, lat: 34.8, dx: 0, dy: -16, anchor: "middle" },
  merv: { id: "merv", label: { en: "Merv", uz: "Marv", ru: "Мерв" }, lon: 61.8, lat: 37.6, dx: -14, dy: 8, anchor: "end" },
  herat: { id: "herat", label: { en: "Herat", uz: "Hirot", ru: "Герат" }, lon: 62.2, lat: 34.35, dx: 14, dy: 8, anchor: "start" },
  bukhara: { id: "bukhara", label: { en: "Bukhara", uz: "Buxoro", ru: "Бухара" }, lon: 64.4, lat: 39.8, dx: -14, dy: 20, anchor: "end" },
  ghijduvan: { id: "ghijduvan", label: { en: "Ghijduvan", uz: "G‘ijduvon", ru: "Гиждуван" }, lon: 64.7, lat: 40.1, dx: -8, dy: -14, anchor: "end" },
  yasi: { id: "yasi", label: { en: "Yasi (Turkestan)", uz: "Yassi (Turkiston)", ru: "Яссы (Туркестан)" }, lon: 68.25, lat: 43.3, dx: -12, dy: 8, anchor: "end" },
  sayram: { id: "sayram", label: { en: "Sayram", uz: "Sayram", ru: "Сайрам" }, lon: 69.75, lat: 42.3, dx: 12, dy: 6, anchor: "start" },
  otrar: { id: "otrar", label: { en: "Otrar (Arslan Bab)", uz: "O‘tror (Arslonbob)", ru: "Отрар (Арслан-Баб)" }, lon: 68.3, lat: 42.85, dx: -12, dy: 22, anchor: "end" },
  tashkent: { id: "tashkent", label: { en: "Tashkent (Shash)", uz: "Toshkent (Shosh)", ru: "Ташкент (Шаш)" }, lon: 69.25, lat: 41.3, dx: 12, dy: 6, anchor: "start" },
  samarkand: { id: "samarkand", label: { en: "Samarkand", uz: "Samarqand", ru: "Самарканд" }, lon: 66.96, lat: 39.65, dx: 12, dy: 6, anchor: "start" },
  urgench: { id: "urgench", label: { en: "Urgench", uz: "Urganch", ru: "Ургенч" }, lon: 59.15, lat: 42.3, dx: 12, dy: 6, anchor: "start" },
  aqqurghan: { id: "aqqurghan", label: { en: "Aq Qurghan (Hakim Ata)", uz: "Oqqo‘rg‘on (Hakim ota)", ru: "Аккурган (Хаким-ата)" }, lon: 58.9, lat: 43.05, dx: 12, dy: -6, anchor: "start" },
} satisfies Record<string, MapPlace>;

export const WIDE: MapBounds = { west: 42, east: 71, south: 32, north: 46 };


// Outline of the arc, shown on the course page until each day is built (titles only).
export const fortyDaysArc: { range: string; title: T }[] = [
  { range: "1–10", title: { en: "Roots: Hamadani, Ghijduvani and the Turkic shaykhs", uz: "Ildizlar: Hamadoniy, G‘ijduvoniy va turk mashoyixi", ru: "Корни: Хамадани, Гиждувани и тюркские шейхи" } },
  { range: "11–20", title: { en: "The Khwajagan and their Kubrawi friends", uz: "Xojagon va ularning kubraviy do‘stlari", ru: "Ходжаган и их друзья-кубравиты" } },
  { range: "21–30", title: { en: "Naqshband and his circle", uz: "Naqshband va uning davrasi", ru: "Накшбанд и его круг" } },
  { range: "31–40", title: { en: "Ahrar, the women masters, and the return", uz: "Ahror, ayol ustozlar va qaytish", ru: "Ахрар, женщины-наставницы и возвращение" } },
];
