// Localized course data for the Turaniya academy page.
import type { Locale } from "./locale";
import {
  courseOne as enCourseOne,
  doors as enDoors,
  modernThemes as enThemes,
  nameLessonParts as enNameParts,
  tiers as enTiers,
  type CourseModule,
  type Door,
} from "../data/turaniya";
import { lettersCourse as enLettersCourse } from "../data/letters-course";

type Tier = { id: string; numeral: string; name: string; access: string; description: string; gate: string };
type Theme = { title: string; text: string };
type CourseOne = {
  title: string;
  subtitle: string;
  author: string;
  description: string;
  translationNote: string;
  modules: CourseModule[];
};
type LettersUnit = { number: number; title: string; href: string; kind: "lesson" | "page" };

export type TuraniyaContent = {
  tiers: readonly Tier[];
  doors: Door[];
  nameLessonParts: string[];
  courseOne: CourseOne;
  modernThemes: Theme[];
  lettersCourse: LettersUnit[];
};

const en: TuraniyaContent = {
  tiers: enTiers,
  doors: enDoors,
  nameLessonParts: enNameParts,
  courseOne: enCourseOne,
  modernThemes: enThemes,
  lettersCourse: enLettersCourse,
};

const withTitles = (titles: string[]): LettersUnit[] =>
  enLettersCourse.map((unit, i) => ({ ...unit, title: titles[i] ?? unit.title }));

const modulesWith = (rows: [string, string][]): CourseModule[] =>
  enCourseOne.modules.map((module, i) => ({
    ...module,
    title: rows[i]?.[0] ?? module.title,
    question: rows[i]?.[1] ?? module.question,
  }));

const uz: TuraniyaContent = {
  tiers: [
    {
      id: "foundations",
      numeral: "I",
      name: "Asoslar",
      access: "Bepul va hamma uchun ochiq",
      description:
        "Kirish kursi va har bir eshikning birinchi kursi: Porsoning «Fasl ul-xitob»i, Ilohiy Ismlarning ilk yo‘llari, yigirma sakkiz arab harfi hamda Ibn Sino va so‘fiyona shifo.",
      gate: "Ikki turli eshikda asosiy kursni yakunlang va har bir dars testidan o‘ting.",
    },
    {
      id: "studies",
      numeral: "II",
      name: "Tahsil",
      access: "O‘quvchi hisobi bilan bepul",
      description:
        "Porsoning to‘liq kursi, Ismlarning 3–8-yo‘llari, Ibn Turka va al-Buniydagi harflar mutanosibligi hamda Navoiy, Yassaviy va Kubro haqidagi kurslar.",
      gate: "Bitta birlamchi parcha haqida taxminan 800 so‘zli yozma mulohaza. Har birini muharrir shaxsan o‘qib, javob yozadi; ba’zi o‘quvchilar uchun bu shaxsiy tahsilga yo‘l ochadi.",
    },
    {
      id: "advanced",
      numeral: "III",
      name: "Oliy maktab",
      access: "Pullik, keyinroq ochiladi",
      description:
        "Ibn Turkaning «Tadqiqotlar kitobi» va al-Buniyning «Lato’if al-ishorot» asari bo‘yicha o‘qish seminarlari, harflar ilmi sharhlari bilan Ismlarning 9–12-yo‘llari va qo‘lyozma bilan ishlash ko‘nikmalari. Tilsim adabiyoti tarixiy hujjat sifatida o‘rganiladi, hech qachon ko‘rsatma sifatida emas.",
      gate: "",
    },
  ],
  doors: [
    {
      id: "masters",
      letter: "A",
      name: "Ustozlar va matnlar",
      suits: "ustozlarning hayoti va ta’limotini ularning o‘z so‘zlarida o‘rganishni",
      foundation: {
        title: "«Fasl ul-xitob», 1–4-modullar",
        units: ["Ustozlar va ularning tili", "Zohir va botin", "Fano va baqo", "Halloj masalasi"],
      },
      studies: [
        "Porso, 5–12-modullar: tavhid, muhabbat va murshid, nurlar va Ismlar, xirqa va malomatiylar, qutblar va Xojagon",
        "«Nasoyim ul-muhabbat»: Navoiyning ustozlar hayoti haqidagi asari",
        "Hikmatlar ovozi: Ahmad Yassaviy",
        "O‘n asl: Najmiddin Kubro, arabchadan",
      ],
      advanced: "Ustozlar matnlari bo‘yicha forsiy va arabiy o‘qish to‘garaklari.",
    },
    {
      id: "names",
      letter: "B",
      name: "Allohning go‘zal ismlari",
      suits: "Alloh Ismlarining ma’nosi va ular xulqni qanday shakllantirishini o‘rganishni",
      foundation: {
        title: "Ostona va ilk ikki yo‘l",
        units: [
          "Ostona: Alloh va Basmala",
          "1-yo‘l: Rahmat, mehr va muhabbat (8 Ism)",
          "2-yo‘l: Mag‘firat, ijobat va sabr bilan qaytish (8 Ism)",
        ],
      },
      studies: [
        "3-yo‘l: Hukmronlik, ulug‘vorlik va munazzahlik (14)",
        "4-yo‘l: Poklik, tinchlik, himoya va tavakkul (9)",
        "5-yo‘l: Yaratish, shakl berish va ibdo’ (6)",
        "6-yo‘l: Hayot, o‘lim, qayta tirilish va boqiylik (7)",
        "7-yo‘l: Rizq, fath va farovonlik (7)",
        "8-yo‘l: Ilm, idrok va hikmat (7)",
      ],
      advanced:
        "9–12-yo‘llar (33 Ism), al-Buniyning Ismlar sharhi va Ibn Turkaning «Odam va to‘qson to‘qqiz Ism» bobi bilan — g‘oyalar tarixi sifatida.",
    },
    {
      id: "letters",
      letter: "C",
      name: "Arab harflari",
      suits: "alifbo, uning tovushlari va sonlari hamda harflar ilmi an’anasini o‘rganishni",
      foundation: { title: "Yigirma sakkiz harf", units: [] },
      studies: [
        "Harflarning to‘rt unsur sinfi (al-Buniy)",
        "Harflar, oy manzillari va sayyoralar",
        "Son sifatidagi harf (Ibn Turka)",
        "Yozuvdagi harf (Ibn Turka)",
        "Talaffuzdagi harf va nafas (Ibn Turka)",
        "Ismlar va harflar: Ismlar eshigiga ko‘prik",
        "Koinot chizmalarini o‘qish",
        "Temuriylar Eronida harflar va hokimiyat",
      ],
      advanced:
        "Ibn Turkaning 34 bobi va «Lato’if al-ishorot» bo‘yicha to‘liq seminarlar; «Manba’ usul al-hikma» matn sifatida; qo‘lyozma ko‘nikmalari.",
    },
    {
      id: "healing",
      letter: "D",
      name: "Tan va ruh shifosi",
      suits: "Ibn Sino, Buxoroning qadimgi tibbiyoti va so‘fiylarning shifo haqidagi ta’limotini o‘rganishni",
      foundation: {
        title: "Ibn Sino va so‘fiyona shifo",
        units: [
          "Buxorolik Ibn Sino: hayoti va olami",
          "Mijoz va to‘rt xilt",
          "Ruh va uning quvvatlari",
          "Ibn Sino va so‘fiylar",
          "Dorilar va mufradot",
          "Qur’on shifo sifatida va tibbi nabaviy",
          "Markaziy Osiyoda so‘fiyona shifo",
          "Qadimgi tibbiyot, zamonaviy tibbiyot",
        ],
      },
      studies: [
        "«Tib qonunlari»ning II kitobini sinchiklab o‘qish",
        "Nursafardiyaning so‘fiyona tibbiyoti",
        "Ibn Sinoning irfoniy asarlari: oriflar maqomlari, «Ishq haqida risola»",
      ],
      advanced: "Toshkent to‘plamlaridagi tibbiy va so‘fiyona shifo matnlari bo‘yicha qo‘lyozma seminarlari.",
    },
  ],
  nameLessonParts: [
    "So‘z: arabcha shakli, o‘zagi va harflari",
    "Qur’on va hadisda",
    "Mumtoz sharhlovchilar",
    "Markaziy Osiyo ovozi",
    "Hayot darvozasi",
    "Xulq: Ismni amalda aks ettirish",
    "Zikr: Qur’on yoki Payg‘ambar duosidan tilovat",
  ],
  courseOne: {
    title: "Fasl ul-xitob",
    subtitle: "Muhammad Porsoning «Fasl ul-xitob» asari va ustozlar tili",
    author: "Buxorolik Xoja Muhammad Porso (vaf. 1420), Bahouddin Naqshbandning murididir",
    description:
      "Porso buyuk ustozlar va olimlarning tariqat haqidagi so‘zlarini to‘plab, tartibga solgan. Kurs uning o‘z mundarijasiga ko‘ra o‘n ikki moduldan iborat. Dastlabki to‘rttasi bepul asosiy kursni tashkil etadi: ustozlar so‘zni qanday ishlatadi, zohiriy shariat va botiniy ma’no qanday uyg‘unlashadi, fano va baqo hamda Halloj masalasi.",
    translationNote:
      "Sufi Atlasning to‘liq bosma matn (528 sahifa) bo‘yicha inglizcha ilmiy tarjimasiga asoslangan. 1–116-sahifalar kuchliroq tekshiruvdan o‘tgan; keyingi sahifalarga tayangan darslar buni alohida ko‘rsatadi.",
    modules: modulesWith([
      ["Ustozlar va ularning tili", "Nega ustozlarning o‘z atamalari bor va nega orifning tili tutiladi?"],
      ["Zohir va botin", "Shariatga zid botiniy ma’no yo‘q; ma’nosi yashirin oyatlar va o‘quvchining ular oldidagi yetti burchi."],
      ["Fano va baqo", "Jam’ va farq, Allohga tortilgan banda, me’roj, ilm va hol."],
      ["Halloj masalasi", "Sahv va sukr, ustozlarning Halloj haqidagi so‘zlari va «Anal-Haq»ni qanday o‘qish kerak."],
    ]),
  },
  modernThemes: [
    {
      title: "Diqqat",
      text: "Xojagon «hush dar dam» (har nafasda ogohlik) va «nazar bar qadam» (qadamga nazar) ni o‘rgatgan. Diqqatni qo‘lga kiritishga qurilgan iqtisodda ularning hushyorlik tili ko‘pchilik qayta topishga intilayotgan narsaning aniq ifodasidir.",
    },
    {
      title: "Mehnat va ichki hayot",
      text: "Naqshbandiyaning «xilvat dar anjuman» (jamoat ichida xilvat) g‘oyasi ma’naviy hayotni savdo, hunar va jamoat xizmatidan ajratmagan. Bu dunyodan hech qachon chekinmaydigan va chekinishni xohlamaydigan odamlarga to‘g‘ridan-to‘g‘ri so‘zlaydi.",
    },
    {
      title: "Mas’uliyat bilan o‘qish",
      text: "Porsoning qiyin so‘zlar oldidagi burchlari — tiyilish, kamtarlik, rivoyat qilinganini o‘zgartirmaslik — tezkor talqin va yolg‘on axborot davrida muqaddas matnni, umuman har qanday matnni o‘qiydigan kishi uchun intizomdir.",
    },
    {
      title: "Meros va mansublik",
      text: "O‘zbeklar, tojiklar, qozoqlar, turkmanlar va ularning diasporalari uchun bu ustozlar oila xotirasi va milliy adabiyotning bir qismidir. Akademiya bu xotiraga uning manbalarini ingliz, o‘zbek va rus tillarida qaytaradi.",
    },
    {
      title: "Ko‘p ovozlar",
      text: "Markaziy Osiyo tasavvufida jahriy va xufiy zikr, shoirlar va faqihlar, forsiy va turkiy til yonma-yon yashagan. Uning tarixi farqlarni yo‘qotmasdan ular bilan birga yashash uchun manbadir.",
    },
  ],
  lettersCourse: withTitles([
    "Harflar va ularning tovushlari",
    "Shakllar, nuqtalar va oilalar",
    "Alifboning ikki tartibi; quyosh va qamar harflari (inglizcha)",
    "Son sifatidagi harflar — abjad (inglizcha)",
    "Qur’on suralari boshidagi harflar",
    "Nuqta va alif",
    "Al-Buniydan Hirotgacha (inglizcha)",
    "Odob va chegaralar (inglizcha)",
  ]),
};

const ru: TuraniyaContent = {
  tiers: [
    {
      id: "foundations",
      numeral: "I",
      name: "Основы",
      access: "Бесплатно и открыто для всех",
      description:
        "Вводный курс и первый курс каждой двери: «Решающее слово» Парсы, первые пути Божественных Имён, двадцать восемь арабских букв, а также Ибн Сина и суфийское исцеление.",
      gate: "Пройдите базовые курсы в двух разных дверях и сдайте все проверочные вопросы.",
    },
    {
      id: "studies",
      numeral: "II",
      name: "Углублённое изучение",
      access: "Бесплатно с учётной записью ученика",
      description:
        "Полный курс Парсы, пути Имён 3–8, соответствия букв у Ибн Турки и аль-Буни, а также курсы о Навои, Ясави и Кубре.",
      gate: "Письменное размышление объёмом около 800 слов над одним отрывком первоисточника. Каждое редактор читает лично и отвечает; для некоторых учеников это открывает путь к личным занятиям.",
    },
    {
      id: "advanced",
      numeral: "III",
      name: "Высшая школа",
      access: "Платное обучение, откроется позже",
      description:
        "Семинары по чтению «Книги исследований» Ибн Турки и «Лата’иф аль-ишарат» аль-Буни, пути Имён 9–12 с комментариями науки о буквах, навыки работы с рукописями. Талисманная литература изучается как исторический документ, но никогда — как руководство.",
      gate: "",
    },
  ],
  doors: [
    {
      id: "masters",
      letter: "A",
      name: "Мастера и тексты",
      suits: "жизнь и учение мастеров по их собственным словам",
      foundation: {
        title: "«Решающее слово», модули 1–4",
        units: ["Мастера и их язык", "Внешнее и внутреннее", "Угасание и пребывание", "Дело Халладжа"],
      },
      studies: [
        "Парса, модули 5–12: единобожие, любовь и наставник, светы и Имена, хирка и люди порицания, кутбы и Хваджаган",
        "«Дуновения любви»: жития мастеров у Навои",
        "Голос хикматов: Ахмад Ясави",
        "Десять основ: Наджм ад-Дин Кубра, с арабского",
      ],
      advanced: "Кружки чтения текстов мастеров на персидском и арабском.",
    },
    {
      id: "names",
      letter: "B",
      name: "Прекраснейшие Имена",
      suits: "смысл Имён Бога и то, как они формируют характер",
      foundation: {
        title: "Порог и первые два пути",
        units: [
          "Порог: Аллах и басмала",
          "Путь 1: милосердие, нежность и любовь (8 Имён)",
          "Путь 2: прощение, отклик и терпеливое возвращение (8 Имён)",
        ],
      },
      studies: [
        "Путь 3: владычество, величие и трансцендентность (14)",
        "Путь 4: чистота, мир, защита и упование (9)",
        "Путь 5: творение, форма и неповторимость (6)",
        "Путь 6: жизнь, смерть, воскресение и вечность (7)",
        "Путь 7: удел, открытие и изобилие (7)",
        "Путь 8: знание, восприятие и мудрость (7)",
      ],
      advanced:
        "Пути 9–12 (33 Имени), с комментарием аль-Буни к Именам и главой Ибн Турки об Адаме и девяноста девяти Именах — как история идей.",
    },
    {
      id: "letters",
      letter: "C",
      name: "Арабские буквы",
      suits: "алфавит, его звуки и числа, а также традицию науки о буквах",
      foundation: { title: "Двадцать восемь букв", units: [] },
      studies: [
        "Четыре стихийных класса букв (аль-Буни)",
        "Буквы, лунные стоянки и планеты",
        "Буква как число (Ибн Турка)",
        "Буква в письме (Ибн Турка)",
        "Буква в речи и дыхание (Ибн Турка)",
        "Имена и буквы: мост к двери Имён",
        "Чтение космограмм",
        "Буквы и власть в тимуридском Иране",
      ],
      advanced:
        "Полные семинары по 34 главам Ибн Турки и по «Лата’иф аль-ишарат»; «Манба’ усуль аль-хикма» как текст; навыки работы с рукописями.",
    },
    {
      id: "healing",
      letter: "D",
      name: "Исцеление тела и души",
      suits: "Ибн Сину, старую медицину Бухары и суфийское учение об исцелении",
      foundation: {
        title: "Ибн Сина и суфийское исцеление",
        units: [
          "Ибн Сина из Бухары: жизнь и мир",
          "Темперамент и четыре соков",
          "Душа и её силы",
          "Ибн Сина и суфии",
          "Лекарства и материя медика",
          "Коран как исцеление и пророческая медицина",
          "Суфийское исцеление в Центральной Азии",
          "Старая медицина, современная медицина",
        ],
      },
      studies: [
        "Внимательное чтение второй книги «Канона врачебной науки»",
        "Суфийская медицина Нурсафардийи",
        "Мистические сочинения Ибн Сины: стоянки познающих, «Трактат о любви»",
      ],
      advanced: "Семинары по рукописям медицинских и суфийских целительских текстов из ташкентских собраний.",
    },
  ],
  nameLessonParts: [
    "Слово: арабская форма, корень и буквы",
    "В Коране и хадисах",
    "Классические комментаторы",
    "Голос Центральной Азии",
    "Врата жизни",
    "Нрав: отражение Имени в поступках",
    "Поминание: чтение из Корана или мольбы Пророка",
  ],
  courseOne: {
    title: "Решающее слово",
    subtitle: "«Фасль аль-хитаб» Мухаммада Парсы и язык мастеров",
    author: "Ходжа Мухаммад Парса из Бухары (ум. 1420), ученик Баха ад-Дина Накшбанда",
    description:
      "Парса собрал то, что великие мастера и учёные говорили о пути, и привёл это в порядок. Курс следует его собственному оглавлению и состоит из двенадцати модулей. Первые четыре образуют бесплатный базовый курс: как мастера пользуются словами, как сочетаются внешний Закон и внутренний смысл, угасание и пребывание, дело Халладжа.",
    translationNote:
      "Основан на английском исследовательском переводе полного печатного текста (528 страниц), выполненном Суфийским атласом. Страницы 1–116 прошли более строгую проверку; уроки по дальнейшим страницам отмечают это особо.",
    modules: modulesWith([
      ["Мастера и их язык", "Почему у мастеров свои термины и почему язык познавшего немеет?"],
      ["Внешнее и внутреннее", "Нет внутреннего смысла против Закона; аяты со скрытым смыслом и семь обязанностей читателя перед ними."],
      ["Угасание и пребывание", "Собранность и разделённость, влекомый к Богу, восхождение, знание и состояние."],
      ["Дело Халладжа", "Трезвость и опьянение, что мастера говорили о Халладже и как читать «Я — Истина»."],
    ]),
  },
  modernThemes: [
    {
      title: "Внимание",
      text: "Хваджаган учили «осознанности в дыхании» и «взгляду на шаг». В экономике, построенной на захвате внимания, их язык бдительности точно называет то, что многие пытаются вернуть.",
    },
    {
      title: "Труд и внутренняя жизнь",
      text: "Накшбандийский идеал «уединения в обществе» не отделял духовную жизнь от торговли, ремесла и общественного долга. Он прямо обращён к людям, которые никогда не уйдут от мира и не хотят уходить.",
    },
    {
      title: "Ответственное чтение",
      text: "Обязанности, которые Парса предписывает перед трудными словами, — сдержанность, смирение, отказ изменять переданное — это дисциплина для всякого, кто читает священные тексты, да и любые тексты, в эпоху мгновенных толкований и дезинформации.",
    },
    {
      title: "Наследие и принадлежность",
      text: "Для узбеков, таджиков, казахов, туркмен и их диаспор эти мастера — часть семейной памяти и национальной литературы. Академия возвращает этой памяти её источники — на английском, узбекском и русском.",
    },
    {
      title: "Многоголосие",
      text: "Суфизм Центральной Азии вмещал громкий и тихий зикр, поэтов и правоведов, персидский и тюркский языки. Его история — источник для жизни с различиями без их стирания.",
    },
  ],
  lettersCourse: withTitles([
    "Буквы и их звуки",
    "Формы, точки и семьи",
    "Два порядка алфавита; солнечные и лунные буквы (на английском)",
    "Буквы как числа — абджад (на английском)",
    "Буквы, открывающие суры Корана",
    "Точка и алиф",
    "От аль-Буни до Герата (на английском)",
    "Адаб и границы (на английском)",
  ]),
};

export const turaniyaContent: Record<Locale, TuraniyaContent> = { en, uz, ru };
