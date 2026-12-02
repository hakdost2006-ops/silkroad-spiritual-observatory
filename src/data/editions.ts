// The Atlas's own English editions of primary texts.
export type AtlasEdition = {
  title: string;
  original: string;
  author: string;
  language: string;
  source: string;
  extent: string;
  status: string;
  use: string;
  href?: string;
};

export const atlasEditions: AtlasEdition[] = [
  {
    title: "Breezes of Love",
    original: "Nasāʾim al-maḥabba",
    author: "Alisher Navoi (1441–1501)",
    language: "Chagatai Turkic",
    source: "Modern Uzbek reading edition, compared with Jami's Persian Nafaḥāt al-uns",
    extent: "Preface, 770 lives and closing prayer, complete",
    status: "Volume I (lives 1–400) independently reviewed; preparing for publication",
    use: "The backbone of the Masters pages and the lineage map",
    href: "/journal/navoi-nasaim",
  },
  {
    title: "The Decisive Discourse",
    original: "Faṣl al-khiṭāb li-waṣl al-aḥbāb",
    author: "Khwaja Muhammad Parsa (d. 1420)",
    language: "Persian, with Arabic",
    source: "Printed edition, 528 pages",
    extent: "Complete draft of the printed text",
    status: "Pages 1–116 reviewed; the rest in review",
    use: "Foundation text of Turaniya, Course 1",
    href: "/journal/parsa-decisive-discourse",
  },
  {
    title: "The Book of Inquiries",
    original: "Kitāb al-mafāḥiṣ",
    author: "Ṣāʾin al-Dīn Ibn Turka (d. 1432)",
    language: "Arabic",
    source: "Dār al-Manāhil edition (2024)",
    extent: "Complete, in 34 chapters",
    status: "AI-assisted research translation, editor-revised",
    use: "Anchor of the Science of Letters",
    href: "/journal/ibn-turka-1427",
  },
  {
    title: "The Fragrances of Beauty",
    original: "Fawāʾiḥ al-jamāl wa-fawātiḥ al-jalāl",
    author: "Najm al-Din Kubra (d. 1221)",
    language: "Arabic",
    source: "Arabic edition, checked against a Persian translation",
    extent: "Complete first draft",
    status: "Awaiting independent review",
    use: "Kubrawiyya pages and a future Turaniya course",
  },
];
