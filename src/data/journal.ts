// Sufi Atlas Journal. One article per entry; newest first by `date`.
// `published: false` keeps a draft out of the index and the sitemap.

export type JournalArticle = {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO yyyy-mm-dd
  category: "Masters" | "Texts" | "Schools" | "Sciences" | "History" | "Today";
  readingMinutes: number;
  published: boolean;
  body: { heading?: string; paragraphs: string[] }[];
  related: { label: string; href: string }[];
  sources: string[];
};

export const journalCategories = [
  "Masters",
  "Texts",
  "Schools",
  "Sciences",
  "History",
  "Today",
] as const;

export const journalArticles: JournalArticle[] = [
  {
    slug: "parsa-decisive-discourse",
    title: "Muhammad Parsa and The Decisive Discourse",
    dek: "Why a fifteenth-century Bukharan compendium is the foundation of Turaniya, the Sufi Atlas Academy.",
    date: "2026-12-01",
    category: "Texts",
    readingMinutes: 6,
    published: true,
    body: [
      {
        paragraphs: [
          "Khwaja Muhammad Parsa of Bukhara was one of the closest disciples of Baha al-Din Naqshband, the master whose name the Naqshbandi order carries. He died in Medina in 1420. Among his writings, the largest is Faṣl al-khiṭāb li-waṣl al-aḥbāb, which can be rendered The Decisive Discourse for Joining Beloved Friends.",
          "The book is not a memoir of Naqshband, and it is not a manual of practice. It is a compendium: page after page, Parsa gathers what earlier masters and scholars said about the path, and sets it in order. Al-Ghazali speaks, so does the author of Unveiling the Veiled, so do the early Baghdad masters, and so do the teachers of Central Asia. Parsa's own voice is mostly that of the editor who chooses, arranges and connects.",
        ],
      },
      {
        heading: "What the opening pages ask",
        paragraphs: [
          "The book begins with a problem every reader of mystical writing meets: the masters use words in their own way. Parsa's contents table promises to explain “the terms current among the masters”, then turns at once to the limits of language. Whoever knows God, one heading says, “finds his tongue faltering”.",
          "From there the opening chapters build a reading ethic. No inward meaning may contradict the outward Law. Every verse has an outward and an inward sense. When a reader meets an expression he cannot understand, he owes it a series of duties: faith, acknowledgement of his own inability, restraint from idle questions, and refusal to alter the transmitted words. One short heading puts the attitude plainly: what seems objectionable to a reader “he should attribute to his own limited understanding”.",
        ],
      },
      {
        heading: "Why begin here",
        paragraphs: [
          "Turaniya, the Sufi Atlas Academy, opens with this book for three reasons. It is Central Asian: written by a Bukharan at the heart of the Khwajagan and Naqshbandi world. It is a library in one volume: a learner who reads it meets most of the classical authorities of Sufism in the words Central Asian Sufis themselves chose to keep. And it begins with how to read, which is where any serious study should begin.",
          "The Atlas's English translation now covers the whole printed text, 528 pages. It is an AI-assisted research translation. The first 116 pages have passed a stronger review; the rest is a draft still being checked. The first course module, built on pages 2 to 8, is in editorial review and will open on the Academy page when it passes.",
        ],
      },
    ],
    related: [
      { label: "Turaniya: the Sufi Atlas Academy", href: "/academy" },
      { label: "Baha al-Din Naqshband", href: "/masters/bahauddin-naqshband" },
      { label: "The Khwajagan", href: "/orders/khwajagan" },
    ],
    sources: [
      "Muhammad Parsa, Faṣl al-khiṭāb li-waṣl al-aḥbāb, printed edition, contents table and pp. 2–8; Sufi Atlas English research translation (2026).",
    ],
  },
  {
    slug: "ibn-turka-1427",
    title: "When letters became dangerous: Ibn Turka and the year 1427",
    dek: "A stabbing in the Herat mosque, a persecuted movement, and a philosopher who had to defend the science of letters.",
    date: "2026-12-01",
    category: "Sciences",
    readingMinutes: 5,
    published: true,
    body: [
      {
        paragraphs: [
          "In 1427, in the great mosque of Herat, a man stepped up to the Timurid ruler Shāhrukh and stabbed him. Shāhrukh survived. The attacker was linked to the Ḥurūfīs, a movement founded by Faḍlallāh Astarābādī, who taught that the letters of the alphabet are the key to God, the human face and the world. Faḍlallāh himself had been executed in 1394 on the orders of Timur's son Mīrānshāh.",
          "After the attack, the court turned on anyone associated with speculation about letters. Among those investigated was Ṣāʾin al-Dīn Ibn Turka of Isfahan, one of the most learned men of his age.",
        ],
      },
      {
        heading: "Not a Ḥurūfī",
        paragraphs: [
          "Ibn Turka was not a member of the movement. His Book of Inquiries (Kitāb al-mafāḥiṣ) presents the science of letters as a disciplined inquiry into being, grounded in the Qurʾān and in Ibn ʿArabī's metaphysics. It moves through four “sheets”: the letter as number, the letter as written form, the letter as spoken sound, and the letter in itself.",
          "That distinction did not protect him at first. He wrote a defence of his life and views, and modern historians, above all Matthew Melvin-Koushki, have used it to show how dangerous a respected science could become once it was tied to political violence.",
        ],
      },
      {
        heading: "Why it matters for Central Asia",
        paragraphs: [
          "Timurid Herat and Samarkand were capitals of this intellectual culture. A generation later, Navoi and Jami lived in the same city, wrote chronograms whose letters added up to dates, and argued about the limits of the occult sciences. The Science of Letters section of Sufi Atlas opens this world through five foundation pages and the Atlas's complete English translation of Ibn Turka's book, which will be published chapter by chapter.",
        ],
      },
    ],
    related: [
      { label: "The Science of Letters", href: "/sciences/letters" },
      { label: "From al-Būnī to Timurid Herat", href: "/sciences/letters/from-buni-to-herat" },
    ],
    sources: [
      "Ṣāʾin al-Dīn Ibn Turka, Kitāb al-mafāḥiṣ, ed. Dār al-Manāhil (2024); Sufi Atlas English research translation (2026).",
      "Matthew Melvin-Koushki, The Quest for a Universal Science (Yale PhD, 2012).",
      "Shahzad Bashir, Fazlallah Astarabadi and the Hurufis (Oneworld, 2005).",
    ],
  },
  {
    slug: "navoi-nasaim",
    title: "A Turkic library of saints: Navoi's Nasāʾim al-maḥabba",
    dek: "How the great poet of Herat carried Jami's lives of the Sufis into Chagatai Turkic, and what an English edition can offer.",
    date: "2026-11-28",
    category: "Masters",
    readingMinutes: 5,
    published: true,
    body: [
      {
        paragraphs: [
          "In the 1490s, Alisher Navoi, the poet and statesman of Timurid Herat, completed Nasāʾim al-maḥabba, “Breezes of Love”. It is a Chagatai Turkic reworking of his friend ʿAbd al-Raḥmān Jāmī's Persian Nafaḥāt al-uns, the most widely read collection of Sufi biographies in the eastern Islamic world.",
          "Navoi did more than translate. He reshaped entries and added masters whom a Turkic-speaking reader would expect to meet, among them the shaykhs of the Turkic Sufi tradition associated with Ahmad Yasawi. The result is the great saints' encyclopedia of the Turkic world.",
        ],
      },
      {
        heading: "The English edition",
        paragraphs: [
          "Sufi Atlas has completed a provisional English translation of the preface, all 770 numbered lives and Navoi's closing prayer. It was made from a modern Uzbek reading edition and compared with Jami's Persian where possible; manuscript collation in Chagatai is still to come. The first volume, lives 1 to 400, has had an independent review and is being prepared for publication.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "For the Atlas, Nasāʾim is more than a book. Every life names teachers, students and places. Gathered together, these become the backbone of the Masters pages, the lineage map and the sacred geography, each link traceable to an entry in Navoi's text.",
        ],
      },
    ],
    related: [
      { label: "Masters of the path", href: "/masters" },
      { label: "Jami", href: "/masters/abd-al-rahman-jami" },
    ],
    sources: [
      "Alisher Navoiy, Nasoyim ul-muhabbat, modern Uzbek reading edition; Sufi Atlas English research translation (2026).",
      "ʿAbd al-Raḥmān Jāmī, Nafaḥāt al-uns.",
    ],
  },
];

export const publishedArticles = journalArticles
  .filter((article) => article.published)
  .sort((a, b) => b.date.localeCompare(a.date));
