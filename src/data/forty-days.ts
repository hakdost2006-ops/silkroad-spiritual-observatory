// 40 Days with the Masters: a free micro-learning chilla of the Turaniya academy (prototype, December 2026).
// One master a day, one idea per screen, about five minutes. Every saying is quoted from a Sufi Atlas
// translation made from the Persian / Arabic / Chagatai original, never from a copyrighted translation.
// Practices follow the limits of the Nafas class: natural breath only, no breath holds.
// Status: AI-assisted draft, awaiting the editor's review (Munir Samarkandi).
import type { Locale } from "../i18n/locale";

type T = Record<Locale, string>;

export type MapPlace = { id: string; label: T; x: number; y: number; dx?: number; dy?: number; anchor?: "start" | "end" | "middle"; key?: boolean };
export type MapRoute = { from: string; to: string; dashed?: boolean };

export type DayCard =
  | { kind: "opening"; title: T; text: T[] }
  | { kind: "saying"; label: T; quote: T; source: T }
  | { kind: "meaning"; label: T; text: T[]; quote?: T; quoteSource?: T }
  | { kind: "map"; label: T; caption: T; places: MapPlace[]; routes: MapRoute[]; legend: T[] }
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
};

const RUTBAT_SOURCE: T = {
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
    en: "Prototype. AI-assisted draft, awaiting the editor's review. Day 1 is open; Days 2–40 are in preparation.",
    uz: "Sinov nusxasi. Sun’iy intellekt yordamida tayyorlangan qoralama, muharrir ko‘rigini kutmoqda. 1-kun ochiq; 2–40-kunlar tayyorlanmoqda.",
    ru: "Прототип. Черновик, подготовленный с помощью ИИ, ожидает проверки редактора. День 1 открыт; дни 2–40 готовятся.",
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

// Simple equirectangular sketch: x = (lon - 42) * 20, y = (45 - lat) * 24, in a 560 x 320 box.
const places: MapPlace[] = [
  { id: "baghdad", label: { en: "Baghdad", uz: "Bag‘dod", ru: "Багдад" }, x: 47, y: 281, dx: 0, dy: 28, anchor: "middle" },
  { id: "hamadan", label: { en: "Hamadan", uz: "Hamadon", ru: "Хамадан" }, x: 130, y: 245, dx: 0, dy: -16, anchor: "middle", key: true },
  { id: "merv", label: { en: "Merv", uz: "Marv", ru: "Мерв" }, x: 396, y: 178, dx: -14, dy: 8, anchor: "end", key: true },
  { id: "herat", label: { en: "Herat", uz: "Hirot", ru: "Герат" }, x: 404, y: 256, dx: 14, dy: 8, anchor: "start" },
  { id: "bukhara", label: { en: "Bukhara", uz: "Buxoro", ru: "Бухара" }, x: 448, y: 125, dx: -14, dy: 20, anchor: "end" },
  { id: "ghijduvan", label: { en: "Ghijduvan", uz: "G‘ijduvon", ru: "Гиждуван" }, x: 454, y: 118, dx: -8, dy: -14, anchor: "end" },
  { id: "turkestan", label: { en: "Yasi (Turkestan)", uz: "Yassi (Turkiston)", ru: "Яссы (Туркестан)" }, x: 525, y: 41, dx: -12, dy: 8, anchor: "end" },
];

export const fortyDays: FortyDay[] = [
  {
    day: 1,
    master: { en: "Yusuf Hamadani", uz: "Yusuf Hamadoniy", ru: "Юсуф Хамадани" },
    title: { en: "The living one is the one at rest", uz: "Tirik — orom topganidir", ru: "Живой — тот, кто обрёл покой" },
    dates: { en: "d. 1140", uz: "v. 1140", ru: "ум. 1140" },
    cards: [
      {
        kind: "opening",
        title: { en: "The living one is the one at rest", uz: "Tirik — orom topganidir", ru: "Живой — тот, кто обрёл покой" },
        text: [
          {
            en: "Forty days, one master a day, about five minutes. A chilla in small steps.",
            uz: "Qirq kun, har kuni bir ustoz, taxminan besh daqiqa. Kichik qadamlardagi chilla.",
            ru: "Сорок дней, каждый день один учитель, около пяти минут. Чилла малыми шагами.",
          },
          {
            en: "We begin where the Masters of Central Asia begin their chain: with Khwaja Yusuf Hamadani.",
            uz: "Markaziy Osiyo Xojagoni o‘z silsilasini kimdan boshlagan bo‘lsa, biz ham undan boshlaymiz: Xoja Yusuf Hamadoniydan.",
            ru: "Мы начинаем там, где начинают свою цепь Ходжаган Центральной Азии: с Ходжи Юсуфа Хамадани.",
          },
        ],
      },
      {
        kind: "saying",
        label: { en: "The saying", uz: "So‘z", ru: "Изречение" },
        quote: {
          en: "Know that, among the people of insight and certainty, the living one is the one who is at rest, and life is to be at rest.",
          uz: "Bilgilki, basirat va yaqin (ishonch) ahli nazdida tirik — orom topgan kishidir, hayot esa — orom topishdir.",
          ru: "Знай: в глазах людей прозрения и достоверности живой — тот, кто обрёл покой, а жизнь — это пребывание в покое.",
        },
        source: RUTBAT_SOURCE,
      },
      {
        kind: "meaning",
        label: { en: "What he means", uz: "Mazmuni", ru: "О чём это" },
        text: [
          {
            en: "Everything rests in something. When it is near, we grow calm; when it is gone, we grow restless. What we rest in is what we live by.",
            uz: "Har bir narsa nimadadir orom topadi. U yaqin bo‘lsa, tinchlanamiz; yo‘qolsa, bezovtalanamiz. Nimada orom topsak, o‘sha bilan yashaymiz.",
            ru: "Всё обретает покой в чём-то. Когда это рядом, мы успокаиваемся; когда его нет, становимся беспокойны. В чём мы находим покой, тем мы и живём.",
          },
          {
            en: "Hamadani's question is not whether you rest, but where. Later in the same treatise he puts it in one line:",
            uz: "Hamadoniyning savoli orom topasizmi-yo‘qmi emas, balki qayerda orom topasiz, degan savoldir. Shu risolaning keyingi sahifalarida u buni bir jumlada aytadi:",
            ru: "Вопрос Хамадани не в том, обретаете ли вы покой, а в том, где. Дальше в том же трактате он говорит это одной строкой:",
          },
        ],
        quote: {
          en: "Until the resting place changes, life does not change.",
          uz: "Orom joyi o‘zgarmaguncha, hayot o‘zgarmaydi.",
          ru: "Пока не изменится место покоя, не изменится и жизнь.",
        },
        quoteSource: { en: "Rutbat al-ḥayāt, ch. 2, printed p. 31.", uz: "«Rutbat ul-hayot», 2-bob, 31-sahifa.", ru: "«Рутбат аль-хайат», гл. 2, с. 31." },
      },
      {
        kind: "map",
        label: { en: "Where he walked", uz: "U yurgan yo‘llar", ru: "Его пути" },
        caption: {
          en: "From Hamadan to Baghdad to learn; to Merv, Herat and Bukhara to teach. Dotted lines: the two heirs the Khwajagan remembered, Ghijduvani and Yassavi.",
          uz: "Ilm olish uchun Hamadondan Bag‘dodga; ta’lim berish uchun Marv, Hirot va Buxoroga. Nuqtali chiziqlar: Xojagon eslagan ikki vorisi — G‘ijduvoniy va Yassaviy.",
          ru: "Из Хамадана в Багдад — учиться; в Мерв, Герат и Бухару — учить. Пунктир: два наследника, которых помнят Ходжаган, — Гиждувани и Ясави.",
        },
        places,
        routes: [
          { from: "hamadan", to: "baghdad" },
          { from: "baghdad", to: "merv" },
          { from: "merv", to: "herat" },
          { from: "merv", to: "bukhara" },
          { from: "bukhara", to: "ghijduvan", dashed: true },
          { from: "bukhara", to: "turkestan", dashed: true },
        ],
        legend: [
          { en: "Hamadan: born nearby, c. 1048", uz: "Hamadon: shu atrofda tug‘ilgan, taxm. 1048", ru: "Хамадан: родился неподалёку, ок. 1048" },
          { en: "Merv: his tomb, 1140", uz: "Marv: maqbarasi, 1140", ru: "Мерв: его гробница, 1140" },
        ],
      },
      {
        kind: "context",
        label: { en: "In history", uz: "Tarixda", ru: "В истории" },
        text: [
          {
            en: "Yusuf Hamadani was born near Hamadan in western Iran around 1048 and trained as a scholar in Baghdad. He taught for decades in Merv, Herat and Bukhara, died in 1140, and is buried at Merv.",
            uz: "Yusuf Hamadoniy taxminan 1048-yilda g‘arbiy Erondagi Hamadon yaqinida tug‘ilgan va Bag‘dodda olim sifatida ta’lim olgan. U o‘nlab yillar davomida Marv, Hirot va Buxoroda dars bergan, 1140-yilda vafot etgan va Marvda dafn qilingan.",
            ru: "Юсуф Хамадани родился около 1048 года близ Хамадана на западе Ирана и получил богословское образование в Багдаде. Десятилетиями он учил в Мерве, Герате и Бухаре, умер в 1140 году и похоронен в Мерве.",
          },
          {
            en: "The Khwajagan remembered both Ghijduvani and Yassavi as his disciples, so two great roads of Central Asian Sufism begin with him. The Rank of Life is a short Persian treatise of his in fourteen chapters.",
            uz: "Xojagon G‘ijduvoniy va Yassaviyni uning shogirdlari deb eslaydi; shu bois Markaziy Osiyo so‘fiyligining ikki buyuk yo‘li undan boshlanadi. «Hayot martabasi» — uning o‘n to‘rt bobdan iborat qisqa forsiy risolasi.",
            ru: "Ходжаган помнят и Гиждувани, и Ясави как его учеников, поэтому два великих пути суфизма Центральной Азии начинаются с него. «Степень жизни» — его короткий персидский трактат в четырнадцати главах.",
          },
        ],
      },
      {
        kind: "reflection",
        label: { en: "Reflect", uz: "Tafakkur", ru: "Размышление" },
        question: {
          en: "What is the one thing whose absence makes you most restless? Is that where your heart is resting?",
          uz: "Qaysi narsaning yo‘qligi sizni eng ko‘p bezovta qiladi? Qalbingiz aynan o‘sha narsada orom topmayaptimi?",
          ru: "Отсутствие чего беспокоит вас больше всего? Не там ли сейчас покоится ваше сердце?",
        },
        hint: {
          en: "No need to answer quickly, or to anyone. Carry the question with you.",
          uz: "Tez javob berish shart emas, hech kimga ham. Savolni o‘zingiz bilan olib yuring.",
          ru: "Не нужно отвечать сразу и никому. Просто носите этот вопрос с собой.",
        },
      },
      {
        kind: "practice",
        label: { en: "Today's practice", uz: "Bugungi amal", ru: "Практика дня" },
        title: { en: "Three pauses", uz: "Uch to‘xtash", ru: "Три остановки" },
        steps: [
          {
            en: "Three times today (on waking, at midday, before sleep) stop for the length of three ordinary breaths.",
            uz: "Bugun uch marta (uyg‘onganda, peshin chog‘ida, uxlashdan oldin) uchta odatiy nafas davomida to‘xtang.",
            ru: "Сегодня три раза (после пробуждения, в полдень, перед сном) остановитесь на три обычных вдоха-выдоха.",
          },
          {
            en: "Do not change the breath. Ask quietly: what is my heart resting in, right now?",
            uz: "Nafasni o‘zgartirmang. Ichingizda sekin so‘rang: qalbim hozir nimada orom topyapti?",
            ru: "Не меняйте дыхание. Тихо спросите себя: в чём сейчас покоится моё сердце?",
          },
          {
            en: "Only notice. No judging, no fixing. If you pray, the moment after a prayer is a good place for it.",
            uz: "Faqat payqang. Hukm chiqarmang, tuzatishga urinmang. Namoz o‘qisangiz, namozdan keyingi lahza buning uchun yaxshi vaqt.",
            ru: "Только замечайте. Не судите и не исправляйте. Если вы молитесь, хорошее время — сразу после молитвы.",
          },
        ],
        limit: {
          en: "Natural breath only, as in the Nafas class: no breath holds. If you feel unwell, stop and rest.",
          uz: "Nafas darsidagidek faqat tabiiy nafas: nafasni ushlab turish yo‘q. O‘zingizni yomon his qilsangiz, to‘xtang va dam oling.",
          ru: "Только естественное дыхание, как в занятии «Нафас»: без задержек дыхания. Если почувствуете себя плохо, остановитесь и отдохните.",
        },
      },
      {
        kind: "recall",
        label: { en: "Recall", uz: "Eslash", ru: "Вспомнить" },
        intro: {
          en: "On later days a card like this brings back an earlier saying, the way remembrance returns. Today, try to finish the first one:",
          uz: "Keyingi kunlarda shunday karta avvalgi so‘zni qaytaradi, zikr qaytgani kabi. Bugun birinchisini davom ettirib ko‘ring:",
          ru: "В следующие дни такая карточка будет возвращать прежнее изречение, как возвращается поминание. Сегодня попробуйте закончить первое:",
        },
        prompt: {
          en: "“The living one is the one who is …”",
          uz: "«Tirik — …»",
          ru: "«Живой — тот, кто …»",
        },
        answer: {
          en: "“… at rest, and life is to be at rest.” Yusuf Hamadani",
          uz: "«… orom topgan kishidir, hayot esa — orom topishdir.» Yusuf Hamadoniy",
          ru: "«… обрёл покой, а жизнь — это пребывание в покое». Юсуф Хамадани",
        },
        fromDay: 1,
      },
      {
        kind: "closing",
        label: { en: "End of Day 1", uz: "1-kun yakuni", ru: "Конец дня 1" },
        text: {
          en: "Tomorrow: Ghijduvani, who, the tradition says, met Hamadani in Bukhara as a young man.",
          uz: "Ertaga: rivoyatga ko‘ra, yoshligida Buxoroda Hamadoniy bilan uchrashgan G‘ijduvoniy.",
          ru: "Завтра: Гиждувани, который, по преданию, в юности встретил Хамадани в Бухаре.",
        },
        sources: [
          RUTBAT_SOURCE,
          {
            en: "History: Hamid Algar, Encyclopaedia Iranica, “Hamadānī, Abū Yaʿqūb Yūsuf” (facts only; wording our own).",
            uz: "Tarix: Hamid Algar, Encyclopaedia Iranica, “Hamadānī, Abū Yaʿqūb Yūsuf” (faqat dalillar; matn bizniki).",
            ru: "История: Хамид Алгар, Encyclopaedia Iranica, “Hamadānī, Abū Yaʿqūb Yūsuf” (только факты; формулировки наши).",
          },
        ],
        links: [
          { label: { en: "Yusuf Hamadani in the Atlas", uz: "Atlasda Yusuf Hamadoniy", ru: "Юсуф Хамадани в Атласе" }, to: "/masters/yusuf-hamadani" },
          { label: { en: "Read The Rank of Life", uz: "«Hayot martabasi»ni o‘qish", ru: "Читать «Степень жизни»" }, to: "/editions/rutbat-al-hayat" },
        ],
      },
    ],
  },
];

// Outline of the arc, shown on the course page until each day is built (titles only).
export const fortyDaysArc: { range: string; title: T }[] = [
  { range: "1", title: { en: "Yusuf Hamadani", uz: "Yusuf Hamadoniy", ru: "Юсуф Хамадани" } },
  { range: "2–10", title: { en: "Ghijduvani and the Khwajagan", uz: "G‘ijduvoniy va Xojagon", ru: "Гиждувани и Ходжаган" } },
  { range: "11–16", title: { en: "Yassavi and the Turkic shaykhs", uz: "Yassaviy va turk mashoyixi", ru: "Ясави и тюркские шейхи" } },
  { range: "17–21", title: { en: "Kubra and his heirs", uz: "Kubro va uning vorislari", ru: "Кубра и его наследники" } },
  { range: "22–30", title: { en: "Naqshband and his circle", uz: "Naqshband va uning davrasi", ru: "Накшбанд и его круг" } },
  { range: "31–36", title: { en: "Ahrar and the later Masters", uz: "Ahror va keyingi ustozlar", ru: "Ахрар и поздние учителя" } },
  { range: "37–40", title: { en: "Women of the path, and the return", uz: "Yo‘l ayollari va qaytish", ru: "Женщины пути и возвращение" } },
];
