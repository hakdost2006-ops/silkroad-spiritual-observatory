// Course 2 of Turaniya: "What Sufism Is: The Central Asian Way". Part I (lessons 1–6), December 2026.
// Primary passages: Sufi Atlas research translations (Hamadani, Rutbat al-hayat; Ghijduvani, Testament;
// Parsa, Qudsiyya) and R. A. Nicholson's translation of Hujwiri's Kashf al-mahjub (1911, public domain).
// Part II (lessons 7–12, Central Asia in history) follows once its sources are translated.
import type { Lesson } from "./turaniya-lessons";

const RUTBAT =
  "Khwaja Yusuf Hamadani, Rutbat al-hayat (The Rank of Life), ed. M. A. Riyahi (Tehran, 1983); Sufi Atlas research translation, draft (2026).";
const TESTAMENT =
  "Khwaja Abd al-Khaliq Ghijduvani, Wasiyyat-nama (The Testament), Majlis Library ms. 17920, Tehran; Sufi Atlas research translation, draft (2026).";
const QUDSIYYA =
  "Muhammad Parsa, Qudsiyya, ed. A. Tahiri Iraqi (Tehran, 1975); Sufi Atlas research translation, draft (2026).";
const HUJWIRI =
  "Ali b. Uthman al-Hujwiri, Kashf al-mahjub, trans. R. A. Nicholson (Leiden and London, 1911; public domain).";

export const foundationLessons: Lesson[] = [
  {
    course: "foundation",
    slug: "the-name-and-the-reality",
    number: 1,
    title: "The name and the reality",
    question: "What does the word Sufism mean, and where does the path stand inside Islam?",
    minutes: 20,
    status: "editor-review",
    passage: {
      text: [
        "Just as the house of the nurture and shining of Islam is the body, and the house of the nurture and shining of faith is the heart, so the house of the nurture and shining of excellence is the secret and the soul. The soul is the house of “as though you see Him”; the secret is the house of “know that He sees you.”",
      ],
      source: `${RUTBAT} Chapter 11, printed p. 56.`,
      note: "Hamadani, the teacher remembered by both great Central Asian lines, builds his whole treatise on three words of the Prophet: Islam, faith and excellence.",
    },
    reading: [
      {
        heading: "A name that came late",
        paragraphs: [
          "The Arabic word for Sufism is taṣawwuf, and a Sufi is a ṣūfī. The most likely root is ṣūf, wool: the rough woollen cloak worn by early renunciants as a sign of poverty. Sufis themselves offered other roots: ṣafāʾ, purity; the ahl al-ṣuffa, the poor companions who lived on the bench of the Prophet's mosque in Medina; the ṣaff, the first rank of prayer. The scholar al-Biruni of Khwarazm even guessed at the Greek sophia, wisdom, a derivation linguists do not accept.",
          "Hujwiri, writing in Ghazni in the eleventh century, quotes a master of Bushanj near Herat, Abu l-Hasan Bushanji: “To-day Ṣúfiism is a name without a reality, but formerly it was a reality without a name.” The reality, an inward turning to God, was there from the first generation of Muslims. The name came in the eighth and ninth centuries, once that inner life had become a recognisable way.",
          "Kalabadhi of Bukhara, writing in the late tenth century, makes the same complaint in the opening of his handbook: the Sufis' way declined “until the meaning went and the name remained; the reality vanished and the outward form took its place.” He also records a local name. Because the early Sufis left their homes they were called ‘strangers’; for their journeys, ‘wanderers’; “and because they roamed the wild places and took shelter in caves when they had to, some of the people of the land called them shikaftiyya, for in their language shikaft means a cave.” Shikaft is Persian, and a later author, Suhrawardi, places the name in Khurasan: one of the oldest words for the Sufis was coined in our region.",
        ],
      },
      {
        heading: "Context: the hadith of Gabriel",
        paragraphs: [
          "For newcomers: a hadith is a report of the Prophet Muhammad's words or deeds. In one of the best known, preserved in the collection of Muslim, a stranger in white comes to the Prophet and asks him three questions. What is islām, submission? The outward practice: the testimony of faith, prayer, alms, the fast of Ramadan and the pilgrimage. What is īmān, faith? Belief in God, His angels, books, messengers, the Last Day and destiny. What is iḥsān, excellence? “That you worship God as though you see Him, and if you do not see Him, He sees you.” When the man leaves, the Prophet says it was Gabriel, come to teach them their religion.",
        ],
      },
      {
        heading: "Sufism as the science of excellence",
        paragraphs: [
          "Sufis have long described their path as the working out of the third answer. Islam is the practice of the body; faith is the conviction of the heart; excellence is living in the awareness of God's presence. Sufism does not add a fourth thing to these three. It is the discipline that takes a person from the first two into the third.",
          "Hamadani gives this an unusual shape. He asks: who is the living, and what is life? A person, he answers, is alive through whatever he rests in. Whoever rests in the goods of the world is alive as the animals are alive. Whoever rests in the works of religion is alive through Islam; whoever rests in the signs of God is alive through faith; whoever rests in the awareness that God sees him is alive through excellence. The path is a climb through ranks of life.",
        ],
      },
      {
        heading: "Why begin in Central Asia",
        paragraphs: [
          "This course reads Sufism from Bukhara, Samarkand, Termez, Khwarazm and Turkestan rather than from Baghdad alone. That is not local pride. Hamadani taught in Marv and Bukhara; one of the first manuals of Sufism was written in Bukhara; three of the great orders took shape here. Part I of the course explains what Sufism is, through the words of Central Asian masters. Part II follows how it lived in this region, from the conversion of the Turks to the Soviet silence and the revival.",
        ],
      },
    ],
    terms: [
      { term: "taṣawwuf", arabic: "تصوف", meaning: "Sufism; literally ‘wearing wool’ or ‘becoming a Sufi’" },
      { term: "islām", arabic: "إسلام", meaning: "submission; the outward practice of the religion" },
      { term: "īmān", arabic: "إيمان", meaning: "faith; the conviction of the heart" },
      { term: "iḥsān", arabic: "إحسان", meaning: "excellence; worshipping God as though you see Him" },
    ],
    evidence: {
      kind: "Primary texts and philology",
      text: "The hadith of Gabriel is in the Ṣaḥīḥ of Muslim. Bushanji's saying is quoted by Hujwiri (Nicholson's translation, 1911, p. 44). Kalabadhi's words are translated by the Atlas from the Arabic of al-Taʿarruf (prooemium and chapter 1); Suhrawardi's note on Khurasan is in his ʿAwarif al-maʿarif. The derivation from ṣūf is the majority view of historians; the others are traditional explanations. Hamadani's three ranks are from the Atlas draft translation of Rutbat al-hayat, chapters 1–5 and 11.",
    },
    today:
      "Hamadani's question can be asked of any life: what do I rest in? Notice, for one day, where your mind goes to settle when it is tired: a screen, food, worry, a person, prayer. Write down three of these resting places without judging them. This is the first observation of the path.",
    checks: [
      {
        prompt: "What is the most likely root of the word ṣūfī?",
        options: ["ṣafāʾ, purity", "ṣūf, wool", "Greek sophia, wisdom", "ṣaff, a rank"],
        answer: 1,
        explanation: "Most historians derive it from ṣūf, the woollen cloak of the early renunciants; the others are traditional or rejected explanations.",
      },
      {
        prompt: "In the hadith of Gabriel, what is iḥsān?",
        options: [
          "Giving alms generously",
          "Belief in the angels and the Last Day",
          "Worshipping God as though you see Him",
          "The pilgrimage to Mecca",
        ],
        answer: 2,
        explanation: "“That you worship God as though you see Him, and if you do not see Him, He sees you.”",
      },
      {
        prompt: "According to Hamadani, what makes a person ‘alive’?",
        options: ["Knowledge", "Whatever he rests in", "Wealth and children", "Long life"],
        answer: 1,
        explanation: "“The living one is the one who is at rest”: a person is alive through what he rests in, from the world up to the awareness of God.",
      },
      {
        prompt: "What did Bushanji say about Sufism?",
        options: [
          "It came from Greece",
          "It is a name without a reality today, but was once a reality without a name",
          "It began with Yassavi",
          "It is a separate religion",
        ],
        answer: 1,
        explanation: "Quoted by Hujwiri: the reality was there from the first generation; the name came later.",
      },
    ],
    further: [
      { label: "Next: From renunciants to masters", to: "/academy/foundation/from-renunciants-to-masters" },
      { label: "The Atlas Library: The Rank of Life", to: "/editions/rutbat-al-hayat" },
    ],
  },
  {
    course: "foundation",
    slug: "from-renunciants-to-masters",
    number: 2,
    title: "From renunciants to masters",
    question: "How did a scattered movement of pious renunciants become a path with teachers, books and schools, and what part did Khurasan and Transoxiana play?",
    minutes: 22,
    status: "editor-review",
    passage: {
      text: [
        "And Ibráhím the son of Adham came to visit the most venerable Imám Abú Ḥanífa, clad in a garment of wool. The latter's disciples looked at him with contempt and disparagement, until Abú Ḥanífa said: “Our lord Ibráhím b. Adham has come.” The disciples said: “The Imám utters no jests: how has he gained this lordship?” Abú Ḥanífa replied: “By continual devotion.”",
      ],
      source: `${HUJWIRI} Printed p. 46.`,
      note: "Ibrahim b. Adham was remembered as a prince of Balkh who left his throne. In this story the greatest jurist of his age honours the renunciant in his woollen cloak.",
    },
    reading: [
      {
        heading: "The renunciants",
        paragraphs: [
          "In the first Islamic centuries, as the new empire grew rich, some Muslims turned the other way. They were called zuhhād, renunciants, and ʿubbād, devotees. Hasan of Basra (d. 728) preached fear of God and contempt for the world; Rabiʿa of Basra (d. 801) taught that God must be loved for Himself, not for fear of hell or hope of paradise. Their weapons were fasting, night prayer, poverty and tears.",
          "Khurasan, the great eastern province that included Balkh, Marv, Nishapur and Herat, gave this movement some of its strongest figures. Ibrahim b. Adham of Balkh (d. about 777) was remembered as a prince who left his throne. His follower Shaqiq of Balkh (d. 810) made trust in God, tawakkul, the centre of the way. Abu Yazid of Bistam (d. 848 or 874) spoke of union in words so bold that they troubled the scholars for centuries.",
        ],
      },
      {
        heading: "Context: Khurasan and Transoxiana",
        paragraphs: [
          "For newcomers: medieval geographers divided the east into Khurasan, roughly today's north-eastern Iran, northern Afghanistan and Turkmenistan, and Mā warāʾ al-nahr, ‘what lies beyond the river’ Amu Darya, roughly today's Uzbekistan and Tajikistan, with Bukhara and Samarkand at its heart. The Samanid dynasty, ruling from Bukhara in the ninth and tenth centuries, made the region a centre of Persian and Arabic learning.",
        ],
      },
      {
        heading: "The masters and the first books",
        paragraphs: [
          "By the ninth century renunciation had become a teaching. In Baghdad, al-Junayd (d. 910) taught a sober path in which the seeker passes away in God and returns to serve Him in the world. In Termez on the Amu Darya, al-Hakim al-Tirmidhi (d. about 910) wrote one of the first theories of the friends of God, the awliyāʾ, and of the inner person. His tomb still stands by the river, and the Qudsiyya records a vision at Termez in which Tirmidhi foretold a meeting in Bukhara twelve years later.",
          "Tirmidhi also left one of the first autobiographies in Islam, The Beginning of the Affair of Abu Abd Allah. “The beginning of my affair,” he writes, “was that God, blessed be His name, appointed for me my shaykh from the time I reached the age of eight. He set me to learning, taught me and urged me on, in ease and in hardship, until it became my habit and took the place of play in my boyhood.” At about twenty-seven he set out for Mecca: “the door of prayer was opened to me at the Multazam every night before dawn; a true repentance fell upon my heart, and a leaving of all things small and great. I made the pilgrimage, and I came back having found my heart.” Back in Termez, he says, he came to love solitude and would walk among the ruins and old tombs around the town. A Sufi of Transoxiana, in his own words, a thousand years ago.",
          "Then came the handbooks that defined Sufism for everyone after them. Abu Nasr al-Sarraj of Tus wrote the Book of Flashes; Abu Bakr al-Kalabadhi of Bukhara (d. about 990) wrote al-Taʿarruf, ‘Making Known’, to show that the Sufis were orthodox Muslims; al-Qushayri of Nishapur wrote his Epistle in 1045; and Hujwiri of Ghazni wrote the Kashf al-mahjub, the first treatise on Sufism in Persian. All four authors came from Khurasan and Transoxiana.",
        ],
      },
      {
        heading: "From teachers to orders",
        paragraphs: [
          "Until the twelfth century a Sufi had teachers, not an order. Then masters began to found lasting lines of transmission, each with its own name, rule and practice: the ṭarīqas. Yusuf Hamadani (d. 1140), who taught in Marv and Bukhara, stands at that turning point. From his disciples came the Khwajagan of Bukhara, later called the Naqshbandiyya, and the Turkic shaykhs of Turkestan, later called the Yassaviya. A little later Najm al-Din Kubra founded the Kubrawiyya in Khwarazm. Part II of this course follows these three.",
        ],
      },
    ],
    terms: [
      { term: "zuhd", arabic: "زهد", meaning: "renunciation; detachment from the world" },
      { term: "tawakkul", arabic: "توكل", meaning: "trust in God" },
      { term: "walī, pl. awliyāʾ", arabic: "ولي", meaning: "friend of God; saint" },
      { term: "ṭarīqa", arabic: "طريقة", meaning: "path; a Sufi order with its own line of masters" },
    ],
    evidence: {
      kind: "Hagiography and early manuals",
      text: "Dates of the early renunciants come from later biographical collections and are approximate. The story of Ibrahim b. Adham and Abu Hanifa is quoted from Hujwiri (Nicholson's translation). The authors and dates of the manuals are well established. The vision at Tirmidhi's tomb is from the Atlas draft translation of the Qudsiyya, printed p. 46. Tirmidhi's autobiography, Budūw shaʾn Abī ʿAbd Allāh, is translated by the Atlas from the Arabic printed in ʿUthman Yahya's edition of Khatm al-awliyāʾ (Beirut, 1965), sections 1–2.",
    },
    today:
      "Ibrahim b. Adham's story asks who we honour, and why. In the disciples' eyes the woollen cloak meant poverty; in Abu Hanifa's eyes it meant devotion. This week, notice one person you are inclined to dismiss by appearance, and look for what Abu Hanifa saw.",
    checks: [
      {
        prompt: "Which early renunciant was remembered as a prince of Balkh who left his throne?",
        options: ["Hasan of Basra", "Ibrahim b. Adham", "al-Junayd", "Shaqiq of Balkh"],
        answer: 1,
        explanation: "Ibrahim b. Adham of Balkh, d. about 777.",
      },
      {
        prompt: "Where did al-Kalabadhi write al-Taʿarruf, one of the first handbooks of Sufism?",
        options: ["Baghdad", "Cairo", "Bukhara", "Konya"],
        answer: 2,
        explanation: "Abu Bakr al-Kalabadhi wrote in Bukhara in the late tenth century.",
      },
      {
        prompt: "What is the ‘Kashf al-mahjub’?",
        options: [
          "Yassavi's book of poems",
          "The first treatise on Sufism in Persian, by Hujwiri",
          "A Naqshbandi litany",
          "A Turkic chronicle",
        ],
        answer: 1,
        explanation: "Hujwiri of Ghazni wrote it in the eleventh century; Nicholson translated it in 1911.",
      },
      {
        prompt: "Who stands at the turning point from teachers to orders in Central Asia?",
        options: ["Yusuf Hamadani", "al-Biruni", "Rabiʿa of Basra", "Ibn Sina"],
        answer: 0,
        explanation: "Both the Khwajagan of Bukhara and the Yassavi tradition remember Hamadani as the teacher of their founders.",
      },
    ],
    further: [
      { label: "Next: A map of the inner person", to: "/academy/foundation/a-map-of-the-inner-person" },
      { label: "Master: Yusuf Hamadani", to: "/masters/yusuf-hamadani" },
      { label: "Timeline", to: "/timeline" },
    ],
  },
  {
    course: "foundation",
    slug: "a-map-of-the-inner-person",
    number: 3,
    title: "A map of the inner person",
    question: "What do the Sufis mean by the self, the heart, the spirit and the secret, and how does a person change?",
    minutes: 22,
    status: "editor-review",
    passage: {
      text: [
        "The likeness of these stations is the almond or the walnut, which has a shell, a kernel, and an oil as well. The oil is hidden in the kernel, and the kernel hidden in the shell. If all the sharp eyes of the world gathered to see the oil in the shell and the kernel of the walnut, they would not see it. Their cure, for seeing the kernel, is breaking the shell: until they broke the shell they did not see the kernel, and until they crushed the kernel under a heavy weight they did not see the oil.",
        "In the world of religion, the shell is the deeds and words of the body; the kernel is the thoughts of the heart; and the oil is the presence of the secret, and the soul is a lamp full of light from this blessed oil.",
      ],
      source: `${RUTBAT} Chapter 11, printed pp. 56–57.`,
    },
    reading: [
      {
        heading: "The self that commands, blames and rests",
        paragraphs: [
          "The Sufi map of the person starts from words of the Qurʾan. The nafs, the self or ego, appears in three forms. The self that commands evil (al-nafs al-ammāra, Q 12:53) drives toward appetite and pride. The self that blames (al-lawwāma, Q 75:2) has begun to feel conscience. The self at rest (al-muṭmaʾinna, Q 89:27) is called home: “O self at rest, return to your Lord, well pleased and well pleasing.” The work of the path is the passage from the first to the third.",
        ],
      },
      {
        heading: "The heart that turns",
        paragraphs: [
          "The qalb, the heart, is not the organ of feeling only. It is the place where a person knows God. Its Arabic root means ‘to turn’, and a hadith says the heart is between two fingers of the Merciful, who turns it as He wills. Hamadani builds on this: the heart is always turning, now toward the angels, now toward the prophets, now toward the resurrection. That is why it needs a keel.",
          "Beneath the heart Hamadani places the sirr, the secret, which does not turn but stays settled in the awareness that God sees it; and the jān or rūḥ, the soul or spirit, which is all eye for the vision of God. Body, heart, secret and soul are his shell, kernel, oil and lamp. Later Central Asian masters, especially the Kubrawiyya and the Naqshbandiyya, refined this into a map of subtle centres, the laṭāʾif, each with its own place in the body and its own colour of light.",
        ],
      },
      {
        heading: "States and stations",
        paragraphs: [
          "Two more words carry the whole of Sufi psychology. A ḥāl, state, is a gift: a moment of longing, fear, intimacy or expansion that comes and goes. A maqām, station, is earned: a quality like repentance, patience or trust that the seeker settles into through effort. States visit; stations stay. The manuals of Qushayri and Kalabadhi list the stations in order, beginning with repentance.",
          "At the end of the road the masters speak of fanāʾ, passing away, when the self's claim to existence falls away before God, and baqāʾ, subsistence, when the person returns to the world living through God rather than through the self.",
        ],
      },
      {
        heading: "Context: the Qurʾan",
        paragraphs: [
          "For newcomers: the Qurʾan is, for Muslims, the word of God revealed to the Prophet Muhammad between about 610 and 632. References like Q 89:27 give the chapter (sūra) and verse. Almost every Sufi term grows from a Qurʾanic word, and the masters always cite the verse before they interpret it.",
        ],
      },
    ],
    terms: [
      { term: "nafs", arabic: "نفس", meaning: "the self, the ego; in three degrees" },
      { term: "qalb", arabic: "قلب", meaning: "the heart; the place of knowing God; ‘the turning one’" },
      { term: "sirr", arabic: "سر", meaning: "the secret, the inmost" },
      { term: "rūḥ / jān", arabic: "روح / جان", meaning: "the spirit, the soul" },
      { term: "ḥāl / maqām", arabic: "حال / مقام", meaning: "state (a gift that passes) / station (a quality that stays)" },
      { term: "fanāʾ / baqāʾ", arabic: "فناء / بقاء", meaning: "passing away / subsistence in God" },
    ],
    evidence: {
      kind: "Qurʾan and Sufi manuals",
      text: "The three degrees of the self are Qurʾanic terms systematised by the Sufis. The hadith of the two fingers is in the Ṣaḥīḥ of Muslim. Hamadani's map is from the Atlas draft translation of Rutbat al-hayat, chapter 11. The list of states and stations follows Qushayri and Kalabadhi.",
    },
    today:
      "Hamadani says the heart is always turning. For three days, at three fixed times (morning, noon, night), stop for one breath and ask: where is my heart turned now? Toward a worry, a task, a person, God? Do not correct it. You are learning to see the shell before you try to crack it.",
    checks: [
      {
        prompt: "Which is ‘the self at rest’?",
        options: ["al-nafs al-ammāra", "al-nafs al-lawwāma", "al-nafs al-muṭmaʾinna", "al-qalb"],
        answer: 2,
        explanation: "Q 89:27: “O self at rest, return to your Lord, well pleased and well pleasing.”",
      },
      {
        prompt: "In Hamadani's likeness of the walnut, what is the oil?",
        options: ["The deeds of the body", "The thoughts of the heart", "The presence of the secret", "The world"],
        answer: 2,
        explanation: "Shell: deeds and words of the body. Kernel: thoughts of the heart. Oil: presence of the secret. The soul is the lamp.",
      },
      {
        prompt: "What is the difference between a state (ḥāl) and a station (maqām)?",
        options: [
          "There is none",
          "A state is a passing gift; a station is a quality that stays",
          "A station is for beginners only",
          "A state is earned by effort, a station is given",
        ],
        answer: 1,
        explanation: "States visit; stations stay.",
      },
      {
        prompt: "Why does the heart (qalb) need a keel, according to this lesson?",
        options: [
          "Because it is the organ of digestion",
          "Because its root means ‘to turn’ and it keeps turning",
          "Because it never moves",
          "Because it belongs to the body only",
        ],
        answer: 1,
        explanation: "The heart is ‘the turning one’; Hamadani calls it munqalib, always revolving between worlds.",
      },
    ],
    further: [
      { label: "Next: Law, path and reality", to: "/academy/foundation/law-path-and-reality" },
      { label: "The Atlas Library: The Rank of Life", to: "/editions/rutbat-al-hayat" },
    ],
  },
  {
    course: "foundation",
    slug: "law-path-and-reality",
    number: 4,
    title: "Law, path and reality",
    question: "Is Sufism a way around the religious law, or a way through it?",
    minutes: 20,
    status: "editor-review",
    passage: {
      text: [
        "Islam, submission to the rulings of the law, keeping to godfearingness, acting on the strict way and staying far from dispensations, as far as one's strength allows: all of this is light, purity and mercy, and the means of reaching the degrees of sainthood. It is by the nurture of these qualities that the friends of God reach the noble stages and stations.",
        "One of the great ones says: “I accept nothing from my heart except on two just witnesses: the Book and the Sunna.”",
      ],
      source: `${QUDSIYYA} Printed pp. 8 and 46. The first paragraph gives the words of Baha al-Din Naqshband.`,
    },
    reading: [
      {
        heading: "Three words",
        paragraphs: [
          "Sufis often describe religion in three layers. Sharīʿa, the law, is the outward way given to everyone: prayer, fasting, honest dealing. Ṭarīqa, the path, is the inner discipline that makes the law living. Ḥaqīqa, reality, is what the path opens onto: knowledge of God by direct experience, often called maʿrifa, gnosis. The image is not of three separate things, but of one fruit seen from outside in.",
        ],
      },
      {
        heading: "Context: sharia and Sunna",
        paragraphs: [
          "For newcomers: sharīʿa is often translated ‘Islamic law’, but it means the whole revealed way, from worship to ethics; fiqh is the scholars' detailed science of its rulings. The Sunna is the example of the Prophet, known from the hadith. When the masters say ‘the Book and the Sunna’, they mean the Qurʾan and the Prophet's example as the measure of every inner experience.",
        ],
      },
      {
        heading: "The sober and the drunk",
        paragraphs: [
          "From early on there were two temperaments. Some masters, overwhelmed by states of union, spoke words that sounded like blasphemy; Abu Yazid of Bistam is remembered for “Glory be to me!” These were called shaṭḥ, ecstatic utterances. Others, with Junayd of Baghdad, held that the perfect master is ‘sober’: he passes through such states and returns, and his speech and conduct stay inside the law.",
          "Central Asia largely chose sobriety. In the Qudsiyya, Naqshband says the strict way, ʿazīma, not the easy dispensation, is the means of sainthood, and Parsa records that the first command Naqshband received in his visions was to follow the Sunna and avoid innovations. Ghijduvani's Testament warns his son to keep far from ‘the ignorant Sufis’. Inner states, the Qudsiyya says, must be weighed ‘on the scale of the revealed law’.",
        ],
      },
      {
        heading: "Hidden piety",
        paragraphs: [
          "In ninth-century Nishapur a movement called the Malāmatiyya, ‘the people of blame’, went further: they hid their devotion completely, worked ordinary trades and even invited blame, so that no one would praise them. Their spirit passed into Central Asian Sufism. The Khwajagan wore no special dress, kept their remembrance silent and stayed in the bazaar. Hamadani tells the merchant to trade as need requires, and the craftsman to work for his household; the path runs through ordinary life, not around it.",
        ],
      },
    ],
    terms: [
      { term: "sharīʿa", arabic: "شريعة", meaning: "the revealed way; the law" },
      { term: "ṭarīqa", arabic: "طريقة", meaning: "the path; inner discipline; also an order" },
      { term: "ḥaqīqa / maʿrifa", arabic: "حقيقة / معرفة", meaning: "reality / knowledge of God by experience" },
      { term: "ʿazīma / rukhṣa", arabic: "عزيمة / رخصة", meaning: "the strict way / a legal dispensation" },
      { term: "shaṭḥ", arabic: "شطح", meaning: "ecstatic utterance" },
    ],
    evidence: {
      kind: "Primary texts and historical scholarship",
      text: "Naqshband's words and the ‘two just witnesses’ are from the Atlas draft translation of the Qudsiyya, pp. 8–9 and 46. Ghijduvani's warning is from the Testament. The Malamatiyya are described in Sulami's treatise on them and in Hujwiri. The link from the Malamatiyya to the Khwajagan is a view shared by many historians, not a documented line of transmission.",
    },
    today:
      "The masters measured every inner experience by ‘two just witnesses’. Take one strong feeling you had this week, a conviction, an inspiration, an anger, and ask two plain questions: does it agree with what is right by any honest standard, and does it make me kinder? That is a beginner's form of the scale.",
    checks: [
      {
        prompt: "In the three-word scheme, what is ḥaqīqa?",
        options: ["The law", "The path", "Reality, known by experience", "A Sufi lodge"],
        answer: 2,
        explanation: "Sharīʿa is the outward way, ṭarīqa the path, ḥaqīqa the reality it opens onto.",
      },
      {
        prompt: "What did Naqshband call ‘light, purity and mercy’?",
        options: [
          "Ecstatic utterances",
          "Following the law and the strict way, far from dispensations",
          "Music and dance",
          "Retreat in the mountains",
        ],
        answer: 1,
        explanation: "Qudsiyya, p. 8: submission to the law, godfearingness and the strict way are ‘the means of reaching the degrees of sainthood’.",
      },
      {
        prompt: "Who were the Malāmatiyya?",
        options: [
          "Baghdad jurists who opposed Sufism",
          "The ‘people of blame’ of Nishapur, who hid their piety",
          "Turkic warriors",
          "Followers of Abu Yazid's ecstatic sayings",
        ],
        answer: 1,
        explanation: "They hid their devotion and worked ordinary trades; their spirit passed into Central Asian Sufism.",
      },
      {
        prompt: "What are the ‘two just witnesses’ of the Qudsiyya?",
        options: ["Two shaykhs", "The heart and the mind", "The Book and the Sunna", "Two angels"],
        answer: 2,
        explanation: "“I accept nothing from my heart except on two just witnesses: the Book and the Sunna.”",
      },
    ],
    further: [
      { label: "Next: How a path works", to: "/academy/foundation/how-a-path-works" },
      { label: "The Atlas Library: The Holy Words (Qudsiyya)", to: "/editions/qudsiyya" },
    ],
  },
  {
    course: "foundation",
    slug: "how-a-path-works",
    number: 5,
    title: "How a path works",
    question: "What actually happens on a Sufi path: who teaches whom, how, and with what rules?",
    minutes: 22,
    status: "editor-review",
    passage: {
      text: [
        "“And be constant in the right of the shaykhs, for the Messenger said: The adornment of the heaven is the stars, and the adornment of the earth is the shaykhs. The shaykh is better for the disciple than his father, and more compassionate than his father, for he brings him to the station of nearness.”",
        "“You must keep to retreat, and eat food from a lawful source, for the lawful morsel is the key to all good deeds. Keep courtesy in all affairs, with everyone, good and bad, and have compassion on all creatures, and look on their great and their small with the eye of mercy and compassion.”",
      ],
      source: `${TESTAMENT} Abridged.`,
      note: "Ghijduvani's counsel to his son is the oldest Central Asian statement of the rules of the path.",
    },
    reading: [
      {
        heading: "Master and disciple",
        paragraphs: [
          "At the centre of every path is a relationship: the shaykh or pīr, the elder, and the murīd, ‘the one who wills’, the disciple. The shaykh is not a priest; there is no priesthood in Islam. He is a guide who has travelled the road and can tell a seeker which of his experiences to keep and which to put away. Ghijduvani says the shaykh is ‘more compassionate than his father’, because he brings the disciple to nearness to God.",
          "The bond is sealed by a pledge, the bayʿa, usually by taking the master's hand. In some orders the disciple also receives a cloak, the khirqa, as a sign of the transmission.",
        ],
      },
      {
        heading: "The chain",
        paragraphs: [
          "Every order keeps a silsila, a chain of masters back to the Prophet. Most chains pass through ʿAli. The Naqshbandi chain is unusual: it runs through Abu Bakr and Salman the Persian, and then through Hamadani, Ghijduvani and the Khwajagan of Bukhara. A chain is a claim of authority and of blessing, baraka, passed hand to hand. Historians read the early links critically; disciples read them as a living lineage.",
        ],
      },
      {
        heading: "The tools of the path",
        paragraphs: [
          "The daily wird or vird, a set litany of Qurʾan, prayers and remembrance, gives the day its frame. The khalwa, retreat, is a period of seclusion for remembrance; the Yassavi and Kubrawi masters prescribed the forty-day chilla. The ṣuḥba, companionship with the master and the brethren, is for many orders the main means of transmission: the Naqshbandis said their whole path is companionship. And over all of it lies adab, courtesy: right conduct toward God, the master, the brethren and every creature.",
          "The setting was the khānaqāh, the Sufi lodge, often with a kitchen, the langar, that fed travellers and the poor. Ghijduvani's Testament, strikingly, tells his son not to build one: in the earliest Khwajagan the path was meant to live inside ordinary life.",
        ],
      },
      {
        heading: "Context: the lawful morsel",
        paragraphs: [
          "For newcomers: Islamic law divides food and earnings into the lawful, ḥalāl, and the forbidden, ḥarām. The masters of Central Asia went further: they held that food bought with unjust money darkens the heart. That is why Ghijduvani calls the lawful morsel ‘the key to all good deeds’, and why Naqshband is remembered as earning his bread by his own work.",
        ],
      },
    ],
    terms: [
      { term: "shaykh / pīr", arabic: "شيخ / پیر", meaning: "the master, the elder" },
      { term: "murīd", arabic: "مريد", meaning: "the disciple; ‘the one who wills’" },
      { term: "bayʿa", arabic: "بيعة", meaning: "the pledge of discipleship" },
      { term: "silsila", arabic: "سلسلة", meaning: "the chain of masters" },
      { term: "wird / vird", arabic: "ورد", meaning: "the daily litany" },
      { term: "khalwa / chilla", arabic: "خلوة / چله", meaning: "retreat / the forty-day retreat" },
      { term: "ṣuḥba", arabic: "صحبة", meaning: "companionship" },
      { term: "adab", arabic: "أدب", meaning: "courtesy, right conduct" },
    ],
    evidence: {
      kind: "Primary text and institutional history",
      text: "The passage and the advice against building a lodge are from the Atlas draft translation of Ghijduvani's Testament (one Tehran manuscript; some readings marked doubtful). The Naqshbandi chain through Abu Bakr is the order's own tradition. The chilla and the lodge with its kitchen are well documented for the Yassavi and Kubrawi orders.",
    },
    today:
      "Ghijduvani asks for ‘courtesy in all affairs, with everyone, good and bad’. Choose one person you deal with every day, at home, at work or online, and for one week treat every exchange with them as an act of adab: full attention, no sharp word, thanks at the end. Note what changes, in them and in you.",
    checks: [
      {
        prompt: "What does murīd mean?",
        options: ["The master", "‘The one who wills’, the disciple", "The lodge", "The litany"],
        answer: 1,
        explanation: "The disciple is the one who wills, who has set his will on God.",
      },
      {
        prompt: "Through whom does the Naqshbandi chain reach the Prophet?",
        options: ["ʿAli", "Abu Bakr and Salman the Persian", "Rabiʿa of Basra", "Ibrahim b. Adham"],
        answer: 1,
        explanation: "Unlike most orders, the Naqshbandi silsila runs through Abu Bakr.",
      },
      {
        prompt: "What does Ghijduvani call ‘the key to all good deeds’?",
        options: ["Retreat", "The lawful morsel", "Music", "Building a lodge"],
        answer: 1,
        explanation: "“The lawful morsel is the key to all good deeds.”",
      },
      {
        prompt: "What surprising advice does the Testament give about the khānaqāh?",
        options: [
          "Build one in every town",
          "Do not build one",
          "Live in one for forty years",
          "Only women may enter",
        ],
        answer: 1,
        explanation: "Ghijduvani tells his son not to build a lodge: the path was to live inside ordinary life.",
      },
    ],
    further: [
      { label: "Next: Remembrance, the heart of the work", to: "/academy/foundation/remembrance" },
      { label: "The Atlas Library: Ghijduvani's Testament", to: "/editions/ghijduvani-testament" },
      { label: "The Turaniya Vird", to: "/academy/vird" },
    ],
  },
  {
    course: "foundation",
    slug: "remembrance",
    number: 6,
    title: "Remembrance, the heart of the work",
    question: "What is dhikr, how does it change a person, and what belongs with a teacher?",
    minutes: 22,
    status: "editor-review",
    passage: {
      text: [
        "“When he carries on his discipline in this order, the first states of remembrance appear upon him. Its mark is that a sweetness appears in his mouth and his throat from the remembrance, such as he finds in nothing else, and to him it is sweeter than honey. Then he passes beyond this, so that it is as if from all his members, from skin, flesh and bone, he hears the remembrance of the Real most high.",
        "“At this point the wayfarer cannot do without a master, a just and perfect teacher, a guiding elder, so that whatever appears to him he tells the shaykh, and the shaykh accepts what is to be accepted and tells him to put away what is to be put away.”",
      ],
      source: `${TESTAMENT} Abridged.`,
    },
    reading: [
      {
        heading: "Remember Me",
        paragraphs: [
          "Dhikr means remembrance, and also mention. The Qurʾan gives it its weight: “Remember Me, and I will remember you” (Q 2:152); “In the remembrance of God hearts find rest” (Q 13:28). That second verse answers Hamadani's question from Lesson 1: the heart that rests in God is fully alive.",
          "In practice dhikr is the repetition of a divine Name or formula, above all lā ilāha illā Llāh, ‘there is no god but God’, alone or in a gathering, aloud or in silence, counted on beads or with the breath. The masters describe it as moving inward: from the tongue, to the heart, to the secret, until, as Ghijduvani says, the whole body seems to remember.",
        ],
      },
      {
        heading: "Loud and silent",
        paragraphs: [
          "Central Asia argued about this for centuries. The Yassavi masters held loud gatherings, including the ‘saw dhikr’, dhikr-i arra, named for its rasping breath. The Khwajagan, from Ghijduvani on, taught the silent dhikr of the heart, khafī, which no one around can hear. Naqshband is remembered for leaving the loud dhikr of his teachers for the silent one. Part II of this course follows that debate; here it is enough to know that both sides claimed the Prophet's example.",
        ],
      },
      {
        heading: "Breath and attention",
        paragraphs: [
          "The Khwajagan joined remembrance to the breath. Hūsh dar dam, awareness in the breath, is the first of their eleven principles: no breath should pass in heedlessness. Najm al-Din Kubra taught that the breath itself already sounds the letter hā, the sign of the divine He, Huwa, so that every living thing remembers whether it wills or not; the seeker's work is to be aware of it. Other principles carry the same attention into life: naẓar bar qadam, watching the step; khalwat dar anjuman, solitude in the crowd.",
        ],
      },
      {
        heading: "What belongs with a teacher",
        paragraphs: [
          "Ghijduvani is direct: once the remembrance begins to bear fruit, ‘the wayfarer cannot do without a master’. Experiences arise, lights, sounds, sweetness, sometimes pride, that a beginner cannot judge alone. That is why Turaniya gives openly what the tradition always gave openly, the daily vird and the foundations of breath, and leaves counted dhikr on a held breath, long retreats and the training of the subtle centres to a living teacher.",
        ],
      },
    ],
    terms: [
      { term: "dhikr / zikr", arabic: "ذكر", meaning: "remembrance; invocation of God" },
      { term: "dhikr-i khafī / jahrī", arabic: "ذكر خفی / جهری", meaning: "silent / loud remembrance" },
      { term: "hūsh dar dam", arabic: "هوش در دم", meaning: "awareness in the breath" },
      { term: "khalwat dar anjuman", arabic: "خلوت در انجمن", meaning: "solitude in the crowd" },
    ],
    evidence: {
      kind: "Primary texts",
      text: "The passage is from the Atlas draft translation of Ghijduvani's Testament. The eleven principles and Kubra's teaching on the breath are given in the Rashahat (Atlas draft translation, the Discourse). The Yassavi dhikr-i arra is described in Yassavi hagiographies of the sixteenth and seventeenth centuries.",
    },
    today:
      "For one week, practise hūsh dar dam three times a day for three minutes: sit, close your eyes, and follow each breath out and in without changing it. If you wish, keep the quiet intention that no breath is empty of God. Write one line each evening. This closes Part I; the Nafas class gives the next steps.",
    checks: [
      {
        prompt: "Which verse says that hearts find rest in the remembrance of God?",
        options: ["Q 2:152", "Q 13:28", "Q 89:27", "Q 1:1"],
        answer: 1,
        explanation: "Q 13:28: “In the remembrance of God hearts find rest.”",
      },
      {
        prompt: "Which dhikr did the Khwajagan, from Ghijduvani on, teach?",
        options: ["Loud dhikr with music", "The silent dhikr of the heart", "No dhikr at all", "Only the saw dhikr"],
        answer: 1,
        explanation: "The khafī, silent dhikr of the heart; Yassavi masters also practised loud forms.",
      },
      {
        prompt: "What is hūsh dar dam?",
        options: ["Solitude in the crowd", "Watching the step", "Awareness in the breath", "Travel in the homeland"],
        answer: 2,
        explanation: "The first of the eleven principles: no breath should pass in heedlessness.",
      },
      {
        prompt: "According to Ghijduvani, when does the wayfarer need a master?",
        options: [
          "Never",
          "Only at the very end",
          "Once the remembrance begins to bear fruit and experiences arise",
          "Only when he is ill",
        ],
        answer: 2,
        explanation: "“At this point the wayfarer cannot do without a master … so that whatever appears to him he tells the shaykh.”",
      },
    ],
    further: [
      { label: "Nafas: the foundations of breath", to: "/academy/nafas" },
      { label: "The Turaniya Vird", to: "/academy/vird" },
      { label: "The Atlas Library: Drops from the Spring of Life", to: "/editions/rashahat" },
    ],
  },
];
