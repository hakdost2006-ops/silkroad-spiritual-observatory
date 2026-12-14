// Turaniya lessons. Each lesson follows the seven-part template:
// opening question, passage, reading, evidence, today, check, go further.

export type LessonStatus = "editor-review" | "editor-reviewed";

export type CheckQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type Lesson = {
  course: "orientation" | "letters" | "hoja" | "foundation";
  slug: string;
  number: number;
  title: string;
  question: string;
  minutes: number;
  status: LessonStatus;
  passage: { text: string[]; source: string; note?: string };
  reading: { heading: string; paragraphs: string[] }[];
  terms?: { term: string; arabic?: string; meaning: string }[];
  evidence: { kind: string; text: string };
  today: string;
  checks: CheckQuestion[];
  further: { label: string; to: string }[];
};

export const courses = {
  orientation: {
    title: "Orientation: The Way In",
    short: "Orientation",
    description:
      "Four short lessons that open the school: what Sufism is, where it lived in Central Asia, how to read its sources, and how to study them with courtesy.",
  },
  foundation: {
    title: "What Sufism Is: The Central Asian Way",
    short: "What Sufism Is",
    description:
      "Course 2, the foundation of the school: what Sufism is, read through the words of Central Asian masters, and how it lived in this region from the conversion of the Turks to today.",
  },
  hoja: {
    title: "The Hoja's Mirror",
    short: "The Hoja's Mirror",
    description:
      "A free companion course: six tales of Nasreddin Hoja and Afandi, read beside the teachings of the masters. The true masters always had a sense of humour.",
  },
  letters: {
    title: "The Twenty-Eight Letters",
    short: "The Arabic Letters",
    description:
      "The foundation course of Door C: the sounds, shapes and numbers of the Arabic alphabet, the letters that open Qurʾanic chapters, and the history of the lettrists.",
  },
} as const;

export const lessons: Lesson[] = [
  {
    course: "orientation",
    slug: "what-sufism-is",
    number: 1,
    title: "What Sufism is, and is not",
    question: "Where does the Sufi path stand inside Islam, and what does it ask of a person?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "One day, while we were sitting with the Messenger of God, a man appeared with very white clothes and very black hair. No sign of travel was on him, and none of us knew him. He sat before the Prophet, knee to knee, and asked him about submission (islām), then about faith (īmān).",
        "Then he said: “Tell me about excellence (iḥsān).” The Prophet answered: “That you worship God as though you see Him; and though you do not see Him, He sees you.”",
        "When the man had gone, the Prophet said: “That was Gabriel. He came to teach you your religion.”",
      ],
      source:
        "The hadith of Gabriel, related by ʿUmar ibn al-Khaṭṭāb in Ṣaḥīḥ Muslim, Book of Faith. Abridged; translation by the Sufi Atlas editors.",
      note:
        "Sufi writers often point to this report as the root of their discipline: Islam is practice, faith is belief, and iḥsān is the quality of attention with which both are lived.",
    },
    reading: [
      {
        heading: "A dimension of Islam, not a separate religion",
        paragraphs: [
          "The Arabic word for Sufism is taṣawwuf. Its origin is debated: the most common explanation links it to ṣūf, the wool worn by early ascetics. The early masters preferred to define it by what it does rather than where the word came from. A famous definition attributed to Junayd of Baghdad says Sufism is “that the Real makes you die to yourself and live in Him”.",
          "For the masters studied in Turaniya, the path was never outside the Law. Muhammad Parsa, whose book is the foundation of this school, gives a whole section to the principle that no inward meaning may contradict the outward Law. Prayer, fasting and ethical conduct are the ground; the path asks how they are done, with what presence, and what they make of a person.",
          "The Qurʾān names the aim in one verse: “He has succeeded who purifies it (the self), and he has failed who buries it” (91:9–10). Purifying the self, refining character and remembering God are the three threads that run through every Central Asian Sufi text you will read here.",
        ],
      },
      {
        heading: "Orders, teachers and chains",
        paragraphs: [
          "From the twelfth century onward, Sufism was carried by orders (ṭarīqa, plural ṭuruq, literally “ways”). An order is a teaching household: a master (shaykh, or in Persian pīr), disciples (murīd), a method of remembrance, and a chain of transmission (silsila) that links each teacher back through earlier masters to the Prophet.",
          "A disciple entered an order by a pledge (bayʿa) to a living master. The master watched the disciple's states, gave or withheld instruction, and could authorise him to teach. Parsa records his own authorization in his book; the chain mattered because the path was understood as something passed from person to person, not only learned from pages.",
        ],
      },
      {
        heading: "Why Turaniya teaches texts, not initiation",
        paragraphs: [
          "Turaniya is a school of history and texts. It reads what the masters wrote and what was written about them, and it explains their terms and their world. Its courses do not give a pledge, a chain or spiritual authorization, and no page can replace a living teacher. That is why the school has a further door: students who complete the Studies level may ask to continue in personal study with its teacher, privately.",
          "Within that limit, the school offers practice too: verses of the Qurʾān and supplications of the Prophet, given with their sources, and the school's own daily vird, given in full as an optional practice for anyone who wants to deepen their devotion before meeting the Sheikh. Practices of other orders are described as the sources describe them.",
        ],
      },
      {
        heading: "What Sufism is not",
        paragraphs: [
          "It is not one voice. Central Asian Sufism includes the silent remembrance of the Naqshbandis and the spoken remembrance of the Yasawis, sober masters and ecstatic ones, jurists and poets. Later lessons will set them side by side rather than reduce them to one type.",
          "It is not only poetry. The poems of Rumi, Yassavi and Navoi are its best-known face, but behind them stand manuals of conduct, letters, biographies and long works of theology such as Parsa's.",
          "It was never free of criticism. Some scholars attacked Sufi practices in every century, and Sufis criticised one another. Knowing the debate is part of knowing the tradition.",
        ],
      },
    ],
    terms: [
      { term: "taṣawwuf", arabic: "تصوّف", meaning: "Sufism; the inward discipline of Islam" },
      { term: "iḥsān", arabic: "إحسان", meaning: "excellence: worshipping God as though seeing Him" },
      { term: "ṭarīqa", arabic: "طريقة", meaning: "a way; a Sufi order" },
      { term: "silsila", arabic: "سلسلة", meaning: "chain of transmission from master to master" },
      { term: "bayʿa", arabic: "بيعة", meaning: "pledge of a disciple to a master" },
      { term: "dhikr", arabic: "ذكر", meaning: "remembrance of God, silent or aloud" },
    ],
    evidence: {
      kind: "Textual tradition",
      text: "The hadith of Gabriel is one of the best-attested reports in the Sunni collections. The definition attributed to Junayd reaches us through later Sufi handbooks; it is reliable as tradition, not as a recorded sentence. The origin of the word taṣawwuf is still debated.",
    },
    today:
      "Iḥsān describes something many people now look for under other names: doing ordinary things with full attention, and living as though one is seen. The Sufi answer is that this attention is not a technique but a relationship, and that it is learned through conduct before it is felt.",
    checks: [
      {
        prompt: "In the hadith of Gabriel, what is iḥsān?",
        options: [
          "Giving charity in secret",
          "Worshipping God as though you see Him, knowing that He sees you",
          "Memorising the whole Qurʾān",
          "Leaving the world for a life of retreat",
        ],
        answer: 1,
        explanation:
          "The Prophet defines iḥsān as worshipping God as though you see Him; and though you do not see Him, He sees you.",
      },
      {
        prompt: "What is a silsila?",
        options: [
          "A collection of Sufi poems",
          "A building where Sufis gather",
          "A chain of transmission linking teachers back to the Prophet",
          "A form of silent remembrance",
        ],
        answer: 2,
        explanation: "The silsila is the chain of masters through which an order's teaching is passed on.",
      },
      {
        prompt: "Which principle does Parsa give a whole section to?",
        options: [
          "That poetry is higher than law",
          "That no inward meaning may contradict the outward Law",
          "That disciples need no teacher",
          "That the Sufi orders began with Rumi",
        ],
        answer: 1,
        explanation:
          "Parsa insists that inward meaning and outward Law never contradict; this principle runs through Module 2 of his course.",
      },
      {
        prompt: "What does Turaniya offer, and what does it not offer?",
        options: [
          "It gives initiation into a Naqshbandi chain",
          "It teaches the masters' texts and history, and gives Qurʾanic and prophetic recitations, but no initiation or authorization",
          "It teaches every order's private practices as exercises",
          "It replaces the need for a living teacher",
        ],
        answer: 1,
        explanation:
          "Turaniya is a school of texts and history. It offers recitations from the Qurʾān and hadith, but no pledge, chain or authorization.",
      },
    ],
    further: [
      { label: "The Sufi orders of Central Asia", to: "/orders" },
      { label: "About Turaniya", to: "/academy" },
    ],
  },
  {
    course: "orientation",
    slug: "map-of-central-asian-sufism",
    number: 2,
    title: "A map of Central Asian Sufism",
    question: "Which schools grew between Khurasan and the steppe, and how are they connected?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "The teacher of unveiling knows the sciences of streams as he knows the science of seas.",
      ],
      source:
        "Yusuf al-Hamadani, quoted by Muhammad Parsa, The Decisive Discourse (Faṣl al-khiṭāb), printed page 7, unit P007-R10A. Sufi Atlas research translation.",
      note:
        "Hamadani is the right place to begin: two of the great Central Asian lines, the Khwajagan and the Turkic shaykhs of Yassavi (later the Yassaviya), trace themselves to him.",
    },
    reading: [
      {
        heading: "The land: Turan and Khurasan",
        paragraphs: [
          "Persian writers called the lands beyond the Oxus river (the Amu Darya) Turan, and the lands to its south and west Khurasan. Between them lay the great oasis cities: Bukhara and Samarkand in Transoxiana, Merv and Herat in Khurasan, Urgench (old Gurganj) in Khwarazm on the lower Oxus, and, on the edge of the steppe, the town of Yasi, now Turkistan in Kazakhstan.",
          "These were cities of trade, learning and law. The Sufis of the region were rarely hermits in the desert; they lived among merchants, craftsmen and scholars, and many were scholars themselves.",
        ],
      },
      {
        heading: "One teacher, two lines",
        paragraphs: [
          "Yusuf al-Hamadani (d. 1140) taught in Merv and Bukhara. Two of his disciples founded traditions that shaped the whole region.",
          "ʿAbd al-Khaliq Ghijduvani (twelfth century; his death date is disputed) began the line called the Khwajagan, “the Masters”. He is remembered for silent remembrance of the heart and for short principles of attention such as “awareness in the breath” and “watching one's step”.",
          "Ahmad Yassavi (traditionally d. 1166) took the path to the Turkic peoples of the steppe. His wisdom poems, the Hikmets, are in Turkic, and his order became known for remembrance aloud. Timur later built the great shrine over his tomb in Turkistan.",
        ],
      },
      {
        heading: "Khwarazm: the Kubrawiyya",
        paragraphs: [
          "Najm al-Din Kubra (d. 1221) taught in Khwarazm and died when the Mongols took Gurganj. His school, the Kubrawiyya, is known for its writing on visionary experience, the colours of light seen on the path, and its short manuals of conduct such as The Ten Principles. Its later masters spread west to Iran and east to India and China.",
        ],
      },
      {
        heading: "Bukhara: the Naqshbandiyya",
        paragraphs: [
          "Baha al-Din Naqshband (1318–1389), buried near Bukhara, gave his name to the Khwajagan line, which became the Naqshbandiyya. His disciple Muhammad Parsa (d. 1420) wrote The Decisive Discourse, the compendium at the centre of this school. In the next century Khwaja ʿUbaydullah Ahrar of Samarkand made the order a force in Timurid public life.",
          "In Herat the poet Jami and the statesman-poet ʿAlishir Navoi (1441–1501) belonged to this world. Navoi's Breezes of Love (Nasāʾim al-maḥabba) preserves hundreds of lives of the masters in Turkic.",
        ],
      },
      {
        heading: "How to hold the map",
        paragraphs: [
          "Think of three families with shared roots: the Khwajagan–Naqshbandiyya of Bukhara and Samarkand, the Yassaviya of the Turkic steppe, and the Kubrawiyya of Khwarazm. Their members read one another, sometimes belonged to more than one order, and argued about method. Later lessons follow each family through its own texts.",
        ],
      },
    ],
    terms: [
      { term: "Khwajagan", meaning: "“the Masters”: the line from Ghijduvani to Naqshband" },
      { term: "Naqshbandiyya", meaning: "the order named after Baha al-Din Naqshband" },
      { term: "Yassaviya", meaning: "the order of Ahmad Yassavi" },
      { term: "Kubrawiyya", meaning: "the order of Najm al-Din Kubra" },
      { term: "Hikmet", meaning: "a wisdom poem in Turkic, the form associated with Yassavi" },
    ],
    evidence: {
      kind: "Historical record and hagiographical memory",
      text: "The deaths of Hamadani, Kubra, Naqshband and Parsa are securely dated. Ghijduvani's dates are disputed, and Yassavi's death in 1166 is traditional. Many links between masters are reported first in later biographies, so the Atlas marks them by evidence kind on its lineage pages.",
    },
    today:
      "For people from Uzbekistan, Tajikistan, Kazakhstan and Turkmenistan, these names are street names, shrines and family memory. The map lets them see those memories as one connected history, and lets everyone else see Central Asia as a centre, not a margin, of Islamic thought.",
    checks: [
      {
        prompt: "Which teacher do both the Khwajagan and the Yassaviya trace back to?",
        options: ["Najm al-Din Kubra", "Yusuf al-Hamadani", "Baha al-Din Naqshband", "ʿAlishir Navoi"],
        answer: 1,
        explanation: "Ghijduvani and Yassavi are both remembered as disciples of Yusuf al-Hamadani.",
      },
      {
        prompt: "Which order is most associated with remembrance aloud and Turkic wisdom poems?",
        options: ["Naqshbandiyya", "Kubrawiyya", "Yassaviya", "Khwajagan"],
        answer: 2,
        explanation: "Ahmad Yassavi's Hikmets are Turkic poems, and his order is known for vocal remembrance.",
      },
      {
        prompt: "Where did Najm al-Din Kubra teach and die?",
        options: ["Herat", "Khwarazm, at Gurganj", "Turkistan", "Bukhara"],
        answer: 1,
        explanation: "Kubra taught in Khwarazm and died in 1221 when the Mongols took Gurganj.",
      },
      {
        prompt: "Who wrote The Decisive Discourse?",
        options: ["Muhammad Parsa", "Ahmad Yassavi", "Jami", "Yusuf al-Hamadani"],
        answer: 0,
        explanation: "Muhammad Parsa of Bukhara, a disciple of Baha al-Din Naqshband, wrote Faṣl al-khiṭāb.",
      },
    ],
    further: [
      { label: "The map", to: "/map" },
      { label: "Lineages", to: "/lineages" },
      { label: "Timeline", to: "/timeline" },
      { label: "Masters", to: "/masters" },
    ],
  },
  {
    course: "orientation",
    slug: "how-to-read-a-source",
    number: 3,
    title: "How to read a source",
    question: "What exactly are you reading when you read a Sufi text on this site?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "Each rank among the people of religion has its own understanding.",
      ],
      source:
        "Muhammad Parsa, The Decisive Discourse, printed page 14, unit P014-R17H3. Sufi Atlas research translation.",
      note:
        "Parsa is speaking of spiritual ranks, but the sentence fits a reader's task too: every source has its own level, and must be read at that level.",
    },
    reading: [
      {
        heading: "From manuscript to screen",
        paragraphs: [
          "Most of the texts in Turaniya began as manuscripts, copied by hand, often centuries after the author died. Copyists made mistakes, added notes and sometimes changed words. In the nineteenth and twentieth centuries many were printed, first as lithographs that reproduced handwriting, then in typeset editions.",
          "An English lesson therefore stands at the end of a chain: author, manuscripts, a printed edition, a translation, and finally an explanation. Each lesson tells you which edition it is translated from and gives page numbers, so that any reader with the original can check it.",
        ],
      },
      {
        heading: "What an AI-assisted research translation is",
        paragraphs: [
          "The Atlas translations were drafted with AI from a named source edition and checked by the editor for sense and consistency. They are readable and useful, but most have not yet been independently reviewed by a specialist in the source language. Every page says which stage it has reached: AI-assisted research translation, independently reviewed, or specialist reviewed.",
          "Where the translators could not read a word or heading securely, the text says so with a marked open question rather than guessing. You will meet these marks in the Parsa course. Treat them as honest signs of work in progress.",
        ],
      },
      {
        heading: "Four kinds of evidence",
        paragraphs: [
          "The Atlas labels claims by the kind of evidence behind them. A historical record is supported by contemporary documents, inscriptions or securely dated sources. A textual tradition is grounded in a named manuscript, print witness or received corpus. Hagiographical memory is preserved by later communities as sacred history and is reported as such. Living reception is present-day devotion, heritage or community self-understanding.",
          "None of these is worthless. A miracle story may tell us little about what happened in 1150 and a great deal about what a community valued in 1500. The skill is to know which question each kind of evidence can answer.",
        ],
      },
      {
        heading: "Reading dates",
        paragraphs: [
          "Sources give dates in the Islamic lunar calendar, counted from the Hijra of 622 CE. A lunar year is about eleven days shorter than a solar one, so a quick conversion is: Common Era year ≈ Hijri year − (Hijri year ÷ 33) + 622.",
          "Example: Baha al-Din Naqshband died in 791 AH. 791 − 24 + 622 = 1389 CE. Because a Hijri year straddles two Common Era years, the result can be off by one; the Atlas gives the exact year where it is known.",
        ],
      },
      {
        heading: "Names and honorifics",
        paragraphs: [
          "Sources rarely give a name once. Parsa may call a master by his title, his town and his father's name in one line, then by a single nickname later. Formulas such as “may God sanctify his secret” or “may God have mercy upon him” follow names; the lessons keep them in quoted passages and leave them out of explanations for readability.",
        ],
      },
    ],
    terms: [
      { term: "manuscript", meaning: "a handwritten copy of a text" },
      { term: "lithograph", meaning: "an early printed book that reproduces handwriting" },
      { term: "edition", meaning: "a printed text established from one or more manuscripts" },
      { term: "AH", meaning: "anno Hegirae: a year of the Islamic lunar calendar" },
    ],
    evidence: {
      kind: "Method",
      text: "This lesson describes the Atlas's own method, set out in full on the About page. The date formula is an approximation; exact conversions need the month and day.",
    },
    today:
      "Knowing what kind of source you are reading is the core skill of reading anything online. The habits this lesson teaches, asking who wrote it, when, from what, and how sure we are, apply as well to a news report as to a medieval biography.",
    checks: [
      {
        prompt: "A story preserved by later communities as sacred history is labelled as…",
        options: ["Historical record", "Textual tradition", "Hagiographical memory", "Living reception"],
        answer: 2,
        explanation: "Hagiographical memory is sacred history preserved by later communities and reported as such.",
      },
      {
        prompt: "Roughly which Common Era year is 791 AH?",
        options: ["1171", "1289", "1389", "1413"],
        answer: 2,
        explanation: "791 − 24 + 622 = 1389. Baha al-Din Naqshband died in 791 AH, 1389 CE.",
      },
      {
        prompt: "What does “AI-assisted research translation” mean on this site?",
        options: [
          "A translation made by AI with no human checking",
          "A draft made with AI from a named edition and checked by the editor, not yet independently reviewed",
          "A translation reviewed by a specialist scholar",
          "A summary rather than a translation",
        ],
        answer: 1,
        explanation:
          "It is drafted with AI from a named source edition and checked by the editor, but not yet independently reviewed.",
      },
      {
        prompt: "Why does a lesson give page and unit numbers?",
        options: [
          "To make the page longer",
          "So that any reader with the original can check the translation",
          "Because the manuscripts have no titles",
          "To mark which pages are free",
        ],
        answer: 1,
        explanation: "Page and unit references let readers check every passage against the source edition.",
      },
    ],
    further: [
      { label: "About the Atlas: method and AI", to: "/about" },
      { label: "Translations", to: "/translations" },
    ],
  },
  {
    course: "orientation",
    slug: "courtesy-of-study",
    number: 4,
    title: "The courtesy of study",
    question: "How should one study sacred texts and the people who wrote them?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "Knowledge of the Real, and of the attributes and acts of the Presence of Lordship, is knowledge of God, and is sought for its own sake; all other sciences are sought for its sake. It is no less than weaving. A person may study every science on earth and learn every craft; yet without having toiled at weaving, he has no right to object to the weaver. Even if he has toiled at weaving, he has no right to reject someone more accomplished, who has labored more in that craft. He should instead attribute whatever he finds objectionable to the inadequacy of his own understanding, until it becomes clear to him.",
      ],
      source:
        "al-Ghazali, quoted by Muhammad Parsa, The Decisive Discourse, printed page 7, unit P007-R10B. Sufi Atlas research translation; honorific formulas shortened.",
    },
    reading: [
      {
        heading: "Adab: the form of respect",
        paragraphs: [
          "The Arabic word adab means courtesy, right conduct, and also literature and learning. In Sufi writing it is everywhere. There is an adab of the disciple toward the master, of the guest toward the host, and of the reader toward the book. Just before the passage above, Parsa quotes Yusuf al-Hamadani: “Whoever abandons courtesy upon the carpet is expelled and sent back to the door.”",
          "The image is a royal audience. One may be admitted to the carpet before the king, but bad manners send one back to the gate. For the masters, knowledge was such an audience, and the reader's manners decided how far in he was allowed.",
        ],
      },
      {
        heading: "The weaver's argument",
        paragraphs: [
          "Al-Ghazali's argument is practical. Every craft has its experts. Someone who has never woven cloth has no standing to tell a weaver his work is wrong; and even a weaver should be slow to correct a better one. Knowledge of God is a craft in this sense, learned by labour.",
          "His rule is not “never question”. It is “suspend judgement until it becomes clear”. When something in a master's words seems wrong, first ask whether you have understood it. Often the next page, or a later lesson, explains it.",
        ],
      },
      {
        heading: "Courtesy and honest history together",
        paragraphs: [
          "Turaniya asks for two things at once. The first is courtesy: reading the masters patiently, on their terms, without mockery. The second is honesty: saying where a date is uncertain, where a story is legend, and where the masters themselves disagreed or held views few would hold today.",
          "These do not conflict. Parsa himself reports the masters' disagreements, records criticism of Hallaj alongside praise, and marks the limits of what he knows. Studying him well means doing the same.",
        ],
      },
      {
        heading: "The Academy's boundaries",
        paragraphs: [
          "Turaniya teaches texts and history. Its courses give no initiation or authorization, and no medical, psychological or legal rulings. Recitations from the Qurʾān and the prophetic supplications are offered with their sources. The school's own vird is given in full as an optional daily practice; practices of other orders are described, not taught. The letter sciences are studied as a historical tradition; the making of talismans and squares is never taught.",
          "These limits are a form of adab too: the pages do not pretend to give what only a living teacher can give. That is why the school's last gate leads, for those who ask and are ready, to personal study rather than to another course.",
        ],
      },
    ],
    terms: [
      { term: "adab", arabic: "أدب", meaning: "courtesy, right conduct; also learning and literature" },
      { term: "al-Ḥaqq", arabic: "الحق", meaning: "“the Real”: a name of God common in Sufi writing" },
    ],
    evidence: {
      kind: "Textual tradition",
      text: "Both sayings are quoted by Parsa from earlier masters. The words attributed to al-Ghazali and Hamadani have not yet been traced to their original works by the Atlas; they are reliable as Parsa's quotations.",
    },
    today:
      "Online, the first reaction to a difficult idea is often to correct it. The weaver's rule offers another habit: assume first that you may have misunderstood, look for the context, and only then judge. It is a discipline for reading scripture, history, and one another.",
    checks: [
      {
        prompt: "In al-Ghazali's image, knowledge of God is compared to…",
        options: ["Farming", "Weaving", "Building", "Trade"],
        answer: 1,
        explanation: "He compares it to weaving: only those who have toiled at the craft can judge it.",
      },
      {
        prompt: "What should a reader do with something in a master's words that seems objectionable?",
        options: [
          "Reject it at once",
          "Ignore the rest of the book",
          "Attribute it to the limits of their own understanding until it becomes clear",
          "Rewrite it to fit modern views",
        ],
        answer: 2,
        explanation: "The rule is to suspend judgement and look first to one's own understanding.",
      },
      {
        prompt: "What happens, in Hamadani's image, to the one who abandons courtesy on the carpet?",
        options: [
          "He is given a robe of honour",
          "He is expelled and sent back to the door",
          "He is made a teacher",
          "He must begin a retreat",
        ],
        answer: 1,
        explanation: "“Whoever abandons courtesy upon the carpet is expelled and sent back to the door.”",
      },
      {
        prompt: "Which of these does Turaniya teach?",
        options: [
          "How to make protective squares",
          "Initiation into an order",
          "The masters' texts and history, with Qurʾanic and prophetic recitations",
          "Rulings on religious law",
        ],
        answer: 2,
        explanation: "Turaniya teaches texts and history, and offers recitations from the Qurʾān and hadith with their sources.",
      },
    ],
    further: [
      { label: "Journal: Muhammad Parsa and The Decisive Discourse", to: "/journal/parsa-decisive-discourse" },
      { label: "Choose your door", to: "/academy#doors" },
    ],
  },
];

export function lessonsFor(course: Lesson["course"]) {
  return lessons.filter((lesson) => lesson.course === course).sort((a, b) => a.number - b.number);
}
