// Primary-source witnesses for the master pages, drawn from the Atlas translations.
// Every quotation is taken verbatim from the translator's draft and keyed to the printed page
// of the source edition. All these drafts await the editor's review.

export type MasterWitness = {
  work: string; // short title of the Atlas translation
  edition: string; // slug of its Atlas Library entry
  ref: string;
  text: string;
  note?: string;
};

export type MasterWitnessSet = { summary: string; witnesses: MasterWitness[] };

export const witnessStatusNote =
  "Quoted from the Atlas research translations, which are complete drafts awaiting the editor's review. Page references are to the printed source editions named in each Library entry.";

export const masterWitnesses: Record<string, MasterWitnessSet> = {
  "yusuf-hamadani": {
    summary: "Jāmī's Nafaḥāt gives Hamadānī's learned beginnings in Baghdad and his turn to discipline, and names the four deputies who held his place in turn: Barqī, Andāqī, Yasawī and Ghijduwānī. Silsilat al-ʿārifīn and the family history of Amīr Kulāl repeat the same succession, so three witnesses now agree on the common root of the Yasawī and Khwājagān lines.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 337",
        text: "He was an imam, a scholar, a gnostic devoted to the Lord, the possessor of states and abundant gifts, of wonders and lofty stations. … He heard hadith from a number of masters in Baghdad, Iṣfahān and Samarqand. Then he left all that, and took up the way of worship, discipline and struggle.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 339",
        text: "The deputies of Khwāja Yūsuf Hamadānī (God Most High sanctify his secret) are four: Khwāja ʿAbdallāh Barqī, Khwāja Ḥasan Andāqī, Khwāja Aḥmad Yasawī and Khwāja ʿAbd al-Khāliq Ghijduwānī (God Most High sanctify their secrets). After Khwāja Yūsuf, each of these four in turn held the place of summoning [others to God], and the other deputies stayed in his service out of courtesy.",
        note: "The same succession is told in Silsilat al-ʿārifīn and in the Maqāmāt-i Amīr Kulāl: three witnesses to the shared root of the Yasawī and Khwājagān lines.",
      },
    ],
  },
  "abd-al-khaliq-ghujdawani": {
    summary: "The new translations show how later generations remembered Ghijduwānī: Jāmī on the heart-remembrance he received from Khiḍr, Aḥrār quoting his saying \"Our way is seclusion in society\" some two and a half centuries later, and Amīr Kulāl's family sending its readers to his writings as the summary of the path.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 339",
        text: "His lesson of the remembrance of the heart came in his youth from Khwāja Khiḍr (peace be upon him), and he kept to that lesson. … From the beginning of his state to its end, his life was accepted and praised by all people.",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 125",
        text: "He said: \"Khwāja ʿAbd al-Khāliq Ghijduwānī (God hallow his secret) said: 'Our way is seclusion in society (khalwat dar anjuman).' Khwāja Awliyāʾ, one of Khwāja ʿAbd al-Khāliq's deputies, used to say: 'Seclusion in society means that through the domination of the inward connection, if, let us suppose, one goes into the bazaar, one hears no sound.'\"",
        note: "Khwāja Aḥrār quoting Ghijduwānī, some two and a half centuries later.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 339",
        text: "When Khwāja Aḥmad Yasawī set out for Turkistān, he told all the companions to follow Khwāja ʿAbd al-Khāliq.",
      },
    ],
  },
  "arif-riwgari": {
    summary: "Jāmī names Rīwgarī among Ghijduwānī's three deputies and the one through whom Naqshband's chain runs. Amīr Kulāl's great-grandson lists him in the same place in his family chain.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 341",
        text: "Khwāja ʿAbd al-Khāliq had three deputies: Khwāja Aḥmad Ṣiddīq, Khwāja ʿĀrif Rīwgarī and Khwāja Awliyā-yi Kalān. … The chain of discipleship of his lordship Khwāja Bahāʾ al-Ḥaqq wa-l-Dīn Naqshband (God Most High have mercy on him) goes back from this group to Khwāja ʿĀrif.",
        note: "The lithograph names three deputies; the later Rashaḥāt adds a fourth, Sulaymān Karmīnī.",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 116",
        text: "His devotion was to that intimate of the divine secrets, Khwāja ʿĀrif Riwgarī.",
        note: "Line of the chain written down by Amīr Kulāl's great-grandson, a family witness.",
      },
    ],
  },
  "mahmud-faghnawi": {
    summary: "Both Jāmī and the family chain of Amīr Kulāl place Anjīr-Faghnawī between Rīwgarī and ʿAzīzān. Little else about him survives in these sources, which is itself worth knowing.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 341",
        text: "He is one of the deputies of Khwāja ʿĀrif.",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 115",
        text: "His devotion was to that guide of God's servants, Khwāja Maḥmūd Anjīr Faghnawī …",
        note: "From the family chain at the end of the Maqāmāt-i Amīr Kulāl.",
      },
    ],
  },
  "azizan-ali-ramitani": {
    summary: "Jāmī preserves his craft as a weaver, the line of Rūmī said to point to him, and two of his short answers. Bāqir shows that Naqshband still called his circle \"disciples of the ʿAzīzān\".",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 341",
        text: "He had lofty stations and many manifest wonders, and he worked at the craft of weaving. … They asked him: \"What is faith?\" He said: \"Tearing away and joining.\" And they asked him: \"When should the latecomer rise to make up what he has missed?\" He said: \"Before dawn.\"",
      },
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 132",
        text: "The Khwāja smiled and said: \"We are disciples of the ʿAzīzān.\"",
        note: "Naqshband to the young Yaʿqūb Charkhī: two generations later the masters still named themselves after Rāmītanī.",
      },
    ],
  },
  "muhammad-baba-samasi": {
    summary: "Jāmī tells the story of \"the scent of a man\" at Qaṣr-i Hinduwān, and Bāqir and Jāmī both record Sammāsī's charge to Amīr Kulāl to train the child Bahāʾ al-Dīn.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 341",
        text: "It was he who, many times, as he passed by Qaṣr-i Hinduwān, said: \"From this earth comes the scent of a man; soon Qaṣr-i Hinduwān will become Qaṣr-i ʿĀrifān [the Palace of the Gnostics].\"",
      },
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 33",
        text: "\"My son Bahāʾ al-Dīn, the breath (the charge) of Ḥaḍrat Khwāja Muḥammad Bābā-yi Sammāsī, may God sanctify his secret, I have fulfilled completely in your regard. He had said: 'What I have done in training you, you are to do in turn for my son Bahāʾ al-Dīn, and spare nothing'; and I have done so.\"",
        note: "Amīr Kulāl speaking.",
      },
    ],
  },
  "sayyid-amir-kulal": {
    summary: "Two new sources change what we can say about Amīr Kulāl. His great-grandson's Maqāmāt gives the family's own history: the potter of Sūkhār, his last counsels on knowledge and the Law, the family's story of his refusal of Tīmūr's gifts, the exact day of his death in 772 (1370) and his burial by Mawlānā ʿĀrif and Naqshband. Bāqir and Jāmī tell the same years from Naqshband's side. Read the two together in the essay \"Two memories of one master\".",
    witnesses: [
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 49",
        text: "Friends, I give you this counsel: be always among the seekers of knowledge, and never set a foot outside the law of Muḥammad, upon him be peace, for every felicity of both worlds comes by that means.",
        note: "From his last counsels, as his great-grandson preserved them.",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 30",
        text: "\"Son, tell Amīr Tīmūr: if you wish to have a place on the road of God most High, take care to make godfearing and justice the mark of all your days. Moreover, dervishes are always busy praying for the believers. If they incline to the world, their prayer stays behind a veil.\"",
        note: "His answer when Tīmūr invited him to Samarqand; the family says he refused the province, the city and even his own village as gifts.",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 60",
        text: "This event took place at the time of true dawn on Thursday, the eighth of the month of Jumādā I, in the year seven hundred and seventy-two.",
        note: "8 Jumādā I 772, late November 1370. The family adds that Mawlānā ʿĀrif and Naqshband laid him in the earth at Sūkhār, as his testament asked.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 343",
        text: "\"I have dried these breasts for you. The bird of your spirit has come out of the egg of humanity, but the bird of your aspiration has flown high. Now you have leave: wherever a scent reaches your nostrils, from …",
        note: "Jāmī's version of the release of Naqshband; Bāqir tells it in almost the same words.",
      },
    ],
  },
  "bahauddin-naqshband": {
    summary: "Bāqir's Maqāmāt is the fullest life of Naqshband we have translated: his beginnings, his way and character, and more than a hundred stories. Jāmī gives the classical summary, Charkhī reports sayings he heard in person, and Amīr Kulāl's family tells the story of his training from the other side.",
    witnesses: [
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 53",
        text: "He said: \"Awareness in the breath (hūsh dar dam) and retreat in the crowd (khalwat dar anjuman); travel in the homeland; outwardly with creatures, inwardly with God, majestic is His majesty …",
        note: "His answer at Herat when Malik Ḥusayn asked whether his way used loud dhikr, retreat and samāʿ. He said: \"No.\"",
      },
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 39",
        text: "Our Khwāja owned no house; he lived like a stranger in a borrowed one. In winter there was rubbish in his house and mosque, and in summer an old reed mat and a broken jug. He had no maidservant and no manservant, and when he was asked the meaning of this he said: \"Lordship does not sit right with servanthood.\"",
      },
      {
        work: "Charkhī, Risāla-yi Unsiyya",
        edition: "charkhi-unsiyya",
        ref: "Risāla-yi Unsiyya, printed p. 233",
        text: "His lordship our Khwāja said: \"Once my own Amīr said to me: Until the morsel is pure, the goal is not reached.\"",
        note: "Charkhī heard this from Naqshband himself; \"my own Amīr\" is Amīr Kulāl.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 345",
        text: "He received the glance of acceptance as a son from Khwāja Muḥammad Bābā-yi Sammāsī, and instruction in the courtesies of the Path, in outward form, from Sayyid Amīr Kulāl, as has been told. But in truth he was an Uwaysī, and was trained by the spirit of Khwāja ʿAbd al-Khāliq Ghijduwānī.",
      },
    ],
  },
  "yaqub-charkhi": {
    summary: "We now have Charkhī's own treatise, the Unsiyya, which ends with sayings he heard from Naqshband and ʿAṭṭār, his own account of coming to Naqshband (in Bāqir and Jāmī), and Aḥrār's memory of how he first heard of him.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 358",
        text: "\"The first time I came to the company of the great Khwāja (God sanctify his secret), I asked him to accept me. He said: We do not act of ourselves. Tonight we shall see: if they accept you, we too will accept. No night ever passed harder for me than that one, for fear that the door of acceptance would be shut.",
      },
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 132",
        text: "Before I joined the Khwāja, may God sanctify his precious secret, I had received licence to give legal opinions from the great men of Bukhara and had resolved to go home. On my way back I met the Khwāja and humbled myself before him at length.",
        note: "Charkhī's own account, as Bāqir preserves it.",
      },
      {
        work: "Charkhī, Risāla-yi Unsiyya",
        edition: "charkhi-unsiyya",
        ref: "Risāla-yi Unsiyya, printed p. 223",
        text: "Know that I heard his lordship our Khwāja (God's mercy on him) say: \"Remembrance is the lifting of heedlessness; when heedlessness is lifted, you are one who remembers, even if you are silent\"",
        note: "From his own treatise, the Unsiyya.",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 126",
        text: "'At Halghatū there is a dear one, one of Khwāja Bahāʾ al-Dīn's deputies; they call him Mawlānā Yaʿqūb (God hallow both their secrets). This connection came to me from him.'",
        note: "Khwāja Aḥrār remembering how he first heard of Charkhī, his master.",
      },
    ],
  },
  "khwaja-ahrar": {
    summary: "Aḥrār is now the best-documented master in the Atlas. Silsilat al-ʿārifīn, by a disciple, records his table talk; the collected Aḥwāl wa sukhanān adds two further books of sayings, his letters to Sultan Abū Saʿīd, Nawāʾī and Jāmī, and a book of his wonders. In them he explains in his own words why he became a farmer, how to counsel kings, and what the \"poor man\" is.",
    witnesses: [
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 180",
        text: "\"Whoever profits now, in cash, from our company and sitting with us, may it be blessed for him. But if he is waiting for something to reach him from us [later], tell him not to trouble himself in vain, for we are farmers and know nothing but farming. Credit is nothing; one must cling to cash.\"",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 245",
        text: "Seeing such things was what moved me to concern myself with farming, to bind myself to means and to set my hand to the world. But once I had allowed the world, it took hold entirely, and harm reached the household of my children and companions.",
        note: "His own explanation of why he turned to farming: in Herat he saw a shaykh's table fed from public endowments.",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 183",
        text: "\"In counselling sultans one must keep to the way of wisdom and gentleness, and command and forbid in such a way that obedience and desisting follow, not say whatever comes to mind.\"",
      },
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 143",
        text: "the \"poor man\" is one whose wants have fallen away from him, and who has no object of desire except the Abiding Face.",
        note: "From the sayings written down by Mīr ʿAbd al-Awwal Nīshāpūrī.",
      },
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 556",
        text: "After the presentation of neediness, the submission of this poor one is that this poor one greatly longs to be honoured once with meeting you. … The request is that, so as to help the Muslims, you keep your noble mind under the burden of service.",
        note: "From his letter to ʿAlī Shīr Nawāʾī, asking him not to give up his post at court.",
      },
    ],
  },
  "abd-al-rahman-jami": {
    summary: "Our translation of the Central Asian lives in Jāmī's Nafaḥāt shows him as a historian of his own tradition, closing his account of the Khwājagān with the living Aḥrār. Aḥrār's letters include one addressed to him, and Silsilat al-ʿārifīn cites him as a witness.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 364",
        text: "Today the place where the signs of the Khwājagān appear, the gathering-point of their wonders and their saintship, the bond of their union and the means by which this noble chain holds together (God sanctify their spirits), is his lordship the Khwāja …",
        note: "Jāmī closing his account of the Khwājagān with the living Aḥrār.",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 135",
        text: "Mawlānā Nūr al-Dīn ʿAbd al-Raḥmān Jāmī said: \"I too heard these words from him.\"",
        note: "Jāmī as a witness to Muḥammad Pārsā's words, reported in Aḥrār's circle.",
      },
    ],
  },
  "najm-al-din-kubra": {
    summary: "Jāmī's notices of Kubrā and his circle are now translated in full: how he got his name, his disciples Majd al-Dīn Baghdādī, Ḥamūya, Bākharzī, Gīlī, Bābā Kamāl Jandī, Dāya and Lālā, and the scene in which Lālā leaves Yasawī's lodge to join him.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 375",
        text: "They say he was given the title al-Kubrā because in his youth, when he was busy acquiring learning, he defeated everyone he debated or disputed with …",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 390",
        text: "When Shaykh ʿAlī Lālā heard this name he sprang out of his seclusion and girded himself for the journey.",
        note: "The young Kubrā's fame reaching Yasawī's lodge in Turkistān.",
      },
    ],
  },
  "sayf-al-din-bakharzi": {
    summary: "Jāmī tells how Kubrā called Bākharzī out of his second forty-day retreat and sent him to Bukhārā, where he would make his name.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 386",
        text: "In the early days, when the shaykh had set him in seclusion, during his second forty-day retreat the shaykh came to the door of his cell, knocked on it with his blessed finger, and called out: \"Sayf al-Dīn!",
        note: "Kubrā then led him out of the cell and sent him to Bukhārā.",
      },
    ],
  },
  "ahmad-yasawi": {
    summary: "Jāmī has no notice of Yasawī, but shows him once in person, in his lodge in Turkistān. Aḥrār's circle told how Ṣūfī Muḥammad Dānishmand set out to censure his loud remembrance and became his disciple. Both Jāmī and Silsilat al-ʿārifīn count him among Hamadānī's four deputies.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 390",
        text: "At that time Shaykh ʿAlī Lālā was in Turkistān, in the lodge of Shaykh Aḥmad Yasawī. One day a man had come from Khwārazm.",
        note: "The only scene in the Nafaḥāt that shows Yasawī in person.",
      },
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 671",
        text: "When his holiness the Sultan, Khwāja Aḥmad Yasawī, came and set people to the loud remembrance (dhikr-i jahr), it came into his mind to go and stop the Sultan from this, because it was an innovation.",
        note: "Told in Aḥrār's circle of Ṣūfī Muḥammad Dānishmand, who set out to censure Yasawī and became his disciple.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 339",
        text: "When Khwāja Aḥmad Yasawī set out for Turkistān, he told all the companions to follow Khwāja ʿAbd al-Khāliq.",
      },
    ],
  },
  "sufi-muhammad-danishmand": {
    summary: "A story told in Aḥrār's circle and written down in the Khawāriq-i ʿādāt explains the saying that Yasawī had \"one and a half disciples\": Dānishmand was the whole one.",
    witnesses: [
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 671",
        text: "He used to say that Ṣūfī Muḥammad Dānishmand was a very knowledgeable and God-fearing man.",
      },
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 671",
        text: "The saying that \"his holiness the Sultan had one and a half disciples\" means this: the complete disciple was Ṣūfī Muḥammad, and the half disciple was Ḥakīm Ata, since Ata's work was completed with Ṣūfī Muḥammad.",
      },
    ],
  },
  "hakim-ata": {
    summary: "The same story from Aḥrār's circle calls Ḥakīm Ata the \"half disciple\" of Yasawī, whose work was completed through Ṣūfī Muḥammad Dānishmand. It is a Naqshbandī memory of the Yasawī line and should be read as such.",
    witnesses: [
      {
        work: "Aḥrār, Aḥwāl wa sukhanān",
        edition: "ahwal-ahrar",
        ref: "Aḥwāl wa sukhanān, printed p. 671",
        text: "Ḥakīm Ata, who had done much service and austerity and was a man of unveiling, saw that they had completed Ṣūfī Muḥammad Dānishmand's work, and was upset. The Sultan, aware of it, looked at him and said: \"It is no use; your work will be completed with him.\"",
        note: "A story told in Aḥrār's circle about Yasawī's two disciples.",
      },
    ],
  },
  "ismail-ata": {
    summary: "Ismāʿīl Ata appears in two very different lights. Aḥrār quoted his counsel of \"the blue dome\" and said his words had \"a strong fragrance\"; Amīr Kulāl's family remembered his Turkic followers near Kish as people who needed correcting.",
    witnesses: [
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 74",
        text: "\"We have become brothers of the Way; accept one counsel from me. Imagine this world as one blue dome: you, and the Real Most High.",
        note: "Aḥrār quoting Ismāʿīl Ata, and adding: \"These words of Ismāʿīl Ata have a strong fragrance.\"",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 162",
        text: "The Ata would say: 'These mullas are my soap and potash.'",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 86",
        text: "Master, a crowd of Turks from among the disciples of Ismāʿīl Ata have gathered, and all kinds of unlawful things are happening among them. You must forbid them.",
        note: "Amīr Kulāl's family remembered his followers less kindly: a reminder that the Turkic and Persian circles did not always agree.",
      },
    ],
  },
  "muhammad-parsa": {
    summary: "Jāmī preserves Naqshband's words about Pārsā in his last illness, Aḥrār's circle remembered his refusal to take disciples, and the Maqāmāt-i Amīr Kulāl shows him visiting Amīr Kulāl's son at Sūkhār. Pārsā's own Qudsiyya and Faṣl al-khiṭāb are in the Atlas Library.",
    witnesses: [
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 352",
        text: "\"The purpose of our appearing and our existence is his existence. We have trained him in both ways, attraction (jadhba) and journeying (sulūk); if he sets to work, a world will be lit up by him.\"",
        note: "Naqshband on Pārsā, in his last illness.",
      },
      {
        work: "Muḥammad Qāḍī, Silsilat al-ʿārifīn",
        edition: "silsilat-al-arifin",
        ref: "Silsilat al-ʿārifīn, p. 135",
        text: "\"Shall I tell you the truth? We who have seen the attraction and the powers of disposal of the great Khwāja (God hallow his secret), how can we take up this great work? We are ashamed of ourselves.\"",
        note: "Pārsā's answer when urged to take disciples, as told in Aḥrār's circle.",
      },
      {
        work: "Shihāb al-Dīn, Maqāmāt-i Amīr Kulāl",
        edition: "maqamat-amir-kulal",
        ref: "Maqāmāt-i Amīr Kulāl, printed p. 78",
        text: "It is related that one day Khwāja Muḥammad Pārsā had come with a group to see Ḥaḍrat Amīr Ḥamza …",
        note: "Pārsā visiting Amīr Kulāl's son at Sūkhār: the two families stayed in touch.",
      },
    ],
  },
  "ala-al-din-attar": {
    summary: "Naqshband's chief deputy appears in Bāqir, in Jāmī's notice, and at the end of Charkhī's Unsiyya, which records his sayings.",
    witnesses: [
      {
        work: "Bāqir, Maqāmāt-i Khwāja Naqshband",
        edition: "maqamat-naqshband",
        ref: "Maqāmāt-i Khwāja Naqshband, printed p. 47",
        text: "\"I keep him near me so that the wolf does not eat him; the wolf of the self lies in ambush. Every moment I look into his state; I want him to become a place of manifestation (maẓhar).\"",
        note: "Naqshband on the young ʿAlāʾ al-Dīn.",
      },
      {
        work: "Jāmī, Nafaḥāt al-uns",
        edition: "nafahat-central-asia",
        ref: "Nafaḥāt al-uns, lithograph p. 349",
        text: "In his lifetime his lordship the Khwāja entrusted the training of many seekers to him, and used to say: \"ʿAlāʾ al-Dīn has lightened our load a great deal.\"",
      },
      {
        work: "Charkhī, Risāla-yi Unsiyya",
        edition: "charkhi-unsiyya",
        ref: "Risāla-yi Unsiyya, printed p. 233",
        text: "Some of the sayings that reached this poor one from his lordship the Khwāja, and from his deputy Khwāja ʿAlāʾ al-Dīn ʿAṭṭār (God's mercy on him), are set out here …",
        note: "Charkhī's Unsiyya ends with ʿAṭṭār's sayings.",
      },
    ],
  },
  "ahmad-kasani": {
    summary: "Kāsānī's short treatise on remembrance explains why \"There is no god but God\" is the best formula, and reads Q 18:24 as three stages of forgetting. It is translated from the Persian; its practical directions are described in our edition, not taught.",
    witnesses: [
      {
        work: "Kāsānī, Risāla dar bayān-i dhikr",
        edition: "kasani-dhikr",
        ref: "Risāla dar bayān-i dhikr, printed p. 53",
        text: "Know, O traveller on the path, that the reason this remembrance is better than all others is that this formula has two parts. In one part is the negation of what is other, and in the other part is the affirmation of the true Beloved in the heart.",
      },
      {
        work: "Kāsānī, Risāla dar bayān-i dhikr",
        edition: "kasani-dhikr",
        ref: "Risāla dar bayān-i dhikr, printed p. 53",
        text: "And remember your Lord when you forget (Q 18:24): that is, when you forget what is other than Him; then when you forget yourself; then when you forget your own attribute.",
      },
    ],
  },
  "nizam-al-din-awliya": {
    summary: "The first volume of Fawāʾid al-fuʾād, the table talk recorded by Amīr Ḥasan Sijzī from 707/1308, is now in English: repentance, the hidden friends of God, and the daily observances he gave his disciples.",
    witnesses: [
      {
        work: "Sijzī, Fawāʾid al-fuʾād, vol. 1",
        edition: "fawaid-al-fuad",
        ref: "Fawāʾid al-fuʾād, printed p. 2",
        text: "\"The penitent is equal to the God-fearing. The God-fearing man is one who, for example, has never in all his life drunk wine or committed a sin; the penitent is one who has sinned, and then has repented and turned back.\"",
        note: "From the first recorded session, 3 Shaʿbān 707 (28 January 1308).",
      },
      {
        work: "Sijzī, Fawāʾid al-fuʾād, vol. 1",
        edition: "fawaid-al-fuad",
        ref: "Fawāʾid al-fuʾād, printed p. 2",
        text: "Khwāja Abū al-Ḥusayn Nūrī, God's mercy on him, used to say in his intimate prayers: O God, hide me in Your lands among Your servants.",
        note: "Niẓām al-Dīn on how God hides His friends.",
      },
    ],
  },
};

export const getMasterWitnesses = (slug: string) => masterWitnesses[slug];
