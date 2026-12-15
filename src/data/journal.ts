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
    slug: "why-the-sufi-atlas",
    title: "The treasure of Central Asia: why we are building the Sufi Atlas",
    dek: "Three of the great Sufi orders were born between the Amu Darya and the Syr Darya. Their texts are still mostly locked in Persian, Arabic and Chagatai. This is why we are opening them, and how we will trace the masters from Hamadani to today.",
    date: "2026-12-09",
    category: "Today",
    readingMinutes: 9,
    published: true,
    body: [
      {
        paragraphs: [
          "Draw a line from Khwarazm on the Aral Sea down through Bukhara and Samarkand to Herat, and another east along the Syr Darya to Turkestan. Inside that country, over about four centuries, three of the great Sufi orders of the Muslim world took shape: the Yassaviya, the Kubrawiyya and the Naqshbandiyya. From there they travelled to Anatolia and the Balkans, to Kashmir and Mughal India, to the Caucasus, the Volga and China, and in our own century to Europe and America.",
          "Most people who meet Sufism today meet it through Rumi, through Persian poetry in translation, or through modern teachers in the West. Far fewer know that a great deal of what they are practising was shaped in a handful of towns along the Silk Road. Fewer still can read what the masters of those towns actually said, because almost none of it has been translated.",
          "The Sufi Atlas exists to change that.",
        ],
      },
      {
        heading: "What the treasure is",
        paragraphs: [
          "It is not gold, and it is not only the famous mausoleums of Turkestan, Bukhara and Samarkand. It is a body of knowledge about the human being, tested over eight centuries, and it has at least four parts.",
          "The first is a discipline of attention. The masters of Bukhara, the Khwajagan, summed up their way in a few Persian phrases: hush dar dam, awareness in every breath; nazar bar qadam, keeping the eye on the step; safar dar watan, travelling inward while staying at home; khalwat dar anjuman, solitude in the crowd. In an age built to scatter our attention, these are not antique sayings. They are a practical answer to the most modern of problems.",
          "The second is a way of living in the world rather than escaping it. Baha al-Din Naqshband is remembered for the saying, “the hand at work, the heart with the Friend.” His followers were craftsmen, merchants, scholars and statesmen. They did not ask their students to leave the bazaar; they taught them to keep the heart awake inside it.",
          "The third is a living Turkic voice. Ahmad Yassavi's wisdom poems were sung on the steppe in a language the people spoke, and Alisher Navoi later wrote a whole book of saints in Chagatai Turkic so that his own people could read the lives of the friends of God. The spiritual literature of the Turkic world begins here.",
          "The fourth is a meeting of science and spirit. The Samarkand of Ulugbek's observatory was also the city of Khwaja Ahrar. Ibn Turka, writing in the same years, treated the science of letters as a serious inquiry into language, breath and being. Central Asian Sufism grew up beside mathematics, astronomy and medicine, not against them.",
        ],
      },
      {
        heading: "The masters, across time",
        paragraphs: [
          "We will follow these masters one by one in the weeks ahead. Here is the outline of the road.",
          "It begins with Khwaja Yusuf Hamadani, who died at Marv in 1140. Both of the great lines remember him as their teacher. From him came Abd al-Khaliq Ghijduvani, who taught the silent remembrance of the heart and set down the first principles of the Khwajagan, and Ahmad Yassavi of Turkestan, whose Turkic followers carried the path across the steppe. Later tradition remembers Hajji Bektash, the patron saint of Anatolia's Bektashis, as one of Yassavi's spiritual heirs.",
          "In Khwarazm, Najm al-Din Kubra wrote one of the most original books in all of Sufism, a record of the lights and colours the seeker meets on the inner road. Tradition says he died defending Urgench against the Mongols in 1221. His school did not die with him: through Ali Hamadani it reached Kashmir in the fourteenth century.",
          "In the villages around Bukhara the Khwajagan handed the path from master to master until Baha al-Din Naqshband, who died in 1389 and whose name the Naqshbandi order still carries. His disciple Muhammad Parsa gathered his words and wrote the great compendium we are now translating. In the next century Khwaja Ubaydullah Ahrar made Samarkand the centre of the order and counselled the Timurid princes, while in Herat the poet Jami and his friend Alisher Navoi wrote the order's spirituality into Persian and Turkic literature. Babur, the founder of the Mughal empire, put one of Ahrar's treatises into Turkic verse.",
          "From India the road turned back west. Ahmad Sirhindi, who died in 1624, renewed the Naqshbandi way in Mughal India, and two centuries later Khalid al-Baghdadi carried that renewal to the Ottoman lands, Kurdistan and the Caucasus, where Naqshbandi murids stood with Imam Shamil. In Istanbul, the Uzbek lodge at Uskudar sheltered pilgrims and travellers from Bukhara for nearly two centuries.",
          "Then came the long silence. Under Soviet rule the lodges were closed, the shrines turned into museums or warehouses, and the remembrance went into homes and memory. It survived quietly, in families, in hidden gatherings and in women's rituals, until the 1990s, when the shrine of Naqshband near Bukhara was restored and pilgrims returned. Today the shrines of Central Asia are full again, and Naqshbandi teaching is alive from Tashkent and Istanbul to London and New York.",
        ],
      },
      {
        heading: "Why so little of it can be read",
        paragraphs: [
          "The sources exist. They sit in Persian, Arabic and Chagatai, in printed editions from Tehran and Tashkent, in lithographs from Delhi and Lucknow, and in manuscripts scattered from the Biruni Institute in Tashkent to London and Tehran. A seeker who reads only English, Russian or modern Uzbek can reach almost none of them.",
          "The Rashahat, the great history of the Naqshbandi masters, has one English translation, Muhtar Holland's of 2001, and no edition keyed page by page to the Persian. The Qudsiyya, the collection of Naqshband's own words, and the earliest life of Naqshband, written by his companion Salah ibn Mubarak, have never been fully translated into English as far as we know. The Soviet century cut a whole region off from its own library, and the rest of the world has hardly opened it.",
        ],
      },
      {
        heading: "What we are doing about it",
        paragraphs: [
          "The Sufi Atlas is a map, a library and a school. The map places the masters and their shrines. The Masters and Orders pages tell their stories with the evidence for each claim marked. The Atlas Library now holds nine works in English translation, most for the first time, from Hamadani's Rank of Life and Ghijduvani's Testament to the Rashahat and Navoi's Breezes of Love. Each has a catalogue entry and a sample, and the full texts are shared with students and researchers while they are being reviewed.",
          "Turaniya, the Atlas's academy, teaches these texts in English, Uzbek and Russian, and it gives the practices that the tradition has always given openly: a daily vird and the foundations of breath. What belongs to a living teacher stays with a living teacher.",
          "We are honest about method. Most of the translations are drafted with AI from named source editions and then checked by the editor, because there is not yet a budget for a team of specialists. Every page says how far its review has gone. We would rather open these texts carefully now than leave them closed for another generation.",
        ],
      },
      {
        heading: "Why now",
        paragraphs: [
          "Because the people of Central Asia are rediscovering their own spiritual inheritance after a century of rupture, and deserve to read it in their own languages. Because seekers everywhere are practising methods whose origins they have never been shown. And because the questions these masters answered, how to keep the heart awake in a busy life, how to work without being consumed, how to remember God in every breath, are the questions of our time.",
          "Each week from now on, this journal will take one master or one text and follow it from its own century to ours. We begin next week with Yusuf Hamadani and The Rank of Life.",
        ],
      },
    ],
    related: [
      { label: "The Atlas Library", href: "/editions" },
      { label: "Yusuf Hamadani", href: "/masters/yusuf-hamadani" },
      { label: "Baha al-Din Naqshband", href: "/masters/bahauddin-naqshband" },
      { label: "Najm al-Din Kubra", href: "/masters/najm-al-din-kubra" },
      { label: "Ahmad Yassavi", href: "/masters/ahmad-yasawi" },
      { label: "Turaniya: the Sufi Atlas Academy", href: "/academy" },
    ],
    sources: [
      "Fakhr al-Din Ali Safi, Rashahat ayn al-hayat, ed. Muiniyan (Tehran, 1977); Sufi Atlas research translation (2026).",
      "Muhammad Parsa, Qudsiyya, ed. Tahiri Iraqi (Tehran, 1975); Sufi Atlas research translation (2026).",
      "Salah ibn Mubarak al-Bukhari, Anis al-talibin (Istanbul reprint, 1994); Sufi Atlas research translation (2026).",
      "Yusuf Hamadani, Rutbat al-hayat, ed. Riyahi (Tehran, 1983); Sufi Atlas research translation (2026).",
      "Alisher Navoi, Nasaim al-mahabba; Sufi Atlas research translation (2026).",
    ],
  },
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
          "Navoi did more than translate. He reshaped entries and added masters whom a Turkic-speaking reader would expect to meet, among them the shaykhs of the Turkic Sufi tradition associated with Ahmad Yassavi. The result is the great saints' encyclopedia of the Turkic world.",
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
