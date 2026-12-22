// The Chishtiyya portal: from Chisht to Delhi.
// Every quotation below is taken verbatim from the Sufi Atlas draft translations
// (Munir Samarkandi and the Navoi Society) and cited by the printed page of the edition used.
// Status: draft for the editor's review. Not to be published before review.

export type ChishtiEvidence =
  | "Historical record"
  | "The master's own words"
  | "Later hagiography"
  | "Living reception";

export type ChishtiQuote = {
  text: string;
  speaker: string;
  source: string;
};

export type ChishtiChapter = {
  id: string;
  number: string;
  era: string;
  place: string;
  register: ChishtiEvidence;
  title: string;
  opening: string;
  paragraphs: string[];
  quotes?: ChishtiQuote[];
  boundary: string;
  sources: { label: string; href?: string }[];
};

export const chishtiRoute = [
  ["10th century", "A village on the Hari Rud", "Chisht, near Herat", "chisht"],
  ["c. 1190", "The road to India", "Sistan · Lahore · Ajmer", "road-to-india"],
  ["1236-1356", "The great shaykhs of Delhi", "Delhi · Ajodhan", "delhi-shaykhs"],
  ["Always", "Listening (samāʿ)", "The khānqāh", "sama"],
  ["1910 to today", "The line in the West", "London · Suresnes · Richmond", "west"],
] as const;

export const chishtiEvidenceKey: { label: ChishtiEvidence; description: string }[] = [
  {
    label: "Historical record",
    description:
      "Dates, places, rulers and buildings attested by contemporary chronicles, inscriptions or several independent witnesses.",
  },
  {
    label: "The master's own words",
    description:
      "Table talk (malfūẓ) written down in the master's lifetime by a disciple who sat in the gathering, such as the Fawāʾid al-fuʾād.",
  },
  {
    label: "Later hagiography",
    description:
      "Lives written generations later, and the sayings ascribed to the first masters in books now judged later compositions. Precious as memory, not as record.",
  },
  {
    label: "Living reception",
    description:
      "Shrines, ʿurs festivals, qawwali and the living orders that carry the Chishti name today.",
  },
];

export const chishtiAtAGlance = [
  ["Origin", "Chisht, a small town on the Hari Rud east of Herat, 10th century"],
  ["Flourished", "India, from Muʿīn al-Dīn's settlement at Ajmer around 1190"],
  ["Hallmarks", "Samāʿ, poverty, the open kitchen, distance from the court"],
  ["Branches", "Niẓāmī (through Niẓām al-Dīn) and Ṣābirī (through ʿAlī Ṣābir)"],
  ["Key texts", "Fawāʾid al-fuʾād, Khayr al-majālis, Siyar al-awliyāʾ, Jawāmiʿ al-kalim"],
  ["Today", "Shrines across South Asia; in the West, the Inayatiyya and its sister orders"],
] as const;

export const chishtiJourney: ChishtiChapter[] = [
  {
    id: "chisht",
    number: "01",
    era: "Tenth to twelfth century",
    place: "Chisht · Herat",
    register: "Historical record",
    title: "A village that gave its name to a path",
    opening:
      "Chisht is a small town in the valley of the Hari Rud, about a hundred kilometres east of Herat. Its name now stands for the best-loved Sufi order of South Asia.",
    paragraphs: [
      "The order takes its name from a place, not a founder. In the tenth century a Syrian master, Abū Isḥāq Shāmī, settled at Chisht, and a line of local shaykhs grew up around him: Abū Aḥmad Abdāl, his son Abū Muḥammad, and the long-lived Mawdūd Chishtī. Jāmī in Herat and Navoi after him counted these 'masters of Chisht' among the Khurasani saints.",
      "This was the same Khurasan that produced the Khwājagān of Bukhara. Mawdūd is remembered in Balkh and Bukhara, and the Chishtī masters were part of the wider Persian-speaking world of khānqāhs that ran from Nishapur to Transoxiana. The domes that still stand at Chishti Sharif date from the Ghurid period, when the dynasty that would conquer northern India ruled this valley.",
      "When the line crossed into India, it carried this Khurasani inheritance with it. The Persian of its table talk, its stories of Abū Saʿīd, Najm al-Dīn Kubrā and Sayf al-Dīn Bākharzī, and its sense of belonging to the older Sufism of the east are visible on almost every page of the Delhi records.",
    ],
    boundary:
      "The names and order of the early masters of Chisht are known from later Persian dictionaries (Jāmī, Navoi). Few contemporary documents survive from the village itself.",
    sources: [
      { label: "Jāmī, Nafaḥāt al-uns (notices of the Chishtī masters)" },
      { label: "Navoi, Nasāʾim al-maḥabba (Sufi Atlas draft translation)" },
    ],
  },
  {
    id: "road-to-india",
    number: "02",
    era: "c. 1190-1236",
    place: "Sistan · Lahore · Ajmer",
    register: "Later hagiography",
    title: "The road to India",
    opening:
      "Muʿīn al-Dīn Ḥasan Sijzī, a man of Sistan, became the disciple of Khwāja ʿUthmān Hārwanī and carried the Chishti line to Ajmer, in Rajasthan, in the years when the Ghurids were conquering northern India.",
    paragraphs: [
      "ʿAbd al-Ḥaqq Dihlawī, writing in the 1590s, says that Muʿīn al-Dīn spent twenty years in his master's service, carrying his bedding on journeys and at home, before he was made his successor. He settled at Ajmer, the old capital of the Chauhan rajahs, and died there in 633/1236. His tomb became the greatest Sufi shrine of India.",
      "His successor Quṭb al-Dīn Bakhtiyār came from Ūsh in the Ferghana valley. The Chishtī line that reached Delhi was thus Khurasani and Transoxianan at its root: a master from Sistan, a disciple from Ferghana, and, a generation later, the poet Amīr Khusraw, whose father had come from Kesh near Samarqand.",
      "Almost everything we know of Muʿīn al-Dīn comes from later books. The sayings below are those that ʿAbd al-Ḥaqq quotes from the Dalīl al-ʿārifīn, a collection presented as Muʿīn al-Dīn's words but now judged a later composition. They are given here as the voice in which later generations remembered him.",
    ],
    quotes: [
      {
        text: "In whomever these three qualities are found, know for certain that God Most High loves him: first, generosity like the generosity of the sea; second, compassion like the compassion of the sun; and [third,] humility like the humility of the earth.",
        speaker: "Saying ascribed to Muʿīn al-Dīn, from his master ʿUthmān Hārwanī",
        source: "ʿAbd al-Ḥaqq Dihlawī, Akhbār al-akhyār, pp. 44–45, quoting the Dalīl al-ʿārifīn",
      },
      {
        text: "The dervish is one who does not turn away disappointed whoever comes to him in need.",
        speaker: "Saying ascribed to Muʿīn al-Dīn",
        source: "ʿAbd al-Ḥaqq Dihlawī, Akhbār al-akhyār, p. 46",
      },
    ],
    boundary:
      "Muʿīn al-Dīn's settlement at Ajmer and his death date are accepted. The sayings ascribed to him come from a collection that fourteenth-century Chishti masters in Delhi already said their predecessors had not written.",
    sources: [
      { label: "ʿAbd al-Ḥaqq Dihlawī, Akhbār al-akhyār, pp. 43–47 (Sufi Atlas draft translation)" },
      { label: "Jamālī, Siyar al-ʿārifīn, ch. 1 (Sufi Atlas draft translation)" },
    ],
  },
  {
    id: "delhi-shaykhs",
    number: "03",
    era: "1236-1356",
    place: "Delhi · Ajodhan",
    register: "The master's own words",
    title: "The great shaykhs of Delhi and the Punjab",
    opening:
      "Four generations made the Chishtiyya the order of Delhi: Quṭb al-Dīn Bakhtiyār Kākī, Farīd al-Dīn Ganj-i Shakar of Ajodhan, Niẓām al-Dīn Awliyāʾ, and Naṣīr al-Dīn Chirāgh-i Dihlī.",
    paragraphs: [
      "Quṭb al-Dīn Bakhtiyār lived and died in Delhi; his shrine stands at Mehrauli, near the Qutb Minar. His disciple Farīd al-Dīn Masʿūd withdrew to Ajodhan (now Pakpattan) on the Sutlej, where he received all comers. Verses in the Punjabi of his circle entered the Guru Granth Sahib of the Sikhs under the name of Shaikh Farīd.",
      "Farīd's disciple Niẓām al-Dīn Awliyāʾ (d. 725/1325) kept an open house at Ghiyāthpūr outside Delhi for over fifty years. From 1308 his disciple, the poet Amīr Ḥasan Sijzī, wrote down what he said, session by session, in the Fawāʾid al-fuʾād. Niẓām al-Dīn read the pages himself. This is the founding book of the Persian malfūẓ, and the best window we have onto a Sufi gathering of the Middle Ages.",
      "His successor Naṣīr al-Dīn Maḥmūd, 'the Lamp of Delhi', stayed in the city through the hard reign of Muḥammad ibn Tughluq; his talk is preserved in the Khayr al-majālis. One of his disciples, Sayyid Muḥammad Gīsū Darāz, carried the line south to Gulbarga in the Deccan after Tīmūr's sack of Delhi in 1398, and his son recorded his talk in the Jawāmiʿ al-kalim.",
    ],
    quotes: [
      {
        text: "The way of dervishhood is this: whoever comes, after the greeting, food should be set before him, and after that he should be occupied with stories and talk.",
        speaker: "Niẓām al-Dīn Awliyāʾ",
        source: "Fawāʾid al-fuʾād, p. 130",
      },
      {
        text: "There is nothing better than giving food to people.",
        speaker: "Niẓām al-Dīn Awliyāʾ",
        source: "Fawāʾid al-fuʾād, p. 27",
      },
    ],
    boundary:
      "These lives are documented by disciples who knew the masters: Amīr Ḥasan, Ḥamīd Qalandar (Khayr al-majālis) and Amīr Khwurd (Siyar al-awliyāʾ). Miracle stories in the same books are told as the disciples heard them.",
    sources: [
      { label: "Amīr Ḥasan Sijzī, Fawāʾid al-fuʾād, ed. M. L. Malik, Lahore 1966 (Sufi Atlas draft translation, complete)" },
      { label: "Ḥamīd Qalandar, Khayr al-majālis, ed. K. A. Nizami, Aligarh 1959 (Sufi Atlas draft translation, complete)" },
      { label: "Amīr Khwurd, Siyar al-awliyāʾ, Delhi 1302/1885 (Sufi Atlas draft translation, complete)" },
    ],
  },
  {
    id: "way",
    number: "04",
    era: "Thirteenth and fourteenth centuries",
    place: "The khānqāh",
    register: "The master's own words",
    title: "The way of the Chishtis",
    opening:
      "The Chishti house was open: a kitchen that fed whoever came, a master who did not go to court, and a life of poverty sustained by unsolicited gifts (futūḥ).",
    paragraphs: [
      "The Delhi masters refused land grants and kept their distance from sultans. Jamālī tells how Niẓām al-Dīn, told that the sultan had just given away fifty thousand dinars, asked his friends which was worth more: the sultan's gift, or the keeping of a promise he had made to them. The lives of the masters describe gifts given away as soon as they arrived, so that nothing was stored for the next day.",
      "Feeding people stands at the centre. The Fawāʾid returns to it again and again: the guest is greeted, fed, and only then spoken to. Disputes among dervishes, the courtesies of master and disciple, repentance and its keeping, patience and sincerity of intention fill the rest of the talk, illustrated with stories of the Chishti masters and of the older masters of Khurasan.",
      "The tomb became the heart of the order after the master's death. The ʿurs, the anniversary of a saint's passing, is still kept at Ajmer, Mehrauli, Pakpattan and Nizamuddin with recitation and music. This page describes these practices; it does not teach them.",
    ],
    boundary:
      "The ideals are stated in the masters' own words. How far every Chishti house lived by them is another question, and the same books record quarrels, rivalries and lapses.",
    sources: [
      { label: "Fawāʾid al-fuʾād, pp. 27, 130 and passim" },
      { label: "Jamālī, Siyar al-ʿārifīn, p. 73 (Sufi Atlas draft translation)" },
    ],
  },
  {
    id: "sama",
    number: "05",
    era: "Thirteenth and fourteenth centuries",
    place: "Delhi",
    register: "The master's own words",
    title: "Listening (samāʿ)",
    opening:
      "Samāʿ, 'listening', is the gathering in which Sufi poetry is sung and heard. For the Chishtis it was a path of the heart; for the jurists of Delhi it was a matter of dispute.",
    paragraphs: [
      "Niẓām al-Dīn defended samāʿ against its opponents, but on strict conditions. He set out four elements: the singer, what is sung, the listener, and the instrument. The singer must be a grown man, the verses must be decent, the listener must listen for God, and the pipes and strings must be absent. In his view, what made samāʿ fruitful was the listener's inner state, not the music.",
      "His successor Naṣīr al-Dīn held the same line. Instruments, he said, are forbidden by consensus, while samāʿ itself, with its conditions, is permitted for those fit for it. Yet in the same gatherings he told stories of samāʿ's power: 'for the people of samāʿ, samāʿ is the medicine for all pains.'",
      "The most famous Chishti death is a death in samāʿ. Niẓām al-Dīn told how Quṭb al-Dīn Bakhtiyār, hearing a verse sung in a gathering, was seized by it, asked for it again and again for four days, and died on the fifth night. Later Chishti music, and the qawwali that grew from it, claimed Amīr Khusraw as its founder. That claim belongs to the tradition; the fourteenth-century records do not confirm it.",
    ],
    quotes: [
      {
        text: "Samāʿ is the touchstone of men's strength.",
        speaker: "Niẓām al-Dīn Awliyāʾ",
        source: "Fawāʾid al-fuʾād, p. 75",
      },
      {
        text: "A person who has taste (dhawq) and pain (dard): if he hears a single verse from a singer, tenderness appears in him, whether there are instruments present or not.",
        speaker: "Niẓām al-Dīn Awliyāʾ",
        source: "Fawāʾid al-fuʾād, p. 165",
      },
      {
        text: "Wherever several things are present, there is samāʿ. What are those things? The one who makes heard (musmiʿ), what is heard (masmūʿ), the listener (mustamiʿ) and the instrument of samāʿ.",
        speaker: "Niẓām al-Dīn Awliyāʾ",
        source: "Fawāʾid al-fuʾād, p. 418",
      },
      {
        text: "Look, Badr al-Dīn! The friends of God have no death.",
        speaker: "Quṭb al-Dīn Bakhtiyār in a dream, as told by Niẓām al-Dīn",
        source: "Fawāʾid al-fuʾād, p. 246",
      },
      {
        text: "And the purpose in samāʿ is the gathering of [one's] concern and the turning of the heart on one thing, and the emptying of the heart of everything but that one thing.",
        speaker: "Gīsū Darāz",
        source: "Jawāmiʿ al-kalim, p. 152",
      },
    ],
    boundary:
      "The conditions and the debates are recorded in the masters' own table talk. The link between their samāʿ and later qawwali, and the attribution of its forms to Amīr Khusraw, is living tradition rather than fourteenth-century record.",
    sources: [
      { label: "Fawāʾid al-fuʾād, pp. 75, 165, 246, 384, 418" },
      { label: "Khayr al-majālis, pp. 42–43" },
      { label: "Jawāmiʿ al-kalim, p. 152" },
      { label: "Regula Burckhardt Qureshi, Sufi Music of India and Pakistan (further reading)" },
    ],
  },
  {
    id: "two-ways",
    number: "06",
    era: "Fourteenth century",
    place: "Delhi and Bukhara",
    register: "The master's own words",
    title: "The listening way and the silent way",
    opening:
      "Around the time Niẓām al-Dīn was teaching in Delhi, Bahāʾ al-Dīn Naqshband was born near Bukhara. Both lines came out of Khurasan, and on samāʿ they gave opposite answers.",
    paragraphs: [
      "The Khwājagān of Bukhara kept their remembrance silent and kept music out of the lodge. The family book of Amīr Kulāl, Naqshband's teacher, puts in his dying testament a warning against 'gatherings of samāʿ, that is, of dancers'. The Chishtis of Delhi, by contrast, made listening a gate of grace, though under conditions that a strict Bukharan jurist might have recognised.",
      "The two schools are closer than they look. Both distrusted imitation and display; both measured the practice by the inner state of the one who took part. The Atlas's journal essay on loud and silent remembrance sets the passages side by side.",
    ],
    boundary:
      "Both positions are quoted from the masters' own circles. Neither tradition is presented here as the correct one.",
    sources: [
      { label: "Mawlānā Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl, pp. 57–58 (Sufi Atlas draft translation)" },
      { label: "Sufi Atlas Journal: Loud and silent remembrance", href: "/journal/loud-and-silent-remembrance" },
    ],
  },
  {
    id: "branches",
    number: "07",
    era: "1356 onward",
    place: "Deccan · Bengal · Gangoh",
    register: "Historical record",
    title: "Branches and later history",
    opening:
      "After Naṣīr al-Dīn there was no single head in Delhi. The line spread with its disciples to the provinces, and divided into two great branches.",
    paragraphs: [
      "Burhān al-Dīn Gharīb took the Niẓāmī line to Khuldabad in the Deccan, and Gīsū Darāz settled at Gulbarga, where his shrine is still a centre of pilgrimage. Other disciples carried it to Bengal, Gujarat and Malwa.",
      "The Ṣābirī branch, descended from Farīd's disciple ʿAlī Ṣābir of Kaliyar, grew in the Doab and found a home at Gangoh; through it the Chishti line passed into the scholarly world that later produced the seminary of Deoband. In the eighteenth century a Niẓāmī revival under Shāh Kalīm Allāh Jahānābādī and his successors renewed the older branch in Delhi and the Punjab.",
      "In Pakistan, India and Bangladesh today the Chishti shrines are among the most visited places of the subcontinent, and the ʿurs at Ajmer draws pilgrims of every faith.",
    ],
    boundary:
      "This chapter is a summary from published scholarship; the Atlas has not yet translated the later Chishti sources.",
    sources: [
      { label: "Carl W. Ernst and Bruce B. Lawrence, Sufi Martyrs of Love: The Chishti Order in South Asia and Beyond (2002)" },
      { label: "K. A. Nizami, studies of the Chishti masters (further reading)" },
    ],
  },
  {
    id: "west",
    number: "08",
    era: "1910 to today",
    place: "London · Suresnes · Richmond",
    register: "Living reception",
    title: "The Chishti line in the West",
    opening:
      "The first Sufi teacher to found an order in Europe and America was a Chishti musician from Baroda, Inayat Khan.",
    paragraphs: [
      "Inayat Khan (1882–1927) was a celebrated performer of Indian classical music before he took initiation from Sayyid Abū Hāshim Madanī, a Chishti master of Hyderabad, who sent him to the West. He left India in 1910, taught in America and Europe, and founded the Sufi Order in London; his summer school at Suresnes near Paris became its gathering place. He died in Delhi and is buried near the shrine of Niẓām al-Dīn.",
      "His son Pir Vilayat Inayat-Khan (1916–2004) led the order for most of the twentieth century. Today the Inayatiyya is led by Pir Zia Inayat-Khan, a scholar of Persian Sufism; sister organisations descended from Inayat Khan continue his work in Europe and elsewhere.",
      "Music, the universal care for all comers, and the language of love that runs from the Fawāʾid to Inayat Khan's own writings tie this modern line to its Delhi ancestors.",
    ],
    boundary:
      "This chapter describes living communities in neutral terms and links to their own accounts. It does not speak for them.",
    sources: [
      { label: "The Inayatiyya: Our Lineage", href: "https://inayatiyya.org/our-lineage/" },
    ],
  },
];

export const chishtiPlaces = [
  ["Chishti Sharif", "Herat province, Afghanistan", "The village of the first masters; Ghurid-period domes."],
  ["Ajmer", "Rajasthan, India", "Shrine of Muʿīn al-Dīn Chishtī (d. 1236)."],
  ["Mehrauli", "Delhi, India", "Shrine of Quṭb al-Dīn Bakhtiyār Kākī (d. 1235)."],
  ["Pakpattan (Ajodhan)", "Punjab, Pakistan", "Shrine of Farīd al-Dīn Ganj-i Shakar (d. 1265)."],
  ["Nizamuddin", "Delhi, India", "Shrine of Niẓām al-Dīn Awliyāʾ (d. 1325) and the tomb of Amīr Khusraw."],
  ["Khuldabad", "Maharashtra, India", "Shrine of Burhān al-Dīn Gharīb (d. 1337)."],
  ["Gulbarga", "Karnataka, India", "Shrine of Gīsū Darāz (d. 1422)."],
] as const;

export const chishtiSources = [
  {
    title: "Fawāʾid al-fuʾād",
    author: "Amīr Ḥasan Sijzī, table talk of Niẓām al-Dīn Awliyāʾ (1308–1322)",
    status: "Translated in full, five volumes. Draft awaiting the editor's review.",
  },
  {
    title: "Khayr al-majālis",
    author: "Ḥamīd Qalandar, table talk of Naṣīr al-Dīn Chirāgh-i Dihlī",
    status: "Translated in full. Draft awaiting the editor's review.",
  },
  {
    title: "Siyar al-awliyāʾ",
    author: "Amīr Khwurd (Sayyid Muḥammad Kirmānī), lives of the Chishti masters",
    status: "Translated in full. Draft awaiting the editor's review.",
  },
  {
    title: "Jawāmiʿ al-kalim",
    author: "Sayyid Muḥammad Akbar Ḥusaynī, table talk of Gīsū Darāz (1400–1401)",
    status: "Translated in full. Draft awaiting the editor's review.",
  },
  {
    title: "Siyar al-ʿārifīn",
    author: "Ḥāmid ibn Faḍlallāh Jamālī (d. 1536), lives of the Chishti and Suhrawardi masters",
    status: "Translated in full. Draft awaiting the editor's review.",
  },
  {
    title: "Akhbār al-akhyār (Chishti notices)",
    author: "ʿAbd al-Ḥaqq Muḥaddith Dihlawī (written 1588–1591)",
    status: "Thirty-two Chishti notices translated. Draft awaiting the editor's review.",
  },
  {
    title: "Anīs al-arwāḥ, Dalīl al-ʿārifīn, Rāḥat al-qulūb",
    author: "Ascribed to ʿUthmān Hārwanī, Muʿīn al-Dīn and Farīd al-Dīn",
    status:
      "Translated as later devotional works: modern scholarship, following fourteenth-century Chishti testimony, does not accept them as the masters' own words.",
  },
] as const;

export const chishtiFurtherReading = [
  "Carl W. Ernst and Bruce B. Lawrence, Sufi Martyrs of Love: The Chishti Order in South Asia and Beyond (2002)",
  "Bruce B. Lawrence, Nizam ad-din Awliya: Morals for the Heart (1992)",
  "Carl W. Ernst, Eternal Garden: Mysticism, History, and Politics at a South Asian Sufi Center (1992)",
  "Regula Burckhardt Qureshi, Sufi Music of India and Pakistan (1986)",
  "Khaliq Ahmad Nizami, The Life and Times of Shaikh Farid-u'd-Din Ganj-i-Shakar (1955)",
] as const;
