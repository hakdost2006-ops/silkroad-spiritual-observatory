// Nafas: the free breath class of the Turaniya school (December 2026).
// Exercises are credited to the schools they come from, as the editor directed: the Yassavi line through the
// Nursafardiyya breathing system (always named), and the Naqshbandī line as taught in Uzbekistan today.
// The exact sources of each exercise are kept in the editor's private source key (breath-class-plan.md).
import type { Locale } from "../i18n/locale";

type T = Record<Locale, string>;

export type NafasSchool = "khwajagan" | "yasawi" | "naqshbandi" | "research";

export type NafasExercise = {
  id: string;
  title: T;
  school: NafasSchool;
  source: T;
  how: T[];
  steps?: T[];
  after?: T[];
  length: T;
  pacer?: boolean;
};

export const schoolLabel: Record<NafasSchool, T> = {
  khwajagan: { en: "Khwājagān · classical", uz: "Xojagon · mumtoz manba", ru: "Ходжаган · классический источник" },
  yasawi: { en: "Yassavi line · Nursafardiyya", uz: "Yassaviya · Nursafardiyya", ru: "Ясавийя · Нурсафардийя" },
  naqshbandi: { en: "Naqshbandī line", uz: "Naqshbandiya", ru: "Накшбандийя" },
  research: { en: "Modern research", uz: "Zamonaviy tadqiqot", ru: "Современные исследования" },
};

export const nafasIntro: T[] = [
  {
    en: "Twelve gentle breath exercises, drawn from the breath practice of the two great Sufi schools of Central Asia, the Khwājagān-Naqshbandī and the Yassavi lines, as it is still taught in Uzbekistan today, including the Nursafardiyya breathing system of the Yassavi line; from the Rashaḥāt; and from modern research on slow breathing.",
    uz: "O‘n ikki yumshoq nafas mashqi. Ular Markaziy Osiyoning ikki buyuk so‘fiylik maktabi — Xojagon-Naqshbandiya va Yassaviya — nafas amaliyotidan, bugungi kunda ham O‘zbekistonda o‘rgatilganidek, jumladan Yassaviya yo‘lidagi Nursafardiyya nafas tizimidan; «Rashahot»dan; hamda sekin nafas haqidagi zamonaviy tadqiqotlardan olingan.",
    ru: "Двенадцать мягких дыхательных упражнений из дыхательной практики двух великих суфийских школ Центральной Азии — Ходжаган-Накшбандийя и Ясавийя, — как её и сегодня преподают в Узбекистане, включая дыхательную систему Нурсафардийя ясавийской линии; из «Рашахат»; и из современных исследований медленного дыхания.",
  },
  {
    en: "Breath awareness has been a discipline of these orders for some eight centuries, and breath disciplines of this kind are far older across the contemplative traditions. This class gives the foundations openly, to anyone. Breath holds and deeper practice stay with the teacher.",
    uz: "Nafasdagi ogohlik bu tariqatlarda qariyb sakkiz asrdan beri amaliyot bo‘lib kelmoqda, bunday nafas tarbiyasi esa tafakkur an’analarida undan ham qadimiyroq. Bu dars asoslarni hammaga ochiq beradi. Nafasni ushlab turish va chuqurroq amaliyot ustoz huzurida qoladi.",
    ru: "Осознанность в дыхании остаётся дисциплиной этих орденов уже около восьми столетий, а подобные дыхательные практики в созерцательных традициях гораздо древнее. Это занятие открыто даёт основы каждому. Задержки дыхания и более глубокая практика остаются за учителем.",
  },
];

export const nafasRule = {
  heading: { en: "The rule of the free class", uz: "Bepul darsning qoidasi", ru: "Правило бесплатного занятия" } as T,
  paragraphs: [
    {
      en: "Every exercise uses natural or gently slowed breath: in through the nose, out through the lips. There are no breath holds, no forced or rapid breathing, and no dhikr counted on a held breath (wuqūf-i ʿadadī). Those stay with a teacher.",
      uz: "Har bir mashq tabiiy yoki biroz sekinlashtirilgan nafasdan foydalanadi: burun orqali olinadi, lab orqali chiqariladi. Nafasni ushlab turish, zo‘rlab yoki tez nafas olish va ushlab turilgan nafasda sanaladigan zikr (vuqufi adadiy) yo‘q. Ular ustoz bilan qoladi.",
      ru: "Каждое упражнение использует естественное или слегка замедленное дыхание: вдох через нос, выдох через губы. Здесь нет задержек дыхания, форсированного или учащённого дыхания и зикра со счётом на задержанном дыхании (вукуф-и адади). Всё это остаётся с учителем.",
    },
    {
      en: "If you feel dizzy, light-headed or short of breath, stop and breathe normally. The teachers' advice is to rest and drink sweet tea.",
      uz: "Boshingiz aylansa, ko‘zingiz tinsa yoki nafasingiz yetishmasa, to‘xtang va odatdagidek nafas oling. Ustozlarning maslahati: dam oling va shirin choy iching.",
      ru: "Если закружится голова, потемнеет в глазах или не будет хватать воздуха, остановитесь и дышите как обычно. Совет учителей: отдохните и выпейте сладкого чая.",
    },
  ] as T[],
  beforeHeading: { en: "Before you begin", uz: "Boshlashdan oldin", ru: "Перед началом" } as T,
  before: [
    { en: "Your stomach: wait 15–20 minutes after eating.", uz: "Qorin: ovqatdan keyin 15–20 daqiqa kuting.", ru: "Желудок: после еды подождите 15–20 минут." },
    { en: "Purity: make wudu if you can.", uz: "Poklik: imkon bo‘lsa, tahorat qiling.", ru: "Чистота: по возможности совершите омовение." },
    { en: "Settle first: if you have just been busy, sit still for a minute.", uz: "Avval tinching: hozirgina band bo‘lgan bo‘lsangiz, bir daqiqa jim o‘tiring.", ru: "Сначала успокойтесь: если вы только что были заняты, посидите минуту неподвижно." },
    { en: "Little and often: a few minutes every day matters more than a long session now and then.", uz: "Oz-ozdan, lekin muntazam: har kuni bir necha daqiqa vaqti-vaqti bilan uzoq mashg‘ulotdan muhimroq.", ru: "Понемногу, но регулярно: несколько минут каждый день важнее долгого занятия время от времени." },
  ] as T[],
};

export const nafasExercises: NafasExercise[] = [
  {
    id: "hush-dar-dam",
    title: { en: "1. Hūsh dar dam: awareness in the breath", uz: "1. Hush dar dam: nafasda ogohlik", ru: "1. Хуш дар дам: осознанность в дыхании" },
    school: "khwajagan",
    source: {
      en: "The first principle of the Khwājagān. In the Rashaḥāt, Mawlānā Saʿd al-Dīn Kāshgharī says the passing from one breath to the next \"must be not in heedlessness but in presence.\" Khwāja Bahāʾ al-Dīn Naqshband says the work \"must be laid on the breath\": staying with the present moment, not the past or the future, \"in the going out and coming in of the breath, and in keeping what lies between the two breaths.\"",
      uz: "Xojagonning birinchi tamoyili. «Rashahot»da Mavlono Sa’duddin Koshg‘ariy bir nafasdan ikkinchisiga o‘tish «g‘aflatda emas, hozirlikda bo‘lishi kerak» deydi. Xoja Bahouddin Naqshband ishning asosi «nafasga qurilishi kerak» deydi: o‘tmish yoki kelajak bilan emas, hozirgi lahza bilan bo‘lish, «nafasning chiqishi va kirishida, ikki nafas orasidagini saqlashda».",
      ru: "Первый принцип Ходжаган. В «Рашахат» Мавлана Саад ад-Дин Кашгари говорит, что переход от одного вдоха к другому «должен быть не в беспечности, а в присутствии». Ходжа Баха ад-Дин Накшбанд говорит, что основу дела «нужно положить на дыхание»: быть с настоящим мгновением, а не с прошлым или будущим, «в выходе и входе дыхания и в хранении того, что между двумя дыханиями».",
    },
    how: [
      {
        en: "Sit in any steady position: cross-legged, kneeling or on a chair. Close your eyes and leave the breath as it is. Notice each breath leaving, each breath entering, and the small turn between them. When your mind has wandered, come back to the next breath without scolding yourself. Don't count.",
        uz: "Har qanday barqaror holatda o‘tiring: chordona qurib, tiz cho‘kib yoki stulda. Ko‘zingizni yuming va nafasni o‘z holiga qo‘ying. Har bir chiqayotgan nafasni, har bir kirayotgan nafasni va ular orasidagi kichik burilishni payqang. Xayolingiz chalg‘ib ketsa, o‘zingizni koyimasdan keyingi nafasga qayting. Sanamang.",
        ru: "Сядьте в любой устойчивой позе: скрестив ноги, на коленях или на стуле. Закройте глаза и оставьте дыхание как есть. Замечайте каждый выдох, каждый вдох и маленький поворот между ними. Когда ум отвлечётся, вернитесь к следующему вдоху, не ругая себя. Не считайте.",
      },
      {
        en: "If you wish, keep a quiet intention in the heart that each breath is not empty of the Real. Say no words aloud and don't hold the breath.",
        uz: "Xohlasangiz, qalbda har bir nafas Haqdan xoli bo‘lmasin degan sokin niyatni saqlang. Ovoz chiqarib so‘z aytmang va nafasni ushlab turmang.",
        ru: "Если хотите, храните в сердце тихое намерение, чтобы ни один вдох не был пуст от Истинного. Не произносите слов вслух и не задерживайте дыхание.",
      },
    ],
    length: { en: "3–5 minutes. This is the ground for every other exercise.", uz: "3–5 daqiqa. Bu boshqa barcha mashqlarning zamini.", ru: "3–5 минут. Это основа всех остальных упражнений." },
  },
  {
    id: "body-scan",
    title: { en: "2. The body scan breath (lying)", uz: "2. Tanani kuzatuvchi nafas (yotib)", ru: "2. Дыхание с обходом тела (лёжа)" },
    school: "yasawi",
    source: { en: "Yassavi tradition, Nursafardiyya breathing system, lying practice.", uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, yotib bajariladigan mashq.", ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение лёжа." },
    how: [
      {
        en: "Lie on your back with your arms by your sides, legs together and eyes closed. Breathe in through the nose. On each slow out-breath through the lips, rest your attention on one part of the body, in this order:",
        uz: "Chalqancha yoting, qo‘llar yonda, oyoqlar birga, ko‘zlar yumuq. Burun orqali nafas oling. Lab orqali har bir sekin nafas chiqarishda diqqatingizni tananing bir qismiga quyidagi tartibda qo‘ying:",
        ru: "Лягте на спину, руки вдоль тела, ноги вместе, глаза закрыты. Вдохните через нос. На каждом медленном выдохе через губы направляйте внимание на одну часть тела в таком порядке:",
      },
    ],
    steps: [
      { en: "Right leg", uz: "O‘ng oyoq", ru: "Правая нога" },
      { en: "Left leg", uz: "Chap oyoq", ru: "Левая нога" },
      { en: "Hips", uz: "Son va dumba", ru: "Бёдра и ягодицы" },
      { en: "Belly", uz: "Qorin", ru: "Живот" },
      { en: "Chest", uz: "Ko‘krak", ru: "Грудь" },
      { en: "Neck", uz: "Bo‘yin", ru: "Шея" },
      { en: "Right arm", uz: "O‘ng qo‘l", ru: "Правая рука" },
      { en: "Left arm", uz: "Chap qo‘l", ru: "Левая рука" },
      { en: "Head", uz: "Bosh", ru: "Голова" },
      { en: "Back and spine", uz: "Bel va umurtqa", ru: "Спина и позвоночник" },
    ],
    after: [
      {
        en: "Second round: breathe the same way, but on each out-breath let your attention travel slowly down the spine, from the top of the neck to the tailbone.",
        uz: "Ikkinchi aylana: xuddi shunday nafas oling, lekin har bir nafas chiqarishda diqqatni umurtqa bo‘ylab, bo‘yin yuqorisidan dumg‘azagacha sekin tushiring.",
        ru: "Второй круг: дышите так же, но на каждом выдохе медленно ведите внимание вниз по позвоночнику, от верха шеи до копчика.",
      },
    ],
    length: {
      en: "On waking and before sleep. The first round takes 3–5 minutes; the spine round is 9–33 breaths.",
      uz: "Uyg‘onganda va uxlashdan oldin. Birinchi aylana 3–5 daqiqa; umurtqa aylanasi 9–33 nafas.",
      ru: "После пробуждения и перед сном. Первый круг занимает 3–5 минут; круг по позвоночнику — 9–33 дыхания.",
    },
  },
  {
    id: "drinking-water",
    title: { en: "3. Breathing as if drinking water", uz: "3. Suv ichayotgandek nafas olish", ru: "3. Дыхание, словно пьёшь воду" },
    school: "yasawi",
    source: { en: "Yassavi tradition, Nursafardiyya breathing system, sitting practice.", uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, o‘tirib bajariladigan mashq.", ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение сидя." },
    how: [
      {
        en: "Sit comfortably. Draw the breath in slowly through the nose, as gently as you would sip water, and let the out-breath be slower still. At first think of nothing but the air coming in. Once you feel quiet inside, let that quiet spread around you. At the end, gather it together and rest it above your head.",
        uz: "Qulay o‘tiring. Nafasni burun orqali, suvni ho‘playotgandek, sekin va mayin torting, nafas chiqarish esa undan ham sekinroq bo‘lsin. Avvaliga kirayotgan havodan boshqa hech narsani o‘ylamang. Ichingizda sokinlikni his qilganingizda, bu sokinlik atrofingizga yoyilsin. Oxirida uni yig‘ib, boshingiz ustiga qo‘ying.",
        ru: "Сядьте удобно. Медленно втягивайте воздух через нос, мягко, словно отпиваете воду, а выдох пусть будет ещё медленнее. Сначала не думайте ни о чём, кроме входящего воздуха. Когда почувствуете внутреннюю тишину, дайте ей разлиться вокруг вас. В конце соберите её и поместите над головой.",
      },
    ],
    length: {
      en: "Start with 5 minutes; the tradition allows 10–20 once it is familiar. Especially good after physical work or when you are tired.",
      uz: "5 daqiqadan boshlang; o‘rganib olgach, an’ana 10–20 daqiqaga ruxsat beradi. Ayniqsa jismoniy mehnatdan keyin yoki charchaganda foydali.",
      ru: "Начните с 5 минут; когда упражнение станет привычным, традиция допускает 10–20 минут. Особенно хорошо после физической работы или при усталости.",
    },
  },
  {
    id: "seven-one-seven",
    title: { en: "4. Seven–one–seven: the slow count", uz: "4. Yetti–bir–yetti: sekin sanoq", ru: "4. Семь–один–семь: медленный счёт" },
    school: "yasawi",
    source: {
      en: "Yassavi tradition, Nursafardiyya breathing system, sitting practice. It matches the research on slow breathing: below about 10 breaths a minute, heart-rate variability rises and the body calms (Zaccaro et al. 2018).",
      uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, o‘tirib bajariladigan mashq. Bu sekin nafas haqidagi tadqiqotlarga mos: daqiqasiga taxminan 10 nafasdan kam bo‘lganda yurak urishi o‘zgaruvchanligi oshadi va tana tinchlanadi (Zaccaro va boshq., 2018).",
      ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение сидя. Совпадает с исследованиями медленного дыхания: при частоте ниже примерно 10 дыханий в минуту вариабельность сердечного ритма растёт и тело успокаивается (Zaccaro и др., 2018).",
    },
    how: [{ en: "Kneel, or sit on a chair.", uz: "Tiz cho‘king yoki stulga o‘tiring.", ru: "Встаньте на колени или сядьте на стул." }],
    steps: [
      { en: "Breathe in slowly through the nose for a count of 7.", uz: "Burun orqali 7 gacha sanab sekin nafas oling.", ru: "Медленно вдохните через нос на счёт 7." },
      { en: "Rest for 1 count. This is a soft turn, not a hold.", uz: "1 sanoq to‘xtang. Bu ushlab turish emas, yumshoq burilish.", ru: "Пауза на 1 счёт. Это мягкий поворот, а не задержка." },
      { en: "Breathe out slowly through the lips for a count of 7. Some teachers have it through the teeth.", uz: "Lab orqali 7 gacha sanab sekin nafas chiqaring. Ba’zi ustozlar tishlar orasidan chiqarishni o‘rgatadi.", ru: "Медленно выдохните через губы на счёт 7. Некоторые учителя дают выдох сквозь зубы." },
    ],
    after: [
      {
        en: "That comes to about 4 breaths a minute. If 7 is a strain, start at 4–1–4 or 5–1–5, about 6 breaths a minute, and lengthen the count over the weeks. The breath should never feel short. The pacer below keeps the count for you.",
        uz: "Bu daqiqasiga taxminan 4 nafas bo‘ladi. Agar 7 qiyin bo‘lsa, 4–1–4 yoki 5–1–5 dan (daqiqasiga taxminan 6 nafas) boshlang va haftalar davomida sanoqni uzaytiring. Nafas hech qachon yetishmayotgandek tuyulmasligi kerak. Quyidagi sanagich siz uchun sanaydi.",
        ru: "Это около 4 дыханий в минуту. Если 7 даётся с трудом, начните с 4–1–4 или 5–1–5 (около 6 дыханий в минуту) и удлиняйте счёт неделя за неделей. Дыхание никогда не должно казаться коротким. Задатчик ритма ниже ведёт счёт за вас.",
      },
    ],
    length: { en: "3–5 minutes.", uz: "3–5 daqiqa.", ru: "3–5 минут." },
    pacer: true,
  },
  {
    id: "long-exhale",
    title: { en: "5. The long exhale", uz: "5. Uzun nafas chiqarish", ru: "5. Долгий выдох" },
    school: "research",
    source: {
      en: "This one comes from modern research, not from the tradition. In Balban et al. (2023), five minutes a day of exhale-focused \"cyclic sighing\" improved mood and slowed breathing more than mindfulness meditation did. It sits well beside the tradition's attention to the out-breath that empties.",
      uz: "Bu mashq an’anadan emas, zamonaviy tadqiqotdan. Balban va boshq. (2023) tadqiqotida kuniga besh daqiqa nafas chiqarishga qaratilgan «davriy xo‘rsinish» kayfiyatni yaxshilagan va nafasni mindfulness meditatsiyasidan ko‘ra ko‘proq sekinlashtirgan. U an’anadagi bo‘shatuvchi nafas chiqarishga e’tibor bilan yaxshi uyg‘unlashadi.",
      ru: "Это упражнение — из современных исследований, а не из традиции. В работе Balban и др. (2023) пять минут в день «циклического вздоха» с упором на выдох улучшали настроение и замедляли дыхание сильнее, чем медитация осознанности. Оно хорошо сочетается с вниманием традиции к опустошающему выдоху.",
    },
    how: [
      {
        en: "Breathe in through the nose. Without breathing out, take a second short sip of air through the nose to top up the lungs. Then breathe out slowly and fully through the mouth, longer than the two in-breaths together. Repeat at an easy pace.",
        uz: "Burun orqali nafas oling. Nafas chiqarmasdan, o‘pkani to‘ldirish uchun burun orqali yana qisqa ho‘plam havo oling. So‘ng og‘iz orqali, ikki nafas olishning birgalikdagidan uzunroq, sekin va to‘liq nafas chiqaring. Bemalol takrorlang.",
        ru: "Вдохните через нос. Не выдыхая, сделайте второй короткий глоток воздуха носом, чтобы дополнить лёгкие. Затем медленно и полностью выдохните через рот — дольше, чем оба вдоха вместе. Повторяйте в спокойном темпе.",
      },
    ],
    length: { en: "5 minutes. Use it when you are upset, or before sleep.", uz: "5 daqiqa. Xafa bo‘lganingizda yoki uxlashdan oldin foydalaning.", ru: "5 минут. Используйте, когда вы расстроены, или перед сном." },
  },
  {
    id: "walk-of-breath",
    title: { en: "6. The walk of breath (with naẓar bar qadam)", uz: "6. Nafas sayri (nazar bar qadam bilan)", ru: "6. Прогулка дыхания (с назар бар кадам)" },
    school: "yasawi",
    source: {
      en: "Yassavi tradition, Nursafardiyya breathing system, walking practice, joined here to the Khwājagān principle naẓar bar qadam, \"watching the step\": the gaze kept low and the attention with the feet.",
      uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, yurib bajariladigan mashq; bu yerda Xojagonning «nazar bar qadam» — «qadamga nazar» tamoyili bilan birlashtirilgan: nigoh pastda, diqqat oyoqlarda.",
      ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение при ходьбе; здесь оно соединено с принципом Ходжаган «назар бар кадам» — «взгляд на шаг»: взгляд опущен, внимание со ступнями.",
    },
    how: [
      {
        en: "Rest both palms on the navel. Men place the right hand over the left; women place the left over the right. Keep the mind gently on the navel. Walk slowly, eyes lowered toward your feet. Don't manage the breath: let it go in through the nose and out through the mouth as it comes.",
        uz: "Ikkala kaftni kindikka qo‘ying. Erkaklar o‘ng qo‘lni chapning ustiga, ayollar chap qo‘lni o‘ngning ustiga qo‘yadi. Fikrni mayin tarzda kindikda tuting. Ko‘zni oyoqlarga tikib, sekin yuring. Nafasni boshqarmang: u o‘z-o‘zidan burundan kirib, og‘izdan chiqsin.",
        ru: "Положите обе ладони на пупок. Мужчины кладут правую руку поверх левой, женщины — левую поверх правой. Мягко держите мысль на пупке. Идите медленно, опустив глаза к ступням. Не управляйте дыханием: пусть оно само входит через нос и выходит через рот.",
      },
    ],
    length: {
      en: "Morning and evening after a meal, for 5–10 minutes. It is said to help focus and ease digestion.",
      uz: "Ertalab va kechqurun ovqatdan keyin 5–10 daqiqa. Aytishlaricha, diqqatni jamlashga va hazmga yordam beradi.",
      ru: "Утром и вечером после еды, 5–10 минут. Говорят, что оно помогает сосредоточиться и облегчает пищеварение.",
    },
  },
  {
    id: "old-sufis-step",
    title: { en: "7. The old Sufi's step", uz: "7. Keksa so‘fiy qadami", ru: "7. Поступь старого суфия" },
    school: "yasawi",
    source: { en: "Yassavi tradition, Nursafardiyya breathing system, walking practice.", uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, yurib bajariladigan mashq.", ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение при ходьбе." },
    how: [
      {
        en: "Stand with your feet together. Rest your hands behind you at the lower back, the right hand holding the left wrist (women the reverse). Let your shoulders come slightly forward.",
        uz: "Oyoqlarni jipslab turing. Qo‘llarni orqada, bel pastida tuting: o‘ng qo‘l chap bilakni ushlaydi (ayollar aksincha). Yelkalarni biroz oldinga chiqaring.",
        ru: "Встаньте, ноги вместе. Заведите руки за спину на поясницу: правая рука держит левое запястье (женщины наоборот). Слегка подайте плечи вперёд.",
      },
    ],
    steps: [
      { en: "Breathe in slowly through the nose as you lift the right foot.", uz: "O‘ng oyoqni ko‘targaningizda burun orqali sekin nafas oling.", ru: "Медленно вдохните через нос, поднимая правую ногу." },
      { en: "Breathe out slowly through the lips as you set it down, heel first.", uz: "Uni tovondan boshlab yerga qo‘yayotganda lab orqali sekin nafas chiqaring.", ru: "Медленно выдохните через губы, опуская её на пятку." },
      { en: "Continue with the left foot.", uz: "Chap oyoq bilan davom eting.", ru: "Продолжайте левой ногой." },
    ],
    after: [
      {
        en: "Keep your attention on three things: the step, the breath and the shoulders. After some weeks, breathe in over two steps and out over two. The teachers advise building up very slowly, over two to three months.",
        uz: "Diqqatni uch narsada tuting: qadam, nafas va yelkalar. Bir necha haftadan so‘ng ikki qadamda nafas oling va ikki qadamda chiqaring. Ustozlar ikki-uch oy davomida juda sekin oshirib borishni maslahat beradi.",
        ru: "Держите внимание на трёх вещах: шаге, дыхании и плечах. Через несколько недель вдыхайте на два шага и выдыхайте на два. Учителя советуют наращивать очень медленно, за два-три месяца.",
      },
    ],
    length: { en: "Begin with 9–33 steps, one breath to a step.", uz: "Har qadamga bir nafas, 9–33 qadamdan boshlang.", ru: "Начните с 9–33 шагов, один вдох-выдох на шаг." },
  },
  {
    id: "amin",
    title: { en: "8. Closing: Āmīn", uz: "8. Yakun: Omin", ru: "8. Завершение: Амин" },
    school: "yasawi",
    source: {
      en: "Yassavi tradition, Nursafardiyya breathing system, standing practice \"End of the prayer: Āmīn.\"",
      uz: "Yassaviya an’anasi, Nursafardiyya nafas tizimi, tik turib bajariladigan «Duo yakuni: Omin» mashqi.",
      ru: "Ясавийская традиция, дыхательная система Нурсафардийя, упражнение стоя «Окончание молитвы: Амин».",
    },
    how: [
      {
        en: "Stand straight, feet shoulder-width apart, palms facing up at waist height. Breathe in through the nose as you raise your hands and pass them over your face, as at the end of a duʿāʾ. Breathe out through the lips as your arms open to the sides in a wide circle and return to the start.",
        uz: "Tik turing, oyoqlar yelka kengligida, kaftlar bel balandligida yuqoriga qaragan. Burun orqali nafas olib, qo‘llarni ko‘taring va duo oxiridagidek yuzingizga torting. Lab orqali nafas chiqarib, qo‘llarni yonlarga keng doira chizib oching va boshlang‘ich holatga qayting.",
        ru: "Встаньте прямо, ноги на ширине плеч, ладони вверх на уровне пояса. На вдохе через нос поднимите руки и проведите ими по лицу, как в конце дуа. На выдохе через губы разведите руки в стороны широким кругом и вернитесь в исходное положение.",
      },
    ],
    length: { en: "3–9 times, to close any session.", uz: "3–9 marta, har qanday mashg‘ulotni yakunlash uchun.", ru: "3–9 раз, чтобы завершить любое занятие." },
  },
  {
    id: "inner-wings",
    title: { en: "9. The inner wings: Al-lāh on the in-breath, Hū on the out-breath", uz: "9. Ichki qanotlar: nafas olishda Al-loh, chiqarishda Hu", ru: "9. Внутренние крылья: Ал-лах на вдохе, Ху на выдохе" },
    school: "naqshbandi",
    source: {
      en: "Naqshbandī tradition: hūsh dar dam as \"the wings of a person.\" The lungs are the inner wings: they open when we breathe with enjoyment and with the presence of God, who is \"closer than the space between our eyelashes.\" It agrees with Kubrā's teaching in the Rashaḥāt that every breath already carries the hā of the divine He-ness.",
      uz: "Naqshbandiya an’anasi: hush dar dam — «insonning qanotlari». O‘pkalar ichki qanotlardir: biz zavq bilan va «kipriklarimiz orasidagi masofadan ham yaqin» bo‘lgan Allohning huzurida nafas olganimizda ular ochiladi. Bu «Rashahot»dagi Kubroning har bir nafas ilohiy Huviyatning «ho» harfini o‘zida tashiydi degan ta’limotiga mos.",
      ru: "Накшбандийская традиция: хуш дар дам как «крылья человека». Лёгкие — внутренние крылья: они раскрываются, когда мы дышим с наслаждением и в присутствии Бога, Который «ближе, чем расстояние между ресницами». Это согласуется с учением Кубры в «Рашахат» о том, что каждое дыхание уже несёт букву «ха» божественной Самости.",
    },
    how: [{ en: "Sit relaxed and let the breath become pleasant before adding anything. Then, silently:", uz: "Bo‘shashib o‘tiring va biror narsa qo‘shishdan oldin nafas yoqimli bo‘lsin. So‘ng, ichingizda:", ru: "Сядьте расслабленно и дайте дыханию стать приятным, прежде чем что-то добавлять. Затем, про себя:" }],
    steps: [
      { en: "On the in-breath, two soft beats: Al (gentle) … lāh (widening).", uz: "Nafas olishda ikki yumshoq zarb: Al (mayin) … loh (kengayish).", ru: "На вдохе два мягких такта: Ал (мягко) … лах (расширение)." },
      { en: "On the out-breath, one beat: Hū, released lightly, like an English h.", uz: "Nafas chiqarishda bitta zarb: Hu — yengil, inglizcha h kabi qo‘yib yuboriladi.", ru: "На выдохе один такт: Ху, легко отпущенное, как английское h." },
    ],
    after: [
      {
        en: "The tongue does not move. Keep the feeling of being in God's presence, and of gratitude. The teachers give it as the way to calm the state before it turns into harsh words.",
        uz: "Til qimirlamaydi. Alloh huzurida ekanlik va shukr tuyg‘usini saqlang. Ustozlar buni holat qattiq so‘zga aylanmasidan oldin uni tinchlantirish yo‘li sifatida beradi.",
        ru: "Язык не двигается. Сохраняйте чувство присутствия Бога и благодарности. Учителя дают это как способ успокоить состояние прежде, чем оно перейдёт в резкие слова.",
      },
    ],
    length: { en: "3–5 minutes, or a few breaths whenever anger or hurry rises.", uz: "3–5 daqiqa yoki g‘azab yoki shoshqaloqlik qo‘zg‘alganda bir necha nafas.", ru: "3–5 минут или несколько дыханий, когда поднимается гнев или спешка." },
  },
  {
    id: "heartbeat-dhikr",
    title: { en: "10. The heartbeat dhikr", uz: "10. Yurak urishi zikri", ru: "10. Зикр биения сердца" },
    school: "naqshbandi",
    source: {
      en: "Naqshbandī tradition, the preparation for dhikr-i qalb. It is the practice behind the pause of the heart (wuqūf-i qalbī).",
      uz: "Naqshbandiya an’anasi, qalb zikriga tayyorgarlik. Bu qalb vuqufi (vuqufi qalbiy) ortidagi amaliyot.",
      ru: "Накшбандийская традиция, подготовка к зикру сердца. Это практика, стоящая за остановкой сердца (вукуф-и калби).",
    },
    how: [
      {
        en: "Sit with eyes closed. Find your heartbeat, about four fingers below the left nipple; a hand on the chest helps at first. Breathe naturally. With each beat, say Allāh silently into the heart, without moving the tongue. Let the head tilt very slightly to the right, toward the heart.",
        uz: "Ko‘zlarni yumib o‘tiring. Yurak urishini chap ko‘krak uchidan taxminan to‘rt barmoq pastda toping; avvaliga ko‘krakka qo‘yilgan qo‘l yordam beradi. Tabiiy nafas oling. Har bir zarb bilan, tilni qimirlatmasdan, qalbga ichingizda «Alloh» deng. Boshni juda oz o‘ngga, yurak tomonga eging.",
        ru: "Сядьте с закрытыми глазами. Найдите сердцебиение примерно на четыре пальца ниже левого соска; поначалу помогает рука на груди. Дышите естественно. С каждым ударом мысленно произносите в сердце «Аллах», не двигая языком. Голова чуть-чуть наклоняется вправо, к сердцу.",
      },
    ],
    length: {
      en: "33 beats to start, building to 99. If you lose the count or get distracted, begin again rather than continue.",
      uz: "Boshida 33 zarb, keyin 99 gacha. Sanoqni yo‘qotsangiz yoki chalg‘isangiz, davom etmasdan qaytadan boshlang.",
      ru: "Для начала 33 удара, затем до 99. Если сбились со счёта или отвлеклись, начните заново, а не продолжайте.",
    },
  },
  {
    id: "five-forms",
    title: { en: "11. The five forms of breath", uz: "11. Nafasning besh shakli", ru: "11. Пять форм дыхания" },
    school: "naqshbandi",
    source: {
      en: "Naqshbandī tradition. Five forms of breath, each with its time of day. Three of them need no hold and belong in the free class. Begin by simply watching your breath for a few minutes.",
      uz: "Naqshbandiya an’anasi. Nafasning besh shakli, har biri o‘z vaqti bilan. Ulardan uchtasi ushlab turishni talab qilmaydi va bepul darsga kiradi. Bir necha daqiqa shunchaki nafasingizni kuzatishdan boshlang.",
      ru: "Накшбандийская традиция. Пять форм дыхания, у каждой своё время дня. Три из них не требуют задержки и входят в бесплатное занятие. Начните с того, что несколько минут просто наблюдаете за дыханием.",
    },
    how: [],
    length: {
      en: "Form 4 is the same movement as the long exhale (exercise 5). Form 5 is the natural close of the day, after the body scan. For the morning the tradition also gives a walk, the bird's flutter: 2–3 minutes on the toes, springing lightly, so the step sends a gentle vibration through the body.",
      uz: "4-shakl uzun nafas chiqarish (5-mashq) bilan bir xil harakat. 5-shakl tanani kuzatishdan keyin kunning tabiiy yakuni. Ertalab uchun an’ana yana bir yurishni beradi — «qush pirpirashi»: 2–3 daqiqa oyoq uchida yengil sakrab yurish, toki qadam tanaga mayin tebranish bersin.",
      ru: "Форма 4 — то же движение, что и долгий выдох (упражнение 5). Форма 5 — естественное завершение дня после обхода тела. Для утра традиция даёт ещё и походку «порхание птицы»: 2–3 минуты на носках, слегка пружиня, чтобы шаг посылал мягкую вибрацию по телу.",
    },
  },
  {
    id: "silent-dhikr",
    title: { en: "12. The silent dhikr of the breath", uz: "12. Nafasning xufiya zikri", ru: "12. Тайный зикр дыхания" },
    school: "naqshbandi",
    source: {
      en: "Naqshbandī tradition: the silent dhikr (dhikr-i khafī) in breath form. Each out-breath carries the attention from one centre to the next. There is no hold and no word to say.",
      uz: "Naqshbandiya an’anasi: nafas shaklidagi xufiya zikr (zikri xufiy). Har bir nafas chiqarish diqqatni bir markazdan keyingisiga olib o‘tadi. Ushlab turish ham, aytiladigan so‘z ham yo‘q.",
      ru: "Накшбандийская традиция: тайный зикр (зикр-и хафи) в форме дыхания. Каждый выдох переносит внимание от одного центра к следующему. Нет ни задержки, ни произносимых слов.",
    },
    how: [
      {
        en: "Sit quietly. Awaken a feeling of gratitude and wonder at the centre of the chest, just below the breastbone. Then:",
        uz: "Jim o‘tiring. Ko‘krak o‘rtasida, to‘sh suyagi ostida shukr va hayrat tuyg‘usini uyg‘oting. So‘ng:",
        ru: "Сядьте спокойно. Пробудите чувство благодарности и восхищения в центре груди, чуть ниже грудины. Затем:",
      },
    ],
    steps: [
      { en: "Breathe in. As you breathe out, move the feeling to the heart (below the left breast).", uz: "Nafas oling. Nafas chiqarayotib tuyg‘uni yurakka (chap ko‘krak ostiga) o‘tkazing.", ru: "Вдох. На выдохе перенесите чувство в сердце (под левой грудью)." },
      { en: "Breathe in. As you breathe out, move it down to the left kidney.", uz: "Nafas oling. Nafas chiqarayotib uni chap buyrakka tushiring.", ru: "Вдох. На выдохе опустите его к левой почке." },
      { en: "Breathe in. As you breathe out, move it across to the right kidney.", uz: "Nafas oling. Nafas chiqarayotib uni o‘ng buyrakka o‘tkazing.", ru: "Вдох. На выдохе переведите его к правой почке." },
      { en: "Breathe in, and let it rise to the liver (below the right breast). Breathe out.", uz: "Nafas olib, uni jigarga (o‘ng ko‘krak ostiga) ko‘taring. Nafas chiqaring.", ru: "На вдохе поднимите его к печени (под правой грудью). Выдох." },
      { en: "Breathe in, and return to the centre of the chest. Breathe out.", uz: "Nafas olib, ko‘krak o‘rtasiga qayting. Nafas chiqaring.", ru: "На вдохе вернитесь в центр груди. Выдох." },
    ],
    after: [
      {
        en: "That is one round. A second route goes chest centre, hollow of the throat, chest centre, heart, left kidney, liver, right kidney. The centres follow the Naqshbandī teaching as given in Uzbekistan today, which differs from the classical Mujaddidī map of the laṭāʾif.",
        uz: "Bu bir aylana. Ikkinchi yo‘l: ko‘krak o‘rtasi, bo‘yin chuquri, ko‘krak o‘rtasi, yurak, chap buyrak, jigar, o‘ng buyrak. Markazlar bugungi O‘zbekistondagi naqshbandiya ta’limotiga muvofiq; u latoifning mumtoz mujaddidiya xaritasidan farq qiladi.",
        ru: "Это один круг. Второй путь: центр груди, яремная ямка, центр груди, сердце, левая почка, печень, правая почка. Центры следуют накшбандийскому учению, как его дают сегодня в Узбекистане; оно отличается от классической муджаддидийской схемы латаиф.",
      },
    ],
    length: {
      en: "A few rounds at first, at the pace of your own breath. Keep the feeling of gratitude throughout; it matters more than the route.",
      uz: "Avvaliga, o‘z nafasingiz sur’atida bir necha aylana. Shukr tuyg‘usini oxirigacha saqlang; u yo‘ldan muhimroq.",
      ru: "Сначала несколько кругов в темпе собственного дыхания. Сохраняйте чувство благодарности всё время; оно важнее маршрута.",
    },
  },
];

export const fiveForms = {
  head: {
    form: { en: "Form", uz: "Shakl", ru: "Форма" },
    breath: { en: "The breath", uz: "Nafas", ru: "Дыхание" },
    purpose: { en: "Purpose", uz: "Maqsadi", ru: "Назначение" },
    when: { en: "When", uz: "Qachon", ru: "Когда" },
    free: { en: "In the free class?", uz: "Bepul darsdami?", ru: "В бесплатном занятии?" },
  },
  rows: [
    {
      n: 1,
      breath: { en: "Normal in-breath, 8-second pause on full lungs, normal out-breath", uz: "Oddiy nafas olish, to‘la o‘pkada 8 soniya pauza, oddiy nafas chiqarish", ru: "Обычный вдох, пауза 8 секунд на полных лёгких, обычный выдох" },
      purpose: { en: "Wakes and strengthens", uz: "Uyg‘otadi va quvvat beradi", ru: "Пробуждает и укрепляет" },
      when: { en: "Morning", uz: "Ertalab", ru: "Утро" },
      free: { en: "No: a hold", uz: "Yo‘q: ushlab turish", ru: "Нет: задержка" },
      ok: false,
    },
    {
      n: 2,
      breath: { en: "Normal in, normal out, 8-second pause on empty lungs", uz: "Oddiy olish, oddiy chiqarish, bo‘sh o‘pkada 8 soniya pauza", ru: "Обычный вдох, обычный выдох, пауза 8 секунд на пустых лёгких" },
      purpose: { en: "Rest and relaxation", uz: "Dam olish va bo‘shashish", ru: "Отдых и расслабление" },
      when: { en: "Morning", uz: "Ertalab", ru: "Утро" },
      free: { en: "No: a hold", uz: "Yo‘q: ushlab turish", ru: "Нет: задержка" },
      ok: false,
    },
    {
      n: 3,
      breath: { en: "Slow, long in-breath; short, full out-breath", uz: "Sekin, uzun nafas olish; qisqa, to‘liq nafas chiqarish", ru: "Медленный долгий вдох; короткий полный выдох" },
      purpose: { en: "Eases stress and circling thoughts", uz: "Stress va aylanib yuruvchi fikrlarni yengillashtiradi", ru: "Снимает стресс и навязчивые мысли" },
      when: { en: "Afternoon", uz: "Tushdan keyin", ru: "После полудня" },
      free: { en: "Yes, except with high blood pressure", uz: "Ha, yuqori qon bosimida emas", ru: "Да, кроме повышенного давления" },
      ok: true,
    },
    {
      n: 4,
      breath: { en: "Short, full in-breath; slow, full out-breath", uz: "Qisqa, to‘liq nafas olish; sekin, to‘liq nafas chiqarish", ru: "Короткий полный вдох; медленный полный выдох" },
      purpose: { en: "Lifts the mood, clears dark thoughts", uz: "Kayfiyatni ko‘taradi, qora fikrlarni tozalaydi", ru: "Поднимает настроение, очищает от мрачных мыслей" },
      when: { en: "Afternoon", uz: "Tushdan keyin", ru: "После полудня" },
      free: { en: "Yes", uz: "Ha", ru: "Да" },
      ok: true,
    },
    {
      n: 5,
      breath: { en: "\"The breath of a sleeping person\": barely felt in-breath, about 3 seconds' rest, out-breath, about 3 seconds' rest", uz: "«Uxlayotgan odam nafasi»: zo‘rg‘a sezilarli nafas olish, taxminan 3 soniya tin, nafas chiqarish, taxminan 3 soniya tin", ru: "«Дыхание спящего человека»: едва заметный вдох, пауза около 3 секунд, выдох, пауза около 3 секунд" },
      purpose: { en: "Calms; helps sleep", uz: "Tinchlantiradi; uyquga yordam beradi", ru: "Успокаивает; помогает уснуть" },
      when: { en: "Before sleep", uz: "Uxlashdan oldin", ru: "Перед сном" },
      free: { en: "Yes", uz: "Ha", ru: "Да" },
      ok: true,
    },
  ],
};

export const dailyPractice = {
  heading: { en: "A ten-minute daily practice", uz: "O‘n daqiqalik kundalik amaliyot", ru: "Ежедневная практика на десять минут" } as T,
  steps: [
    { en: "Hūsh dar dam, 2 minutes. Arrive and watch.", uz: "Hush dar dam, 2 daqiqa. Hozir bo‘ling va kuzating.", ru: "Хуш дар дам, 2 минуты. Придите в себя и наблюдайте." },
    { en: "Seven–one–seven (or 5–1–5), 3 minutes.", uz: "Yetti–bir–yetti (yoki 5–1–5), 3 daqiqa.", ru: "Семь–один–семь (или 5–1–5), 3 минуты." },
    { en: "Drinking water, 3 minutes.", uz: "Suv ichayotgandek nafas, 3 daqiqa.", ru: "Дыхание, словно пьёшь воду, 3 минуты." },
    { en: "Āmīn, 3 times, then sit for one quiet breath.", uz: "Omin, 3 marta, so‘ng bir sokin nafas davomida o‘tiring.", ru: "Амин, 3 раза, затем посидите одно тихое дыхание." },
  ] as T[],
  note: {
    en: "On waking or at night, do the body scan in place of step 2. When upset, use the long exhale. After meals, take the walk of breath.",
    uz: "Uyg‘onganda yoki kechasi 2-qadam o‘rniga tanani kuzatuvchi nafasni bajaring. Xafa bo‘lganda uzun nafas chiqarishdan foydalaning. Ovqatdan keyin nafas sayriga chiqing.",
    ru: "После пробуждения или ночью делайте вместо шага 2 дыхание с обходом тела. Когда расстроены — долгий выдох. После еды — прогулку дыхания.",
  } as T,
};

export const fourWeeks = {
  heading: { en: "A four-week path", uz: "To‘rt haftalik yo‘l", ru: "Путь на четыре недели" } as T,
  week: { en: "Week", uz: "Hafta", ru: "Неделя" } as T,
  rows: [
    { en: "Hūsh dar dam daily; the body scan at night", uz: "Har kuni hush dar dam; kechasi tanani kuzatuvchi nafas", ru: "Хуш дар дам ежедневно; обход тела на ночь" },
    { en: "Add 5–1–5 counting and drinking water", uz: "5–1–5 sanoq va suv ichayotgandek nafasni qo‘shing", ru: "Добавьте счёт 5–1–5 и дыхание, словно пьёшь воду" },
    { en: "Add the walk of breath after meals and Āmīn to close", uz: "Ovqatdan keyin nafas sayri va yakunda Ominni qo‘shing", ru: "Добавьте прогулку дыхания после еды и Амин в завершение" },
    { en: "Try 7–1–7 if it is easy; add the old Sufi's step, 9 steps", uz: "Oson bo‘lsa 7–1–7 ni sinab ko‘ring; keksa so‘fiy qadamini 9 qadam qo‘shing", ru: "Попробуйте 7–1–7, если легко; добавьте поступь старого суфия, 9 шагов" },
  ] as T[],
  after: {
    en: "After four weeks, carry hūsh dar dam into the day: one aware breath before you speak, before you eat, and at each door you pass through. This is the beginning of khalwat dar anjuman, solitude in the crowd.",
    uz: "To‘rt haftadan so‘ng hush dar damni kundalik hayotga olib kiring: gapirishdan oldin, ovqatlanishdan oldin va har bir eshikdan o‘tganda bitta ogoh nafas. Bu «xilvat dar anjuman» — xalq ichida xilvatning boshlanishi.",
    ru: "Через четыре недели перенесите хуш дар дам в повседневность: одно осознанное дыхание перед тем, как заговорить, перед едой и у каждой двери, через которую проходите. Это начало «хальват дар анджуман» — уединения в толпе.",
  } as T,
};

export const teacherOnly = {
  heading: { en: "Kept for the teacher", uz: "Ustoz uchun qoldirilgan", ru: "Остаётся за учителем" } as T,
  intro: { en: "These are left out of the free class:", uz: "Quyidagilar bepul darsga kiritilmagan:", ru: "В бесплатное занятие не входят:" } as T,
  items: [
    {
      en: "Breath holds: the Nursafardiyya \"Prostration\" (30–60 seconds), \"Take back a step, take a step\" and the \"Lifting the sky\" series, and the knocks and strokes on a held breath in the Shaṭṭārī way.",
      uz: "Nafasni ushlab turish: Nursafardiyyaning «Sajda» mashqi (30–60 soniya), «Qadamni ortga ol — qadam qo‘y» va «Osmonni ko‘tarish» turkumi, shuningdek Shattoriya yo‘lidagi ushlab turilgan nafasdagi zarblar.",
      ru: "Задержки дыхания: «Преклонение» Нурсафардийя (30–60 секунд), «Отведи шаг — сделай шаг» и серия «Поднятие неба», а также удары на задержанном дыхании в шаттарийском пути.",
    },
    {
      en: "Wuqūf-i ʿadadī: numbered dhikr on a held breath, and the Naqshbandī kulli abdan dhikr through the laṭāʾif (Lā nēst ilāha, hēch maqṣūdī illā Allāh, juz ẓāt-i pāk), which is done on a held breath.",
      uz: "Vuqufi adadiy: ushlab turilgan nafasdagi sanoqli zikr va latoif bo‘ylab naqshbandiya «kulli abdan» zikri (Lo nest iloha, hech maqsudi illalloh, juz zoti pok), u ushlab turilgan nafasda bajariladi.",
      ru: "Вукуф-и адади: зикр со счётом на задержанном дыхании и накшбандийский зикр «кулли абдан» по латаифам (Ло нест илаха, хеч максуди иллаллах, джуз зати пак), который выполняется на задержке дыхания.",
    },
    {
      en: "Forceful breathing: fast, voiced or hyperventilating breath, \"object\" breathing, and forms 1 and 2 of the five forms with their \"as long as you can bear\" variants.",
      uz: "Kuchli nafas: tez, ovozli yoki giperventilyatsion nafas, «narsa» bilan nafas va besh shaklning 1- va 2-shakllari hamda ularning «chidaganingizcha» variantlari.",
      ru: "Форсированное дыхание: быстрое, озвученное или гипервентиляционное дыхание, дыхание «через предмет», а также формы 1 и 2 из пяти форм с их вариантами «сколько хватит терпения».",
    },
    {
      en: "Health claims: some teachers say particular exercises treat particular organs or illnesses. Those claims are not repeated here.",
      uz: "Sog‘liq haqidagi da’volar: ba’zi ustozlar ayrim mashqlar muayyan a’zolar yoki kasalliklarni davolaydi, deydi. Bu da’volar bu yerda takrorlanmaydi.",
      ru: "Утверждения о лечении: некоторые учителя говорят, что отдельные упражнения лечат определённые органы или болезни. Здесь эти утверждения не повторяются.",
    },
  ] as T[],
};

export const nafasSafety = {
  heading: { en: "Safety", uz: "Xavfsizlik", ru: "Безопасность" } as T,
  text: {
    en: "This is gentle breathing only and is not a medical treatment. Stop if you feel dizzy or short of breath, and breathe normally. Check with your doctor before doing anything beyond natural, unforced breathing if you are pregnant, have heart or lung disease, uncontrolled blood pressure, epilepsy or glaucoma, or have had recent surgery.",
    uz: "Bu faqat yumshoq nafas mashqlari va tibbiy davolash emas. Boshingiz aylansa yoki nafasingiz yetishmasa, to‘xtang va odatdagidek nafas oling. Homilador bo‘lsangiz, yurak yoki o‘pka kasalligingiz, nazoratsiz qon bosimi, epilepsiya yoki glaukoma bo‘lsa yoki yaqinda jarrohlik o‘tkazgan bo‘lsangiz, tabiiy, zo‘riqishsiz nafasdan ortiq narsani qilishdan oldin shifokoringiz bilan maslahatlashing.",
    ru: "Это только мягкое дыхание, а не лечение. Если закружится голова или не хватает воздуха, остановитесь и дышите как обычно. Если вы беременны, у вас болезни сердца или лёгких, неконтролируемое давление, эпилепсия или глаукома, или вы недавно перенесли операцию, посоветуйтесь с врачом, прежде чем делать что-либо сверх естественного, ненапряжённого дыхания.",
  } as T,
};

export const nafasSources: T[] = [
  {
    en: "Rashaḥāt ʿayn al-ḥayāt, Sufi Atlas translation: the eleven words and the rashḥa on hūsh dar dam.",
    uz: "«Rashahot ayn al-hayot», Sufi Atlas tarjimasi: o‘n bir kalima va hush dar dam haqidagi rashha.",
    ru: "«Рашахат айн ал-хайат», перевод Sufi Atlas: одиннадцать слов и рашха о хуш дар дам.",
  },
  {
    en: "The Nursafardiyya breathing system of the Yassavi line (Tashkent), and the living breath practice of the Naqshbandī line in Uzbekistan.",
    uz: "Yassaviya yo‘lining Nursafardiyya nafas tizimi (Toshkent) va O‘zbekistondagi naqshbandiya yo‘lining tirik nafas amaliyoti.",
    ru: "Дыхательная система Нурсафардийя ясавийской линии (Ташкент) и живая дыхательная практика накшбандийской линии в Узбекистане.",
  },
  {
    en: "A. Zaccaro et al., \"How Breath-Control Can Change Your Life,\" Frontiers in Human Neuroscience 12:353 (2018).",
    uz: "A. Zaccaro va boshq., \"How Breath-Control Can Change Your Life\", Frontiers in Human Neuroscience 12:353 (2018).",
    ru: "A. Zaccaro и др., «How Breath-Control Can Change Your Life», Frontiers in Human Neuroscience 12:353 (2018).",
  },
  {
    en: "M. Y. Balban et al., \"Brief structured respiration practices enhance mood and reduce physiological arousal,\" Cell Reports Medicine 4:100895 (2023).",
    uz: "M. Y. Balban va boshq., \"Brief structured respiration practices enhance mood and reduce physiological arousal\", Cell Reports Medicine 4:100895 (2023).",
    ru: "M. Y. Balban и др., «Brief structured respiration practices enhance mood and reduce physiological arousal», Cell Reports Medicine 4:100895 (2023).",
  },
];
