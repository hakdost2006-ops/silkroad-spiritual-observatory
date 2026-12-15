// The forty days. Day 1 is written out card by card; Days 2-40 use buildDay() from forty-days-build.ts.
import { RUTBAT_SOURCE, WIDE, places, type FortyDay } from "./forty-days";
import { resolveRecalls } from "./forty-days-build";
import { movementOne } from "./forty-days-m1";

const day1: FortyDay = {
  day: 1,
  master: { en: "Yusuf Hamadani", uz: "Yusuf Hamadoniy", ru: "Юсуф Хамадани" },
  title: { en: "The living one is the one at rest", uz: "Tirik — orom topganidir", ru: "Живой — тот, кто обрёл покой" },
  dates: { en: "d. 1140", uz: "v. 1140", ru: "ум. 1140" },
  recall: {
    prompt: { en: "“The living one is the one who is …”", uz: "«Tirik — …»", ru: "«Живой — тот, кто …»" },
    answer: {
      en: "“… at rest, and life is to be at rest.” Yusuf Hamadani",
      uz: "«… orom topgan kishidir, hayot esa — orom topishdir.» Yusuf Hamadoniy",
      ru: "«… обрёл покой, а жизнь — это пребывание в покое». Юсуф Хамадани",
    },
  },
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
      bounds: WIDE,
      places: [
        places.baghdad,
        { ...places.hamadan, key: true },
        { ...places.merv, key: true },
        places.herat,
        places.bukhara,
        places.ghijduvan,
        places.yasi,
      ],
      routes: [
        { from: "hamadan", to: "baghdad" },
        { from: "baghdad", to: "merv" },
        { from: "merv", to: "herat" },
        { from: "merv", to: "bukhara" },
        { from: "bukhara", to: "ghijduvan", dashed: true },
        { from: "bukhara", to: "yasi", dashed: true },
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
        en: "Come back to this saying tomorrow and see where your heart is resting. It will return on a later day.",
        uz: "Ertaga shu so‘zga qayting va qalbingiz qayerda orom topayotganiga qarang. U keyingi kunlarning birida qaytadi.",
        ru: "Вернитесь завтра к этому изречению и посмотрите, где покоится ваше сердце. Оно вернётся в один из следующих дней.",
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
};

export const fortyDays: FortyDay[] = resolveRecalls([day1, ...movementOne]);
