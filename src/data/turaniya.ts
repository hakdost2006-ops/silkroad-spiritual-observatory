// Turaniya — the Sufi Atlas Academy. Course catalogue and tier structure.
// A module appears with lessons only when its reviewStatus is "editor-reviewed".

export type ModuleStatus = "editor-reviewed" | "in-review" | "planned";

export type CourseModule = {
  number: number;
  title: string;
  pages: string;
  question: string;
  status: ModuleStatus;
};

export const tiers = [
  {
    id: "foundations",
    numeral: "I",
    name: "Foundations",
    access: "Free and open to all",
    description:
      "The orientation and the first course in each door: Parsa's Decisive Discourse, the first Paths of the Divine Names, the twenty-eight Arabic letters, and Ibn Sina and Sufi Healing.",
    gate: "Complete the foundation course in two different doors and pass every lesson check.",
  },
  {
    id: "studies",
    numeral: "II",
    name: "Studies",
    access: "Free with a learner account",
    description:
      "The full Parsa course, Names Paths 3–8, the letter correspondences in Ibn Turka and al-Būnī, and courses on Navoi, Yassavi and Kubra.",
    gate: "A written reflection of about 800 words on one primary passage. Each is read personally by the editor, who replies; for some students it opens the way to personal study.",
  },
  {
    id: "advanced",
    numeral: "III",
    name: "Advanced School",
    access: "Paid enrolment, opening later",
    description:
      "Reading seminars on Ibn Turka's Book of Inquiries and al-Būnī's Laṭāʾif al-ishārāt, Names Paths 9–12 with the lettrist commentaries, and manuscript skills. Talismanic literature is studied as historical documents, never as instruction.",
    gate: "",
  },
] as const;

export const orientation = [
  {
    title: "What Sufism is, and is not",
    text: "The path inside Islam, its Qurʾanic and prophetic roots, what an order is, and why Turaniya teaches texts rather than initiation.",
  },
  {
    title: "A map of Central Asian Sufism",
    text: "Khurasan, Bukhara, Khwarazm and the steppe: the Khwajagan, Naqshbandiyya, Yassaviya and Kubrawiyya on one map and one timeline.",
  },
  {
    title: "How to read a source",
    text: "Manuscript, edition, translation and commentary; the Atlas evidence labels; what an AI-assisted research translation is.",
  },
  {
    title: "The courtesy of study",
    text: "Parsa's rule that what seems objectionable should be put down to one's own limited understanding, and the Academy's boundaries.",
  },
];

export type Door = {
  id: string;
  letter: string;
  name: string;
  suits: string;
  foundation: { title: string; units: string[] };
  studies: string[];
  advanced: string;
};

export const doors: Door[] = [
  {
    id: "masters",
    letter: "A",
    name: "Masters and Texts",
    suits: "the lives and teachings of the masters in their own words",
    foundation: {
      title: "The Decisive Discourse, Modules 1–4",
      units: [
        "The masters and their language",
        "Outward and inward",
        "Passing away and abiding",
        "The case of Hallaj",
      ],
    },
    studies: [
      "Parsa Modules 5–12: divine unity, love and the guide, lights and Names, the robe and the people of blame, the Poles and the Khwajagan",
      "The Breezes of Love: Navoi's lives of the masters",
      "The Voice of the Hikmets: Ahmad Yassavi",
      "The Ten Principles: Najm al-Din Kubra, from the Arabic",
    ],
    advanced: "Persian and Arabic reading circles on the masters' texts.",
  },
  {
    id: "names",
    letter: "B",
    name: "The Most Beautiful Names",
    suits: "the meaning of God's Names and how they shape character",
    foundation: {
      title: "The Threshold and the first two Paths",
      units: [
        "The Threshold: Allah and the Basmala",
        "Path 1: Mercy, tenderness and love (8 Names)",
        "Path 2: Forgiveness, answering and patient return (8 Names)",
      ],
    },
    studies: [
      "Path 3: Sovereignty, majesty and transcendence (14)",
      "Path 4: Purity, peace, protection and trust (9)",
      "Path 5: Creation, form and originality (6)",
      "Path 6: Life, death, resurrection and permanence (7)",
      "Path 7: Provision, opening and abundance (7)",
      "Path 8: Knowledge, perception and wisdom (7)",
    ],
    advanced:
      "Paths 9–12 (33 Names), with al-Būnī's commentary on the Names and Ibn Turka on Adam and the Ninety-Nine Names, read as history of ideas.",
  },
  {
    id: "letters",
    letter: "C",
    name: "The Arabic Letters",
    suits: "the alphabet, its sounds and numbers, and the lettrist tradition",
    foundation: {
      title: "The twenty-eight letters",
      units: [
        "The letters and their sounds",
        "Shapes, dots and families",
        "Two orders of the alphabet",
        "Letters as numbers",
        "Sun and moon letters",
        "The opening letters of the Qurʾān",
        "The point and the alif",
        "From al-Būnī to Herat",
      ],
    },
    studies: [
      "The four elemental classes of letters (al-Būnī)",
      "Letters, lunar mansions and planets",
      "The numerical letter (Ibn Turka)",
      "The written letter (Ibn Turka)",
      "The spoken letter and the breath (Ibn Turka)",
      "Names and letters: bridge to the Names door",
      "Reading the cosmograms",
      "Letters and power in Timurid Iran",
    ],
    advanced:
      "Full seminars on Ibn Turka's 34 chapters and on Laṭāʾif al-ishārāt; Manbaʿ uṣūl al-ḥikma as a text; manuscript skills.",
  },
  {
    id: "healing",
    letter: "D",
    name: "Healing of Body and Soul",
    suits: "Ibn Sina, the old medicine of Bukhara, and Sufi teaching on healing",
    foundation: {
      title: "Ibn Sina and Sufi Healing",
      units: [
        "Ibn Sina of Bukhara: life and world",
        "Temperament and the four humours",
        "The soul and its powers",
        "Ibn Sina and the Sufis",
        "Remedies and the materia medica",
        "The Qurʾān as healing, and prophetic medicine",
        "Sufi healing in Central Asia",
        "Old medicine, modern medicine",
      ],
    },
    studies: [
      "Close reading of the Canon of Medicine, Book II",
      "The Sufi Medicine of the Nursafardiyya",
      "Ibn Sina's mystical writings: the stations of the knowers, the Treatise on Love",
    ],
    advanced: "Manuscript seminars on medical and Sufi healing texts from the Tashkent collections.",
  },
];

export const nameLessonParts = [
  "The word: Arabic, root and letters",
  "In the Qurʾān and hadith",
  "The classical commentators",
  "The Central Asian voice",
  "The life gate",
  "Character: reflecting the Name in conduct",
  "Remembrance: a Qurʾanic or prophetic recitation",
];

export const courseOne = {
  slug: "parsa-decisive-discourse",
  title: "The Decisive Discourse",
  subtitle: "Muhammad Parsa's Faṣl al-khiṭāb and the language of the masters",
  author: "Khwaja Muhammad Parsa of Bukhara (d. 1420), disciple of Baha al-Din Naqshband",
  description:
    "Parsa gathered what the great masters and scholars said about the path and set it in order. The course follows his own contents table in twelve modules. The first four form the free foundation course: how the masters use words, how outward Law and inward meaning fit together, passing away and abiding, and the case of Hallaj.",
  translationNote:
    "Built on the Sufi Atlas English research translation of the complete printed text (528 pages). Pages 1–116 have passed a stronger review; lessons drawn from later pages will say so.",
  modules: [
    {
      number: 1,
      title: "The masters and their language",
      pages: "2–8",
      question: "Why do the masters have their own terms, and why does a knower's tongue falter?",
      status: "in-review",
    },
    {
      number: 2,
      title: "Outward and inward",
      pages: "9–25",
      question: "No inward meaning against the Law; verses whose meaning is hidden, and the seven duties of a reader toward them.",
      status: "in-review",
    },
    {
      number: 3,
      title: "Passing away and abiding",
      pages: "26–48",
      question: "Gatheredness and separation, the one drawn to God, ascension, and knowledge set against state.",
      status: "planned",
    },
    {
      number: 4,
      title: "The case of Hallaj",
      pages: "49–79",
      question: "Sobriety and intoxication, what the masters said of Hallaj, and how to read “I am the Real”.",
      status: "planned",
    },
  ] as CourseModule[],
};

export const upcomingCourses = [
  {
    title: "Breezes of Love",
    text: "Navoi's Nasāʾim al-maḥabba: the lives of the masters, read as a map of teachers, places and transmission.",
  },
  {
    title: "The Voice of the Hikmets",
    text: "Ahmad Yassavi's wisdom poems and how a Turkic devotional voice reached us through manuscripts and print.",
  },
  {
    title: "The Ten Principles",
    text: "Najm al-Din Kubra's short treatise on the path, read from the Arabic.",
  },
];

export const modernThemes = [
  {
    title: "Attention",
    text: "The Khwajagan taught “awareness in the breath” and “watchfulness over one's step”. In an economy built to capture attention, their vocabulary of vigilance is a precise language for something many people are trying to recover.",
  },
  {
    title: "Work and inner life",
    text: "The Naqshbandi ideal of “solitude in the gathering” refused to separate the spiritual life from trade, craft and public duty. It speaks directly to people who will never retreat from the world and do not want to.",
  },
  {
    title: "Reading responsibly",
    text: "Parsa's duties toward difficult words — restraint, humility, refusing to alter what was transmitted — are a discipline for anyone reading sacred texts, or any text, in an age of instant interpretation and misinformation.",
  },
  {
    title: "Heritage and belonging",
    text: "For Uzbeks, Tajiks, Kazakhs, Turkmen and their diasporas, these masters are part of family memory and national literature. The Academy gives that memory its sources back, in English and, in time, in Uzbek and Russian.",
  },
  {
    title: "Many voices",
    text: "Central Asian Sufism held loud and silent remembrance, poets and jurists, Persian and Turkic, side by side. Its history is a resource for living with difference without dissolving it.",
  },
];
