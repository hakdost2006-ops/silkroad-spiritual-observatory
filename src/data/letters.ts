// Science of Letters (ʿilm al-ḥurūf): the public foundation layer.
// Advanced material (magic squares, talismans, invocations, letter-number operations
// for practical ends) is named here but deliberately not taught. See `heldBack`.

export type LetterLesson = {
  slug: string;
  number: number;
  title: string;
  summary: string;
  minutes: number;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; href?: string }[];
};

export type AbjadLetter = {
  letter: string;
  name: string;
  value: number;
  maghribi?: number;
};

// Eastern (mashriqī) abjad order and values. Maghribi values differ for six letters.
export const abjadLetters: AbjadLetter[] = [
  { letter: "ا", name: "alif", value: 1 },
  { letter: "ب", name: "bāʾ", value: 2 },
  { letter: "ج", name: "jīm", value: 3 },
  { letter: "د", name: "dāl", value: 4 },
  { letter: "ه", name: "hāʾ", value: 5 },
  { letter: "و", name: "wāw", value: 6 },
  { letter: "ز", name: "zāy", value: 7 },
  { letter: "ح", name: "ḥāʾ", value: 8 },
  { letter: "ط", name: "ṭāʾ", value: 9 },
  { letter: "ي", name: "yāʾ", value: 10 },
  { letter: "ك", name: "kāf", value: 20 },
  { letter: "ل", name: "lām", value: 30 },
  { letter: "م", name: "mīm", value: 40 },
  { letter: "ن", name: "nūn", value: 50 },
  { letter: "س", name: "sīn", value: 60, maghribi: 300 },
  { letter: "ع", name: "ʿayn", value: 70 },
  { letter: "ف", name: "fāʾ", value: 80 },
  { letter: "ص", name: "ṣād", value: 90, maghribi: 60 },
  { letter: "ق", name: "qāf", value: 100 },
  { letter: "ر", name: "rāʾ", value: 200 },
  { letter: "ش", name: "shīn", value: 300, maghribi: 1000 },
  { letter: "ت", name: "tāʾ", value: 400 },
  { letter: "ث", name: "thāʾ", value: 500 },
  { letter: "خ", name: "khāʾ", value: 600 },
  { letter: "ذ", name: "dhāl", value: 700 },
  { letter: "ض", name: "ḍād", value: 800, maghribi: 90 },
  { letter: "ظ", name: "ẓāʾ", value: 900, maghribi: 800 },
  { letter: "غ", name: "ghayn", value: 1000, maghribi: 900 },
];

// Variant forms counted as their base letter in the common reckoning.
export const abjadVariants: Record<string, string> = {
  "أ": "ا",
  "إ": "ا",
  "آ": "ا",
  "ٱ": "ا",
  "ة": "ه",
  "ى": "ي",
  "ئ": "ي",
  "ؤ": "و",
  "ک": "ك",
  "ی": "ي",
  "ۀ": "ه",
};

export const lettersOverview = {
  title: "The Science of Letters",
  arabic: "علم الحروف",
  intro:
    "For more than a thousand years, scholars in the Islamic world asked what the letters of the Arabic alphabet are: sounds, written shapes, numbers, or something more. This section introduces that inquiry as history and as a field of learning. It teaches the foundations openly. The operative side of the tradition is described, not taught.",
  editionNote:
    "These pages draw on the Atlas's own translations of Ibn Turka's Book of Inquiries and of works attributed to al-Būnī, and on modern scholarship, chiefly Matthew Melvin-Koushki. The translations are AI-assisted research drafts under editorial review.",
};

export const heldBack = {
  title: "What these pages hold back",
  body: [
    "The tradition itself never taught everything openly. Lettrist authors warned that their science required a teacher, a sound creed and a sound purpose, and many religious scholars opposed its practical use altogether.",
    "Sufi Atlas follows that caution. The foundation pages explain the alphabet, the abjad numbers, the history and the debate. They do not teach the construction of magic squares (wafq), talismans, invocations addressed to spirits, or any procedure presented as producing effects in the world.",
    "Those materials survive in the books the Atlas has translated, and they are part of history. In Turaniya's Advanced School they are studied as documents: who wrote them, for whom, what they claimed and how others answered them. They are not offered as instructions.",
  ],
};

export const letterLessons: LetterLesson[] = [
  {
    slug: "what-is-the-science-of-letters",
    number: 1,
    title: "What is the science of letters?",
    summary:
      "A definition, its neighbouring sciences, and why serious scholars both pursued and rejected it.",
    minutes: 10,
    sections: [
      {
        heading: "A science of the alphabet",
        paragraphs: [
          "ʿIlm al-ḥurūf, the science of letters, is the study of the Arabic letters as more than tools of writing. Its practitioners, often called lettrists, held that the twenty-eight letters correspond to realities in the cosmos, that each letter has a number, and that the Qurʾān, revealed in Arabic, makes the letters a privileged map of how God's speech becomes the world.",
          "The starting points are things anyone can check: the letters have names, an order, written shapes, places of articulation in the mouth, and numerical values. The science begins by describing these carefully. Its more ambitious claims build on them.",
        ],
      },
      {
        heading: "Its neighbours",
        paragraphs: [
          "Three neighbouring terms are often confused. Jafr usually names a divinatory science based on letter combinations, traditionally associated with ʿAlī and the Imam Jaʿfar al-Ṣādiq. Sīmiyāʾ names a science of letters and names directed at producing effects, close to what Europeans called natural magic. ʿIlm al-awfāq is the science of magic squares, grids whose rows, columns and diagonals give equal sums.",
          "Not every lettrist practised all of these. Some, like Ibn Turka in fifteenth-century Iran, treated the science of letters primarily as a way of thinking about being, knowledge and revelation.",
        ],
      },
      {
        heading: "Pursued and rejected",
        paragraphs: [
          "The science had powerful critics. The historian Ibn Khaldūn (d. 1406) discussed it in his Muqaddima and judged its practical claims unfounded and its methods suspect. Many jurists condemned talismanic practice outright.",
          "It also had serious defenders, especially in the Persianate world of the fourteenth and fifteenth centuries, where scholars presented lettrism as a universal science able to unite philosophy, mysticism and mathematics. Studying the science of letters historically means hearing both sides.",
        ],
      },
    ],
    sources: [
      { label: "Ibn Khaldūn, al-Muqaddima, the chapter on the science of letters (sīmiyāʾ)" },
      {
        label:
          "Matthew Melvin-Koushki, “Of Islamic Grammatology: Ibn Turka's Lettrist Metaphysics of Light”, al-ʿUṣūr al-Wusṭā 24 (2016)",
      },
    ],
  },
  {
    slug: "the-twenty-eight-letters",
    number: 2,
    title: "The twenty-eight letters",
    summary:
      "Names, the two orders of the alphabet, the isolated letters of the Qurʾān, and sun and moon letters.",
    minutes: 12,
    sections: [
      {
        heading: "Two orders",
        paragraphs: [
          "The Arabic alphabet has two traditional orders. The familiar teaching order (hijāʾī) groups letters by shape: bāʾ, tāʾ, thāʾ; jīm, ḥāʾ, khāʾ. The older abjad order follows the sequence of the ancient Semitic alphabet: alif, bāʾ, jīm, dāl, and so on. It is remembered through nonsense words: abjad, hawwaz, ḥuṭṭī, kalaman, saʿfaṣ, qarashat, thakhadh, ḍaẓagh.",
          "The abjad order matters because it carries the numbers. Its first nine letters count units, the next nine count tens, the next nine count hundreds, and the last letter, ghayn, stands for one thousand.",
        ],
      },
      {
        heading: "Twenty-eight, and the isolated letters",
        paragraphs: [
          "Lettrists linked the twenty-eight letters to the twenty-eight lunar mansions through which the moon passes in a month, and read significance into the ways the alphabet divides into groups.",
          "Fourteen distinct letters also appear in the isolated letters (al-ḥurūf al-muqaṭṭaʿa) that open twenty-nine chapters of the Qurʾān, such as alif lām mīm. Their meaning is debated; the commentators often say that God alone knows it. Lettrists made them a central object of reflection.",
        ],
      },
      {
        heading: "Sun and moon letters",
        paragraphs: [
          "Grammar adds another pair. Before fourteen “sun letters” the lām of the article al- assimilates (al-shams is pronounced ash-shams); before the fourteen “moon letters” it remains (al-qamar). This is a fact of pronunciation, but it gave the cosmological imagination another division of fourteen and fourteen.",
        ],
      },
    ],
    sources: [
      { label: "Any standard grammar of Classical Arabic, on the alphabet and the article" },
      { label: "Ibn Turka, The Book of Inquiries, Third Sheet: the spoken letter (Atlas translation)" },
    ],
  },
  {
    slug: "abjad-numbers",
    number: 3,
    title: "Abjad: letters as numbers",
    summary:
      "The numerical values of the letters, the Eastern and Western reckonings, and chronograms.",
    minutes: 12,
    sections: [
      {
        heading: "Before Indian numerals",
        paragraphs: [
          "Before the Indian numerals spread, Arabic letters were used to write numbers, much as Greek and Hebrew letters were. The habit never disappeared: astronomers labelled tables with abjad numbers, and poets used them for centuries after.",
          "The table on this page gives the Eastern (mashriqī) values used in Iran, Central Asia and the Ottoman world. North African (maghribī) reckoning differs for six letters: ṣād, ḍād, sīn, shīn, ẓāʾ and ghayn.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "The opening formula bismillāh al-raḥmān al-raḥīm totals 786 in the Eastern reckoning. Muslims in South Asia often write 786 at the head of a letter in place of the formula itself, so that the sacred words are not thrown away with the paper. Try it in the calculator below.",
        ],
      },
      {
        heading: "Chronograms",
        paragraphs: [
          "In Persian and Chagatai poetry, including the literary world of Navoi's Herat, a chronogram (taʾrīkh) is a phrase whose letters add up to the year of an event: a birth, a death, the completion of a building. Many tombstones and building inscriptions in Central Asia carry them. Reading a chronogram is a practical use of the abjad that any visitor to a Timurid monument can learn.",
        ],
      },
    ],
    sources: [
      { label: "Abjad table: standard Eastern and Maghribi values" },
    ],
  },
  {
    slug: "from-buni-to-herat",
    number: 4,
    title: "From al-Būnī to Timurid Herat",
    summary:
      "A short history: al-Būnī, the Ḥurūfīs, Ibn Turka, and why letters became dangerous in 1427.",
    minutes: 14,
    sections: [
      {
        heading: "Al-Būnī and the corpus under his name",
        paragraphs: [
          "Aḥmad al-Būnī (d. 1225 according to the usual date) was a Sufi of North African origin who taught in Egypt. Several works on letters and the divine names circulate under his name. Modern scholarship has shown that the most famous of them, Shams al-maʿārif al-kubrā, grew into its familiar form long after his death, so much of what is called “al-Būnī” is a later corpus. The Atlas has translated several of these works, including Laṭāʾif al-ishārāt and Manbaʿ uṣūl al-ḥikma.",
        ],
      },
      {
        heading: "The Ḥurūfīs",
        paragraphs: [
          "In the late fourteenth century, Faḍlallāh Astarābādī taught that the letters, and especially the thirty-two letters of Persian, are the key to God, the human face and the world. His movement, the Ḥurūfiyya, was religious and political at once. Faḍlallāh was executed in 1394 on the orders of Timur's son Mīrānshāh. His disciple, the poet ʿImād al-Dīn Nasīmī, was executed in Aleppo around 1417.",
        ],
      },
      {
        heading: "Ibn Turka and the crisis of 1427",
        paragraphs: [
          "Ṣāʾin al-Dīn Ibn Turka of Isfahan (d. 1432) was the most systematic lettrist philosopher of the Timurid age. He was not a Ḥurūfī; he presented the science of letters as a rigorous universal science rooted in the Qurʾān and in Ibn ʿArabī's metaphysics.",
          "In 1427 a man linked to the Ḥurūfīs stabbed the Timurid ruler Shāhrukh in the mosque at Herat. Shāhrukh survived, the Ḥurūfīs were persecuted, and scholars associated with letter speculation came under suspicion. Ibn Turka was among those investigated and wrote a defence of his life and views. The episode shows how a science of letters could become a matter of state security.",
        ],
      },
      {
        heading: "Why this belongs in a Central Asian atlas",
        paragraphs: [
          "Timurid Herat and Samarkand were among the great centres of this culture. Navoi and Jami lived in a world where chronograms, letter mysticism and debates about the occult sciences were part of educated life. The science of letters is therefore one of the intellectual landscapes of Central Asian Sufism, even where the Sufi orders themselves kept their distance from it.",
        ],
      },
    ],
    sources: [
      {
        label:
          "Matthew Melvin-Koushki, The Quest for a Universal Science: The Occult Philosophy of Ṣāʾin al-Dīn Turka Iṣfahānī (Yale PhD, 2012)",
      },
      { label: "Shahzad Bashir, Fazlallah Astarabadi and the Hurufis (Oneworld, 2005)" },
      {
        label:
          "Noah Gardiner and Jean-Charles Coulon, studies on the formation of the Būnian corpus",
      },
    ],
  },
  {
    slug: "adab-and-limits",
    number: 5,
    title: "Courtesy and limits",
    summary:
      "How the tradition guarded its own knowledge, and how Turaniya teaches the rest.",
    minutes: 8,
    sections: [
      {
        heading: "The tradition's own caution",
        paragraphs: [
          "Lettrist authors repeatedly insisted that their science belongs to those with sound faith, a teacher and a right intention, and that misuse harms the user. Whether or not one accepts their claims, the warning is part of the historical record and deserves to be reported honestly.",
          "Sufi teachers made a parallel point about all knowledge. Muhammad Parsa, whose Decisive Discourse opens Turaniya's foundation course, warns readers to attribute what they cannot understand to the limits of their own understanding rather than rushing to judge it.",
        ],
      },
      {
        heading: "How Turaniya teaches the rest",
        paragraphs: [
          "The foundations are open to everyone. Close reading of Ibn Turka's Book of Inquiries belongs to Turaniya's second tier. The full corpus, including the talismanic and divinatory literature, is studied in the Advanced School as historical documents, with the debates around them. No tier teaches procedures presented as producing effects in the world.",
        ],
      },
    ],
    sources: [
      { label: "Muhammad Parsa, Faṣl al-khiṭāb, contents table, printed p. 7 (Atlas translation)" },
    ],
  },
];

export function abjadValue(text: string, system: "mashriqi" | "maghribi" = "mashriqi") {
  const table = new Map(
    abjadLetters.map((entry) => [
      entry.letter,
      system === "maghribi" && entry.maghribi ? entry.maghribi : entry.value,
    ]),
  );
  let total = 0;
  const counted: { letter: string; value: number }[] = [];
  for (const raw of text) {
    const letter = abjadVariants[raw] ?? raw;
    const value = table.get(letter);
    if (value) {
      total += value;
      counted.push({ letter: raw, value });
    }
  }
  return { total, counted };
}
