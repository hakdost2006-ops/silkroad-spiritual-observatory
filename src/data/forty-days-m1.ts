// 40 Days with the Masters, Movement I (Days 2-10): Hamadani, Ghijduvani and the Turkic shaykhs.
// Quotations: Sufi Atlas draft translations. Rutbat al-hayat ed. Riyahi (Tehran 1983); Ghijduvani's Testament,
// Majlis Library ms 17920; Rashahat ed. Mu'iniyan (Tehran 1977); Yassavi, Hikmet 1 (2022 Tashkent reading text).
import type { Locale } from "../i18n/locale";
import { RUTBAT_SOURCE, WIDE, places } from "./forty-days";
import { buildDay } from "./forty-days-build";

type T = Record<Locale, string>;

export const rashahat = (p: string): T => ({
  en: `Kashifi, Rashaḥāt ʿayn al-ḥayāt, ed. ʿA. A. Muʿiniyan (Tehran 1977), printed p. ${p}. Sufi Atlas translation.`,
  uz: `Koshifiy, «Rashahot ayn ul-hayot», ʿA. A. Muʿiniyon nashri (Tehron, 1977), ${p}-sahifa. Sufi Atlas tarjimasi.`,
  ru: `Кашифи, «Рашахат айн аль-хайат», изд. А. А. Муиниян (Тегеран, 1977), с. ${p}. Перевод Sufi Atlas.`,
});

const rutbat = (ch: number, p: number): T => ({
  en: RUTBAT_SOURCE.en.replace("ch. 1, printed p. 27", `ch. ${ch}, printed p. ${p}`),
  uz: RUTBAT_SOURCE.uz.replace("1-bob, nashrning 27-sahifasi", `${ch}-bob, nashrning ${p}-sahifasi`),
  ru: RUTBAT_SOURCE.ru.replace("гл. 1, с. 27", `гл. ${ch}, с. ${p}`),
});

const testament = (page: number): T => ({
  en: `ʿAbd al-Khaliq Ghijduvani (ascribed), Testament (Waṣiyyat-nāma), Majlis Library, Tehran, ms 17920, page ${page}. Sufi Atlas translation from the Persian.`,
  uz: `Abdulxoliq G‘ijduvoniyga nisbat berilgan «Vasiyatnoma», Tehron, Majlis kutubxonasi, 17920-qo‘lyozma, ${page}-sahifa. Fors tilidan Sufi Atlas tarjimasi.`,
  ru: `Абдулхалик Гиждувани (приписывается), «Завещание» («Васият-наме»), библиотека Меджлиса, Тегеран, рук. 17920, с. ${page}. Перевод Sufi Atlas с персидского.`,
});

const mastersLink = (slug: string, label: T) => ({ label, to: `/masters/${slug}` });
const hamadaniLink = mastersLink("yusuf-hamadani", { en: "Yusuf Hamadani in the Atlas", uz: "Atlasda Yusuf Hamadoniy", ru: "Юсуф Хамадани в Атласе" });
const ghijduvaniLink = mastersLink("abd-al-khaliq-ghujdawani", { en: "Ghijduvani in the Atlas", uz: "Atlasda G‘ijduvoniy", ru: "Гиждувани в Атласе" });
const rankLink = { label: { en: "Read The Rank of Life", uz: "«Hayot martabasi»ni o‘qish", ru: "Читать «Степень жизни»" }, to: "/editions/rutbat-al-hayat" };
const nafasLink = { label: { en: "The Nafas class", uz: "Nafas darsi", ru: "Занятие «Нафас»" }, to: "/academy/nafas" };
const yassaviLink = mastersLink("ahmad-yasawi", { en: "Ahmad Yassavi in the Atlas", uz: "Atlasda Ahmad Yassaviy", ru: "Ахмад Ясави в Атласе" });
const hakimLink = mastersLink("hakim-ata", { en: "Hakim Ata in the Atlas", uz: "Atlasda Hakim ota", ru: "Хаким-ата в Атласе" });

const eightWords = {
  en: "The eight phrases: Ghijduvani's eight short Persian sayings, on which, says the Rashaḥāt, the path of the Khwajagan rests (p. 38).",
  uz: "Sakkiz ibora: G‘ijduvoniyning sakkiz qisqa forscha so‘zi. «Rashahot»ga ko‘ra, Xojagon yo‘li shularga asoslanadi (38-sahifa).",
  ru: "Восемь фраз: восемь коротких персидских изречений Гиждувани, на которых, по «Рашахат», стоит путь Ходжаган (с. 38).",
};

export const movementOne = [
  // ---------------- Day 2 ----------------
  buildDay({
    day: 2,
    master: { en: "Yusuf Hamadani", uz: "Yusuf Hamadoniy", ru: "Юсуф Хамадани" },
    title: { en: "Enough is a measure", uz: "Yetarli — bu o‘lchov", ru: "Достаточно — это мера" },
    dates: { en: "d. 1140", uz: "v. 1140", ru: "ум. 1140" },
    lead: [
      {
        en: "Yesterday Hamadani asked where your heart rests. Today he goes to the bazaar.",
        uz: "Kecha Hamadoniy qalbingiz qayerda orom topishini so‘radi. Bugun u bozorga boradi.",
        ru: "Вчера Хамадани спросил, где покоится ваше сердце. Сегодня он идёт на базар.",
      },
    ],
    quote: {
      en: "If he is a man of the bazaar, let him go to the shop as much as need requires; if he is a merchant, let him trade to the measure of what clothing and maintenance require; if he is a craftsman, let him work to the measure of necessity for himself and his household.",
      uz: "Agar bozor ahlidan bo‘lsa, do‘konga ehtiyoj qancha talab qilsa, shuncha borsin; agar savdogar bo‘lsa, kiyim va tirikchilik qancha talab qilsa, shu o‘lchovda savdo qilsin; agar hunarmand bo‘lsa, o‘zi va ahli ayoli uchun zarurat o‘lchovida ishlasin.",
      ru: "Если он человек базара, пусть ходит в лавку столько, сколько требует нужда; если купец — пусть торгует в меру того, что требуют одежда и пропитание; если ремесленник — пусть работает в меру необходимого для себя и своей семьи.",
    },
    source: rutbat(2, 30),
    meaning: [
      {
        en: "Hamadani does not tell the shopkeeper to close the shop. He gives him a measure: need. Work for what the body and the household need, and stop there.",
        uz: "Hamadoniy do‘kondorga do‘konni yop demaydi. U unga o‘lchov beradi: ehtiyoj. Tanangiz va oilangizga nima kerak bo‘lsa, shuning uchun ishlang va o‘sha yerda to‘xtang.",
        ru: "Хамадани не велит лавочнику закрыть лавку. Он даёт ему меру: нужду. Работайте ради того, что нужно телу и дому, и на этом остановитесь.",
      },
      {
        en: "What is past the measure he calls the world's superfluous business, to be kept far from: it is where the heart starts to rest in the world again. He says it plainly on the same page:",
        uz: "O‘lchovdan oshganini u dunyoning ortiqcha ishi deydi va undan uzoq turishni buyuradi: qalb yana dunyoda orom topa boshlaydigan joy shu. U buni shu sahifaning o‘zida ochiq aytadi:",
        ru: "То, что сверх меры, он называет лишними делами мира, от которых надо держаться подальше: там сердце снова начинает обретать покой в мире. Он говорит это прямо на той же странице:",
      },
    ],
    meaningQuote: {
      en: "Necessity is measured and bounded, not unlimited and extended.",
      uz: "Zarurat o‘lchovli va chegaralidir, cheksiz va kengaytirilgan emas.",
      ru: "Необходимое отмерено и ограничено, а не безгранично и не растянуто.",
    },
    meaningQuoteSource: { en: "Rutbat al-ḥayāt, ch. 2, printed p. 30.", uz: "«Rutbat ul-hayot», 2-bob, 30-sahifa.", ru: "«Рутбат аль-хайат», гл. 2, с. 30." },
    visual: {
      kind: "motif",
      motif: "scale",
      label: { en: "The image", uz: "Tasvir", ru: "Образ" },
      caption: {
        en: "A bazaar scale. One pan holds what you need; the other holds 'more'. Hamadani asks you to read the scale before you fill it.",
        uz: "Bozor tarozisi. Bir pallasida kerakli narsa, ikkinchisida «yana». Hamadoniy uni to‘ldirishdan oldin tarozini o‘qishni so‘raydi.",
        ru: "Базарные весы. На одной чаше то, что нужно; на другой — «ещё». Хамадани просит прочесть весы, прежде чем их наполнять.",
      },
    },
    context: [
      {
        en: "The Rank of Life is written as answers to a questioner. In its second chapter Hamadani turns from the inner life to the working day: bazaar, trade, craft, office, 'commander and commanded, chief and subordinate, judge and party to a case, scholar and student'.",
        uz: "«Hayot martabasi» bir so‘rovchiga javoblar shaklida yozilgan. Ikkinchi bobda Hamadoniy ichki hayotdan ish kuniga o‘tadi: bozor, savdo, hunar, mansab — «amir va ma’mur, rais va tobe’, qozi va da’vogar, olim va tolib».",
        ru: "«Степень жизни» написана как ответы спрашивающему. Во второй главе Хамадани переходит от внутренней жизни к рабочему дню: базар, торговля, ремесло, должность — «повелевающий и подчинённый, начальник и подчинённый, судья и тяжущийся, учёный и ученик».",
      },
      {
        en: "Many of the Masters who came after him earned their bread by a craft: Azizan was a weaver and Amir Kulal a potter.",
        uz: "Undan keyingi ustozlarning ko‘pi nonini hunar bilan topgan: Azizon to‘quvchi, Amir Kulol kulol bo‘lgan.",
        ru: "Многие учителя после него зарабатывали на хлеб ремеслом: Азизан был ткачом, а Амир Кулал — гончаром.",
      },
    ],
    question: {
      en: "Where in your work, your shopping or your screen time do you go past what you need?",
      uz: "Ishingizda, xaridingizda yoki ekran oldidagi vaqtingizda qayerda ehtiyojdan oshib ketasiz?",
      ru: "Где в работе, покупках или времени у экрана вы выходите за пределы нужного?",
    },
    practiceTitle: { en: "Stop at enough", uz: "Yetarlida to‘xtang", ru: "Остановитесь на «достаточно»" },
    steps: [
      {
        en: "Choose one thing today: a purchase, an hour of work, a second helping, a scroll.",
        uz: "Bugun bitta narsani tanlang: xarid, bir soatlik ish, ikkinchi likopcha ovqat yoki telefonni varaqlash.",
        ru: "Выберите сегодня одно: покупку, час работы, добавку, листание ленты.",
      },
      {
        en: "Before you begin, decide what 'enough' is. When you reach it, stop.",
        uz: "Boshlashdan oldin «yetarli» nima ekanini belgilang. Unga yetganda to‘xtang.",
        ru: "Прежде чем начать, решите, что такое «достаточно». Дойдя до этого, остановитесь.",
      },
      {
        en: "Notice how it feels to leave the extra.",
        uz: "Ortiqchasini qoldirganda qanday his qilishingizni payqang.",
        ru: "Заметьте, каково это — оставить лишнее.",
      },
    ],
    recallFrom: 1,
    recall: {
      prompt: { en: "“Necessity is measured and bounded …”", uz: "«Zarurat o‘lchovli va chegaralidir …»", ru: "«Необходимое отмерено и ограничено …»" },
      answer: {
        en: "“… not unlimited and extended.” Yusuf Hamadani",
        uz: "«… cheksiz va kengaytirilgan emas.» Yusuf Hamadoniy",
        ru: "«… а не безгранично и не растянуто». Юсуф Хамадани",
      },
    },
    sources: [rutbat(2, 30)],
    links: [rankLink, { label: { en: "Work and Wealth course", uz: "«Mehnat va boylik» kursi", ru: "Курс «Труд и богатство»" }, to: "/academy/work-and-wealth" }],
  }),

  // ---------------- Day 3 ----------------
  buildDay({
    day: 3,
    master: { en: "Ghijduvani", uz: "G‘ijduvoniy", ru: "Гиждувани" },
    title: { en: "Entrusted at twenty-two", uz: "Yigirma ikki yoshda topshirilgan", ru: "Вверенный в двадцать два" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "Khwaja ʿAbd al-Khaliq Ghijduvani, the head of the chain of the Masters, meets his teacher.",
        uz: "Xojagon silsilasining boshi Xoja Abdulxoliq G‘ijduvoniy o‘z ustozi bilan uchrashadi.",
        ru: "Ходжа Абдулхалик Гиждувани, глава цепи Ходжаган, встречает своего учителя.",
      },
    ],
    quote: {
      en: "I was twenty-two years old when Khiḍr, the Khwāja of the living heart, entrusted me to the great and lordly shaykh Khwāja Yūsuf Hamadānī, and charged him with my training.",
      uz: "Yigirma ikki yoshda edim, tirik qalb xojasi Xizr meni ulug‘ va rabboniy shayx Xoja Yusuf Hamadoniyga topshirdi va tarbiyamni unga yukladi.",
      ru: "Мне было двадцать два года, когда Хизр, ходжа живого сердца, вверил меня великому и благочестивому шейху, человеку Господа, Ходже Юсуфу Хамадани и поручил ему моё воспитание.",
    },
    source: {
      en: "Ghijduvani, as quoted in " + rashahat("36").en + " Honorifics shortened.",
      uz: "G‘ijduvoniy so‘zi, " + rashahat("36").uz + " Hurmat iboralari qisqartirilgan.",
      ru: "Слова Гиждувани в: " + rashahat("36").ru + " Почётные формулы сокращены.",
    },
    meaning: [
      {
        en: "In the Masters' own telling, Ghijduvani did not go shopping for a teacher. He was a young scholar of Qur'an commentary in Bukhara, and the teacher was given to him.",
        uz: "Xojagonning o‘z rivoyatiga ko‘ra, G‘ijduvoniy ustoz izlab yurmagan. U Buxoroda tafsir o‘qiyotgan yosh tolib edi, ustoz esa unga berildi.",
        ru: "По рассказу самих Ходжаган, Гиждувани не выбирал себе учителя. Он был молодым учеником тафсира в Бухаре, и учитель был ему дан.",
      },
      {
        en: "The servant of God in the Qur'an's story of Moses, whom tradition names Khiḍr, stands in many Sufi lives for guidance that comes from God and not from our own search.",
        uz: "Qur’ondagi Muso qissasidagi Alloh bandasi, rivoyatlarda Xizr deb atalgan zot, ko‘p so‘fiylar hayotida izlanishimizdan emas, Allohdan keladigan hidoyat ramzidir.",
        ru: "Раб Божий из коранического рассказа о Мусе, которого предание называет Хизром, во многих суфийских жизнеописаниях означает водительство, которое приходит от Бога, а не из наших поисков.",
      },
    ],
    visual: {
      kind: "chain",
      label: { en: "The chain", uz: "Silsila", ru: "Цепь" },
      caption: {
        en: "Hamadani's four successors, as the Rashaḥāt counts them (pp. 15–19, 34). Two great roads begin here: Yassavi's in the Turkic lands, Ghijduvani's in Bukhara.",
        uz: "«Rashahot» sanaganidek, Hamadoniyning to‘rt xalifasi (15–19, 34-sahifalar). Ikki buyuk yo‘l shu yerdan boshlanadi: Yassaviyniki turk yurtlarida, G‘ijduvoniyniki Buxoroda.",
        ru: "Четыре преемника Хамадани, как их перечисляет «Рашахат» (с. 15–19, 34). Здесь начинаются два великих пути: путь Ясави в тюркских землях и путь Гиждувани в Бухаре.",
      },
      tiers: [
        [{ label: { en: "Yusuf Hamadani", uz: "Yusuf Hamadoniy", ru: "Юсуф Хамадани" }, sub: { en: "d. 1140, Merv", uz: "v. 1140, Marv", ru: "ум. 1140, Мерв" } }],
        [
          { label: { en: "ʿAbd Allah Barqi", uz: "Abdulloh Barqiy", ru: "Абдаллах Барки" }, sub: { en: "1st", uz: "1-xalifa", ru: "1-й" }, parent: 0 },
          { label: { en: "Hasan Andaqi", uz: "Hasan Andoqiy", ru: "Хасан Андаки" }, sub: { en: "2nd", uz: "2-xalifa", ru: "2-й" }, parent: 0 },
          { label: { en: "Ahmad Yassavi", uz: "Ahmad Yassaviy", ru: "Ахмад Ясави" }, sub: { en: "3rd", uz: "3-xalifa", ru: "3-й" }, parent: 0 },
          { label: { en: "Ghijduvani", uz: "G‘ijduvoniy", ru: "Гиждувани" }, sub: { en: "4th", uz: "4-xalifa", ru: "4-й" }, parent: 0, lit: true },
        ],
      ],
    },
    context: [
      {
        en: "Ghijduvani was born and buried at Ghijduvan, a town near Bukhara, and studied in Bukhara under Imam Sadr al-Din. He met Hamadani when the master came to Bukhara and stayed with him as long as he was there.",
        uz: "G‘ijduvoniy Buxoro yaqinidagi G‘ijduvonda tug‘ilgan va dafn etilgan, Buxoroda Imom Sadriddin qo‘lida tahsil olgan. Ustoz Buxoroga kelganda u bilan uchrashgan va u Buxoroda qancha tursa, shuncha uning xizmatida bo‘lgan.",
        ru: "Гиждувани родился и похоронен в Гиждуване, городке под Бухарой, и учился в Бухаре у имама Садр ад-Дина. Он встретил Хамадани, когда учитель пришёл в Бухару, и оставался с ним всё время, пока тот был там.",
      },
      {
        en: "The Rashaḥāt calls him 'the head of the chain' of the Khwajagan, the Masters of Central Asia (p. 34).",
        uz: "«Rashahot» uni Markaziy Osiyo ustozlari — Xojagonning «silsila boshi» deb ataydi (34-sahifa).",
        ru: "«Рашахат» называет его «главой цепи» Ходжаган, учителей Центральной Азии (с. 34).",
      },
    ],
    question: {
      en: "Who was given to you as a teacher, without your choosing: a parent, a stranger, a hard day?",
      uz: "Kim sizga o‘zingiz tanlamagan holda ustoz qilib berilgan: ota-ona, notanish odam yoki og‘ir bir kun?",
      ru: "Кто был дан вам в учители без вашего выбора: родитель, незнакомец, трудный день?",
    },
    practiceTitle: { en: "Thank a teacher", uz: "Ustozga rahmat ayting", ru: "Поблагодарите учителя" },
    steps: [
      {
        en: "Think of one person who taught you something true.",
        uz: "Sizga haqiqiy bir narsani o‘rgatgan bitta odamni eslang.",
        ru: "Вспомните одного человека, который научил вас чему-то истинному.",
      },
      {
        en: "Thank them today: a message, a call, or, if they have passed away, a prayer for them.",
        uz: "Bugun unga rahmat ayting: xabar, qo‘ng‘iroq yoki, agar u olamdan o‘tgan bo‘lsa, uning haqiga duo.",
        ru: "Поблагодарите его сегодня: сообщением, звонком или, если его уже нет в живых, молитвой за него.",
      },
    ],
    recallFrom: 2,
    recall: {
      prompt: { en: "“I was twenty-two years old when Khiḍr …”", uz: "«Yigirma ikki yoshda edim, Xizr …»", ru: "«Мне было двадцать два года, когда Хизр …»" },
      answer: {
        en: "“… entrusted me to Khwāja Yūsuf Hamadānī, and charged him with my training.” Ghijduvani",
        uz: "«… meni Xoja Yusuf Hamadoniyga topshirdi va tarbiyamni unga yukladi.» G‘ijduvoniy",
        ru: "«… вверил меня Ходже Юсуфу Хамадани и поручил ему моё воспитание». Гиждувани",
      },
    },
    sources: [rashahat("34–36")],
    links: [ghijduvaniLink, hamadaniLink],
  }),

  // ---------------- Day 4 ----------------
  buildDay({
    day: 4,
    master: { en: "Ghijduvani", uz: "G‘ijduvoniy", ru: "Гиждувани" },
    title: { en: "Praise and blame, equal", uz: "Maqtov va malomat — barobar", ru: "Хвала и хула — равны" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "A master's testament to his spiritual son: a list of plain counsels for the road.",
        uz: "Ustozning ma’naviy farzandiga vasiyati: yo‘l uchun oddiy nasihatlar.",
        ru: "Завещание учителя духовному сыну: простые наставления в дорогу.",
      },
    ],
    quote: {
      en: "Do not be taken in by the words of one who praises you, nor grieved by one who blames you: praise and blame must both be equal to you.",
      uz: "Seni maqtagan kishining so‘ziga aldanma, seni ayblagan kishidan ham g‘amgin bo‘lma: maqtov ham, malomat ham sen uchun barobar bo‘lsin.",
      ru: "Не обольщайся словами того, кто тебя хвалит, и не печалься из-за того, кто тебя порицает: хвала и хула должны быть для тебя равны.",
    },
    source: testament(7),
    meaning: [
      {
        en: "If praise can lift you, blame can drop you. Whoever holds the one holds the other.",
        uz: "Agar maqtov sizni ko‘tara olsa, malomat ham sizni yiqita oladi. Birini qo‘lida tutgan ikkinchisini ham tutadi.",
        ru: "Если хвала может вас поднять, то хула может уронить. Кто держит одно, держит и другое.",
      },
      {
        en: "On the same page the Testament adds: make your character beautiful toward God's creatures, and keep to humility.",
        uz: "Vasiyatnoma shu sahifada qo‘shimcha qiladi: Alloh bandalariga nisbatan xulqingizni go‘zal qiling va kamtarlikni lozim tuting.",
        ru: "На той же странице «Завещание» добавляет: сделай свой нрав прекрасным по отношению к созданиям Бога и держись смирения.",
      },
    ],
    visual: {
      kind: "motif",
      motif: "scroll",
      label: { en: "The image", uz: "Tasvir", ru: "Образ" },
      caption: {
        en: "The Testament survives in Persian manuscript. The Atlas translated a copy in the Majlis Library in Tehran, read from photographs.",
        uz: "Vasiyatnoma fors tilidagi qo‘lyozmada saqlangan. Atlas Tehrondagi Majlis kutubxonasidagi nusxani suratlardan o‘qib tarjima qildi.",
        ru: "«Завещание» сохранилось в персидской рукописи. Атлас перевёл список из библиотеки Меджлиса в Тегеране, читая по фотографиям.",
      },
    },
    context: [
      {
        en: "The Rashaḥāt says Ghijduvani wrote a testament on the courtesies of the path for his spiritual son, Khwaja Awliya-i Kabir (p. 37). The text is ascribed to him; his authorship is not proven.",
        uz: "«Rashahot»ga ko‘ra, G‘ijduvoniy ma’naviy farzandi Xoja Avliyoi Kabir uchun yo‘l odoblari haqida vasiyatnoma yozgan (37-sahifa). Matn unga nisbat beriladi; muallifligi isbotlanmagan.",
        ru: "«Рашахат» сообщает, что Гиждувани написал завещание об этикете пути для своего духовного сына Ходжи Аулийа-и Кабира (с. 37). Текст ему приписывается; авторство не доказано.",
      },
    ],
    question: {
      en: "Whose praise do you most want? Whose blame do you most fear?",
      uz: "Kimning maqtovini eng ko‘p istaysiz? Kimning malomatidan eng ko‘p qo‘rqasiz?",
      ru: "Чьей похвалы вы хотите больше всего? Чьего порицания больше всего боитесь?",
    },
    practiceTitle: { en: "Let it pass", uz: "O‘tib ketsin", ru: "Пусть пройдёт" },
    steps: [
      {
        en: "When you are praised or blamed today, notice the pull of it in your chest.",
        uz: "Bugun sizni maqtashsa yoki ayblashsa, uning ko‘ksingizdagi tortishini payqang.",
        ru: "Когда сегодня вас похвалят или упрекнут, заметьте, как это тянет в груди.",
      },
      {
        en: "Say inwardly: “Both are equal to me,” and go on with what you were doing.",
        uz: "Ichingizda ayting: «Ikkalasi men uchun barobar», va ishingizni davom ettiring.",
        ru: "Скажите про себя: «Для меня они равны», и продолжайте своё дело.",
      },
    ],
    recallFrom: 3,
    recall: {
      prompt: { en: "“Do not be taken in by one who praises you …”", uz: "«Seni maqtagan kishiga aldanma …»", ru: "«Не обольщайся тем, кто тебя хвалит …»" },
      answer: {
        en: "“… nor grieved by one who blames you: praise and blame must both be equal to you.” Ghijduvani",
        uz: "«… ayblagandan g‘amgin bo‘lma: maqtov ham, malomat ham sen uchun barobar bo‘lsin.» G‘ijduvoniy",
        ru: "«… и не печалься из-за порицающего: хвала и хула должны быть для тебя равны». Гиждувани",
      },
    },
    sources: [testament(7), rashahat("37")],
    links: [ghijduvaniLink],
  }),

  // ---------------- Day 5 ----------------
  buildDay({
    day: 5,
    master: { en: "Ghijduvani", uz: "G‘ijduvoniy", ru: "Гиждувани" },
    title: { en: "Awareness in the breath", uz: "Nafasda hushyorlik", ru: "Осознанность в дыхании" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "The first of Ghijduvani's eight phrases: hūsh dar dam.",
        uz: "G‘ijduvoniyning sakkiz iborasidan birinchisi: hush dar dam.",
        ru: "Первая из восьми фраз Гиждувани: хуш дар дам.",
      },
    ],
    quote: {
      en: "Every breath that comes out from within must come out in presence and awareness, and heedlessness must find no way into it.",
      uz: "Ichdan chiqadigan har bir nafas hozirlik va ogohlik bilan chiqmog‘i lozim, g‘aflat unga yo‘l topmasin.",
      ru: "Каждый выдох, что выходит изнутри, должен выходить в присутствии и осознанности, и беспечность не должна найти к нему пути.",
    },
    source: rashahat("38–39"),
    meaning: [
      {
        en: "The breath is always here. That is why the Masters chose it: it is the one companion that never leaves, so it can call you back at any moment.",
        uz: "Nafas doim shu yerda. Shuning uchun ustozlar uni tanlaganlar: u hech qachon tark etmaydigan yagona hamroh, shuning uchun sizni istalgan lahzada qaytara oladi.",
        ru: "Дыхание всегда здесь. Потому учителя и выбрали его: это единственный спутник, который никогда не уходит, и потому может вернуть вас в любое мгновение.",
      },
      {
        en: "When someone did not keep watch over the breath, they used to say: 'So-and-so has lost his breath' (p. 39).",
        uz: "Kim nafasini kuzatmasa, ular: «Falonchi nafasini yo‘qotdi», deyishardi (39-sahifa).",
        ru: "О том, кто не следил за дыханием, говорили: «Такой-то потерял своё дыхание» (с. 39).",
      },
    ],
    visual: {
      kind: "star",
      lit: [0],
      label: { en: "The eight phrases", uz: "Sakkiz ibora", ru: "Восемь фраз" },
      caption: eightWords,
    },
    context: [
      {
        en: "Ghijduvani's eight phrases became the rule of the whole Khwajagan and later Naqshbandi path. Kashifi's Rashaḥāt, written around 1500 in Herat, explains each of them with sayings of the Masters.",
        uz: "G‘ijduvoniyning sakkiz iborasi butun Xojagon, keyinroq Naqshbandiya yo‘lining qoidasiga aylandi. Koshifiyning taxminan 1500-yilda Hirotda yozilgan «Rashahot» asari har birini ustozlar so‘zlari bilan izohlaydi.",
        ru: "Восемь фраз Гиждувани стали правилом всего пути Ходжаган, а затем Накшбандийи. «Рашахат» Кашифи, написанный около 1500 года в Герате, объясняет каждое из них изречениями учителей.",
      },
    ],
    question: {
      en: "How many breaths today went by without you?",
      uz: "Bugun qancha nafas sizsiz o‘tib ketdi?",
      ru: "Сколько дыханий сегодня прошло без вас?",
    },
    practiceTitle: { en: "Doorways", uz: "Eshiklar", ru: "Дверные проёмы" },
    steps: [
      {
        en: "Each time you pass through a doorway today, notice one breath, just as it is.",
        uz: "Bugun har gal eshikdan o‘tganingizda bitta nafasni qanday bo‘lsa, shunday payqang.",
        ru: "Каждый раз, проходя сегодня через дверь, замечайте один вдох — такой, какой он есть.",
      },
      {
        en: "Do not slow it, deepen it or hold it. Only be there for it.",
        uz: "Uni sekinlashtirmang, chuqurlashtirmang, ushlab turmang. Faqat u bilan birga bo‘ling.",
        ru: "Не замедляйте, не углубляйте и не задерживайте его. Просто будьте с ним.",
      },
    ],
    breath: true,
    recallFrom: 4,
    recall: {
      prompt: { en: "“Every breath that comes out from within must come out …”", uz: "«Ichdan chiqadigan har bir nafas …»", ru: "«Каждый выдох, что выходит изнутри, должен выходить …»" },
      answer: {
        en: "“… in presence and awareness, and heedlessness must find no way into it.” The first of the eight phrases",
        uz: "«… hozirlik va ogohlik bilan chiqmog‘i lozim, g‘aflat unga yo‘l topmasin.» Sakkiz iboraning birinchisi",
        ru: "«… в присутствии и осознанности, и беспечность не должна найти к нему пути». Первая из восьми фраз",
      },
    },
    sources: [rashahat("38–39")],
    links: [nafasLink, ghijduvaniLink],
  }),

  // ---------------- Day 6 ----------------
  buildDay({
    day: 6,
    master: { en: "Ghijduvani", uz: "G‘ijduvoniy", ru: "Гиждувани" },
    title: { en: "Gaze upon the foot", uz: "Nazar qadamda", ru: "Взгляд на стопы" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "The second of the eight phrases: naẓar bar qadam.",
        uz: "Sakkiz iboraning ikkinchisi: nazar bar qadam.",
        ru: "Вторая из восьми фраз: назар бар кадам.",
      },
    ],
    quote: {
      en: "The wayfarer, in going and coming, in town and open country and everywhere, keeps his gaze on the back of his foot, so that his gaze is not scattered and does not fall where it should not.",
      uz: "Solik borishda ham, kelishda ham, shaharda ham, dalada ham, hamma joyda nazarini oyog‘ining ustida tutadi, toki nazari tarqalmasin va tushmasligi kerak bo‘lgan joyga tushmasin.",
      ru: "Путник, уходя и возвращаясь, в городе и в открытой степи, повсюду держит взгляд на подъёме своей стопы, чтобы взгляд не рассеивался и не падал туда, куда не должен.",
    },
    source: rashahat("40"),
    meaning: [
      {
        en: "The eyes pull the heart after them. Where the gaze scatters, attention scatters too.",
        uz: "Ko‘z qalbni ortidan ergashtiradi. Nazar qayerda tarqalsa, diqqat ham o‘sha yerda tarqaladi.",
        ru: "Глаза ведут за собой сердце. Где рассеивается взгляд, там рассеивается и внимание.",
      },
      {
        en: "Jami, praising Bahauddin Naqshband in verse quoted by the Rashaḥāt, says:",
        uz: "Jomiy Bahouddin Naqshbandni madh etib, «Rashahot»da keltirilgan baytda aytadi:",
        ru: "Джами, восхваляя Бахауддина Накшбанда, говорит в стихах, приведённых в «Рашахат»:",
      },
    ],
    meaningQuote: {
      en: "His gaze did not pass beyond his foot; from the speed with which he travelled out of himself, his foot did not lag behind his gaze.",
      uz: "Nazari qadamidan nariga o‘tmadi; o‘zidan chiqib ketish shitobidan qadami nazaridan ortda qolmadi.",
      ru: "Его взгляд не уходил дальше стопы; так быстро он выходил из самого себя, что стопа не отставала от взгляда.",
    },
    meaningQuoteSource: { en: "Jami, Tuḥfat al-aḥrār, in Rashaḥāt, printed p. 41.", uz: "Jomiy, «Tuhfat ul-ahror»; «Rashahot», 41-sahifa.", ru: "Джами, «Тухфат аль-ахрар»; «Рашахат», с. 41." },
    visual: {
      kind: "star",
      lit: [0, 1],
      label: { en: "The eight phrases", uz: "Sakkiz ibora", ru: "Восемь фраз" },
      caption: eightWords,
    },
    context: [
      {
        en: "The Masters mostly lived in towns, among the street and the bazaar. Their practices were made to be carried through Bukhara's crowded lanes.",
        uz: "Xojagon ko‘proq shaharda, ko‘cha va bozor orasida yashagan. Ularning amallari Buxoroning gavjum ko‘chalarida olib yurish uchun yaratilgan.",
        ru: "Ходжаган жили большей частью в городах, среди улиц и базаров. Их практики были созданы для того, чтобы носить их по людным улочкам Бухары.",
      },
    ],
    question: {
      en: "What did your eyes pull your heart toward today?",
      uz: "Bugun ko‘zlaringiz qalbingizni nimaga tortdi?",
      ru: "К чему сегодня глаза тянули ваше сердце?",
    },
    practiceTitle: { en: "One quiet walk", uz: "Bitta sokin yo‘l", ru: "Одна тихая прогулка" },
    steps: [
      {
        en: "Choose one short walk today: to work, to the shop, to the mosque.",
        uz: "Bugun bitta qisqa yo‘lni tanlang: ishga, do‘konga yoki masjidga.",
        ru: "Выберите сегодня одну короткую дорогу: на работу, в магазин, в мечеть.",
      },
      {
        en: "Where it is safe to do so, walk it with your eyes soft and a little lowered, without your phone in hand.",
        uz: "Xavfsiz joyda uni nigohingizni yumshoq va biroz quyi tutib, qo‘lingizda telefonsiz yuring.",
        ru: "Там, где это безопасно, пройдите её с мягким, чуть опущенным взглядом, без телефона в руке.",
      },
      {
        en: "Notice what grows quiet inside.",
        uz: "Ichingizda nima tinchlanayotganini payqang.",
        ru: "Заметьте, что внутри становится тише.",
      },
    ],
    recallFrom: 5,
    recall: {
      prompt: { en: "“The wayfarer keeps his gaze on the back of his foot …”", uz: "«Solik nazarini oyog‘ining ustida tutadi …»", ru: "«Путник держит взгляд на подъёме своей стопы …»" },
      answer: {
        en: "“… so that his gaze is not scattered and does not fall where it should not.” The second of the eight phrases",
        uz: "«… toki nazari tarqalmasin va tushmasligi kerak bo‘lgan joyga tushmasin.» Sakkiz iboraning ikkinchisi",
        ru: "«… чтобы взгляд не рассеивался и не падал туда, куда не должен». Вторая из восьми фраз",
      },
    },
    sources: [rashahat("40–41")],
    links: [ghijduvaniLink],
  }),

  // ---------------- Day 7 ----------------
  buildDay({
    day: 7,
    master: { en: "Ghijduvani and Naqshband", uz: "G‘ijduvoniy va Naqshband", ru: "Гиждувани и Накшбанд" },
    title: { en: "Retreat in company", uz: "Anjumanda xilvat", ru: "Уединение в обществе" },
    dates: { en: "12th–14th century", uz: "XII–XIV asrlar", ru: "XII–XIV века" },
    lead: [
      {
        en: "The fourth of the eight phrases, khalwat dar anjuman, in the words of Bahauddin Naqshband.",
        uz: "Sakkiz iboraning to‘rtinchisi — xilvat dar anjuman — Bahouddin Naqshband so‘zlarida.",
        ru: "Четвёртая из восьми фраз, хальват дар анджуман, в словах Бахауддина Накшбанда.",
      },
    ],
    quote: {
      en: "They asked Khwāja Bahāʾ al-Dīn: 'On what is the foundation of your Path?' He said: 'Retreat in company: outwardly with the people, inwardly with the Real.'",
      uz: "Xoja Bahouddindan so‘radilar: «Sizning tariqatingiz nimaga asoslangan?» U dedi: «Anjumanda xilvat: zohiran xalq bilan, botinan Haq bilan.»",
      ru: "Ходжу Бахауддина спросили: «На чём основан ваш путь?» Он сказал: «Уединение в обществе: внешне с людьми, внутренне с Истинным».",
    },
    speaker: { en: "Bahauddin Naqshband", uz: "Bahouddin Naqshband", ru: "Бахауддин Накшбанд" },
    source: {
      en: rashahat("42").en + " Honorifics shortened.",
      uz: rashahat("42").uz + " Hurmat iboralari qisqartirilgan.",
      ru: rashahat("42").ru + " Почётные формулы сокращены.",
    },
    meaning: [
      {
        en: "Other paths send the seeker away from people. This one keeps him among them: in the shop, the family, the crowd, with the heart turned toward God.",
        uz: "Boshqa yo‘llar solikni odamlardan uzoqlashtiradi. Bu yo‘l esa uni ular orasida qoldiradi: do‘konda, oilada, olomonda, qalbi esa Allohga qaragan holda.",
        ru: "Другие пути уводят ищущего от людей. Этот оставляет его среди них: в лавке, в семье, в толпе — с сердцем, обращённым к Богу.",
      },
      {
        en: "The Rashaḥāt points to the Qur'an for this station:",
        uz: "«Rashahot» bu maqom uchun Qur’onga ishora qiladi:",
        ru: "«Рашахат» указывает для этой стоянки на Коран:",
      },
    ],
    meaningQuote: {
      en: "Men whom neither trade nor selling diverts from the remembrance of God.",
      uz: "Ularni na tijorat, na savdo Allohning zikridan chalg‘itmaydigan kishilar.",
      ru: "Мужи, которых ни торговля, ни купля не отвлекают от поминания Бога.",
    },
    meaningQuoteSource: { en: "Qur'an 24:37, cited in the Rashaḥāt, p. 43.", uz: "Qur’on, 24:37; «Rashahot», 43-sahifa.", ru: "Коран 24:37; «Рашахат», с. 43." },
    visual: {
      kind: "star",
      lit: [0, 1, 3],
      label: { en: "The eight phrases", uz: "Sakkiz ibora", ru: "Восемь фраз" },
      caption: eightWords,
    },
    context: [
      {
        en: "Bahauddin Naqshband (1318–1389) lived and died near Bukhara, two centuries after Ghijduvani. The path took his name, but he taught it as Ghijduvani's path, kept and renewed.",
        uz: "Bahouddin Naqshband (1318–1389) G‘ijduvoniydan ikki asr keyin Buxoro yaqinida yashab o‘tgan. Yo‘l uning nomini oldi, lekin u uni G‘ijduvoniy yo‘li sifatida, saqlab va yangilab o‘rgatdi.",
        ru: "Бахауддин Накшбанд (1318–1389) жил и умер под Бухарой, через два века после Гиждувани. Путь получил его имя, но он учил ему как пути Гиждувани, сохранённому и обновлённому.",
      },
    ],
    question: {
      en: "Where today were you outwardly with people and inwardly somewhere else? Where was that?",
      uz: "Bugun qayerda zohiran odamlar bilan bo‘lib, botinan boshqa joyda edingiz? U qayer edi?",
      ru: "Где сегодня вы были внешне с людьми, а внутренне где-то ещё? Где именно?",
    },
    practiceTitle: { en: "One remembrance in the crowd", uz: "Olomonda bir zikr", ru: "Одно поминание в толпе" },
    steps: [
      {
        en: "In the busiest moment of your day, without stopping what you are doing, remember God once, quietly, in your own words.",
        uz: "Kuningizning eng gavjum lahzasida, qilayotgan ishingizni to‘xtatmasdan, Allohni bir marta, jimgina, o‘z so‘zlaringiz bilan eslang.",
        ru: "В самый суетный момент дня, не прерывая дела, один раз тихо вспомните Бога своими словами.",
      },
      {
        en: "Then go on with the work.",
        uz: "So‘ng ishingizni davom ettiring.",
        ru: "Затем продолжайте работу.",
      },
    ],
    recallFrom: 6,
    recall: {
      prompt: { en: "“Retreat in company: outwardly with the people …”", uz: "«Anjumanda xilvat: zohiran xalq bilan …»", ru: "«Уединение в обществе: внешне с людьми …»" },
      answer: {
        en: "“… inwardly with the Real.” Bahauddin Naqshband",
        uz: "«… botinan Haq bilan.» Bahouddin Naqshband",
        ru: "«… внутренне с Истинным». Бахауддин Накшбанд",
      },
    },
    sources: [rashahat("42–43")],
    links: [mastersLink("bahauddin-naqshband", { en: "Naqshband in the Atlas", uz: "Atlasda Naqshband", ru: "Накшбанд в Атласе" })],
  }),

  // ---------------- Day 8 ----------------
  buildDay({
    day: 8,
    master: { en: "Ahmad Yassavi", uz: "Ahmad Yassaviy", ru: "Ахмад Ясави" },
    title: { en: "Be the balm of broken hearts", uz: "Ko‘ngli sinuqqa marham bo‘l", ru: "Будь бальзамом разбитых сердец" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "Hamadani's third successor, the father of the Turkic shaykhs, speaks in his own language.",
        uz: "Hamadoniyning uchinchi xalifasi, turk mashoyixining otasi, o‘z tilida so‘zlaydi.",
        ru: "Третий преемник Хамадани, отец тюркских шейхов, говорит на своём языке.",
      },
    ],
    quote: {
      en: "Wherever hearts lie broken, be their balm; where the oppressed are stranded, be their friend.",
      uz: "Qayda ko‘rsang ko‘ngli sinuq, marham bo‘lg‘il, andog‘ mazlum yo‘lda bo‘lsa, hamdam bo‘lg‘il.",
      ru: "Где увидишь разбитое сердце — будь ему бальзамом; где угнетённый остался в пути — будь ему другом.",
    },
    original: {
      text: "Qayda ko‘rsang ko‘ngli sinuq, marham bo‘lg‘il, / Andog‘ mazlum yo‘lda bo‘lsa, hamdam bo‘lg‘il.",
      note: { en: "Yassavi's Turkic, as read in the 2022 Tashkent edition", uz: "Yassaviyning turkiy matni, 2022-yilgi Toshkent nashri bo‘yicha", ru: "Тюркский текст Ясави по ташкентскому изданию 2022 года" },
    },
    source: {
      en: "Ahmad Yassavi, Hikmet 1, stanza 3. Turkic text from the reading edition Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy (Tashkent, 2022), pp. 38–42, compared with the Kazan printing of 1904. Sufi Atlas translation; line-by-line collation with the 1904 text still open.",
      uz: "Ahmad Yassaviy, 1-hikmat, 3-band. Turkiy matn «Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy» (Toshkent, 2022) o‘qish nashridan, 38–42-sahifalar, 1904-yilgi Qozon nashri bilan solishtirilgan. Sufi Atlas tarjimasi; 1904-yilgi matn bilan satrma-satr qiyoslash hali yakunlanmagan.",
      ru: "Ахмад Ясави, хикмет 1, строфа 3. Тюркский текст по изданию для чтения «Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy» (Ташкент, 2022), с. 38–42, сверен с казанским изданием 1904 года. Перевод Sufi Atlas; построчная сверка с текстом 1904 года ещё не завершена.",
    },
    meaning: [
      {
        en: "Yassavi's hikmets were made to be sung and remembered by people who did not read Persian. The teaching is simple and costly: go where people are broken.",
        uz: "Rivoyatga ko‘ra, Yassaviy hikmatlari fors tilini bilmaydigan odamlar aytib, yodlab yurishi uchun yaratilgan. Ta’limot oddiy, lekin mashaqqatli: ko‘ngli singanlar oldiga bor.",
        ru: "Хикметы Ясави, по преданию, были созданы, чтобы их пели и помнили люди, не читавшие по-персидски. Учение простое, но требовательное: иди туда, где люди сломлены.",
      },
      {
        en: "In the same hikmet he names three people again and again: the stranger, the poor and the orphan. The Prophet, he says, asked after them even on his return from the Ascension.",
        uz: "Shu hikmatda u uch toifani qayta-qayta tilga oladi: g‘arib, faqir va yetim. Uning aytishicha, Payg‘ambar me’rojdan qaytganda ham ularni so‘ragan.",
        ru: "В том же хикмете он снова и снова называет троих: странника, бедняка и сироту. Пророк, говорит он, спрашивал о них, даже вернувшись с Вознесения.",
      },
    ],
    visual: {
      kind: "map",
      label: { en: "Where he lived", uz: "U yashagan joylar", ru: "Где он жил" },
      caption: {
        en: "Yassavi learned as a child from Arslan Bab, taught for a time in Bukhara, and went home to Yasi, where his tomb stands (Rashaḥāt pp. 17–18). Later tradition names nearby Sayram as his birthplace.",
        uz: "Yassaviy bolaligida Arslonbobdan ta’lim olgan, bir muddat Buxoroda dars bergan va Yassiga qaytgan, maqbarasi o‘sha yerda («Rashahot», 17–18-sahifalar). Keyingi rivoyatlar uning tug‘ilgan joyi sifatida yaqindagi Sayramni ko‘rsatadi.",
        ru: "Ясави в детстве учился у Арслан-Баба, какое-то время учил в Бухаре и вернулся в Яссы, где стоит его гробница («Рашахат», с. 17–18). Поздняя традиция называет местом его рождения соседний Сайрам.",
      },
      bounds: { west: 62, east: 71.5, south: 38.6, north: 44.4 },
      places: [places.bukhara, { ...places.yasi, key: true }, places.sayram, places.otrar, { ...places.tashkent, dx: -12, dy: 8, anchor: "end" as const }, places.samarkand],
      routes: [
        { from: "otrar", to: "yasi" },
        { from: "yasi", to: "bukhara", dashed: true },
      ],
      legend: [{ en: "Yasi: his tomb", uz: "Yassi: maqbarasi", ru: "Яссы: его гробница" }],
    },
    context: [
      {
        en: "The Rashaḥāt calls Yassavi 'the head of the circle of the Turkish shaykhs', to whom most of them are affiliated (p. 18). The Turks call him Ata, 'father'.",
        uz: "«Rashahot» Yassaviyni «turk mashoyixi doirasining boshi» deb ataydi, ularning aksari unga nisbat beriladi (18-sahifa). Turklar uni Ota deb ataydilar.",
        ru: "«Рашахат» называет Ясави «главой круга тюркских шейхов», и большинство из них возводит себя к нему (с. 18). Тюрки зовут его Ата, «отец».",
      },
      {
        en: "Two centuries later Timur built the great domed shrine over his grave in Yasi, today's Turkestan.",
        uz: "Ikki asr o‘tib Temur uning Yassidagi — bugungi Turkistondagi qabri ustiga ulkan gumbazli maqbara qurdirdi.",
        ru: "Два века спустя Тимур воздвиг над его могилой в Яссах, нынешнем Туркестане, большой купольный мавзолей.",
      },
    ],
    question: {
      en: "Whose heart near you is broken right now, and have you gone to them?",
      uz: "Hozir yoningizdagi kimning ko‘ngli sinuq va siz uning oldiga bordingizmi?",
      ru: "Чьё сердце рядом с вами сейчас разбито, и пришли ли вы к нему?",
    },
    practiceTitle: { en: "One visit", uz: "Bitta ziyorat", ru: "Один визит" },
    steps: [
      {
        en: "Do one small kindness today for someone who is alone, ill, or far from home.",
        uz: "Bugun yolg‘iz, bemor yoki uyidan uzoqdagi bir kishi uchun kichik bir yaxshilik qiling.",
        ru: "Сделайте сегодня одно маленькое добро тому, кто одинок, болен или далеко от дома.",
      },
      {
        en: "A visit, a call, a meal. Tell no one.",
        uz: "Ziyorat, qo‘ng‘iroq yoki bir mahal ovqat. Hech kimga aytmang.",
        ru: "Визит, звонок, еда. Никому не рассказывайте.",
      },
    ],
    recallFrom: 1,
    recall: {
      prompt: { en: "“Wherever hearts lie broken, be their balm …”", uz: "«Qayda ko‘rsang ko‘ngli sinuq, marham bo‘lg‘il …»", ru: "«Где увидишь разбитое сердце — будь ему бальзамом …»" },
      answer: {
        en: "“… where the oppressed are stranded, be their friend.” Ahmad Yassavi",
        uz: "«… andog‘ mazlum yo‘lda bo‘lsa, hamdam bo‘lg‘il.» Ahmad Yassaviy",
        ru: "«… где угнетённый остался в пути — будь ему другом». Ахмад Ясави",
      },
    },
    sources: [
      {
        en: "Hikmet 1: Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy (Tashkent, 2022), pp. 38–42; Dīwān-i ḥikmat (Kazan, 1904).",
        uz: "1-hikmat: «Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy» (Toshkent, 2022), 38–42-sahifalar; «Devoni hikmat» (Qozon, 1904).",
        ru: "Хикмет 1: «Xoja Ahmad Yassaviy; Sulaymon Boqirg‘oniy» (Ташкент, 2022), с. 38–42; «Диван-и хикмат» (Казань, 1904).",
      },
      rashahat("17–18"),
    ],
    links: [yassaviLink],
  }),

  // ---------------- Day 9 ----------------
  buildDay({
    day: 9,
    master: { en: "Hakim Ata", uz: "Hakim ota", ru: "Хаким-ата" },
    title: { en: "Know whomever you meet as Khiḍr", uz: "Kimni ko‘rsang, Xizr bil", ru: "Всякого встречного считай Хизром" },
    dates: { en: "12th century", uz: "XII asr", ru: "XII век" },
    lead: [
      {
        en: "Yassavi's fourth successor, Sulayman Hakim Ata of Khwarazm, in one Turkic line.",
        uz: "Yassaviyning to‘rtinchi xalifasi, xorazmlik Sulaymon Hakim ota, bitta turkiy satrda.",
        ru: "Четвёртый преемник Ясави, Сулейман Хаким-ата из Хорезма, в одной тюркской строке.",
      },
    ],
    quote: {
      en: "Whomever you see, know him for Khiḍr; and every night, know it for the Night of Power.",
      uz: "Qayda kimni ko‘rsang, Xizr bil; har tunni ko‘rsang, Qadr bil.",
      ru: "Кого бы ты ни увидел, знай: это Хизр; и всякую ночь знай как Ночь Предопределения.",
    },
    original: {
      text: "Qayda kim körsäng Khiżr bil, här tün kim körsäng Qadr bil.",
      note: { en: "Hakim Ata's Turkic, as quoted in the Persian of the Rashaḥāt", uz: "Hakim otaning turkiy so‘zi, «Rashahot»ning forscha matnida keltirilgan", ru: "Тюркские слова Хаким-аты, приведённые в персидском тексте «Рашахат»" },
    },
    source: rashahat("21"),
    meaning: [
      {
        en: "Khiḍr comes in disguise, and the Night of Power is hidden among the nights of Ramadan. So treat every person as if they might be Khiḍr, and every night as if it might be that night.",
        uz: "Xizr niqob ostida keladi, Qadr kechasi esa Ramazon kechalari orasida yashiringan. Shuning uchun har bir odamga Xizr bo‘lishi mumkindek, har bir tunga o‘sha tun bo‘lishi mumkindek qarang.",
        ru: "Хизр приходит неузнанным, а Ночь Предопределения сокрыта среди ночей Рамадана. Поэтому относитесь к каждому человеку так, будто он может быть Хизром, и к каждой ночи так, будто это может быть та самая ночь.",
      },
      {
        en: "The Rashaḥāt gives one more of his sayings, spoken 'in breaking his own self':",
        uz: "«Rashahot» uning yana bir so‘zini keltiradi, u buni «o‘z nafsini sindirish uchun» aytgan:",
        ru: "«Рашахат» приводит ещё одно его изречение, сказанное «для сокрушения собственной души (нафса)»:",
      },
    ],
    meaningQuote: {
      en: "All are good, we are bad; all are wheat, we are straw.",
      uz: "Barcha yaxshi, biz yomon; barcha bug‘doy, biz somon.",
      ru: "Все хороши, мы плохи; все — пшеница, мы — солома.",
    },
    meaningQuoteSource: { en: "Barcha yakhshi biz yaman, barcha bughday biz saman. Rashaḥāt, p. 21.", uz: "Barcha yaxshi biz yomon, barcha bug‘doy biz somon. «Rashahot», 21-sahifa.", ru: "Barcha yakhshi biz yaman, barcha bughday biz saman. «Рашахат», с. 21." },
    visual: {
      kind: "map",
      label: { en: "Where he lived", uz: "U yashagan joylar", ru: "Где он жил" },
      caption: {
        en: "Hakim Ata lived in Khwarazm and died at a place called Aq Qurghan, the White Fort, where his grave is visited to this day (Rashaḥāt p. 21).",
        uz: "Hakim ota Xorazmda yashagan va Oqqo‘rg‘on degan joyda vafot etgan; uning qabri hozirgacha ziyorat qilinadi («Rashahot», 21-sahifa).",
        ru: "Хаким-ата жил в Хорезме и умер в месте под названием Аккурган, Белая крепость, где его могилу посещают и поныне («Рашахат», с. 21).",
      },
      bounds: { west: 56.5, east: 71, south: 38.8, north: 45.5 },
      places: [{ ...places.aqqurghan, key: true, dx: -6, dy: -26 }, places.urgench, places.bukhara, { ...places.yasi, label: { en: "Yasi", uz: "Yassi", ru: "Яссы" }, dx: 0, dy: -14, anchor: "middle" as const }, { ...places.tashkent, dx: -12, dy: 24, anchor: "end" as const }],
      routes: [
        { from: "yasi", to: "aqqurghan", dashed: true },
        { from: "urgench", to: "aqqurghan" },
      ],
      legend: [{ en: "Aq Qurghan: his tomb", uz: "Oqqo‘rg‘on: maqbarasi", ru: "Аккурган: его гробница" }],
    },
    context: [
      {
        en: "His name was Sulayman and his title Hakim, 'the wise'. The Rashaḥāt says his wisdoms (ḥikmat), spoken in Turkic on the conduct of dervishes, were famous throughout Turkistan (p. 21).",
        uz: "Uning ismi Sulaymon, laqabi Hakim — «donishmand». «Rashahot»ga ko‘ra, uning darveshlar odobi haqida turkiy tilda aytgan hikmatlari butun Turkistonda mashhur bo‘lgan (21-sahifa).",
        ru: "Его имя было Сулейман, а прозвание — Хаким, «мудрый». «Рашахат» говорит, что его мудрости (хикмат), сказанные по-тюркски о поведении дервишей, были знамениты по всему Туркестану (с. 21).",
      },
    ],
    question: {
      en: "Who did you meet today whom you did not really see?",
      uz: "Bugun kim bilan uchrashib, uni chinakamiga ko‘rmadingiz?",
      ru: "Кого вы сегодня встретили, но по-настоящему не увидели?",
    },
    practiceTitle: { en: "Meet Khiḍr", uz: "Xizrni uchrating", ru: "Встретить Хизра" },
    steps: [
      {
        en: "Today, greet each person you meet as if they might be Khiḍr: the cashier, the driver, the neighbour, the child.",
        uz: "Bugun har bir uchragan odamni Xizr bo‘lishi mumkindek kutib oling: kassir, haydovchi, qo‘shni, bola.",
        ru: "Сегодня приветствуйте каждого встречного так, будто он может быть Хизром: кассира, водителя, соседа, ребёнка.",
      },
      {
        en: "Tonight, before sleep, treat the night as if it might be the Night of Power: one sincere prayer.",
        uz: "Kechqurun, uxlashdan oldin, tunni Qadr kechasi bo‘lishi mumkindek qabul qiling: bitta samimiy duo.",
        ru: "Ночью, перед сном, отнеситесь к ночи так, будто это может быть Ночь Предопределения: одна искренняя молитва.",
      },
    ],
    recallFrom: 6,
    recall: {
      prompt: { en: "“Whomever you see, know him for Khiḍr …”", uz: "«Qayda kimni ko‘rsang, Xizr bil …»", ru: "«Кого бы ты ни увидел, знай: это Хизр …»" },
      answer: {
        en: "“… and every night, know it for the Night of Power.” Hakim Ata",
        uz: "«… har tunni ko‘rsang, Qadr bil.» Hakim ota",
        ru: "«… и всякую ночь знай как Ночь Предопределения». Хаким-ата",
      },
    },
    sources: [rashahat("21")],
    links: [hakimLink, yassaviLink],
  }),

  // ---------------- Day 10 ----------------
  buildDay({
    day: 10,
    master: { en: "Zangi Ata and Anbar Ana", uz: "Zangi ota va Anbar ona", ru: "Занги-ата и Анбар-ана" },
    title: { en: "The herdsman of Tashkent", uz: "Toshkent podachisi", ru: "Пастух Ташкента" },
    dates: { en: "12th–13th century", uz: "XII–XIII asrlar", ru: "XII–XIII века" },
    lead: [
      {
        en: "A master who hid his station by grazing cattle, and the woman who shared his life.",
        uz: "Maqomini mol boqib yashirgan ustoz va uning hayotini baham ko‘rgan ayol.",
        ru: "Учитель, скрывавший свою степень, пася скот, и женщина, разделившая его жизнь.",
      },
    ],
    quote: {
      en: "Whenever I come to visit [Zangi Ata], I hear from his blessed grave nothing but the sound of Allāh.",
      uz: "Har gal [Zangi ota] ziyoratiga kelsam, uning muborak qabridan “Alloh” sadosidan boshqa narsa eshitmayman.",
      ru: "Всякий раз, приходя навестить [Занги-ату], я не слышу из его благословенной могилы ничего, кроме звука „Аллах“.",
    },
    speaker: { en: "Khwaja Ahrar", uz: "Xoja Ahror", ru: "Ходжа Ахрар" },
    source: {
      en: "Khwaja Ahrar ('His Presence' in the Rashaḥāt), as related by Mawlana Muhammad Qadi in " + rashahat("21–22").en,
      uz: "Xoja Ahrorning («Rashahot»da «Hazrat» deb atalgan) so‘zi, Mavlono Muhammad Qozi rivoyatida: " + rashahat("21–22").uz,
      ru: "Слова Ходжи Ахрара (в «Рашахат» — «Его Светлость») в передаче Мавланы Мухаммада Кади: " + rashahat("21–22").ru,
    },
    meaning: [
      {
        en: "Zangi Ata hid his state. When four students left their Bukhara madrasa for the road, they came upon a dark-skinned herdsman grazing cattle outside Tashkent: it was Zangi Ata (p. 23).",
        uz: "Zangi ota o‘z holini yashirgan. Buxorodagi madrasani tark etgan to‘rt tolib Toshkent tashqarisida mol boqib yurgan qora tanli podachiga duch keldilar: bu Zangi ota edi (23-sahifa).",
        ru: "Занги-ата скрывал своё состояние. Четверо учеников, оставив бухарское медресе, встретили за Ташкентом смуглого пастуха, пасущего скот: это был Занги-ата (с. 23).",
      },
      {
        en: "A life spent in remembrance, unseen, is still heard: two centuries later Ahrar heard it at his grave.",
        uz: "Zikr bilan, ko‘zga ko‘rinmay o‘tgan hayot baribir eshitiladi: ikki asr o‘tib Ahror uni qabri boshida eshitgan.",
        ru: "Жизнь, прожитая в поминании и незаметно, всё равно слышна: два века спустя Ахрар слышал её у его могилы.",
      },
    ],
    visual: {
      kind: "map",
      label: { en: "Where they lived", uz: "Ular yashagan joylar", ru: "Где они жили" },
      caption: {
        en: "When Hakim Ata died in Khwarazm, Zangi Ata went from Tashkent to his grave and later married his widow, Anbar Ana (pp. 22–23). Their tombs stand together outside Tashkent.",
        uz: "Hakim ota Xorazmda vafot etganda, Zangi ota Toshkentdan uning qabriga borgan va keyinroq uning bevasi Anbar onaga uylangan (22–23-sahifalar). Ularning maqbaralari Toshkent tashqarisida yonma-yon turadi.",
        ru: "Когда Хаким-ата умер в Хорезме, Занги-ата пошёл из Ташкента к его могиле, а позже женился на его вдове Анбар-ане (с. 22–23). Их гробницы стоят рядом за Ташкентом.",
      },
      bounds: { west: 56.5, east: 71, south: 38.8, north: 45.5 },
      places: [{ ...places.tashkent, key: true, dx: -12, dy: 24, anchor: "end" as const }, { ...places.aqqurghan, dx: -6, dy: -16 }, places.bukhara, { ...places.yasi, label: { en: "Yasi", uz: "Yassi", ru: "Яссы" }, dx: 0, dy: -14, anchor: "middle" as const }],
      routes: [
        { from: "tashkent", to: "aqqurghan" },
        { from: "bukhara", to: "tashkent", dashed: true },
      ],
      legend: [{ en: "Tashkent: the tombs of Zangi Ata and Anbar Ana", uz: "Toshkent: Zangi ota va Anbar ona maqbaralari", ru: "Ташкент: гробницы Занги-аты и Анбар-аны" }],
    },
    context: [
      {
        en: "Zangi Ata was the son of Taj Khwaja and a descendant of Arslan Bab. The Rashaḥāt names four successors of his, among them Sayyid Ata and Uzun Hasan Ata, who had been students together in a Bukhara madrasa (p. 23).",
        uz: "Zangi ota Toj Xojaning o‘g‘li va Arslonbobning avlodi edi. «Rashahot» uning to‘rt xalifasini, jumladan bir paytlar Buxoro madrasasida birga o‘qigan Sayyid ota va Uzun Hasan otani tilga oladi (23-sahifa).",
        ru: "Занги-ата был сыном Тадж-ходжи и потомком Арслан-Баба. «Рашахат» называет четырёх его преемников, среди них Сейид-ату и Узун-Хасан-ату, учившихся вместе в бухарском медресе (с. 23).",
      },
      {
        en: "Anbar Ana, Hakim Ata's wife and then Zangi Ata's, is one of the earliest women of the path named in the Rashaḥāt.",
        uz: "Avval Hakim otaning, so‘ng Zangi otaning rafiqasi bo‘lgan Anbar ona «Rashahot»da nomi tilga olingan ilk yo‘l ayollaridan biridir.",
        ru: "Анбар-ана, жена Хаким-аты, а затем Занги-аты, — одна из первых женщин пути, названных в «Рашахат».",
      },
    ],
    question: {
      en: "What good do you do that no one sees? Could more of your life be like that?",
      uz: "Hech kim ko‘rmaydigan qanday yaxshilik qilasiz? Hayotingizning ko‘proq qismi shunday bo‘lishi mumkinmi?",
      ru: "Какое добро вы делаете так, что никто не видит? Могла бы бо́льшая часть вашей жизни быть такой?",
    },
    practiceTitle: { en: "Unseen work", uz: "Ko‘rinmas ish", ru: "Незаметный труд" },
    steps: [
      {
        en: "Do one plain task today as worship: washing up, a repair, a chore no one thanks you for.",
        uz: "Bugun bitta oddiy ishni ibodat sifatida bajaring: idish yuvish, biror narsani tuzatish yoki hech kim rahmat aytmaydigan bir yumush.",
        ru: "Сделайте сегодня одно простое дело как поклонение: помойте посуду, почините что-нибудь, выполните работу, за которую никто не благодарит.",
      },
      {
        en: "Keep God in mind while you do it, and keep it to yourself.",
        uz: "Uni bajarayotganda Allohni yodda tuting va buni o‘zingizda saqlang.",
        ru: "Помните о Боге, пока делаете это, и никому не говорите.",
      },
    ],
    recallFrom: 3,
    recall: {
      prompt: { en: "“Whenever I come to visit Zangi Ata, I hear from his grave …”", uz: "«Har gal Zangi ota ziyoratiga kelsam, qabridan …»", ru: "«Всякий раз, приходя к Занги-ате, я слышу из его могилы …»" },
      answer: {
        en: "“… nothing but the sound of Allāh.” Khwaja Ahrar",
        uz: "«… “Alloh” sadosidan boshqa narsa eshitmayman.» Xoja Ahror",
        ru: "«… ничего, кроме звука „Аллах“». Ходжа Ахрар",
      },
    },
    sources: [rashahat("21–23")],
    links: [mastersLink("zangi-ata", { en: "Zangi Ata in the Atlas", uz: "Atlasda Zangi ota", ru: "Занги-ата в Атласе" })],
  }),
];
