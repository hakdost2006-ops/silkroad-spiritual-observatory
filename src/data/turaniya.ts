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
      "Self-paced courses built on the primary texts of the Central Asian masters, with short quizzes and one written reflection per course.",
    gate: "Complete Course 1 and two further foundation courses, pass each module quiz with 80%, and submit the reflections.",
  },
  {
    id: "studies",
    numeral: "II",
    name: "Studies",
    access: "Free with a learner account",
    description:
      "Close-reading seminars: Parsa on the inward meaning of scripture, Kubra's Fawāʾiḥ al-jamāl, and the first part of Ibn Turka's Book of Inquiries.",
    gate: "A cited essay of about 2,000 words, read by the editors.",
  },
  {
    id: "advanced",
    numeral: "III",
    name: "Advanced School",
    access: "Paid enrolment, opening later",
    description:
      "The full Science of Letters curriculum and other advanced sciences, with tutoring and source access. Talismanic and divinatory literature is studied as historical documents, never as instruction.",
    gate: "",
  },
] as const;

export const courseOne = {
  slug: "parsa-decisive-discourse",
  title: "The Decisive Discourse",
  subtitle: "Muhammad Parsa's Faṣl al-khiṭāb and the language of the masters",
  author: "Khwaja Muhammad Parsa of Bukhara (d. 1420), disciple of Baha al-Din Naqshband",
  description:
    "Parsa gathered what the great masters and scholars said about the path and set it in order. The course reads his compendium from the beginning: how the masters use words, how outward Law and inward meaning fit together, how to treat what one cannot yet understand, and the states and stations of the path.",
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
      title: "Outward Law and inward meaning",
      pages: "9–15",
      question: "What does it mean that no inward meaning contradicts the outward Law?",
      status: "planned",
    },
    {
      number: 3,
      title: "The seven duties toward difficult words",
      pages: "15–25",
      question: "How should a reader treat what he cannot understand?",
      status: "planned",
    },
    {
      number: 4,
      title: "States and stations",
      pages: "25–49",
      question: "Passing away and abiding, gatheredness and separation, knowledge and state.",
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
    text: "Ahmad Yasawi's wisdom poems and how a Turkic devotional voice reached us through manuscripts and print.",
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
