// Companion course: The Hoja's Mirror. Tales quoted from George Borrow's translation
// The Turkish Jester (Ipswich 1884; public domain), paired with passages from the
// Sufi Atlas research translations of Parsa. Uzbek Afandi tales are freely retold.
import type { Lesson } from "./turaniya-lessons";

const BORROW = "George Borrow, trans., The Turkish Jester; or, The Pleasantries of Cogia Nasr Eddin Efendi (Ipswich, 1884). Public domain.";

export const hojaLessons: Lesson[] = [
  {
    course: "hoja",
    slug: "who-was-the-hoja",
    number: 1,
    title: "Who was the Hoja?",
    question: "Who was Nasreddin, and why does a school of the masters begin a course with a jester?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "The story goes, one of the stories of a hundred, that Cogia Nasr Eddin Efendi one day ascending into the pulpit to preach, said, 'O believers, do ye not know what I am going to say to you?' The congregation answered, 'Dear Cogia Efendi, we do not know.' Then said the Cogia, 'What shall I say to you until you do know?'",
        "One day the Cogia ascending again into the pulpit, said, 'O Mussulmen, do ye not know what I am going to say to you?' 'We do know,' they replied. Then said the Cogia, 'Some of ye do know already, what should I have to say to you?' Then descending from the chair he went out.",
        "The Cogia one day again mounting the chair in the same manner, said, 'O brothers, when I said to ye, \"Do you know what I shall say?\" there were some who said, \"We know,\" others said, \"We do not.\" It were now well that those among ye who knew what the Cogia said should teach those that did not.'",
      ],
      source: `${BORROW} Tale 1, abridged.`,
      note: "The first tale of the oldest collections is about teaching itself: the Hoja refuses to perform a sermon and turns the congregation into its own school.",
    },
    reading: [
      {
        heading: "One face, many names",
        paragraphs: [
          "The same wise fool rides his donkey through the folklore of half of Asia. In Anatolia he is Nasreddin Hoca, \"the teacher\". In Iran and Afghanistan he is Mulla Nasruddin. In Uzbekistan and among the Uyghurs he is Afandi, from the Ottoman title efendi, \"sir\". In the Arab world a related figure, Juha, is older still: he appears already in the ninth-century writer al-Jahiz.",
          "Every people made him its own. In Bukhara a bronze Afandi sits on his donkey beside the Lyabi-Hauz pool, and Uzbek collections hold more than a thousand of his tales.",
        ],
      },
      {
        heading: "What we know, and what we are told",
        paragraphs: [
          "Tradition says Nasreddin was born in 1208 in the village of Hortu near Sivrihisar, served as an imam and a judge, and died in Akşehir in Anatolia in 1284, where his tomb still stands. These dates come from later tradition, the tomb and local records; no document from his own lifetime describes him.",
          "The earliest written mention is in the Saltukname, a cycle of frontier legends written down around 1480. The oldest surviving manuscript of his tales is dated 3 October 1571 and is kept in the Bodleian Library at Oxford. It already holds the sermon you have just read. Over the following centuries the collections grew, and tales of other jesters were drawn into his name.",
        ],
      },
      {
        heading: "Was he a Sufi?",
        paragraphs: [
          "Later legends make him a disciple of a dervish master, and in the twentieth century the writer Idries Shah presented the Nasrudin tales as Sufi teaching stories. That reading is modern and should be named as such. What is old is something simpler: the tales were told for centuries by Muslims who loved them, including dervishes, and many of them do exactly what the masters' teaching does. They expose the ego, puncture show and make a listener laugh at himself.",
          "This course therefore uses three labels. A traditional tale is quoted from a dated collection. A freely retold tale keeps an old plot in new words. A teaching from the masters is quoted from their own books. The Hoja is never used to prove a point of doctrine; he holds up a mirror.",
        ],
      },
      {
        heading: "The sermon, and the masters on teaching",
        paragraphs: [
          "Read the sermon again. The Hoja will not deliver knowledge to people who claim to have it already, nor to people who will not try. His last move is the sharpest: those who know should teach those who do not. The pulpit empties, and the congregation becomes a school.",
          "Muhammad Parsa, in the book at the centre of Turaniya, records the same balance in a sentence about teaching: \"To withhold knowledge from those fitted for it is an injustice, as it is to spread it among those unfitted for it.\" (The Decisive Discourse, printed page 22.) The Hoja's three sermons are that sentence acted out.",
        ],
      },
    ],
    terms: [
      { term: "Hoca / Khoja", arabic: "خواجه", meaning: "teacher, master; the Hoja's title" },
      { term: "Afandi", meaning: "the Hoja's name in Central Asia, from the title efendi" },
      { term: "Juha", arabic: "جحا", meaning: "the Arab jester, older than the Hoja and often merged with him" },
      { term: "laṭīfa", arabic: "لطيفة", meaning: "a witty anecdote; also a subtle point" },
    ],
    evidence: {
      kind: "Textual tradition and hagiographical memory",
      text: "The 1571 manuscript (Bodleian, MS. Bodl. Or. 185) and the Saltukname of about 1480 are documented. The birth and death dates are traditional. The Sufi interpretation of the tales as a whole is modern.",
    },
    today:
      "The Hoja's sermon is a fair picture of most meetings, classes and online debates: people who already know, people who will not ask, and a speaker expected to perform. His answer still works. Stop performing, and let those who understand teach those who do not.",
    checks: [
      {
        prompt: "What is the Hoja called in Uzbekistan?",
        options: ["Juha", "Afandi", "Mulla Shah", "Dervish Ali"],
        answer: 1,
        explanation: "Afandi, from the Ottoman title efendi.",
      },
      {
        prompt: "How old is the oldest surviving manuscript of his tales?",
        options: ["From the 13th century, his own lifetime", "Dated 1571", "From the 19th century", "No manuscript survives"],
        answer: 1,
        explanation: "The oldest collection is dated 3 October 1571 and is kept at the Bodleian Library, Oxford.",
      },
      {
        prompt: "In the sermon tale, what does the Hoja finally tell the congregation to do?",
        options: [
          "Go home and pray",
          "Pay him for the sermon",
          "Those who know should teach those who do not",
          "Return next Friday",
        ],
        answer: 2,
        explanation: "\"Those among ye who knew what the Cogia said should teach those that did not.\"",
      },
      {
        prompt: "How does this course treat the claim that the Hoja was a Sufi master?",
        options: [
          "As proven history",
          "As a later legend and a modern interpretation, named as such",
          "As a heresy",
          "It does not mention it",
        ],
        answer: 1,
        explanation: "Later legends and Idries Shah's modern reading make him a Sufi; the course labels this clearly.",
      },
    ],
    further: [
      { label: "Next: Feed the coat", to: "/academy/hoja/feed-the-coat" },
      { label: "Orientation: how to read a source", to: "/academy/orientation/how-to-read-a-source" },
    ],
  },
  {
    course: "hoja",
    slug: "feed-the-coat",
    number: 2,
    title: "Feed the coat",
    question: "Whom do people honour: the person, or what the person wears?",
    minutes: 12,
    status: "editor-review",
    passage: {
      text: [
        "One day Cogia Efendi went to a bridal festival. The master of the feast observing his old and wretched garments, paid him no consideration whatever. The Cogia saw that he had no chance of notice; so going out he hurried to his house, and putting on a splendid pelisse, returned to the place of festival.",
        "No sooner did he enter the door than the master advanced to meet him, and saying, 'Welcome, Cogia Efendi,' with all imaginable honour and reverence placed him at the head of the table, and said, 'Please to eat, Lord Cogia.' Forthwith the Cogia taking hold of one of the furs of his pelisse, said, 'Welcome, my pelisse, please to eat, my lord.'",
        "The master looking at the Cogia with great surprise, said, 'What are you about?' Whereupon the Cogia replied, 'It is quite evident that all the honour paid is paid to my pelisse, so let it have some food too.'",
      ],
      source: `${BORROW} Tale 43.`,
    },
    reading: [
      {
        heading: "The joke",
        paragraphs: [
          "Nothing about the Hoja changes between his two entrances except the coat. The host's welcome, the seat at the head of the table and the title \"Lord Cogia\" all follow the fur. So the Hoja does the logical thing and offers the soup to the guest of honour.",
          "The laugh lands on the host, but it does not stop there. Anyone who has judged a stranger by a car, a title or a profile picture is sitting at that table.",
        ],
      },
      {
        heading: "The masters and the people of blame",
        paragraphs: [
          "The Sufi masters knew this trap from the inside. The great danger for a religious person is not that others despise his poor coat but that they praise his rich one: a reputation for piety becomes a pelisse. Some Sufis of Khurasan, called the Malāmatiyya or \"people of blame\", hid their devotion entirely and even invited blame, so that no one would honour the coat.",
          "Parsa quotes al-Hujwiri, author of Unveiling the Veiled, on how the world had changed: \"In those days, to incur blame one needed an act people would find objectionable, something contrary to custom. Now, if anyone wishes to be called a hypocrite and a showman, let him merely lengthen two units of voluntary prayer.\" (The Decisive Discourse, printed page 325.) In other words, the crowd watches the coat even in the mosque.",
        ],
      },
      {
        heading: "Weighing on the right scale",
        paragraphs: [
          "In his preface to the sayings of Baha al-Din Naqshband, Parsa records the advice of one of the masters: \"Do not weigh other people on your own scale; weigh yourself on the scale of the truthful, so that you may know their grace and your bankruptcy.\" The host weighed his guest on the scale of the fur. The Hoja hands him the right scale with a joke.",
        ],
      },
    ],
    terms: [
      { term: "Malāmatiyya", arabic: "ملامتية", meaning: "\"people of blame\", who hid their devotion" },
      { term: "pelisse", meaning: "a fur-lined coat, a sign of rank" },
    ],
    evidence: {
      kind: "Traditional tale and textual tradition",
      text: "The tale is in Borrow's 1884 translation (tale 43) and in Wesselski's German collection of 1911. The Hujwiri passage is quoted by Parsa; the Qudsiyya preface is from the Sufi Atlas translation in progress, printed page 5 of the 1975 Tehran edition.",
    },
    today:
      "Every age has its pelisse: a brand, a follower count, a title on a card. The Hoja's test is simple and uncomfortable. Before you honour someone, ask what you would do if the coat came off.",
    checks: [
      {
        prompt: "What changed between the Hoja's two arrivals at the feast?",
        options: ["His manners", "His coat", "His speech", "His companions"],
        answer: 1,
        explanation: "Only the coat changed; the honour followed the fur.",
      },
      {
        prompt: "Who were the Malāmatiyya?",
        options: [
          "Court jesters of the sultans",
          "Sufis who hid their devotion and accepted blame rather than praise",
          "Judges of Bukhara",
          "Merchants of the Silk Road",
        ],
        answer: 1,
        explanation: "The \"people of blame\" refused the pelisse of a pious reputation.",
      },
      {
        prompt: "According to al-Hujwiri, as quoted by Parsa, what is enough in his day to be called a showman?",
        options: [
          "Wearing a fur coat",
          "Lengthening two units of voluntary prayer",
          "Speaking in the market",
          "Telling jokes",
        ],
        answer: 1,
        explanation: "\"Let him merely lengthen two units of voluntary prayer.\"",
      },
      {
        prompt: "What does the master's advice in the Qudsiyya tell us to do?",
        options: [
          "Weigh others on our own scale",
          "Weigh ourselves on the scale of the truthful",
          "Avoid all feasts",
          "Wear plain clothes only",
        ],
        answer: 1,
        explanation: "\"Weigh yourself on the scale of the truthful, so that you may know their grace and your bankruptcy.\"",
      },
    ],
    further: [{ label: "Next: The cauldron that died", to: "/academy/hoja/the-cauldron-that-died" }],
  },
  {
    course: "hoja",
    slug: "the-cauldron-that-died",
    number: 3,
    title: "The cauldron that died",
    question: "Why do we believe the impossible when it profits us, and doubt it when it costs us?",
    minutes: 12,
    status: "editor-review",
    passage: {
      text: [
        "One day the Cogia borrowed a cauldron of a brazier, and carrying it home, put a little saucepan into it, and then carrying it back, returned it to its owner. The owner seeing a little saucepan in the cauldron, said, 'What is this?' 'Why,' cried the Cogia, 'the cauldron has borne a child'; whereupon the owner took possession of the saucepan.",
        "One day the Cogia asked again for the cauldron, and having obtained it, carried it home. The owner of the cauldron waited one day and even five days for his utensil, but no cauldron coming, he went to the house of the Cogia and knocked at the door. The Cogia coming to the door, said, 'What do you want?' 'The cauldron,' said the man. 'Oh, set your heart at rest,' said the Cogia, 'the cauldron is dead.' 'O Cogia,' said the man, 'can a cauldron die?' 'Oh,' said the Cogia, 'as you believed it could bear a child, why should you not believe that it can die?'",
      ],
      source: `${BORROW} Tale 26.`,
    },
    reading: [
      {
        heading: "Two impossibilities",
        paragraphs: [
          "A cauldron cannot give birth and cannot die. The owner knows both facts. Yet the first impossibility brought him a free saucepan, so he accepted it without a word. Only when the impossible cost him something did he remember how the world works.",
          "The Hoja does not steal the cauldron so much as hold up the owner's own reasoning. The trap was laid by the owner's greed, not by the Hoja's cleverness.",
        ],
      },
      {
        heading: "Seeing one's own faults",
        paragraphs: [
          "Yusuf al-Hamadani, the master at the root of the Khwajagan line, describes the path as a series of horizons. Among the first is the heart's work of \"freeing oneself from the faults of others by attending to one's own\". (Quoted by Parsa, The Decisive Discourse, printed page 14.)",
          "The cauldron owner is a perfect student for that sentence. He is quick to see the Hoja's trick and blind to his own. The tale makes us laugh at him first, and then, if it works, at the moments we have taken a saucepan without asking where it came from.",
        ],
      },
      {
        heading: "Honest reasoning as a discipline",
        paragraphs: [
          "Parsa's whole book is a lesson in reading honestly: not believing a convenient meaning because it pleases us, not rejecting a hard one because it costs us. The cauldron is the same lesson in the kitchen. A rule we accept only when it profits us is not a rule we believe.",
        ],
      },
    ],
    terms: [
      { term: "brazier", meaning: "here, a coppersmith who makes and lends pots" },
    ],
    evidence: {
      kind: "Traditional tale and textual tradition",
      text: "The tale is in Borrow (tale 26), Wesselski (1911) and Barnham (1923). Hamadani's words are quoted by Parsa from an earlier source.",
    },
    today:
      "We all have cauldrons that gave birth: an error in our favour, a rumour that flatters us, a statistic we like. The test is whether we would believe the same reasoning if it ran the other way.",
    checks: [
      {
        prompt: "Why did the owner accept that the cauldron had given birth?",
        options: ["He believed in miracles", "It brought him a free saucepan", "The Hoja was a judge", "He was not paying attention"],
        answer: 1,
        explanation: "The impossible was profitable, so he accepted it.",
      },
      {
        prompt: "What is the Hoja's final argument?",
        options: [
          "Cauldrons are alive",
          "If you believed it could bear a child, you should believe it can die",
          "He will pay for it",
          "The saucepan was his",
        ],
        answer: 1,
        explanation: "He turns the owner's own reasoning back on him.",
      },
      {
        prompt: "Which teaching of Hamadani does the lesson pair with this tale?",
        options: [
          "The stream and the sea",
          "Freeing oneself from the faults of others by attending to one's own",
          "Reading eight pages a day",
          "Silent remembrance",
        ],
        answer: 1,
        explanation: "The owner sees the Hoja's trick but not his own greed.",
      },
      {
        prompt: "What is the modern lesson?",
        options: [
          "Never lend anything",
          "Test whether you would accept the same reasoning if it went against you",
          "Avoid coppersmiths",
          "Jokes are always unfair",
        ],
        answer: 1,
        explanation: "A rule accepted only when it profits us is not a rule we believe.",
      },
    ],
    further: [{ label: "Next: Soup of the soup of the hare", to: "/academy/hoja/soup-of-the-soup-of-the-hare" }],
  },
  {
    course: "hoja",
    slug: "soup-of-the-soup-of-the-hare",
    number: 4,
    title: "Soup of the soup of the hare",
    question: "How far can a connection stretch before nothing is left of it?",
    minutes: 12,
    status: "editor-review",
    passage: {
      text: [
        "One day a man coming from the country brought the Cogia a hare. The Cogia, with much politeness and civility, gave him some broth to eat. At the end of a week he came again; but the Cogia appearing to have forgot him, said, 'Who may you be?' 'I am the person who brought the hare,' said the man; whereupon the Cogia again entertained him.",
        "After some days a number of men made their appearance and wanted to be entertained. 'Who may you be?' said the Cogia. 'We are the neighbours of the man who brought you the hare,' said they. A few days after a whole troop of men arriving, the Cogia asked them who they were? 'We are the neighbours of the neighbours of the man who brought the hare,' said they. 'You are quite welcome,' said the Cogia, and placed before them a large jar of pure water; on seeing which they said, 'What is this?' 'The water of the water of the hare is what it is,' said the Cogia.",
      ],
      source: `${BORROW} Tale 85.`,
    },
    reading: [
      {
        heading: "Thinner and thinner",
        paragraphs: [
          "The first visitor brought a real gift and received real hospitality. Each new group claims the same welcome through a longer chain: the neighbour, then the neighbour's neighbour. The Hoja answers in kind. The connection has been watered down, so the soup is too, until only water is left.",
        ],
      },
      {
        heading: "Chains in the Sufi orders",
        paragraphs: [
          "Sufism is built on chains of transmission: each master received from a master before him. That makes the hare's soup a very Sufi joke. A real link to a living teacher carries something; a claimed link, repeated at second and third hand, may carry only the name. This is why the Sufi Atlas marks every link on its lineage pages by the kind of evidence behind it, from documented companionship to later memory.",
          "Parsa, introducing the sayings of Baha al-Din Naqshband, quotes a couplet about what really draws a heart to a master: \"Miracles are not the cause of faith: / it is the scent of kinship that draws like to like.\" Kinship of spirit is not a matter of who knew whom. The neighbours of the neighbours have the hare's name, but not its taste.",
        ],
      },
    ],
    terms: [
      { term: "silsila", arabic: "سلسلة", meaning: "chain of transmission in a Sufi order" },
      { term: "nisba", arabic: "نسبة", meaning: "attribution; a spiritual connection to a master" },
    ],
    evidence: {
      kind: "Traditional tale and textual tradition",
      text: "The tale is in Borrow (tale 85), Wesselski (1911) and Barnham (1923). The couplet is quoted by Parsa in the preface of the Qudsiyya (printed page 3), from the Sufi Atlas translation in progress.",
    },
    today:
      "Names travel further than substance: the friend of a friend of someone famous, the quote that has been shared so often no one knows its source. The Hoja's jar of water asks what is actually left after so many hands.",
    checks: [
      {
        prompt: "What does the Hoja serve the neighbours of the neighbours?",
        options: ["Hare stew", "Bread", "A jar of pure water", "Nothing"],
        answer: 2,
        explanation: "\"The water of the water of the hare.\"",
      },
      {
        prompt: "Why does the lesson call this a very Sufi joke?",
        options: [
          "Because hares are sacred",
          "Because Sufism rests on chains of transmission, which can be real or merely claimed",
          "Because the Hoja was a dervish",
          "Because soup is a ritual meal",
        ],
        answer: 1,
        explanation: "A real link carries something; a claimed link may carry only the name.",
      },
      {
        prompt: "According to the couplet Parsa quotes, what draws like to like?",
        options: ["Miracles", "Wealth", "The scent of kinship", "Fame"],
        answer: 2,
        explanation: "\"Miracles are not the cause of faith: it is the scent of kinship that draws like to like.\"",
      },
      {
        prompt: "How does the Sufi Atlas treat links between masters?",
        options: [
          "It accepts every claim",
          "It marks each link by the kind of evidence behind it",
          "It lists only documented links",
          "It does not discuss lineages",
        ],
        answer: 1,
        explanation: "The lineage pages label links by evidence, from documented companionship to later memory.",
      },
    ],
    further: [
      { label: "Lineages of the Atlas", to: "/lineages" },
      { label: "Next: The Day of Judgment is tomorrow", to: "/academy/hoja/judgment-is-tomorrow" },
    ],
  },
  {
    course: "hoja",
    slug: "judgment-is-tomorrow",
    number: 5,
    title: "The Day of Judgment is tomorrow",
    question: "What happens when people use sacred words to get what they want?",
    minutes: 12,
    status: "editor-review",
    passage: {
      text: [
        "Cogia Nasr Eddin Efendi had a lamb which he had fattened to a high degree. One day some of his friends having assembled, said, 'Let us get the lamb from the Cogia and feast upon it.' So coming to the Cogia as quick as possible, they said, 'O Cogia, to-morrow is the Day of Judgment; what would you do with this lamb? Come, take it, and let us eat it.'",
        "The Cogia, however, would not believe them. Coming again, however, they said the same thing, and the Cogia, at last believing their words were true, slaughtered the lamb, and, taking it on his back, he carried it to the public walk, and, lighting a fire, he began to prepare a roast. Presently, stripping their bodies, they delivered their clothes to the Cogia, and each went aside to sleep.",
        "Whereupon the Cogia, taking their garments, flung them all into the fire and burnt them. In a little time, their bellies becoming hungry from the sleep they had had, they came again, and saw that their garments were nearly reduced to a coal. Whereupon they said to the Cogia, 'Who burnt our clothes?' 'My dear friends,' replied the Cogia, 'to-morrow is the Day of Resurrection, so what need can you have of clothes?'",
      ],
      source: `${BORROW} Tale 23.`,
    },
    reading: [
      {
        heading: "Who is the joke on?",
        paragraphs: [
          "The friends never believed the end of the world was near. They borrowed the most serious words in their religion to get a free dinner. The Hoja simply takes their words seriously, and their clothes go into the fire with the logic they used.",
          "Notice what the tale does not mock. The Day of Judgment is not the joke, and neither is faith in it. The joke is on people who use sacred language as a tool for appetite. That line matters: this course never laughs at God, the prophets, scripture or sincere believers, and neither do the best Hoja tales.",
        ],
      },
      {
        heading: "Desire and truthfulness",
        paragraphs: [
          "Parsa quotes al-Hujwiri on exactly this mechanism: \"Desire never accords with truthfulness. It constantly seeks something along a crooked way to cling to.\" (The Decisive Discourse, printed page 6.) The friends' desire was a roast lamb, and the crooked way it found was a pious sentence.",
          "The seven duties of Module 2 of the Parsa course warn readers not to bend sacred words to their own ends. The Hoja's friends broke that rule for a meal, and paid with their coats.",
        ],
      },
    ],
    terms: [
      { term: "Yawm al-Qiyāma", arabic: "يوم القيامة", meaning: "the Day of Resurrection" },
      { term: "hawā", arabic: "هوى", meaning: "desire, caprice of the self" },
    ],
    evidence: {
      kind: "Traditional tale and textual tradition",
      text: "The tale is in Borrow's 1884 translation (tale 23). The Hujwiri passage is quoted by Parsa from Unveiling the Veiled.",
    },
    today:
      "Sacred and serious words are still borrowed for appetite: in advertising, in politics, in religious fundraising. The Hoja's answer is not cynicism about the words. It is taking them more seriously than the people using them.",
    checks: [
      {
        prompt: "Why did the friends say the Day of Judgment was tomorrow?",
        options: ["They feared it", "They wanted to eat the Hoja's lamb", "A preacher told them", "It was a festival"],
        answer: 1,
        explanation: "They used a sacred belief as a trick to get a feast.",
      },
      {
        prompt: "What is the tale laughing at?",
        options: [
          "Belief in the Day of Judgment",
          "People who use sacred words for their appetites",
          "The Hoja's cooking",
          "Lambs",
        ],
        answer: 1,
        explanation: "The joke is on the misuse of sacred language, not on the belief itself.",
      },
      {
        prompt: "Complete al-Hujwiri's sentence: \"Desire never accords with …\"",
        options: ["patience", "truthfulness", "learning", "poverty"],
        answer: 1,
        explanation: "\"Desire never accords with truthfulness.\"",
      },
      {
        prompt: "Which of these would this course never make the target of a joke?",
        options: ["A greedy host", "A boastful scholar", "Scripture or sincere believers", "A cheating merchant"],
        answer: 2,
        explanation: "The humour exposes ego and show; it never mocks God, the prophets, scripture or sincere believers.",
      },
    ],
    further: [
      { label: "Parsa, Module 2: the seven duties", to: "/academy/parsa/seven-duties-first-four" },
      { label: "Next: Afandi of Bukhara", to: "/academy/hoja/afandi-of-bukhara" },
    ],
  },
  {
    course: "hoja",
    slug: "afandi-of-bukhara",
    number: 6,
    title: "Afandi of Bukhara",
    question: "What did the Hoja become when he crossed into Central Asia?",
    minutes: 15,
    status: "editor-review",
    passage: {
      text: [
        "A visiting scholar ate roasted chickpeas at Afandi's house and could not stop praising them. \"Where do you buy them?\" he asked. Afandi named the stall in the bazaar. The scholar bought a whole sack of the same chickpeas, roasted them at home, and found them tasteless. He came back to complain. Afandi shrugged: \"You bought the chickpeas. You did not buy the hand that roasts them.\"",
      ],
      source:
        "Freely retold from an Uzbek Afandi tale (Ne'mat Aminov, Afandining yigirma to'rt qiyofasi, Tashkent 2001, tale 648). Retelling and closing line by the Sufi Atlas editors.",
      note: "Freely retold tale: the plot is traditional; the words are ours.",
    },
    reading: [
      {
        heading: "From efendi to Afandi",
        paragraphs: [
          "In Central Asia the Hoja lost his Anatolian village and gained a new home. As Afandi, or Nasriddin Afandi, he lives in Bukhara and the towns of the Ferghana valley, argues with emirs and judges, and outwits the rich bey of the district. Uzbek collectors have gathered his tales in great numbers: the anthology of Ne'mat Aminov holds more than a thousand of them, organised as \"Afandi's twenty-four faces\".",
          "The Central Asian Afandi is sharper with power than the Anatolian Hoja. Many tales set him against a judge or a ruler, and the joke usually falls on rank that has forgotten justice.",
        ],
      },
      {
        heading: "Three short tales, freely retold",
        paragraphs: [
          "The chickpeas. The scholar can buy the same input but not the skill. In al-Ghazali's three degrees, which Parsa quotes in Module 1, this is the difference between knowledge and tasting: \"participation in the state itself is tasting\". No one can buy another person's taste.",
          "The man in between. A judge once called Afandi clever and a merchant called him a fool. \"Then I am one man,\" said Afandi, \"standing between your two opinions.\" Praise and blame both belong to the speaker; the people of blame, from Lesson 2, would have smiled.",
          "The new judge. When an old neighbour was appointed judge, he passed Afandi in the street as if he did not know him. Afandi went to his house the next day. \"I heard you had disappeared,\" he said, \"so I came to ask after you.\" Rank had made a man vanish, and Afandi paid him a condolence visit.",
        ],
      },
      {
        heading: "Why the masters kept laughing",
        paragraphs: [
          "The Khwajagan, the Naqshbandis and the Yasawis lived in the same towns where these tales were told. Their teaching on humility, on the vanity of rank and on the difference between hearsay and tasting runs alongside Afandi's jokes. Laughter is one of the oldest ways a tradition keeps itself honest: it lets students see their own ego before it hardens into a pelisse.",
        ],
      },
    ],
    terms: [
      { term: "Afandi", meaning: "the Central Asian Nasreddin" },
      { term: "bey (bek)", meaning: "a local lord or official" },
      { term: "dhawq", arabic: "ذوق", meaning: "tasting: knowledge by direct experience" },
    ],
    evidence: {
      kind: "Living reception and freely retold tradition",
      text: "The three tales are freely retold from Aminov's 2001 anthology (tales 648, 488 and 497); the wording is the editors'. Aminov's collection gathers Uzbek oral and printed tradition; individual tales are not dated.",
    },
    today:
      "Courses, books and online programmes sell chickpeas. Many of them are good. But the course you are taking cannot sell you the hand that roasts them; that comes from practice, and, for those who seek it, from sitting with someone who has roasted for years.",
    checks: [
      {
        prompt: "What could the scholar not buy in the bazaar?",
        options: ["The chickpeas", "The salt", "The hand that roasts them", "The pan"],
        answer: 2,
        explanation: "The input can be bought; the skill cannot.",
      },
      {
        prompt: "Which of al-Ghazali's three degrees does the chickpea tale illustrate?",
        options: ["Knowledge by demonstration", "Tasting", "Faith by hearing", "None of them"],
        answer: 1,
        explanation: "\"Participation in the state itself is tasting\": no one can buy another's taste.",
      },
      {
        prompt: "Why did Afandi pay a condolence visit to the new judge?",
        options: [
          "The judge had fallen ill",
          "Since his promotion the judge acted as if he did not know his old neighbour",
          "The judge had moved away",
          "Afandi wanted a favour",
        ],
        answer: 1,
        explanation: "Rank had made the man \"disappear\", so Afandi came to ask after him.",
      },
      {
        prompt: "How does the Central Asian Afandi differ from the Anatolian Hoja, according to the lesson?",
        options: [
          "He never jokes",
          "He is sharper with power: many tales set him against judges and rulers",
          "He is a woman",
          "He only tells religious stories",
        ],
        answer: 1,
        explanation: "The joke usually falls on rank that has forgotten justice.",
      },
    ],
    further: [
      { label: "Parsa, Module 1: three ways of knowing", to: "/academy/parsa/three-ways-of-knowing" },
      { label: "Back to Turaniya", to: "/academy#doors" },
    ],
  },
];
