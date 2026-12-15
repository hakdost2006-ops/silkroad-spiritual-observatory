// Women of the Path: the hub page (sufiatlas.com/women). December 2026.
// Primary passages are the Atlas's own translations from the Persian, Arabic, Chagatai and Uzbek.
// Modern studies are used as sources of ideas, in our own words, and cited; their files are never hosted.
// Navoi's women's section (Nasoyim ul-muhabbat, entries 736-770) is summarised from the Atlas draft made from a
// modern Uzbek reading edition; collation with Jami's Persian (Nafahat al-uns, notices 585-618) is in progress.

export const womenHubMeta = {
  title: "Women of the Path",
  eyebrow: "Women in Sufism",
  intro:
    "The friends of God were never only men. The sources of Central Asian Sufism keep a second, quieter history: the women who carried the Prophet's words, the worshippers of Basra, the teachers of the great shaykhs, the Great Lady of Bukhara, the queens who built Samarqand and Herat, the poets of Kokand, and the otin-oy who kept the faith alive in their homes.",
  description:
    "Women in Sufism and Islamic history: the women Companions, Rabiʿa and the early women saints, the 35 women of Navoi's Nasoyim, Agha-yi Buzurg of Bukhara, women patrons and poets of Central Asia, the otin-oy and the Bibi Seshanba tradition.",
};

export type HubWoman = { name: string; note: string; group: string; entry?: string };

// Navoi, Nasoyim ul-muhabbat, women's section. Groups follow the Atlas plan, not Navoi's own headings.
export const nasoyimWomen: HubWoman[] = [
  { entry: "736", group: "Basra and Syria", name: "Rābiʿa al-ʿAdawiyya", note: "Of Basra (d. 801). The most famous woman of the path, remembered for loving God for His own sake, not for fear of hell or hope of paradise." },
  { entry: "737", group: "Basra and Syria", name: "Lubāba the Worshipper", note: "Of Jerusalem. She was ashamed that God should see her busy with anyone but Him, and asked to be made \"unknown among His friends\"." },
  { entry: "738", group: "Basra and Syria", name: "Maryam of Basra", note: "Rābiʿa's companion and servant, who died of the force of words on love spoken in a gathering." },
  { entry: "739", group: "Basra and Syria", name: "Rayḥāna the Distraught", note: "A worshipper of Basra in the days of Ṣāliḥ al-Murrī, who wrote verses of love for God on the front of her collar." },
  { entry: "740", group: "Basra and Syria", name: "Muʿādha al-ʿAdawiyya", note: "Rābiʿa's contemporary and companion, who moved the night's sleep into the day and the day's eating into the night." },
  { entry: "741", group: "Basra and Syria", name: "ʿUfayra the Worshipper", note: "Of Basra. Blinded by weeping, she said that being veiled from God is a greater affliction than blindness." },
  { entry: "742", group: "Basra and Syria", name: "Shaʿwāna", note: "A Persian woman of Ubulla who preached in a beautiful voice; ascetics and people of the heart came to her gatherings." },
  { entry: "743", group: "Basra and Syria", name: "Kurdiyya", note: "Shaʿwāna's servant, woken by her teacher with the words: the place of sleep is the grave." },
  { entry: "744", group: "Basra and Syria", name: "Ḥafṣa bint Sīrīn", note: "Sister of the Basra scholar Ibn Sīrīn, his equal in asceticism and scrupulousness." },
  { entry: "745", group: "Basra and Syria", name: "Rābiʿa of Syria", note: "Wife of Aḥmad ibn Abī al-Ḥawārī, whose states of love, intimacy and fear he recorded with her verses." },
  { entry: "746", group: "Basra and Syria", name: "Ḥakīma of Damascus", note: "Of Damascus, Rābiʿa of Syria's teacher, who read the Qur'an from a codex and taught from the verse on \"a sound heart\"." },
  { entry: "747", group: "Basra and Syria", name: "Umm Ḥassān", note: "An ascetic of Kufa visited by Sufyān al-Thawrī, who would not ask the world of anyone but its Owner." },
  { entry: "748", group: "Teachers and companions of the masters", name: "Fāṭima of Nishapur", note: "One of the earliest women knowers of Khurasan, who lived by the sanctuary in Mecca. Dhū al-Nūn asked her questions; Abū Yazīd said he had seen in his life one man and one woman, and the woman was Fāṭima." },
  { entry: "749", group: "Teachers and companions of the masters", name: "Zaytūna", note: "Who served Abū Ḥamza, Junayd and al-Nūrī in Baghdad, and witnessed a wonder of al-Nūrī." },
  { entry: "750", group: "Teachers and companions of the masters", name: "Fāṭima of Ardabil", note: "A woman knower of Ardabil, who said that true remembrance is to see God's remembrance of you, until yours passes away in His." },
  { entry: "751", group: "Teachers and companions of the masters", name: "Umm ʿAlī", note: "Wife of Aḥmad ibn Khiḍrawayh of Balkh. She spent her wealth on the poor and questioned Abū Yazīd; Abū Ḥafṣ said she taught him that God gives knowledge to whom He wills." },
  { entry: "752", group: "Teachers and companions of the masters", name: "Umm Muḥammad", note: "Mother of the Shiraz master Ibn Khafīf, a woman of unveilings who, Navoi says, was granted the Night of Power while her son kept vigil on the roof." },
  { entry: "753", group: "Teachers and companions of the masters", name: "Fāṭima bint Abī Bakr al-Kattānī", note: "Who died in the gathering of Samnūn the Lover as he spoke of love." },
  { entry: "754", group: "Teachers and companions of the masters", name: "Fiḍḍa", note: "Of Andalusia, whose wonders Abū al-Rabīʿ al-Mālaqī reported." },
  { entry: "755", group: "Teachers and companions of the masters", name: "The woman disciple of Sarī al-Saqaṭī", note: "Whose patience at the drowning of her son moved her teacher, Junayd's master in Baghdad." },
  { entry: "756", group: "Teachers and companions of the masters", name: "Tuḥfa", note: "Among the women who had arrived; Navoi refers the reader to Jāmī for her many wonders." },
  { entry: "757", group: "Teachers and companions of the masters", name: "Umm Muḥammad", note: "Aunt of ʿAbd al-Qādir al-Gīlānī. In a drought she swept before her door and said: My God, I have swept; You sprinkle the water. And it rained." },
  { entry: "758", group: "Khurasan and the East", name: "Bībiyak of Merv", note: "She came to Abū Saʿīd ibn Abī al-Khayr with a complaint: for thirty years she had prayed for God to leave her to herself for one blink, so she might know what she was, and He never had." },
  { entry: "759", group: "Khurasan and the East", name: "Kaʿb's daughter", note: "Of Balkh, the poet. Abū Saʿīd said her words of love could not have been meant for a creature." },
  { entry: "760", group: "The teacher of Ibn ʿArabī", name: "Fāṭima bint al-Muthannā", note: "Of Córdoba, whom Ibn ʿArabī served for years in Seville when she was about ninety-five, and called his mother." },
  { entry: "761", group: "The unnamed", name: "A Black enslaved woman", note: "Mocked by children as a heretic for saying \"I see God\", she knew Dhū al-Nūn by name before he spoke: the souls of God's friends, she said, know one another." },
  { entry: "762", group: "The unnamed", name: "An unnamed woman", note: "" },
  { entry: "763", group: "The unnamed", name: "An enslaved woman", note: "" },
  { entry: "764", group: "The unnamed", name: "A woman of Egypt", note: "" },
  { entry: "765", group: "The unnamed", name: "Another woman of Egypt", note: "" },
  { entry: "766", group: "The unnamed", name: "A woman of Khwarazm", note: "" },
  { entry: "767", group: "The unnamed", name: "An Ethiopian enslaved woman", note: "" },
  { entry: "768", group: "The unnamed", name: "A woman of Isfahan", note: "" },
  { entry: "769", group: "The unnamed", name: "A Persian woman", note: "" },
  { entry: "770", group: "Navoi's own addition", name: "Bībīcha of Kirman", note: "Foremost in the science of the stars in her age, honoured at court, who left the royal households, built a congregational mosque beside her house and endowed all she owned to it. Navoi adds her himself: she has no notice in Jāmī." },
];

export const womenHubBody = `
## Why this section {#why}

The great books of the Sufis are, for the most part, books about men, written by men. Yet the women are there, if we read closely. The oldest surviving book devoted to Sufi women was written in tenth-century Nishapur by Abū ʿAbd al-Raḥmān al-Sulamī. Jāmī of Herat closed his *Breezes of Intimacy* (*Nafaḥāt al-uns*, 1478) with thirty-four notices of women, and Alisher Navoi, translating and expanding Jāmī for Turkic readers in his *Nasāʾim al-maḥabba* (1495–96), closed his book with the same women and one more of his own choosing.

This section gathers that history in one place, from the sources, in the same way the Atlas does for the masters: our own translations from the originals, careful use of modern research, and a clear line between history and legend.

> Rābiʿa once heard the preacher Ṣāliḥ al-Murrī say that whoever keeps knocking will find the door opened. "How long will you say *it will be opened*?" she answered. "When was the door ever shut?"

*Rābiʿa al-ʿAdawiyya, as ʿAṭṭār tells it in his* Memorial of the Friends of God *(Tadhkirat al-awliyāʾ), chapter on Rābiʿa; retold from the Persian.*

## The women who carried the Prophet's words {#companions}

The first generation of Muslims was taught as much by women as by men. **Khadīja**, a merchant of Mecca, was the first to believe. **Fāṭima**, the Prophet's daughter, is the mother of his line. **ʿĀʾisha** was among the most prolific transmitters of hadith and a teacher whom the senior Companions consulted on law. **Umm Salama**, **Asmāʾ bint Abī Bakr**, **Umm Sulaym** and hundreds of other women Companions related the Prophet's words, on belief, prayer, trade, inheritance and conduct, not only on matters of women. Ibn Saʿd (d. 845) gave the women a whole volume of his *Great Book of Classes*.

The women of Medina also asked for their own time to learn. Abū Saʿīd al-Khudrī reports:

> The women said to the Prophet: "The men have taken all of your time from us. Set aside a day for us yourself." So he promised them a day on which he met them, counselled them and gave them commands.

*al-Bukhārī,* Ṣaḥīḥ, *Book of Knowledge, chapter "Is a separate day to be set for women for learning?"; translated from the Arabic.*

That day for women, kept by the Prophet himself, stands at the head of every women's gathering of learning and remembrance in Islam, including those of Central Asia described below.

## The first women of the path {#early}

Rābiʿa of Basra (d. 801) is the best-known woman of the path, and rightly so. With her, the renunciation of the first ascetics turned into love: she is remembered for worshipping God neither for fear of hell nor for hope of paradise, but for Himself. Around her and after her the books remember the worshipping women of Basra, Kufa, Damascus and Jerusalem: women of night vigils, of weeping, of sharp and fearless speech, some of them learned in hadith, some enslaved, some wealthy and some poor.

Sulamī's *Remembrance of the Women Sufi Worshippers* (*Dhikr al-niswa al-mutaʿabbidāt al-ṣūfiyyāt*) preserves eighty-two of them. What stands out in his book is how often these women teach the men: correcting a preacher, rebuking a scholar's pride, or being sought out by a master for counsel.

## The thirty-five women of Navoi's *Breezes* {#nasoyim}

Navoi's *Nasāʾim al-maḥabba* remembers some 770 friends of God. It ends with thirty-five women. Thirty-four follow Jāmī's notices in order; the last, Bībīcha of Kirman, is Navoi's own addition.

{{NASOYIM_WOMEN}}

Three things stand out. Many of the women are **unnamed**, remembered only by a city or a condition. Several were **enslaved**, and Jāmī and Navoi hold them up as spiritual superiors of the free men who met them. And the book ends, in Navoi's own hand, with a woman of the East who turned her wealth into a public mosque. Navoi's verdict, following Jāmī, is that on this path the measure is the heart, not whether its owner is a man or a woman.

*Summaries from the Atlas's draft translation of the women's section of the* Nasāʾim, *made from a modern Uzbek reading edition; collation with Jāmī's Persian is in progress. Profiles of these women will join the [Saints of the Nasoyim](/saints).*

## Teachers of the masters {#teachers}

Some of the greatest Sufis of the classical age named women as their teachers.

- **Fāṭima of Nishapur** (d. 838). Dhū al-Nūn of Egypt put his questions to her, and Abū Yazīd of Bistam said: "In my life I have seen one man and one woman, and that woman was Fāṭima of Nishapur" (Jāmī and Navoi, after the older biographies).
- **Fāṭima bint al-Muthannā** of Córdoba. Ibn ʿArabī (d. 1240) served her for years in Seville when she was already in her nineties. In Navoi's version of his account she said of him: "When he comes to me, he gathers his whole self, so nothing of him remains outside; and when he leaves, he goes out wholly."
- **Shams, "Mother of the Poor"** (Umm al-Fuqarāʾ) of Marchena, another of Ibn ʿArabī's women teachers in Andalusia.
- **Umm ʿAlī**, wife of Aḥmad ibn Khiḍrawayh of Balkh. Abū Ḥafṣ of Nishapur said he had disliked all talk of women until he met her.

## The Great Lady of Bukhara {#agha-yi-buzurg}

In sixteenth-century Bukhara a woman known as **Āghā-yi Buzurg**, "the Great Lady", led a Sufi community of her own: she had disciples, men and women, competed with male shaykhs for spiritual authority, and dealt with the rulers of her day. Her life is told in a Persian hagiography, the *Maẓhar al-ʿajāʾib* (*Manifestation of Wonders*), by Ḥāfiẓ Baṣīr, and her shrine was still visited in the twentieth century.

Her story overturns the easy assumption that women in Central Asian Islam had no religious authority. Aziza Shanazarova's two studies, an edition and translation of the hagiography (2021) and a history of female religious authority in the region built around her (2024), have brought her back into view. A fuller page, with passages translated from the Persian, is in preparation.

## Builders and patrons {#patrons}

Much of the sacred architecture of Central Asia and Khurasan was paid for by women.

| Woman | What she built |
|---|---|
| **Fāṭima al-Fihriyya** (9th c.) | The Qarawiyyīn mosque of Fez (859), later one of the oldest teaching institutions of the Islamic world |
| **Zubayda** (d. 831) | Wells, cisterns and way stations along the pilgrim road from Kufa to Mecca |
| **Sarāy Mulk Khānum** (d. 1408) | Wife of Timur; the great mosque of Samarqand bears her popular name, *Bibi Khanym*, and a madrasa and her mausoleum stood beside it |
| **Gawhar Shād** (d. 1457) | Wife of Shāhrukh; the congregational mosque at the shrine of Imam Riḍā in Mashhad (1418) and the mosque and madrasa complex of Herat |
| **Bībīcha of Kirman** (Navoi's *Nasāʾim*, 770) | A congregational mosque beside her own house, with all her property endowed to it |

Behind each of these buildings stands an endowment deed (*waqf*), the legal form in which Muslim women of means turned private wealth into public good. See also the [Sites](/sites) and the [Map](/map).

## Women poets of Central Asia {#poets}

In the early nineteenth century the court of Kokand produced a remarkable circle of women poets whose verse is full of the vocabulary of the Sufis. **Nodira** (Mohlaroyim, 1792–1842), poet and for a time ruler; **Uvaysiy** (Jahon-otin, c. 1780–1845), an *otin-oy* of Margilon who taught girls and wrote in Uzbek and Persian; and **Mahzuna**. In one ghazal Uvaysiy compares the heart to a bud that will not open, and in another the bud opens "in its own season" through kindness and mercy: the same image of the closed heart and the divine Opener that runs through the women's rites of Tuesday and Wednesday.

## The *otin-oy*: keepers of the tradition {#otin-oy}

The *otin-oy* (or *otin*, *bibi-otin*) was the woman teacher of Central Asian Islam. She taught girls to read the Qur'an and the poetry of Yassavi, Navoi, Fuzuli and Sufi Allayar; she led women's gatherings of Qur'an recitation, remembrance and mourning; and she kept the stories of the saints. Under Soviet rule, when mosques were closed and men's religious life was watched, it was very often the *otin-oy* who kept Islam alive inside the home.

> I had been a boy in a place where boys were not supposed to be, and the women had let me stay.

*From the prologue of Munir Samarkandi's book in progress on Bibi Seshanba, remembering his grandmother Biye, an* otin-oy *of Juma, near Samarkand.*

Today the *otin-oy* work under new rules: in Uzbekistan they need an official course and licence, and many of the old women's rites have been narrowed or renamed. The best-known of those rites is the subject of its own page.

## The Great Lady of Bukhara {#agha-yi-buzurg}

In the 1520s a woman known only as *Agha-yi Buzurg*, "the Great Lady", taught a circle of disciples in a garden near Bukhara, testing each newcomer with a story. Her disciple Hafiz Basir wrote her teaching down in the *Mazhar al-ʿajaʾib* (1565), the only long work from Islamic Central Asia devoted to a woman master, and a Naqshbandi line that looked back to her lasted in Khwarazm into the eighteenth century. Read the full page: [Agha-yi Buzurg, the Great Lady of Bukhara](/women/agha-yi-buzurg).

## Lady Tuesday {#bibi-seshanba}

*Bibi Seshanba* ("Lady Tuesday") and *Bibi Mushkul Kusho* ("Lady Loosener of Difficulties") are women's gatherings of remembrance and charity in Uzbek and Tajik homes, in which the *otin-oy* reads the story of a holy lady whom the women's own booklet calls an aunt of Bahāʾ al-Dīn Naqshband. Read the full page: [Bibi Seshanba and Mushkul Kusho: the Ladies of Tuesday and Wednesday in their Islamic setting](/women/bibi-seshanba).

## The feminine in Islamic thought {#feminine}

The Sufis found the feminine at the heart of their language about God. The Arabic *raḥim*, the womb, shares its root with *al-Raḥmān*, the All-Merciful, and a well-known hadith qudsi has God say: "I am the All-Merciful. I created the womb, and I drew out for it a name from My own name." The *sakīna*, the divine tranquillity that God sends down into the hearts of the believers (Qur'an 48:4), is a feminine noun, and scholars have long compared it with the Hebrew *Shekhinah*, the dwelling presence of God. And Ibn ʿArabī taught, at the end of his *Bezels of Wisdom*, that a man's witnessing of God in woman is among the most perfect forms of witnessing.

## The path today {#today}

Women walk the Sufi path today in Central Asia, in the wider Muslim world and in the West. Laleh Bakhtiar's *Sufi Women of America* (1996) followed seven American women of the Naqshbandi way, converts and born Muslims, through the stages of awakening, turning away from the self's lower drives and turning towards God, and showed how old Sufi teaching on the balance of the self was being lived in modern lives. In Central Asia, the women's circles of the *otin-oy* continue, in new forms. The Academy's free lesson [Women Who Carried the Light](/academy/women) gathers these stories, with modern Muslim women whose lives continue them.

## Sources and further reading {#sources}

**Primary texts** (quoted in the Atlas's own translations): the Qur'an; al-Bukhārī, *al-Ṣaḥīḥ*; Ibn Saʿd, *al-Ṭabaqāt al-kubrā*, vol. 8; al-Sulamī, *Dhikr al-niswa al-mutaʿabbidāt al-ṣūfiyyāt*; ʿAṭṭār, *Tadhkirat al-awliyāʾ*; Hujwiri, *Kashf al-maḥjūb*; Jāmī, *Nafaḥāt al-uns* (Lucknow, 1915); Navoi, *Nasāʾim al-maḥabba*; Ibn ʿArabī, *al-Futūḥāt al-makkiyya* and *Fuṣūṣ al-ḥikam*; Ḥāfiẓ Baṣīr, *Maẓhar al-ʿajāʾib*; *Uch shoira: Uvaysiy, Mahzuna, Nodira* (Tashkent, 1958); *Qissai Bibi Seshanba · Bibi Mushkul Kushod* (Jizzakh, 1992).

**Modern studies** (used for ideas and facts, in our own words): Rkia E. Cornell (ed. and tr.), *Early Sufi Women* (Fons Vitae, 1999). Aziza Shanazarova, *Female Religiosity in Central Asia: Sufi Leaders in the Persianate World* (Cambridge University Press, 2024), and (ed. and tr.) *Manifestations of a Sufi Woman in Central Asia* (Brill, 2021). Razia Sultanova, *From Shamanism to Sufism: Women, Islam and Culture in Central Asia* (I.B. Tauris, 2011). Muhammad Hisham Kabbani and Laleh Bakhtiar, *Encyclopedia of Muhammad's Women Companions and the Traditions They Related* (ABC International, 1998). Laleh Bakhtiar, *Sufi Women of America: Angels in the Making* (1996). Annemarie Schimmel, *My Soul Is a Woman: The Feminine in Islam* (1997). Sachiko Murata, *The Tao of Islam* (1992). Devin DeWeese and Jo-Ann Gross (eds), *Sufism in Central Asia* (Brill, 2018).

**Status.** Draft, December 2026. Prepared by Munir Samarkandi and the Navoi Society, with AI assistance (CC BY-NC 4.0); published for the editor's review on the live site. Quotations from Munir Samarkandi's book in progress, and the passages of this page drawn from it, are © Munir Samarkandi, all rights reserved; they are published with the author's permission and are not covered by the CC BY-NC licence.
`;
