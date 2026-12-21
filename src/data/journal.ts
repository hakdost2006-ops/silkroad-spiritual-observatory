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
    "slug": "loud-and-silent-remembrance",
    "title": "Loud and silent: how the masters argued about remembrance and music",
    "dek": "Yasawīs remembered God aloud, Naqshband in silence, and the Chishtīs of Delhi with music. The new translations let these schools speak for themselves, and show that the old argument was conducted with more courtesy than its reputation suggests.",
    "date": "2026-12-20",
    "category": "Schools",
    "readingMinutes": 8,
    "published": true,
    "body": [
      {
        "paragraphs": [
          "Every Sufi path is built around dhikr, the remembrance of God. But the paths of Central Asia and India disagreed sharply about its outward form. Should the names of God be said aloud, in a circle, or held silently in the heart? Should the gathering include samāʿ, listening to poetry sung to music, or should music be kept out of the lodge altogether?",
          "These questions divided the Yasawiyya from the Naqshbandiyya, and both of them from the Chishtiyya of Delhi. Several of the books we have just translated record the argument from the inside. This article describes what they say. It is history, not instruction: we describe practices as the sources describe them, and do not teach them."
        ]
      },
      {
        "heading": "Yasawī and the scholar who came to object",
        "paragraphs": [
          "The loud remembrance (dhikr-i jahr) was the mark of Khwāja Aḥmad Yasawī's followers in the Turkic lands. Its opponents called it an innovation. A story told in Khwāja Aḥrār's circle, and preserved in the Aḥwāl wa sukhanān, shows how the Naqshbandis themselves remembered this dispute.",
          "Ṣūfī Muḥammad Dānishmand, “a very knowledgeable and God-fearing man”, heard that Yasawī had set people to the loud remembrance, and “it came into his mind to go and stop the Sultan from this, because it was an innovation.” He never delivered his objection. Yasawī, the story says, knew he was coming, and by the time they met the scholar had become his disciple. Aḥrār's circle used the story to explain the old saying that Yasawī had “one and a half disciples”: Dānishmand was the whole one.",
          "It is worth noticing who is telling the story. Aḥrār's order practised silent remembrance. Yet his circle told a story in which the critic of loud remembrance is won over, not vindicated."
        ]
      },
      {
        "heading": "Naqshband in a loud circle",
        "paragraphs": [
          "Naqshband himself was trained in a circle that remembered God aloud. Bāqir's life of Naqshband describes the companions of his first master, Sayyid Amīr Kulāl, through the eyes of a sceptic: “Among your companions we see only that on Monday and Friday evenings they keep to the duty (wazīfa) of loud dhikr.” Amīr Kulāl's answer was that the people of perfection were sitting there, but the critic could not see them.",
          "Naqshband, guided by what Bāqir describes as a vision of the earlier master ʿAbd al-Khāliq Ghijduwānī, held to the silent form instead. This difference set him apart from his teacher's circle and later became the mark of his order. Bāqir does not hide the friction it caused. He even records that, at a time when Naqshband was busy enforcing the Law, a party of scholars rode to Amīr Kulāl's village of Sūkhār to object to the loud form, and that the Amīr agreed to stop.",
          "Yet the same book closes the story with reconciliation. On his deathbed, Bāqir says, Amīr Kulāl sent his companions to follow Naqshband. When they objected that Naqshband “has not followed you in loud dhikr”, the old master answered that what passed over Naqshband was “certainly founded on a wisdom from God”."
        ]
      },
      {
        "heading": "“I do not do this, and I do not deny it”",
        "paragraphs": [
          "Music was a separate question. Here too the sources are more nuanced than the later stereotype of the austere Naqshbandi.",
          "Khwāja Aḥrār, in the Silsilat al-ʿārifīn, recalls an old man from Khwārazm who had kept Naqshband's company but loved dance and music. He and his friends once brought a singer, a drum and a flute into Naqshband's gathering, to see what he would say. Naqshband stayed, did not forbid it, and said: “I do not do this, and I do not deny it.”",
          "Aḥrār then explains, in the same passage, why some of the later shaykhs had allowed samāʿ. Disciples worn down by discipline, he says, sometimes fall into weariness and despair; music of “the lawful kind” could lift that weariness so that “they might return to their works with fresh, intense longing and keen delight.” It could also break through the dry spells of the path, when “the sharpness of longing wanes in long separation.” This is a description of other people's reasons, not a recommendation. But it is offered with understanding, not contempt."
        ]
      },
      {
        "heading": "A family that said no",
        "paragraphs": [
          "Amīr Kulāl's own descendants took a firmer line. In the family history written by his great-grandson, the dying master's testament warns his companions: “You must not attend gatherings of samāʿ, that is, of dancers, and you must not sit with them, for the company of that crowd kills the heart, because that crowd has no true state.”",
          "Even here there is a qualification. The true man of state, the testament goes on, is one who would not notice if a knife were plunged into him during samāʿ. The objection is to imitation, to people who dance without having the state that dancing is supposed to express."
        ]
      },
      {
        "heading": "Delhi: music as a gift",
        "paragraphs": [
          "In Delhi, in the early fourteenth century, around the time Naqshband was born, the Chishtī master Niẓām al-Dīn Awliyāʾ was teaching a different view. His table talk, the Fawāʾid al-fuʾād, which we have begun to translate, treats samāʿ as one of the ways divine blessing reaches a person. In recitation and in samāʿ, he says, “a blessedness is gained, and it is of three kinds: lights (anwār), states (aḥwāl) and traces (āthār).” Lights touch the spirit, states the heart, and traces the limbs.",
          "Niẓām al-Dīn was generous to those who did not share his taste. He repeated a remark of the great Central Asian master Najm al-Dīn Kubrā about the Baghdad shaykh Shihāb al-Dīn Suhrawardī, who did not listen to music: “Every blessing that is possible for a human being has been given to Shaykh Shihāb al-Dīn, except the taste for samāʿ.” And he told admiringly how Suhrawardī once arranged a samāʿ for a guest, then spent the night in prayer in a corner and in the morning said: “I knew nothing of it.”"
        ]
      },
      {
        "heading": "An argument among friends",
        "paragraphs": [
          "Put side by side, these passages show three schools with real differences. The Yasawīs remembered God aloud; the Naqshbandis held remembrance in silence; the Chishtīs listened to music. The differences were argued seriously, sometimes bitterly. The Silsila records a quarrel in Kish between a scholar and a shaykh who practised loud remembrance, which grew so heated that Aḥrār stepped in to protect the scholar from the shaykh's angry followers.",
          "But what stands out in the sources is how often the masters refused to turn the difference into condemnation. Yasawī wins over his critic. Amīr Kulāl blesses the disciple who left his practice. Naqshband neither joins the music nor forbids it. Niẓām al-Dīn honours the shaykh who could not hear the singers. The disagreement was about the form of remembrance. On its aim, the masters agreed.",
          "All the books quoted here are draft translations from the Persian, awaiting our editor's review."
        ]
      }
    ],
    "related": [
      {
        "label": "Khwāja Aḥmad Yasawī",
        "href": "/masters/ahmad-yasawi"
      },
      {
        "label": "Bahāʾ al-Dīn Naqshband",
        "href": "/masters/bahauddin-naqshband"
      },
      {
        "label": "Niẓām al-Dīn Awliyāʾ",
        "href": "/masters/nizam-al-din-awliya"
      },
      {
        "label": "Amīr Kulāl and Naqshband: two memories of one bond",
        "href": "/journal/amir-kulal-and-naqshband-two-memories"
      },
      {
        "label": "Fawāʾid al-fuʾād (edition)",
        "href": "/editions/fawaid-al-fuad"
      }
    ],
    "sources": [
      "Aḥwāl wa sukhanān-i Khwāja ʿUbaydallāh Aḥrār, ed. ʿĀrif Nawshāhī, Khawāriq-i ʿādāt, anecdote 178 (printed p. 671). Sufi Atlas draft translation.",
      "Muḥammad Bāqir, Maqāmāt-i Khwāja Naqshband, printed pp. 15–17 (the vision), 35–37 (Amīr Kulāl's circle, his last illness), 109 (the scholars at Sūkhār). Sufi Atlas draft translation.",
      "Mawlānā Muḥammad Qāḍī, Silsilat al-ʿārifīn, pp. 129–130 (on samāʿ), 278–279 (the quarrel in Kish). Sufi Atlas draft translation.",
      "Mawlānā Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl, printed pp. 57–58 (the testament on samāʿ). Sufi Atlas draft translation.",
      "Amīr Ḥasan Sijzī, Fawāʾid al-fuʾād, ed. Latif Malik, printed pp. 56–57, 60. Sufi Atlas draft translation."
    ]
  },
  {
    "slug": "ahrar-letters-to-herat-jami-navoi",
    "title": "Letters to Herat: Khwāja Aḥrār writes to Jāmī and Nawāʾī",
    "dek": "In the late fifteenth century the Naqshbandi master of Samarqand kept up a correspondence with the two great men of Timurid Herat, the poet Jāmī and the statesman ʿAlī Shīr Nawāʾī. His short letters, now translated, show a Sufi network used for one purpose above all: to protect ordinary people from the state.",
    "date": "2026-12-20",
    "category": "History",
    "readingMinutes": 7,
    "published": true,
    "body": [
      {
        "paragraphs": [
          "In the second half of the fifteenth century the Timurid world had two capitals of culture. Samarqand, north of the Amu Darya, was the seat of Khwāja ʿUbaydallāh Aḥrār (1404–1490), the master of the Naqshbandi order, whose word carried weight with the princes who ruled there. Herat, to the south, was the court of Sultan Ḥusayn Bāyqarā, where ʿAbd al-Raḥmān Jāmī (1414–1492) wrote his poetry and his lives of the saints, and where Amīr ʿAlī Shīr Nawāʾī (1441–1501) served as the sultan's companion and minister and wrote the works that made Chaghatay Turkic a literary language.",
          "Jāmī was a Naqshbandi himself and admired Aḥrār deeply. Nawāʾī was Jāmī's close friend and disciple. A handful of Aḥrār's letters to the two men survive, gathered by the modern editor of Aḥrār's papers from Timurid sources. We have now translated them, in draft, as part of the Aḥwāl wa sukhanān volume. They are short, plain and practical. What they ask for, again and again, is help for people in trouble."
        ]
      },
      {
        "heading": "“Keep your noble mind under the burden of service”",
        "paragraphs": [
          "The one letter addressed to Nawāʾī himself answers a rumour. Word had reached Samarqand that the minister was tired of court life and thinking of withdrawing from the sultan's service. Aḥrār, who had never met him, wrote to ask him to stay:",
          "“After the presentation of neediness, the submission of this poor one is that this poor one greatly longs to be honoured once with meeting you. I do not know how or when this felicity may come about. It is heard that, because of events, you sometimes become weary of attending on His Majesty. The request is that, so as to help the Muslims, you keep your noble mind under the burden of service.”",
          "It is a striking request from a Sufi master. The ordinary Sufi advice to a weary courtier would be to leave the world. Aḥrār asks Nawāʾī to remain in it, because his place at the sultan's side lets him lift burdens from other people. And he promises that the inner life will not suffer for it, but grow: “such an opening will appear in your heart that, in the very midst of outward dispersion, taste, witnessing and presence with God (glory be to Him) will increase.”",
          "The letter ends with a sentence that could stand as a summary of Aḥrār's whole public life: “To grieve for the Muslims at this time, when no one grieves for them, seems the best of works.”",
          "It is reported that Nawāʾī kept the original of this letter among his papers. Whether or not that is so, he did stay at court for most of his life, and he spent his wealth on mosques, schools, hospitals and caravanserais across Khurasan."
        ]
      },
      {
        "heading": "A message passed through Jāmī",
        "paragraphs": [
          "Most of the letters to Herat went to Jāmī, and some of them were really meant for Nawāʾī and, through him, for the sultan. In one, Aḥrār asks Jāmī to visit the minister from time to time and to stiffen his resolve: “the request from you is that from time to time you go to attend on Mawlānā ʿAlī Shīr (God make eternal the shade of his kindness), bring this poor one's prayer to his noble mind, and ask that, purely for the sake of God (glory be to Him), he have no hesitation or worry in conveying to His Majesty what must be conveyed.”",
          "The reason he gives is the same argument he used with every ruler: “What is good for the Muslims is in truth His Majesty's good in both worlds.” A just ruler, in this view, is not doing his subjects a favour. He is securing his own salvation.",
          "Other letters to Jāmī are requests for particular people. One asks him to look kindly on a group of amirs from Samarqand who had crossed into Khurasan without permission and were pressing Aḥrār to intercede. Another commends a man of Marv who had helped Aḥrār on a journey long before, and asks Jāmī to repay the debt on his behalf: “Until now no repayment of that kindness has come from this poor one.”"
        ]
      },
      {
        "heading": "The master's own longing",
        "paragraphs": [
          "Not all the letters are business. Two of them, written to Jāmī, are almost private confessions. In one Aḥrār speaks of “the ruin of my states” and asks Jāmī to keep towards him “the way of compassion, which belongs to the character of the noble.” In the other he writes of his wish to come to Herat in person: “the longing and desire to kiss the threshold is great.”",
          "It is unusual to see the most powerful Sufi of his age write in this register to a younger contemporary. The language is the courteous humility of Persian letter-writing, and should not be read too literally. But it also shows the friendship between the two men. Jāmī, for his part, honoured Aḥrār in verse: his poem Tuḥfat al-aḥrār, “The Gift of the Free”, is dedicated to him, and its title plays on his name."
        ]
      },
      {
        "heading": "The same voice at home",
        "paragraphs": [
          "The Herat letters are not a special case. Aḥrār wrote the same way to the rulers and amirs of Samarqand. In the year 880 (1475–76) a heavy levy known as the “ten-eleven” was laid on the poor. Aḥrār wrote to the ruler offering his own camels, horses and sheep, and added: “If you have mercy on the Muslims, we too will be in their line; and if the Muslims are to suffer hardship, at least let us not be separated from them.”",
          "On another occasion, when the amirs were raising unlawful levies, he left the city and sent them a note of two lines: “one, 'Patience is the key to relief'; two, 'Do not, do not, lest you regret it and it turn out badly.'” In a third, he asks a sultan to free a man's son who was being held “without legal ground”.",
          "Our earlier article on why Aḥrār farmed explains the background. Because he lived from his own land and not from princely gifts, he could speak to princes without fear. These letters show what he did with that freedom."
        ]
      },
      {
        "heading": "Why these letters matter",
        "paragraphs": [
          "For readers in Uzbekistan and Afghanistan, Jāmī and Nawāʾī are national classics, and Aḥrār is a revered saint whose shrine stands in Samarqand. These letters show the three of them as people in a working relationship: a master in one capital, a poet and a minister in the other, passing requests back and forth across the Amu Darya for the sake of people who could not speak for themselves.",
          "They also correct a common picture of Sufism as a turning away from politics. In Aḥrār's circle, the inner life and public responsibility were one work. The highest service a man at court could do, he told Nawāʾī, was to stay there and carry other people's burdens.",
          "The letters are part of our draft translation of the Aḥwāl wa sukhanān volume, awaiting our editor's review. The translations are our own, from the Persian."
        ]
      }
    ],
    "related": [
      {
        "label": "Khwāja ʿUbaydallāh Aḥrār",
        "href": "/masters/khwaja-ahrar"
      },
      {
        "label": "ʿAbd al-Raḥmān Jāmī",
        "href": "/masters/abd-al-rahman-jami"
      },
      {
        "label": "The Sayings, Letters and Wonders of Khwāja Aḥrār (edition)",
        "href": "/editions/ahwal-ahrar"
      },
      {
        "label": "“We are farmers”: why Khwāja Aḥrār chose the plough",
        "href": "/journal/why-khwaja-ahrar-farmed"
      }
    ],
    "sources": [
      "Aḥwāl wa sukhanān-i Khwāja ʿUbaydallāh Aḥrār, ed. ʿĀrif Nawshāhī: Ruqaʿāt (letters) 15–21, 31 and 35, printed pp. 556–560 and 566–567. Sufi Atlas draft translation.",
      "Further reading: Jo-Ann Gross and Asom Urunbaev, The Letters of Khwāja ʿUbayd Allāh Aḥrār and his Associates (Brill, 2002)."
    ]
  },
  {
    "slug": "why-khwaja-ahrar-farmed",
    "title": "“We are farmers”: why Khwāja Aḥrār chose the plough over the patron",
    "dek": "The greatest Naqshbandi master of the fifteenth century was also one of the largest landowners of Transoxiana. His own sayings, now translated, explain why he chose to farm, what it cost him, and why his followers were told to hide their path inside ordinary work.",
    "date": "2026-12-20",
    "category": "Masters",
    "readingMinutes": 8,
    "published": true,
    "body": [
      {
        "paragraphs": [
          "Khwāja ʿUbaydallāh Aḥrār (1404–1490) is remembered in two ways that seem hard to join. To the Naqshbandi order he is the master who carried the silent path of Bahāʾ al-Dīn Naqshband to the centre of Timurid life in Samarqand. To historians he is also one of the great landholders of his age, whose farms, orchards and endowments are documented in deeds and letters that still survive. How did a Sufi master become a farmer on that scale, and what did he think he was doing?",
          "Two books written by people who sat with him answer in his own words. The Silsilat al-ʿārifīn by Mawlānā Muḥammad Qāḍī, his disciple, and the collected sayings in Aḥwāl wa sukhanān both preserve his explanation. Both are now in our translation, in draft."
        ]
      },
      {
        "heading": "A hot day at Gāzurgāh",
        "paragraphs": [
          "Aḥrār traced the decision to one day in Herat when he was a young seeker. It was Ramaḍān and very hot. He went to sit with a famous shaykh who was in retreat at the shrine of Khwāja ʿAbdallāh Anṣārī at Gāzurgāh. The crowd was so large that there was no shade left, so he sat in the sun all day, pouring water on his clothes to stay cool. At sunset everyone broke the fast together.",
          "The next day he learned where the meal had come from. In the words of the Silsila: “it came out that the food assigned for the shaykh and his companions had been assigned from the public endowments. I was greatly pained at seeing this. Seeing such things was what moved me to concern myself with farming, to bind myself to means and to set my hand to the world.”",
          "The collection of his sayings gives the same reason in a single sentence: “the reason [I took up] farming and worldly means was that the shaykhs of Herat needed to humour the amirs and rulers and accepted their gifts. This manner was very hard for me and did not seem good.”",
          "This is the heart of it. Aḥrār did not farm because he despised the spiritual life or because he loved wealth. He farmed so that he would never have to eat at a patron's table, or live on funds set aside for the poor."
        ]
      },
      {
        "heading": "Hiding the path inside work",
        "paragraphs": [
          "The choice became a rule for his circle. The Khwājagān before him had already held that the seeker should be inwardly with God while outwardly among people. Aḥrār made ordinary earning the very place where that inner life was kept hidden: “our belief is that people should hide their way in the way of earning and farming. Some people have thought earning a hindrance, have withdrawn their hands from it and chosen the way of seclusion and cutting off. Since this way is not our belief, their affair does not prosper.”",
          "He gave his friends two honest options. Either “they accept something from a lawful source and busy themselves with farming, and guard themselves in all their occupations, as is the way of the poor of the house of the Khwājagān”, or they give themselves up entirely and lose their own wants in the service of another. What he did not allow was the middle path of living on other people's gifts while calling it renunciation.",
          "Work, in this view, does not interrupt the inner life; it tests it. Even a quarrel over a field could be a lesson. The Silsila records his description of the Khwājagān way: “if, say, someone is a farmer and quarrels with his partners over farming, his quarrel should be outward only; inwardly there should be no quarrel at all.”",
          "He could even find the divine names at the dinner table. Eating bread, he remarked that it was tasty, and asked how it could not be, “when it is the place where the name al-Qayyūm, 'the Self-Subsisting Sustainer,' appears, just as farmers are the places where the name al-Razzāq, 'the Provider,' appears?”"
        ]
      },
      {
        "heading": "“We are farmers”",
        "paragraphs": [
          "Aḥrār also used farming as a picture of how a master's company works. Some came to him hoping that, one day, a spiritual gift would simply be handed to them. He refused that hope plainly: “Whoever profits now, in cash, from our company and sitting with us, may it be blessed for him. But if he is waiting for something to reach him from us [later], tell him not to trouble himself in vain, for we are farmers and know nothing but farming. Credit is nothing; one must cling to cash.”",
          "A farmer does not sell promises. He works the field in front of him and gathers what grows. In the same passage Aḥrār says that, as a young man, he had gone from master to master believing that a perfect man's glance would do the work for him, and found instead that “the work had fallen to me: I must strive”. Company with the masters was real, but it had to be received now, in the present, and it could not replace one's own effort."
        ]
      },
      {
        "heading": "What the choice cost",
        "paragraphs": [
          "Aḥrār did not pretend that the world could be handled without risk. In the same passage where he tells the Gāzurgāh story, he adds a frank admission: “But once I had allowed the world, it took hold entirely, and harm reached the household of my children and companions. In the end it became clear that the great ones gave up the world because of these accidents.”",
          "Not everyone accepted his position either. The Silsila records a rival shaykh who wrote to a Timurid amir complaining that “a man whose buying and selling, farming and agriculture are not straight by the law of the Sharīʿa should have so much weight in your hearts”. The book answers with Aḥrār's anger and a hagiographic story of the critic's downfall; we read that ending as the loyalty of a disciple, not as history. But the complaint itself is worth noticing. Aḥrār's wealth was an open question even in his lifetime."
        ]
      },
      {
        "heading": "Wealth as a shield for others",
        "paragraphs": [
          "What made the choice more than a private scruple was what Aḥrār did with the standing it gave him. Because he did not depend on rulers, he could ask things of them. The best known case is the tamghā, a Mongol-era trade tax that the jurists counted unlawful. He once asked Sultan Abū Saʿīd to excuse a single man from it, and then reproached himself for asking so little: “For the tamghā is unlawful to take from anyone. What befitted a high aspiration was to have asked for all of it.” According to the Silsila, the sultan soon after remitted the tax.",
          "His letters to princes, also in our translation, use the same freedom. A master who eats from his own field can tell a sultan the truth."
        ]
      },
      {
        "heading": "Reading Aḥrār today",
        "paragraphs": [
          "For readers who come to Sufism through stories of renunciation, Aḥrār can be a surprise. His path did not run away from fields, markets and courts; it ran through them. The masters before him had said that the seeker should be alone in the crowd. Aḥrār showed what that could mean in the economy of a whole region: to work, to own, to trade and to govern, while keeping the heart where it belongs and refusing to live on what belongs to the poor.",
          "His own warning stands beside that ideal. The world, once allowed in, takes hold. Aḥrār's sayings are worth reading precisely because he kept both truths in view.",
          "Both books are draft translations awaiting our editor's review. Quotations are from our own translations of the Persian."
        ]
      }
    ],
    "related": [
      {
        "label": "Khwāja ʿUbaydallāh Aḥrār",
        "href": "/masters/khwaja-ahrar"
      },
      {
        "label": "The Chain of the Gnostics (edition)",
        "href": "/editions/silsilat-al-arifin"
      },
      {
        "label": "The Sayings, Letters and Wonders of Khwāja Aḥrār (edition)",
        "href": "/editions/ahwal-ahrar"
      },
      {
        "label": "The Naqshbandiyya",
        "href": "/orders/naqshbandiyya"
      }
    ],
    "sources": [
      "Mawlānā Muḥammad Qāḍī, Silsilat al-ʿārifīn, pp. 140 (the farmer's quarrel), 147–148 (the tamghā), 180 (“we are farmers”), 245 (Gāzurgāh and the turn to farming), 279 (a critic's letter). Sufi Atlas draft translation.",
      "Aḥwāl wa sukhanān-i Khwāja ʿUbaydallāh Aḥrār, ed. ʿĀrif Nawshāhī: first collection of sayings, saying 278 (printed p. 210); second collection, sayings 54, 88 and 145 (printed pp. 514, 522, 534). Sufi Atlas draft translation.",
      "Further reading: Jo-Ann Gross and Asom Urunbaev, The Letters of Khwāja ʿUbayd Allāh Aḥrār and his Associates (Brill, 2002), on his estates and correspondence."
    ]
  },
  {
    "slug": "amir-kulal-and-naqshband-two-memories",
    "title": "Amīr Kulāl and Naqshband: two memories of one bond",
    "dek": "Two fifteenth-century books tell how the potter-saint of Sūkhār trained, tested and finally let go of Bahāʾ al-Dīn Naqshband. One was written by Naqshband's followers, the other by Amīr Kulāl's great-grandson. Read side by side, they share the same stories and part ways on what those stories meant.",
    "date": "2026-12-20",
    "category": "Masters",
    "readingMinutes": 10,
    "published": true,
    "body": [
      {
        "paragraphs": [
          "Every order remembers its founder's teacher. The Naqshbandiyya remembers Sayyid Amīr Kulāl, the potter and former wrestler of Sūkhār near Bukhara, as the man who gave Bahāʾ al-Dīn Naqshband his first training and then sent him on. Amīr Kulāl's own family remembered him differently: as the head of a house of guides whose line passed to his son Amīr Ḥamza. Both memories survive in Persian books that we have now translated in full draft.",
          "The first is Muḥammad Bāqir's Maqāmāt-i Khwāja Naqshband, a life of Naqshband written by a disciple of his circle in the fifteenth century. The second is the Maqāmāt-i Amīr Kulāl by Mawlānā Shihāb al-Dīn, Amīr Kulāl's great-grandson. They were written from two houses with two loyalties, and yet they tell many of the same stories, sometimes with the same verses. Bāqir even names his source for some of them: “the treatise of Sayyid Amīr Kulāl”.",
          "We set the two accounts beside each other here, not to decide which one is true, but to show how one bond between a master and a disciple was remembered by the people who inherited each side of it."
        ]
      },
      {
        "heading": "The sword that would not cut",
        "paragraphs": [
          "Both books begin the bond in the same unlikely place: Naqshband as a young executioner at a Mongol court. In the family's version he serves “before the king Qazan Sulṭān”; in Bāqir's he is “an executioner and servant of Sulṭān Khalīl”. A condemned man is brought to him, and three blows of the sword do nothing. Each time, the man's lips move.",
          "Asked what he is reciting, the man names his shaykh. The family book has him say: “My shaykh is Amīr Kulāl, God's mercy upon him.” Naqshband throws down the sword and draws the lesson both books share. In Bāqir's words: “one who protects his disciple in this world from the harm of the sword can be hoped to protect him from the fire of Hell too.”",
          "The picture of Naqshband as a khan's executioner is unusual, and our translators have flagged it for the editor. What matters here is that both houses agreed on how the story began: with Amīr Kulāl's power reaching Naqshband before Naqshband ever reached him."
        ]
      },
      {
        "heading": "The coat in the kiln",
        "paragraphs": [
          "Amīr Kulāl kept his family's craft. Both books place a lesson at his potter's kiln in the village of Khwāja Mubārak near Nasaf. Naqshband is set to tend the fire; the heat is unbearable, and he throws his old sheepskin coat into the flames. The master tells him to go in and bring it out. Naqshband protests: “Master, if this coat were made of stone and iron, it would have melted by now.”",
          "Here the two memories start to differ in texture. Bāqir, citing Amīr Kulāl's own treatise, gives the master's answer and a single line of verse: “No one roasts again what is already burned.” The family book is earthier and goes further. It explains that the coat was full of lice, which is why Naqshband threw it off. And it adds a teaching that Bāqir does not have: “Going in is one thing, and being brought in is another.” Then Naqshband steps into the kiln and brings the coat out “whole, so that not one strand of its wool had been burnt.”",
          "For the family, the point is the master's command: what is done at a guide's order is safe, what is done on one's own account is not. It is a theme their book returns to again and again."
        ]
      },
      {
        "heading": "The sheep and the thought of nearness",
        "paragraphs": [
          "In both books Naqshband, sitting with Amīr Kulāl, privately thinks that no one is closer to the master than he is. A sheep is brought as a gift, and Naqshband wishes that Mawlānā ʿĀrif were there to cook it. The master tells him to call ʿĀrif. He calls softly three times, and ʿĀrif walks in at once, annoyed: “Do you want to make me known to the whole world?”",
          "The lesson is the same in both, almost word for word. Bāqir has the master say: “Bahāʾ al-Dīn, you have seen who has been nearest among them. Beware: put away seeing yourself. Nothing is worse for a man than self-regard.” The family book adds a detail that sharpens the wonder: Naqshband objects that ʿĀrif is far away in Karmīna, while they are in the region of Nasaf.",
          "That both houses kept this story matters. It is a story in which Naqshband is corrected, not praised, and Mawlānā ʿĀrif, not Naqshband, is shown as the hidden one nearest the master."
        ]
      },
      {
        "heading": "Sent away, and the gambler's answer",
        "paragraphs": [
          "The most moving episode in both books is the night Naqshband is turned away from his master's door. In Bāqir's account Naqshband tells it himself. He arrives in winter, his feet torn by thorns, and the master says: “Put him out of here at once.” In the family's account the dismissal is quieter and stranger: “Bahāʾ al-Dīn, go; you have no more need of us.”",
          "On the road back to the city Naqshband passes a gambling house. A man who has lost everything is still asking for one more throw, ready to stake his own life. Both books quote the same quatrain at this point, and both put the same reproach in Naqshband's mouth. Bāqir: “Shame on you, Bahāʾ al-Dīn, that on this path you should be less than a gambler.” The family book: “Bahāʾ al-Dīn, on this road you have proved less than a gambler. Shame on you, Bahāʾ al-Dīn!”",
          "He goes back and lays his head on the threshold through a night of snow. At dawn the master steps out and his foot falls on Naqshband's head. Here the two memories give the master different words. In Bāqir he says: “My son, this robe of good fortune fits and suits your upright stature,” and draws the thorns from his feet with his own hand. In the family book he says: “Son Bahāʾ al-Dīn, rise. Just as our foot is on your head, the heads of all creatures will be at your feet.” And the family adds: “That very night Khwāja Bahāʾ al-Dīn reached perfection.”",
          "It is worth noticing that the family book, written to honour Amīr Kulāl's own line, gives Naqshband the greater promise in this scene."
        ]
      },
      {
        "heading": "Where the memories part: the release",
        "paragraphs": [
          "After the shared stories the two books divide, and they divide over the question every lineage cares about most: who carried the master's work forward.",
          "Bāqir tells of a formal release. In front of the companions Amīr Kulāl says that he has fulfilled Bābā Sammāsī's charge to train Naqshband, and then: “The bird of your spirituality has come out of the egg of humanity; but the bird of your aspiration has flown high. Now you have permission and leave: wherever a scent reaches your nostrils, from Turk or Tajik, seek it.” Bāqir also preserves Naqshband's own candid comment on that permission: “If we had stayed in the same form, following the Amīr, we would have been farther from trial and nearer to safety.”",
          "Bāqir does not hide that the parting had friction. In a later chapter he explains that “one of the necessities of love is jealousy”, and that for this reason Amīr Kulāl forbade some companions from following Naqshband in his early days, and made one of them, Shaykh Khusraw, swear not to keep his company. The difference between them had a visible form. Amīr Kulāl's circle performed the remembrance of God aloud; Naqshband held to silent remembrance. Bāqir even records a party of scholars riding to Sūkhār to object to the loud form. These are matters of history in the sources, and we describe them as such.",
          "Bāqir closes the story with a deathbed scene: “in his last illness Sayyid Amīr Kulāl directed all the companions to follow our Khwāja.” When the companions object that Naqshband had not followed him in loud remembrance, the master answers that what passes over Naqshband “is certainly founded on a wisdom from God”."
        ]
      },
      {
        "heading": "Where the memories part: the succession",
        "paragraphs": [
          "The family book tells the last days quite differently. Amīr Kulāl gives a long testament on knowledge and the Law: keep company with scholars, keep far from the dancing gatherings of samāʿ, act on resolve and not on dispensations. Then he turns to his four sons and commends each to one of his senior companions. The eldest, Amīr Burhān, he commends to Naqshband.",
          "He asks which of his sons will take on the service. All four decline. After a long silence he points to his third son: “The spirits of the shaykhs, God's mercy upon them, have also pointed to you.” Amīr Ḥamza protests that he is not fit for it, and his father answers: “Son, this has been laid in you as a trust. Whether you accept it or refuse it, it is not a matter of choice.”",
          "The book dates his death precisely: “at the time of true dawn on Thursday, the eighth of the month of Jumādā I, in the year seven hundred and seventy-two”, that is, in November 1370. And it ends the scene with Naqshband, not as rival heir but as honoured disciple: “Mawlānā ʿĀrif and Khwāja Bahāʾ al-Dīn committed him to the earth, as Ḥaḍrat Amīr's testament had been.”"
        ]
      },
      {
        "heading": "Two memories, one bond",
        "paragraphs": [
          "Read together, the books do not contradict each other as much as one might expect. Both agree that Amīr Kulāl trained Naqshband, tested him hard, turned him away and took him back. Both agree that he valued him above most of his companions, and both put Naqshband at his master's grave. They agree, too, that the two men differed over loud and silent remembrance.",
          "Where they part is on what the master left behind. For Naqshband's followers, Amīr Kulāl's last word was to send his whole circle after Naqshband. For Amīr Kulāl's descendants, his last act was to place the trust in his own son, while commending another son to Naqshband's care. Each house kept the memory that explained its own existence. Neither memory needs to be called false for the other to be true: a master can release one great disciple to found something new and still hand his own house to his son.",
          "What the two books give us, side by side, is rare: a founding story seen from both ends. That is why we have published the two translations together, and why each master's page on the Atlas now shows what the sources say in their own words.",
          "Both translations are drafts awaiting our editor's review. Quotations are from our own translations of the Persian, cited by printed page."
        ]
      }
    ],
    "related": [
      {
        "label": "Sayyid Amīr Kulāl",
        "href": "/masters/sayyid-amir-kulal"
      },
      {
        "label": "Bahāʾ al-Dīn Naqshband",
        "href": "/masters/bahauddin-naqshband"
      },
      {
        "label": "The Stations of Amīr Kulāl (edition)",
        "href": "/editions/maqamat-amir-kulal"
      },
      {
        "label": "The Stations of Khwāja Naqshband (edition)",
        "href": "/editions/maqamat-naqshband"
      },
      {
        "label": "The Khwājagān",
        "href": "/orders/khwajagan"
      }
    ],
    "sources": [
      "Muḥammad Bāqir, Maqāmāt-i Khwāja Naqshband, printed pp. 13–14 (the sword), 23–24 (turned out), 25 (the kiln), 31–35 (the sheep, the release), 33 and 37 (last illness), 108–109 (jealousy and Shaykh Khusraw). Sufi Atlas draft translation.",
      "Mawlānā Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl, ed. Ghulam Mustafa Khan, printed pp. 33–36 (the sword, the kiln, the sheep), 48–49 (sent away, the night in the snow), 49–61 (testament, succession, death and burial). Sufi Atlas draft translation."
    ]
  },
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
          "We are honest about method. The translations are made from named source editions and checked by the editor, and every page says how far its review has gone. We would rather open these texts carefully now than leave them closed for another generation.",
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
          "The Atlas's English translation now covers the whole printed text, 528 pages. It is a research translation. The first 116 pages have passed a stronger review; the rest is a draft still being checked. The first course module, built on pages 2 to 8, is in editorial review and will open on the Academy page when it passes.",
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
