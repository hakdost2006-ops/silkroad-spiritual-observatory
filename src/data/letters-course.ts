// Door C foundation course: The Twenty-Eight Letters.
// Four new lessons (type Lesson) plus four existing Science of Letters pages.
import type { Lesson } from "./turaniya-lessons";

export const lettersLessons: Lesson[] = [
  {
    course: "letters",
    slug: "letters-and-their-sounds",
    number: 1,
    title: "The letters and their sounds",
    question: "Where in the mouth and throat is each Arabic letter born?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "The All-Merciful taught the Qurʾān. He created the human being, and taught him clear speech.",
      ],
      source: "Qurʾān 55:1–4 (al-Raḥmān). Translation by the Sufi Atlas editors.",
      note:
        "The word translated “clear speech” is al-bayān: making something plain. The verse puts speech among the first gifts given to the human being, and the lettrists took it as a charter for studying the sounds of language.",
    },
    reading: [
      {
        heading: "Letters are first sounds",
        paragraphs: [
          "Before the Arabic letters were shapes on a page, they were sounds in the breath. The Qurʾān was first recited, not read, and the earliest sciences of the alphabet grew out of the need to recite it exactly.",
          "Arabic grammarians described each letter by its makhraj (plural makhārij), its “place of exit”: the point in the throat or mouth where the breath is shaped. Sibawayh, the great grammarian of the eighth century, counted sixteen such places. Later teachers of Qurʾān recitation, the science of tajwīd, usually count seventeen.",
        ],
      },
      {
        heading: "Five regions",
        paragraphs: [
          "Teachers of recitation group the places into five regions, moving from deep inside the body outward.",
          "The open space of the mouth and throat (al-jawf) gives the three long vowels: the ā of alif, the ū of wāw and the ī of yāʾ. They have no fixed point; they are breath given a colour.",
          "The throat gives six letters, at three depths: hamza (the catch in the voice, ء) and hāʾ (ه) from the deepest part; ʿayn (ع) and ḥāʾ (ح) from the middle; ghayn (غ) and khāʾ (خ) from the part nearest the mouth.",
          "The tongue gives most of the alphabet, from qāf (ق) at the very back to the letters made with its tip against the teeth, such as tāʾ (ت), dāl (د) and the hissing sīn (س).",
          "The lips give fāʾ (ف), and together bāʾ (ب), mīm (م) and wāw (و) as a consonant. The nose gives the humming resonance (ghunna) heard in nūn and mīm.",
        ],
      },
      {
        heading: "Heavy and light",
        paragraphs: [
          "Seven letters are pronounced with the back of the tongue raised, which gives them a full, “heavy” sound: khāʾ, ṣād, ḍād, ghayn, ṭāʾ, qāf and ẓāʾ (خ ص ض غ ط ق ظ). Students of recitation remember them in a phrase made of exactly these letters: khuṣṣa ḍaghṭin qiẓ.",
          "Four of them, ṣād, ḍād, ṭāʾ and ẓāʾ, are the emphatic letters that most distinguish Arabic from its neighbours. Persian and Turkic speakers, who did not have these sounds, often pronounce them as plain s, z and t. This is why the same Arabic word can sound different in Bukhara, Cairo and Istanbul.",
        ],
      },
      {
        heading: "Marks for the short vowels",
        paragraphs: [
          "The alphabet writes consonants and long vowels. Short vowels are shown, when they are shown at all, by small marks: a stroke above for a (fatḥa), below for i (kasra), a small wāw above for u (ḍamma), a small circle for no vowel (sukūn), and a sign like a small w for a doubled consonant (shadda). Copies of the Qurʾān mark them fully; most other books leave them out, and the reader supplies them from knowledge of the language.",
          "Ibn Turka, the lettrist of Timurid Herat, built a whole section of his Book of Inquiries on the spoken letter, the breath and the three long vowels. That reading belongs to the Studies level of this door. Here it is enough to know that for him, as for the reciters, the letter begins as breath.",
        ],
      },
    ],
    terms: [
      { term: "makhraj", arabic: "مخرج", meaning: "place where a letter is articulated" },
      { term: "tajwīd", arabic: "تجويد", meaning: "the science of correct Qurʾān recitation" },
      { term: "ghunna", arabic: "غنّة", meaning: "nasal resonance, heard in nūn and mīm" },
      { term: "ḥarakāt", arabic: "حركات", meaning: "the short-vowel marks" },
      { term: "al-bayān", arabic: "البيان", meaning: "clear speech; making plain" },
    ],
    evidence: {
      kind: "Textual tradition",
      text: "The count of articulation points differs between Sibawayh (sixteen) and the later reciters (most often seventeen, following Ibn al-Jazari). Descriptions here follow the standard tajwīd manuals.",
    },
    today:
      "Learning where a sound is made changes how you hear a language. Anyone who has tried to say ʿayn or ḍād knows that the alphabet is first a training of the body, and the reciters' care for each letter is a lesson in attention to small things.",
    checks: [
      {
        prompt: "What is a makhraj?",
        options: [
          "A style of handwriting",
          "The place in the mouth or throat where a letter is articulated",
          "A numerical value",
          "A chapter of the Qurʾān",
        ],
        answer: 1,
        explanation: "Makhraj means “place of exit”: where the breath is shaped into the letter.",
      },
      {
        prompt: "Which letters come from the open space of the mouth and throat, with no fixed point?",
        options: ["ب م و", "The three long vowels of alif, wāw and yāʾ", "ق ك", "ص ض ط ظ"],
        answer: 1,
        explanation: "The long vowels ā, ū and ī come from al-jawf, the open space.",
      },
      {
        prompt: "Which pair is made in the deepest part of the throat?",
        options: ["ghayn and khāʾ", "ʿayn and ḥāʾ", "hamza and hāʾ", "qāf and kāf"],
        answer: 2,
        explanation: "Hamza and hāʾ come from the deepest part of the throat; ʿayn and ḥāʾ from the middle; ghayn and khāʾ from the nearest part.",
      },
      {
        prompt: "What does the phrase khuṣṣa ḍaghṭin qiẓ help students remember?",
        options: [
          "The sun letters",
          "The seven “heavy” letters pronounced with the back of the tongue raised",
          "The abjad order",
          "The opening letters of the Qurʾān",
        ],
        answer: 1,
        explanation: "It is made of exactly the seven heavy letters: خ ص ض غ ط ق ظ.",
      },
    ],
    further: [
      { label: "The twenty-eight letters (next in this course)", to: "/sciences/letters/the-twenty-eight-letters" },
      { label: "The Science of Letters", to: "/sciences/letters" },
    ],
  },
  {
    course: "letters",
    slug: "shapes-dots-and-families",
    number: 2,
    title: "Shapes, dots and families",
    question: "How do eighteen shapes become twenty-eight letters?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "Nūn. By the pen, and what they write.",
      ],
      source: "Qurʾān 68:1 (al-Qalam). Translation by the Sufi Atlas editors.",
      note:
        "A chapter of the Qurʾān opens with a single letter and an oath by the pen. Writing itself is honoured; the lettrists read the letter nūn, shaped like an inkwell or a bowl with one dot, as a sign of that honour.",
    },
    reading: [
      {
        heading: "The skeleton and the dots",
        paragraphs: [
          "The Arabic alphabet has twenty-eight letters but only about eighteen basic shapes. The bare outline of a word, written without dots or vowels, is called its rasm, its skeleton. Several letters share one skeleton and are told apart only by dots (iʿjām) above or below.",
          "Early Arabic writing often left the dots out, and readers relied on context. In the decades after the Qurʾān was first collected, scholars added dots systematically so that no word could be misread. Tradition credits the grammarian Abu al-Aswad al-Duʾali with the first marks for vowels, and his students with the dots that separate letters, in the late seventh century.",
        ],
      },
      {
        heading: "Families of letters",
        paragraphs: [
          "Learn the alphabet by family and it becomes much easier. bāʾ, tāʾ and thāʾ (ب ت ث) share one shape with one, two and three dots. jīm, ḥāʾ and khāʾ (ج ح خ) share another, with a dot below, no dot, and a dot above. dāl and dhāl (د ذ), rāʾ and zāy (ر ز), sīn and shīn (س ش), ṣād and ḍād (ص ض), ṭāʾ and ẓāʾ (ط ظ), ʿayn and ghayn (ع غ) form pairs. fāʾ and qāf (ف ق) are a pair in most positions too.",
          "Counting them, fifteen letters carry dots and thirteen do not. The undotted letters are alif, ḥāʾ, dāl, rāʾ, sīn, ṣād, ṭāʾ, ʿayn, kāf, lām, mīm, hāʾ and wāw.",
        ],
      },
      {
        heading: "Four forms, six that do not join",
        paragraphs: [
          "Arabic is written joined, from right to left, so most letters have four forms: standing alone, at the start of a word, in the middle, and at the end. The letter hāʾ, for example, looks quite different in each position.",
          "Six letters never join to the letter after them: alif, dāl, dhāl, rāʾ, zāy and wāw (ا د ذ ر ز و). That is why a word such as dār (house) is written as separate pieces. The lettrists gave meaning even to this: alif, the first letter, stands upright and alone, joined to nothing that follows.",
        ],
      },
      {
        heading: "The Persian and Turkic alphabet",
        paragraphs: [
          "When Persian and later Chagatai Turkic were written in Arabic letters, four letters were added for sounds Arabic lacks: pe (پ), che (چ), zhe (ژ) and gāf (گ), each made by adding dots or a stroke to an existing shape. Navoi, Jami and the Naqshbandi masters wrote in this thirty-two letter alphabet; Uzbek used it until the twentieth century.",
          "In the numerical reckoning of the next lessons, these added letters usually take the value of the letter they were made from: pe counts as bāʾ, che as jīm, zhe as zāy and gāf as kāf.",
        ],
      },
    ],
    terms: [
      { term: "rasm", arabic: "رسم", meaning: "the skeleton of a word without dots or vowels" },
      { term: "iʿjām", arabic: "إعجام", meaning: "the dots that distinguish letters of one shape" },
      { term: "qalam", arabic: "قلم", meaning: "the reed pen" },
      { term: "nūn", arabic: "ن", meaning: "the letter n; also the opening of Qurʾān 68" },
    ],
    evidence: {
      kind: "Historical record and textual tradition",
      text: "Early Qurʾān fragments show sparse dotting, confirming that systematic dots came later. The credit given to Abu al-Aswad al-Duʾali and his students is traditional. The value of the Persian letters in abjad reckoning follows common practice; individual writers sometimes differ.",
    },
    today:
      "The history of the dots is a history of care: scholars added marks so that a sacred text could not be misread. Every alphabet carries decisions like these, and knowing them makes the letters less strange and more human.",
    checks: [
      {
        prompt: "What is the rasm of a word?",
        options: [
          "Its numerical value",
          "Its skeleton, written without dots or vowels",
          "Its root letters",
          "Its pronunciation",
        ],
        answer: 1,
        explanation: "The rasm is the bare outline; dots and vowel marks are added to it.",
      },
      {
        prompt: "How many Arabic letters carry dots?",
        options: ["Thirteen", "Fourteen", "Fifteen", "Eighteen"],
        answer: 2,
        explanation: "Fifteen letters carry dots and thirteen do not.",
      },
      {
        prompt: "Which of these letters never joins to the letter after it?",
        options: ["bāʾ", "rāʾ", "mīm", "sīn"],
        answer: 1,
        explanation: "The six non-joining letters are alif, dāl, dhāl, rāʾ, zāy and wāw.",
      },
      {
        prompt: "Which letters did Persian add to the Arabic alphabet?",
        options: ["ص ض ط ظ", "پ چ ژ گ", "ع غ", "ث ذ"],
        answer: 1,
        explanation: "Pe, che, zhe and gāf were added for sounds Arabic lacks.",
      },
    ],
    further: [
      { label: "The twenty-eight letters", to: "/sciences/letters/the-twenty-eight-letters" },
    ],
  },
  {
    course: "letters",
    slug: "opening-letters-of-the-quran",
    number: 5,
    title: "The opening letters of the Qurʾān",
    question: "What are the single letters that open twenty-nine chapters of the Qurʾān, and how were they read?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: ["Alif. Lām. Mīm. That is the Book, in which there is no doubt, a guidance for the God-fearing."],
      source: "Qurʾān 2:1–2 (al-Baqara). Translation by the Sufi Atlas editors.",
      note:
        "The second and longest chapter of the Qurʾān opens with three letters, recited by their names: alif, lām, mīm.",
    },
    reading: [
      {
        heading: "The disjointed letters",
        paragraphs: [
          "Twenty-nine of the Qurʾān's 114 chapters open with letters recited one by one, by name, rather than as a word. They are called al-ḥurūf al-muqaṭṭaʿa, “the disjointed letters”, or fawātiḥ al-suwar, “the openings of the chapters”.",
          "Some chapters open with a single letter: ṣād (38), qāf (50), nūn (68). Others with two, such as ṭāʾ-hāʾ (20), yāʾ-sīn (36) and ḥāʾ-mīm (seven chapters from 40 to 46). The longest group has five: kāf-hāʾ-yāʾ-ʿayn-ṣād (19, the chapter of Mary).",
        ],
      },
      {
        heading: "Fourteen letters, half the alphabet",
        paragraphs: [
          "Only fourteen different letters appear in these openings: alif, lām, mīm, ṣād, rāʾ, kāf, hāʾ, yāʾ, ʿayn, ṭāʾ, sīn, ḥāʾ, qāf and nūn. Students remember them in the phrase naṣṣun ḥakīmun qāṭiʿun lahu sirr, “a wise, decisive text that has a secret”, made of exactly these letters.",
          "Fourteen is half of twenty-eight. The commentator al-Zamakhshari (d. 1144) noted that the set also takes about half of each class of sounds: half the throat letters, half the heavy letters, and so on. To the lettrists this balance looked deliberate, and the openings became one of the foundations of their science.",
        ],
      },
      {
        heading: "How the commentators read them",
        paragraphs: [
          "Muslim scholars never agreed on their meaning, and the disagreement is itself instructive. Many held that they are a secret known to God alone; a saying attributed to Abu Bakr puts it: “In every book God has a secret, and His secret in the Qurʾān is the openings of the chapters.”",
          "Others read them as abbreviations. A report attributed to Ibn ʿAbbas explains alif-lām-mīm as anā Allāhu aʿlam, “I am God, the Most Knowing”. Others took them as names of the chapters, or as a challenge: the Qurʾān is made of the very letters the Arabs used, yet they could not produce its like.",
          "The lettrists added their own layer, reading the letters through their numbers, their places of articulation and their shapes. Ibn Turka's chapters on the circles of ṭāʾ-hāʾ and yāʾ-sīn belong to this tradition and are read at the Studies level.",
        ],
      },
    ],
    terms: [
      { term: "al-ḥurūf al-muqaṭṭaʿa", arabic: "الحروف المقطّعة", meaning: "the disjointed letters" },
      { term: "fawātiḥ al-suwar", arabic: "فواتح السور", meaning: "the openings of the chapters" },
      { term: "sūra", arabic: "سورة", meaning: "a chapter of the Qurʾān" },
    ],
    evidence: {
      kind: "Textual tradition",
      text: "The letters and their distribution are a fact of the Qurʾānic text. The sayings attributed to Abu Bakr and Ibn ʿAbbas are reported in the exegetical tradition; their attribution is traditional. Al-Zamakhshari's observation is in his commentary al-Kashshāf, on Qurʾān 2:1.",
    },
    today:
      "The opening letters teach a rare intellectual habit: holding several readings at once and admitting that a text may contain more than any reader can settle. The classical commentators recorded their disagreement openly rather than forcing one answer.",
    checks: [
      {
        prompt: "How many chapters of the Qurʾān open with disjointed letters?",
        options: ["Fourteen", "Nineteen", "Twenty-nine", "One hundred and fourteen"],
        answer: 2,
        explanation: "Twenty-nine chapters open with them.",
      },
      {
        prompt: "How many different letters appear in the openings?",
        options: ["Seven", "Fourteen", "Twenty-one", "Twenty-eight"],
        answer: 1,
        explanation: "Fourteen letters: exactly half of the alphabet.",
      },
      {
        prompt: "Which chapter opens with five letters, kāf-hāʾ-yāʾ-ʿayn-ṣād?",
        options: ["The Cow (2)", "Mary (19)", "Yāʾ-Sīn (36)", "The Pen (68)"],
        answer: 1,
        explanation: "Sūrat Maryam, chapter 19.",
      },
      {
        prompt: "What view does the saying attributed to Abu Bakr express?",
        options: [
          "The letters are abbreviations of God's names",
          "The letters are the secret of the Qurʾān, known to God",
          "The letters were added by scribes",
          "The letters are numbers for dating",
        ],
        answer: 1,
        explanation: "“His secret in the Qurʾān is the openings of the chapters.”",
      },
    ],
    further: [
      { label: "Abjad: letters as numbers", to: "/sciences/letters/abjad-numbers" },
    ],
  },
  {
    course: "letters",
    slug: "the-point-and-the-alif",
    number: 6,
    title: "The point and the alif",
    question: "Why did calligraphers and lettrists see the whole alphabet in a single point?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "All that is in the Qurʾān is in the Fātiḥa; all that is in the Fātiḥa is in “In the name of God”; all that is in “In the name of God” is in the bāʾ; and I am the point beneath the bāʾ.",
      ],
      source:
        "A saying attributed to ʿAli ibn Abi Talib, widely quoted in Sufi and lettrist writing. Translation by the Sufi Atlas editors.",
      note:
        "The saying is not found in the early hadith collections; it belongs to later Sufi tradition. It is taught here as that tradition, not as a verified report.",
    },
    reading: [
      {
        heading: "The calligrapher's point",
        paragraphs: [
          "For a calligrapher the point (nuqṭa) is a unit of measure: the small rhombus left by pressing the cut reed pen once on the paper. The vizier Ibn Muqla of Baghdad (d. 940) is credited with “proportioned writing”, in which every letter is measured in these points.",
          "In his system the alif, a single upright stroke, is a fixed number of points tall, and its height becomes the diameter of a circle within which the other letters are drawn. One point gives the alif; the alif gives the circle; the circle gives every letter.",
        ],
      },
      {
        heading: "The alif",
        paragraphs: [
          "Alif is the first letter, its value in abjad is one, and it stands straight without joining to the letter after it. Writers on letters, Sufi and lettrist alike, made it the sign of unity: the one stroke from which the others are bent. Hafiz plays on this in a famous line: “There is no letter on the tablet of my heart but the alif of the beloved's stature.”",
          "In speech, alif is the long vowel ā, the breath almost unshaped. In the lettrist imagination this made it the bridge between silence and speech.",
        ],
      },
      {
        heading: "The point in the lettrists",
        paragraphs: [
          "The lettrists turned the calligrapher's measure into a picture of creation. Before any letter is written there is the point; every letter is the point extended. Ibn Turka of Herat opens the inquiries of his book with the relation of the letter to the point, and returns to it later in a chapter on the point and the forms. For him the point stands for the one source and the letters for its many appearances.",
          "The saying in this lesson's passage carries the same picture into the Qurʾān: the whole book contained in its opening, the opening in its first word, the first word in its first letter, and that letter in the point beneath it. Turaniya reads Ibn Turka's full argument at the Studies level; this lesson gives the image that his argument starts from.",
        ],
      },
    ],
    terms: [
      { term: "nuqṭa", arabic: "نقطة", meaning: "the point; also the calligrapher's unit of measure" },
      { term: "alif", arabic: "ا", meaning: "the first letter, value one" },
      { term: "al-khaṭṭ al-mansūb", arabic: "الخط المنسوب", meaning: "proportioned writing, credited to Ibn Muqla" },
    ],
    evidence: {
      kind: "Textual tradition and hagiographical memory",
      text: "Ibn Muqla's proportioned script is attested by later calligraphers' manuals; his own writings are lost. The saying about the point beneath the bāʾ is a later attribution to ʿAli. The chapter titles of Ibn Turka are from the Sufi Atlas translation of his Book of Inquiries.",
    },
    today:
      "A calligrapher trains for years to place one point correctly. The tradition's claim that the whole can be found in its smallest part is also a practical lesson: mastery of anything starts with the smallest unit, done well.",
    checks: [
      {
        prompt: "For a calligrapher, what is the nuqṭa?",
        options: [
          "A kind of ink",
          "The rhombus left by one press of the reed pen, used as a unit of measure",
          "A style of script",
          "A vowel mark",
        ],
        answer: 1,
        explanation: "The point is the calligrapher's unit for measuring every letter.",
      },
      {
        prompt: "Who is credited with proportioned writing?",
        options: ["Ibn Muqla", "Ibn Turka", "al-Būnī", "Sibawayh"],
        answer: 0,
        explanation: "The Baghdad vizier Ibn Muqla (d. 940).",
      },
      {
        prompt: "What is the value of alif in abjad?",
        options: ["One", "Ten", "Fifty", "One thousand"],
        answer: 0,
        explanation: "Alif, the first letter, has the value one.",
      },
      {
        prompt: "How does this course treat the saying “I am the point beneath the bāʾ”?",
        options: [
          "As a verified hadith",
          "As a later Sufi tradition attributed to ʿAli",
          "As a line from the Qurʾān",
          "As Ibn Turka's own words",
        ],
        answer: 1,
        explanation: "It is not in the early hadith collections; it belongs to later Sufi tradition.",
      },
    ],
    further: [
      { label: "From al-Būnī to Timurid Herat", to: "/sciences/letters/from-buni-to-herat" },
    ],
  },
];

// The full foundation course: new lessons and existing Science of Letters pages, in order.
export const lettersCourse: { number: number; title: string; href: string; kind: "lesson" | "page" }[] = [
  { number: 1, title: "The letters and their sounds", href: "/academy/letters/letters-and-their-sounds", kind: "lesson" },
  { number: 2, title: "Shapes, dots and families", href: "/academy/letters/shapes-dots-and-families", kind: "lesson" },
  { number: 3, title: "Two orders of the alphabet; sun and moon letters", href: "/sciences/letters/the-twenty-eight-letters", kind: "page" },
  { number: 4, title: "Letters as numbers (abjad)", href: "/sciences/letters/abjad-numbers", kind: "page" },
  { number: 5, title: "The opening letters of the Qurʾān", href: "/academy/letters/opening-letters-of-the-quran", kind: "lesson" },
  { number: 6, title: "The point and the alif", href: "/academy/letters/the-point-and-the-alif", kind: "lesson" },
  { number: 7, title: "From al-Būnī to Herat", href: "/sciences/letters/from-buni-to-herat", kind: "page" },
  { number: 8, title: "Courtesy and limits", href: "/sciences/letters/adab-and-limits", kind: "page" },
];
