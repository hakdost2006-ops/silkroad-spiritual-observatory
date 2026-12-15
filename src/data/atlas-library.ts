// The Atlas Library: the Sufi Atlas's own English translations of Central Asian primary texts.
// Partial access by design: every work has a full catalogue entry and a short sample on the site.
// Full texts go to Turaniya students and to researchers on request; reviewed volumes become books.
// Samples are taken from the translators' drafts and carry their review status.
import type { Locale } from "../i18n/locale";

type T = Record<Locale, string>;

export type LibraryStatus = "reviewed" | "partly-reviewed" | "editor-revised" | "draft";

export const statusLabel: Record<LibraryStatus, T> = {
  reviewed: { en: "Independently reviewed", uz: "Mustaqil ko‘rikdan o‘tgan", ru: "Прошёл независимую проверку" },
  "partly-reviewed": { en: "Partly reviewed", uz: "Qisman ko‘rib chiqilgan", ru: "Частично проверен" },
  "editor-revised": { en: "AI-assisted translation, editor-revised", uz: "AI yordamidagi tarjima, muharrir tahriri bilan", ru: "Перевод с помощью ИИ, правка редактора" },
  draft: { en: "Complete draft, awaiting the editor's review", uz: "To‘liq qoralama, muharrir ko‘rigini kutmoqda", ru: "Полный черновик, ждёт проверки редактора" },
};

export type LibraryWork = {
  slug: string;
  title: string; // English title
  original: string;
  author: string;
  dates: string;
  language: T;
  school: T;
  about: T;
  why: T;
  source: string;
  extent: string;
  status: LibraryStatus;
  statusNote?: string;
  contents: string[];
  sample?: { heading: string; ref: string; paragraphs: string[] };
  sampleLink?: { label: T; href: string };
  related?: { label: T; href: string }[];
};

export const libraryWorks: LibraryWork[] = [
  {
    slug: "rashahat",
    title: "Drops from the Spring of Life",
    original: "Rashaḥāt ʿayn al-ḥayāt",
    author: "Fakhr al-Dīn ʿAlī Ṣafī Kāshifī",
    dates: "1463–1533; written in Herat, early 16th century",
    language: { en: "Persian", uz: "Fors tili", ru: "Персидский" },
    school: { en: "Khwājagān-Naqshbandī", uz: "Xojagon-Naqshbandiya", ru: "Ходжаган-Накшбандийя" },
    about: {
      en: "The great history of the Naqshbandī masters, written by a disciple of the circle of Khwāja ʿUbayd Allāh Aḥrār. A long Discourse traces the generations of the Khwājagān from Yūsuf Hamadānī onward, including the Turkic line of Aḥmad Yassavi and his successors, and explains the eleven principles of the path. Three Aims and a Conclusion then give the life, teachings and wonders of Aḥrār himself.",
      uz: "Naqshbandiya ustozlarining buyuk tarixi; uni Xoja Ubaydulloh Ahror davrasidagi murid yozgan. Uzun «Maqola» Xojagon avlodlarini Yusuf Hamadoniydan boshlab, Ahmad Yassaviy va uning izdoshlari turkiy silsilasi bilan birga kuzatadi va yo‘lning o‘n bir tamoyilini sharhlaydi. Uch «Maqsad» va «Xotima» Ahrorning hayoti, ta’limoti va karomatlarini beradi.",
      ru: "Великая история накшбандийских мастеров, написанная учеником из круга Ходжи Убайдуллаха Ахрара. Пространное «Слово» прослеживает поколения Ходжаган от Юсуфа Хамадани, включая тюркскую линию Ахмада Ясави и его преемников, и разъясняет одиннадцать принципов пути. Три «Цели» и «Заключение» излагают жизнь, учение и чудеса самого Ахрара.",
    },
    why: {
      en: "It is the main source for almost everything said about the Khwājagān and about Aḥrār's Samarkand, and the first place where the eleven principles are set out together. An English translation by Muhtar Holland exists (Beads of Dew from the Source of Life, Al-Baz Publishing, 2001). The Atlas edition is a new translation made directly from the Persian of Muʿīniyān's critical edition (Tehran, 1977), keyed to its printed pages so that every passage can be checked against the Persian, with doubtful readings marked; a detailed comparison with Holland's version has not yet been made.",
      uz: "Bu Xojagon va Ahror Samarqandi haqida aytilgan deyarli hamma narsaning asosiy manbai va o‘n bir tamoyil birinchi marta jamlab berilgan joy. Muhtar Hollandning inglizcha tarjimasi mavjud (Beads of Dew from the Source of Life, Al-Baz, 2001). Atlas nashri esa Mu’iniyonning tanqidiy nashri (Tehron, 1977) fors matnidan to‘g‘ridan-to‘g‘ri qilingan yangi tarjima bo‘lib, har bir parchani fors matni bilan solishtirish uchun bosma sahifalariga bog‘langan, shubhali o‘qishlar belgilangan; Holland tarjimasi bilan batafsil solishtirish hali qilinmagan.",
      ru: "Это главный источник почти всего, что известно о Ходжаган и о Самарканде Ахрара, и первое место, где одиннадцать принципов изложены вместе. Существует английский перевод Мухтара Холланда (Beads of Dew from the Source of Life, Al-Baz, 2001). Издание Атласа — новый перевод непосредственно с персидского текста критического издания Муиньяна (Тегеран, 1977), привязанный к его печатным страницам, чтобы каждый отрывок можно было сверить с оригиналом; сомнительные чтения отмечены. Подробное сравнение с переводом Холланда ещё не проведено.",
    },
    source: "Ed. ʿAlī Aṣghar Muʿīniyān, 2 vols, Tehran, 1977",
    extent: "The author's whole text, printed pp. 7–666, with the copyist's colophon (1074/1664)",
    status: "draft",
    contents: [
      "Preface",
      "The Discourse: the generations of the Khwājagān, from Yūsuf Hamadānī; the Yassavi masters; Ghijduvānī and his successors; the eleven principles; Naqshband and his circle",
      "First Aim: the family, birth, youth and early journeys of Khwāja Aḥrār",
      "Second Aim: Aḥrār's teachings on verses, hadith and the words of the friends of God",
      "Third Aim: his wonders and his dealings with rulers",
      "Conclusion",
    ],
    sample: {
      heading: "Hūsh dar dam: awareness in the breath",
      ref: "Discourse, printed vol. 1, pp. 38–39",
      paragraphs: [
        "It is that every breath that comes out from within must come out in presence and awareness, and heedlessness must find no way into it. His Presence Mawlānā Saʿd al-Dīn Kāshgharī said: “Hūsh dar dam means that the passing from one breath to another breath must be not in heedlessness but in presence, and every breath one draws must not be empty of the Real, glory be to Him.”",
        "His Presence Khwāja Bahāʾ al-Dīn said: “The foundation of the work in this road must be laid on the breath, so that one is occupied with the duty most important at the present moment, and not occupied with remembering the past or thinking about the future; and one does not let the breath be wasted, and in the going out and coming in of the breath, and in keeping what lies between the two breaths, one strives that it should not go down or come up in heedlessness.”",
      ],
    },
    related: [{ label: { en: "Nafas: the breath class", uz: "Nafas darsi", ru: "Занятие «Нафас»" }, href: "/academy/nafas" }],
  },
  {
    slug: "qudsiyya",
    title: "The Holy Words",
    original: "Qudsiyya (Kalimāt-i Bahāʾ al-Dīn Naqshband)",
    author: "Khwāja Muḥammad Pārsā",
    dates: "d. 1420",
    language: { en: "Persian", uz: "Fors tili", ru: "Персидский" },
    school: { en: "Naqshbandī", uz: "Naqshbandiya", ru: "Накшбандийя" },
    about: {
      en: "The sayings of Bahāʾ al-Dīn Naqshband, set down by his closest disciple, with Pārsā's commentary after each group. Twelve sections take the reader through the chain of masters, majesty and beauty, nearness and distance, remembrance, seeking, gathering and dispersion, bewilderment, sainthood, and annihilation and subsistence.",
      uz: "Bahouddin Naqshbandning so‘zlari, eng yaqin muridi tomonidan yozib olingan, har bir guruhdan keyin Porsoning sharhi bilan. O‘n ikki bo‘lim o‘quvchini ustozlar silsilasi, jalol va jamol, qurb va bu’d, zikr, talab, jam’ va tafriqa, hayrat, valoyat, fano va baqo orqali olib o‘tadi.",
      ru: "Изречения Бахауддина Накшбанда, записанные его ближайшим учеником, с комментарием Парсы после каждой группы. Двенадцать разделов ведут читателя через цепь мастеров, величие и красоту, близость и удалённость, поминание, искание, собранность и рассеяние, изумление, святость, исчезновение и пребывание.",
    },
    why: {
      en: "It is the closest we come to Naqshband's own voice. He wrote no books; these are his words as his companions heard them.",
      uz: "Bu Naqshbandning o‘z ovoziga eng yaqin manba. U kitob yozmagan; bular sheriklari eshitgan uning so‘zlari.",
      ru: "Это самое близкое к собственному голосу Накшбанда. Он не писал книг; это его слова в том виде, в каком их слышали сподвижники.",
    },
    source: "Ed. Aḥmad Ṭāhirī ʿIrāqī, Tehran: Ṭahūrī, 1975",
    extent: "Complete: Pārsā's preface and the twelve sections, printed pp. 1–70",
    status: "draft",
    contents: [
      "Pārsā's preface",
      "The Naqshbandī chain",
      "Majesty and beauty",
      "Nearness and distance",
      "Attributes",
      "Remembrance",
      "Variation and stability",
      "Seeking",
      "Negation of existence and spiritual training",
      "Gathering and dispersion",
      "Bewilderment",
      "Sainthood",
      "Annihilation and subsistence",
    ],
    sample: {
      heading: "From the section on remembrance",
      ref: "Printed pp. 28–29",
      paragraphs: [
        "Whoever travels the road must have both “conduct” and “effort”, so that his work reaches somewhere. “Conduct” means keeping courtesy with the people of God. “Effort” means striving in the works of the Real and acting on what has become known to him. Whatever we say, we are bound to act on it: “Why do you say what you do not do?” (Qurʾan 61:2) is a hard thing.",
        "The negation of passing thoughts, which is the greatest condition of wayfaring, cannot be achieved in full without the working of non-existence in the wayfarer's existence. The halting of the heart (wuqūf-i qalbī) is so that the effect of the divine attraction may be observed and may settle in the heart. Keeping count in the remembrance of the heart is for gathering scattered thoughts.",
      ],
    },
  },
  {
    slug: "anis-al-talibin",
    title: "The Seekers' Companion",
    original: "Anīs al-ṭālibīn wa ʿuddat al-sālikīn",
    author: "Ṣalāḥ ibn Mubārak al-Bukhārī",
    dates: "late 14th century",
    language: { en: "Persian", uz: "Fors tili", ru: "Персидский" },
    school: { en: "Naqshbandī", uz: "Naqshbandiya", ru: "Накшбандийя" },
    about: {
      en: "The earliest life of Bahāʾ al-Dīn Naqshband, written by one of his companions. Four parts treat sainthood, the beginning of Naqshband's states and the chain of the Khwājagān, his qualities, way, sayings and character, and the wonders remembered of him.",
      uz: "Bahouddin Naqshbandning eng qadimgi tarjimai holi; uni sheriklaridan biri yozgan. To‘rt qism valoyat, Naqshband holatlarining boshlanishi va Xojagon silsilasi, uning sifatlari, yo‘li, so‘zlari va xulqi hamda u haqida eslab qolingan karomatlar haqida.",
      ru: "Самое раннее жизнеописание Бахауддина Накшбанда, написанное одним из его сподвижников. Четыре части посвящены святости, началу состояний Накшбанда и цепи Ходжаган, его качествам, пути, речениям и нраву, а также чудесам, сохранившимся в памяти о нём.",
    },
    why: {
      en: "Written by someone who knew him, it shows Naqshband as his companions saw him in Bukhara, before later tradition reshaped the picture.",
      uz: "Uni taniganlardan biri yozgan; kitob Naqshbandni keyingi an’ana suratni o‘zgartirishidan oldin, Buxorodagi sheriklari ko‘rganidek ko‘rsatadi.",
      ru: "Написанная человеком, знавшим его, книга показывает Накшбанда таким, каким его видели сподвижники в Бухаре, до того как поздняя традиция изменила образ.",
    },
    source: "Persian text, offset reprint, Istanbul: Ihlas Vakfı, 1994",
    extent: "Complete, printed pp. 2–200 (p. 81 missing from the scan)",
    status: "draft",
    contents: [
      "Part One: on the saint and sainthood",
      "Part Two: the beginning of the Khwāja's states, and the chain of the Khwājagān",
      "Part Three: his qualities, way, states, sayings and character",
      "Part Four: his wonders and manifestations",
    ],
    sample: {
      heading: "A story from Part Four",
      ref: "Part Four",
      paragraphs: [
        "A learned man, one of the great men of the lands of Transoxiana, related: “In the first days of my youth I had an attachment and love for the Presence of our Khwāja as complete as could be, and through the blessing of his gaze a quality had come into my state. He had charged me: ‘Do not forget us.’ And for a time I was never without his Presence. In the meantime my father happened to go on the Ḥajj, and took me with him. When we reached Herat and happened to look at the ways of that country, the quality that had reached me from the Presence of the Khwāja was lost to me.”",
      ],
    },
  },
  {
    slug: "ghijduvani-testament",
    title: "The Testament",
    original: "Waṣiyyat-nāma",
    author: "Khwāja ʿAbd al-Khāliq Ghijduvānī",
    dates: "12th century",
    language: { en: "Persian, with Arabic", uz: "Fors tili, arabcha iqtiboslar bilan", ru: "Персидский, с арабскими цитатами" },
    school: { en: "Khwājagān", uz: "Xojagon", ru: "Ходжаган" },
    about: {
      en: "The counsel of the founder of the Khwājagān way to his son: remembrance in secret, the rights of God, the Prophet and the shaykhs, the lawful morsel, retreat, poverty and keeping far from the seekers of the world.",
      uz: "Xojagon yo‘li asoschisining o‘g‘liga nasihati: xufiya zikr, Alloh, Payg‘ambar va shayxlarning haqlari, halol luqma, xilvat, faqirlik va dunyo talabgorlaridan uzoq turish.",
      ru: "Наставление основателя пути Ходжаган своему сыну: тайный зикр, права Бога, Пророка и шейхов, дозволенный кусок, уединение, бедность и удалённость от искателей мирского.",
    },
    why: {
      en: "It is the best-known of the few short works attributed to Ghijduvānī, the master from whom the Khwājagān trace the silent dhikr; by the early 16th century it was being commented on in Bukhara. This translation is made directly from a manuscript.",
      uz: "Bu Xojagon xufiya zikrni undan boshlagan G‘ijduvoniyga nisbat berilgan bir necha qisqa asarning eng mashhuri; XVI asr boshida Buxoroda unga sharh yozilgan. Tarjima to‘g‘ridan-to‘g‘ri qo‘lyozmadan qilingan.",
      ru: "Это самое известное из немногих коротких сочинений, приписываемых Гиждувани — мастеру, от которого Ходжаган ведут тайный зикр; уже в начале XVI века в Бухаре на него писали комментарий. Перевод сделан прямо с рукописи.",
    },
    source: "Manuscript, Library of the Islamic Consultative Assembly, Tehran, no. 17920",
    extent: "Complete: all 29 written pages, read from the photographs",
    status: "draft",
    contents: ["The testament to his son, in one continuous text"],
    sample: {
      heading: "The opening",
      ref: "Manuscript pp. 1–2",
      paragraphs: [
        "In the name of God, the Merciful, the Compassionate. The Shaykh, the Imam, the ascetic, the shaykh of shaykhs, the crown of the knowers, Khwāja ʿAbd al-Khāliq Ghijduvānī, made a testament to his son and said thus: “O son, I charge you, in everything, with devotion to God, mighty and majestic, and with obedience, servanthood and the doing of His command; with watchfulness toward Him and keeping His bounds and rights; with fear of Him; and with being constant in His remembrance.",
        "“And be constant in the remembrance of the Real most high in secret, so that God most high keeps you in the open.”",
      ],
    },
  },
  {
    slug: "rutbat-al-hayat",
    title: "The Rank of Life",
    original: "Rutbat al-ḥayāt",
    author: "Khwāja Yūsuf Hamadānī",
    dates: "d. 1140",
    language: { en: "Persian", uz: "Fors tili", ru: "Персидский" },
    school: { en: "Khwājagān (shared root of the Naqshbandī and Yassavi lines)", uz: "Xojagon (naqshbandiya va yassaviyaning umumiy ildizi)", ru: "Ходжаган (общий корень накшбандийской и ясавийской линий)" },
    about: {
      en: "A short treatise in fourteen chapters, framed as answers to a questioner who asks who is the living and what is life. Hamadānī climbs through three ranks of life, through Islam, faith and excellence, and writes on remembrance and reflection, body, heart, secret and soul, and the breathing of the spirit.",
      uz: "O‘n to‘rt bobli qisqa risola; u «tirik kim va hayot nima?» deb so‘ragan kishiga javob shaklida yozilgan. Hamadoniy hayotning uch martabasi — islom, iymon va ehson orqali ko‘tariladi hamda zikr va tafakkur, tana, qalb, sirr va jon, ruhning nafas olishi haqida yozadi.",
      ru: "Краткий трактат в четырнадцати главах в форме ответов вопрошающему: кто живой и что такое жизнь? Хамадани восходит через три ступени жизни — ислам, веру и совершенство — и пишет о поминании и размышлении, теле, сердце, тайне и душе, о дыхании духа.",
    },
    why: {
      en: "Hamadānī is the master whom both Ghijduvānī and Aḥmad Yassavi are remembered as following. This is the shared root of both great Central Asian lines, in his own words.",
      uz: "Hamadoniy — G‘ijduvoniy ham, Ahmad Yassaviy ham ergashgan deb eslanadigan ustoz. Bu Markaziy Osiyoning ikki buyuk yo‘lining umumiy ildizi, o‘z so‘zlari bilan.",
      ru: "Хамадани — мастер, которому, по преданию, следовали и Гиждувани, и Ахмад Ясави. Это общий корень обеих великих центральноазиатских линий, его собственными словами.",
    },
    source: "Ed. Muḥammad Amīn Riyāḥī, Tehran: Tūs, 1983 (from a single Istanbul manuscript)",
    extent: "Complete: all fourteen chapters, printed pp. 27–68",
    status: "draft",
    contents: [
      "Opening",
      "1. The living and life",
      "2. Shame at the station of the beasts",
      "3. The body as the mount of religion",
      "4. Are faith and Islam one?",
      "5. Alive through Islam, alive through faith",
      "6. Remembrance and reflection",
      "7. Is reflection measured?",
      "8. The overpowering of anger and of love",
      "9. Which is more excellent, remembrance or reflection?",
      "10. The heart made ready for reflection",
      "11. Body, heart, secret and soul",
      "12. The breathing of the spirit and the service of the angels",
      "13. Are human natures alike in creation?",
      "14. Agreement and difference of souls",
    ],
    sample: {
      heading: "The question of chapter 6",
      ref: "Chapter 6",
      paragraphs: [
        "If a questioner asks: “We need it made clear whether the thoughts of the heart and inward vision are the servant's effort and acquisition, or the gift and present of the Real, majestic is His majesty. And let it also be known what the channels of reflection are, how many its bounds, of what kind and where. And let it also be known which remembrance is more excellent than reflection, and which reflection is more excellent than remembrance; for the messengers, prophets and saints are described as rememberers, although their hearts were the treasury of the vision of the unseen.”",
      ],
    },
  },
  {
    slug: "fasl-al-khitab",
    title: "The Decisive Discourse",
    original: "Faṣl al-khiṭāb li-waṣl al-aḥbāb",
    author: "Khwāja Muḥammad Pārsā",
    dates: "d. 1420",
    language: { en: "Persian, with Arabic", uz: "Fors tili, arabcha bilan", ru: "Персидский, с арабским" },
    school: { en: "Naqshbandī", uz: "Naqshbandiya", ru: "Накшбандийя" },
    about: {
      en: "Pārsā's great compendium of the path. Page after page he gathers what earlier masters and scholars said about the way, from al-Ghazālī and the early Baghdad masters to the teachers of Central Asia, and sets it in order, beginning with the language of the masters and the duties of a reader before words he cannot understand.",
      uz: "Porsoning yo‘l haqidagi buyuk majmuasi. U sahifama-sahifa avvalgi ustozlar va olimlarning — G‘azzoliy va ilk Bag‘dod shayxlaridan Markaziy Osiyo muallimlarigacha — yo‘l haqidagi so‘zlarini to‘plab, tartibga soladi. Kitob ustozlar tili va tushunmagan so‘zi oldidagi o‘quvchining burchlari bilan boshlanadi.",
      ru: "Великий свод Парсы о пути. Страница за страницей он собирает сказанное прежними мастерами и учёными — от аль-Газали и ранних багдадских шейхов до учителей Центральной Азии — и приводит в порядок, начиная с языка мастеров и обязанностей читателя перед словами, которых он не понимает.",
    },
    why: {
      en: "It is the foundation text of Turaniya, Course 1, and the best map of what a Bukharan Naqshbandī of Naqshband's own circle read and taught.",
      uz: "Bu Turaniya 1-kursining asos matni va Naqshbandning o‘z davrasidagi buxorolik naqshbandiy nimani o‘qigan va o‘rgatganining eng yaxshi xaritasi.",
      ru: "Это основной текст курса 1 Турании и лучшая карта того, что читал и чему учил бухарский накшбанди из круга самого Накшбанда.",
    },
    source: "Printed edition, 528 pages",
    extent: "Complete draft of the printed text",
    status: "partly-reviewed",
    statusNote: "Pages 1–116 reviewed; the rest in review",
    contents: [
      "The terms current among the masters, and the limits of language",
      "No inward meaning against the outward Law",
      "The duties of a reader before difficult words",
      "The masters of the path, from the early generations to Central Asia",
    ],
    sampleLink: { label: { en: "Read the opening chapters in Turaniya, Course 1", uz: "Dastlabki boblarni Turaniya 1-kursida o‘qing", ru: "Читать первые главы в курсе 1 Турании" }, href: "/academy#doors" },
    related: [{ label: { en: "Journal: Muhammad Parsa and The Decisive Discourse", uz: "Jurnal: Muhammad Porso va «Fasl al-xitob»", ru: "Журнал: Мухаммад Парса и «Фасл ал-хитаб»" }, href: "/journal/parsa-decisive-discourse" }],
  },
  {
    slug: "nasaim-al-mahabba",
    title: "Breezes of Love",
    original: "Nasāʾim al-maḥabba",
    author: "Alisher Navoi",
    dates: "1441–1501",
    language: { en: "Chagatai Turkic", uz: "Chig‘atoy turkiysi", ru: "Чагатайский тюркский" },
    school: { en: "All the Sufi lines of Navoi's Herat", uz: "Navoiy Hirotining barcha so‘fiy yo‘llari", ru: "Все суфийские линии Герата Навои" },
    about: {
      en: "Navoi's Turkic book of saints: 770 lives, from the early masters to the Turkic shaykhs of Central Asia and the women of the path. It builds on Jāmī's Persian Nafaḥāt al-uns and adds many Turkic masters that Jāmī left out.",
      uz: "Navoiyning turkiy tazkirasi: ilk shayxlardan Markaziy Osiyoning turkiy shayxlari va yo‘lning ayollarigacha 770 hayot. U Jomiyning forscha «Nafahot ul-uns»iga tayanadi va Jomiy kiritmagan ko‘plab turkiy ustozlarni qo‘shadi.",
      ru: "Тюркская книга святых Навои: 770 жизнеописаний — от ранних мастеров до тюркских шейхов Центральной Азии и женщин пути. Она опирается на персидский «Нафахат ал-унс» Джами и добавляет многих тюркских мастеров, которых Джами не упомянул.",
    },
    why: {
      en: "It is the first great book of saints in a Turkic language, and the backbone of the Atlas's Masters pages and lineage map.",
      uz: "Bu turkiy tildagi ilk buyuk avliyolar kitobi va Atlasning «Ustozlar» sahifalari va silsila xaritasining tayanchi.",
      ru: "Это первая великая книга святых на тюркском языке и основа страниц «Мастера» и карты линий Атласа.",
    },
    source: "Modern Uzbek reading edition, compared with Jāmī's Persian Nafaḥāt al-uns",
    extent: "Preface, 770 lives and closing prayer, complete",
    status: "reviewed",
    statusNote: "Volume I (lives 1–400) independently reviewed; preparing for publication as a book",
    contents: ["Navoi's preface", "Volume I: lives 1–400", "Volume II: lives 401–770, with the women of the path", "Closing prayer"],
    sampleLink: { label: { en: "Journal: A Turkic library of saints", uz: "Jurnal: Turkiy avliyolar kutubxonasi", ru: "Журнал: Тюркская библиотека святых" }, href: "/journal/navoi-nasaim" },
  },
  {
    slug: "kitab-al-mafahis",
    title: "The Book of Inquiries",
    original: "Kitāb al-mafāḥiṣ",
    author: "Ṣāʾin al-Dīn Ibn Turka",
    dates: "d. 1432",
    language: { en: "Arabic", uz: "Arab tili", ru: "Арабский" },
    school: { en: "The science of letters (ʿilm al-ḥurūf)", uz: "Harflar ilmi", ru: "Наука букв" },
    about: {
      en: "Ibn Turka's defence and exposition of the science of letters, written in the years after his trial at the Timurid court in 1427. In thirty-four chapters he sets out how letters, speech and breath relate to being and knowledge.",
      uz: "Ibn Turkaning harflar ilmini himoya qilishi va bayoni; 1427 yilda Temuriylar saroyidagi sudidan keyingi yillarda yozilgan. O‘ttiz to‘rt bobda u harflar, nutq va nafasning borliq va bilim bilan bog‘liqligini bayon qiladi.",
      ru: "Защита и изложение науки букв, написанные Ибн Туркой в годы после суда при тимуридском дворе в 1427 году. В тридцати четырёх главах он показывает, как буквы, речь и дыхание связаны с бытием и знанием.",
    },
    why: {
      en: "It is the anchor of the Atlas's Science of Letters, and a rare inside account of a learned science that later readers met mostly as magic.",
      uz: "Bu Atlasdagi «Harflar ilmi»ning tayanchi va keyingi o‘quvchilar ko‘pincha sehr deb bilgan ilmiy fanning kamdan-kam uchraydigan ichki bayoni.",
      ru: "Это опора раздела «Наука букв» Атласа и редкое изложение изнутри учёной дисциплины, которую поздние читатели знали в основном как магию.",
    },
    source: "Dār al-Manāhil edition, 2024",
    extent: "Complete, in 34 chapters",
    status: "editor-revised",
    contents: ["34 chapters on letters, speech, breath, being and knowledge"],
    sampleLink: { label: { en: "Journal: When letters became dangerous", uz: "Jurnal: Harflar xavfli bo‘lganda", ru: "Журнал: Когда буквы стали опасными" }, href: "/journal/ibn-turka-1427" },
  },
  {
    slug: "fawaih-al-jamal",
    title: "The Fragrances of Beauty",
    original: "Fawāʾiḥ al-jamāl wa-fawātiḥ al-jalāl",
    author: "Najm al-Dīn Kubrā",
    dates: "d. 1221",
    language: { en: "Arabic", uz: "Arab tili", ru: "Арабский" },
    school: { en: "Kubrawī", uz: "Kubraviya", ru: "Кубравийя" },
    about: {
      en: "Kubrā's record of the inner journey: the lights, colours and visions that appear to the seeker in remembrance and retreat, and how a teacher reads them. Written in Khwarazm by the founder of the Kubrawī order.",
      uz: "Kubroning ichki safar qaydlari: zikr va xilvatda soliqqa ko‘rinadigan nurlar, ranglar va ko‘rinishlar hamda ustoz ularni qanday o‘qishi. Kubraviya tariqati asoschisi tomonidan Xorazmda yozilgan.",
      ru: "Запись Кубры о внутреннем странствии: огни, цвета и видения, являющиеся ищущему в зикре и уединении, и как учитель их толкует. Написано в Хорезме основателем ордена Кубравийя.",
    },
    why: {
      en: "It is one of the most original works of Central Asian Sufism, and the root text of the Kubrawī line, which the Atlas traces from Khwarazm to Kashmir.",
      uz: "Bu Markaziy Osiyo tasavvufining eng o‘ziga xos asarlaridan biri va Atlas Xorazmdan Kashmirgacha kuzatadigan Kubraviya yo‘lining asos matni.",
      ru: "Это одно из самых самобытных произведений центральноазиатского суфизма и основной текст линии Кубравийя, которую Атлас прослеживает от Хорезма до Кашмира.",
    },
    source: "Arabic edition, checked against a Persian translation",
    extent: "Complete first draft",
    status: "draft",
    contents: ["The complete treatise"],
    related: [{ label: { en: "The Kubrawiyya", uz: "Kubraviya", ru: "Кубравийя" }, href: "/orders/kubrawiyya" }],
  },
];

export const libraryUi = {
  en: {
    title: "The Atlas Library",
    eyebrow: "Translations",
    intro:
      "Primary texts of Central Asian Sufism in English, most for the first time. Each work has a full catalogue entry and a sample. Full texts are shared with Turaniya students and researchers, and reviewed volumes are published as books.",
    metaDescription:
      "The Sufi Atlas library of English translations: the Rashaḥāt, Naqshband's Holy Words, the earliest life of Naqshband, Ghijduvani's Testament, Hamadani, Parsa, Navoi, Ibn Turka and Najm al-Din Kubra.",
    author: "Author",
    language: "Language",
    school: "School",
    source: "Source edition",
    extent: "Extent",
    status: "Review status",
    about: "About the work",
    why: "Why it matters",
    contents: "Contents",
    sample: "Sample",
    sampleNote: "From the translator's draft. English only for now.",
    access: "Full text",
    accessText:
      "The full translation is available to Turaniya students at the Studies level and to researchers on request. Write to cocreatewithone@gmail.com with a few words about your study. Reviewed volumes will be published as books.",
    open: "Open the entry",
    back: "All works",
    method: "How the Atlas translates",
    credit: "AI-assisted translations from the named source editions, checked by the editor. See how AI is used.",
    count: "works",
  },
  uz: {
    title: "Atlas kutubxonasi",
    eyebrow: "Tarjimalar",
    intro:
      "Markaziy Osiyo tasavvufining asl matnlari ingliz tilida, aksariyati ilk bor. Har bir asarning to‘liq katalog yozuvi va namunasi bor. To‘liq matnlar Turaniya talabalari va tadqiqotchilarga beriladi, ko‘rikdan o‘tgan jildlar esa kitob sifatida nashr etiladi.",
    metaDescription:
      "Sufi Atlas tarjimalar kutubxonasi: «Rashahot», Naqshbandning Muqaddas so‘zlari, Naqshbandning ilk tarjimai holi, G‘ijduvoniy vasiyatnomasi, Hamadoniy, Porso, Navoiy, Ibn Turka va Najmiddin Kubro.",
    author: "Muallif",
    language: "Til",
    school: "Maktab",
    source: "Manba nashri",
    extent: "Hajmi",
    status: "Ko‘rik holati",
    about: "Asar haqida",
    why: "Nega muhim",
    contents: "Mundarija",
    sample: "Namuna",
    sampleNote: "Tarjimon qoralamasidan. Hozircha faqat ingliz tilida.",
    access: "To‘liq matn",
    accessText:
      "To‘liq tarjima Turaniyaning Tahsil bosqichidagi talabalariga va so‘rov bo‘yicha tadqiqotchilarga beriladi. Tadqiqotingiz haqida bir necha so‘z bilan cocreatewithone@gmail.com manziliga yozing. Ko‘rikdan o‘tgan jildlar kitob sifatida nashr etiladi.",
    open: "Yozuvni ochish",
    back: "Barcha asarlar",
    method: "Atlas qanday tarjima qiladi",
    credit: "Nomlangan manba nashrlaridan AI yordamida qilingan va muharrir tekshirgan tarjimalar. AI qanday ishlatilishini ko‘ring.",
    count: "asar",
  },
  ru: {
    title: "Библиотека Атласа",
    eyebrow: "Переводы",
    intro:
      "Первоисточники центральноазиатского суфизма на английском языке, большинство — впервые. У каждого произведения есть полная каталожная статья и образец. Полные тексты доступны студентам Турании и исследователям, а проверенные тома издаются книгами.",
    metaDescription:
      "Библиотека переводов Sufi Atlas: «Рашахат», Святые слова Накшбанда, самое раннее жизнеописание Накшбанда, Завещание Гиждувани, Хамадани, Парса, Навои, Ибн Турка и Наджм ад-Дин Кубра.",
    author: "Автор",
    language: "Язык",
    school: "Школа",
    source: "Издание-источник",
    extent: "Объём",
    status: "Статус проверки",
    about: "О произведении",
    why: "Почему это важно",
    contents: "Содержание",
    sample: "Образец",
    sampleNote: "Из черновика переводчика. Пока только на английском.",
    access: "Полный текст",
    accessText:
      "Полный перевод доступен студентам Турании на ступени углублённого изучения и исследователям по запросу. Напишите на cocreatewithone@gmail.com несколько слов о вашей работе. Проверенные тома будут изданы книгами.",
    open: "Открыть статью",
    back: "Все произведения",
    method: "Как Атлас переводит",
    credit: "Переводы с помощью ИИ с указанных изданий, проверенные редактором. Как используется ИИ.",
    count: "произведений",
  },
} satisfies Record<Locale, unknown>;
