// Turaniya Academy, door E "Work and Wealth", Course 1: "Hand at Work, Heart with God" (sufiatlas.com/academy/work-and-wealth).
// Generated from Sufi-Atlas/academy/work-and-wealth/course/*.md. English text; Uzbek and Russian to follow.
// Quotations are the Atlas's own translations from the Arabic, Persian and Chagatai originals.

export const workWealthMeta = {
  title: "Hand at Work, Heart with God",
  eyebrow: "Work and Wealth · Course 1 · Free",
  intro:
    "Ten lessons on earning, trade and giving in the Sufi tradition of Central Asia: the masters' trades, the lawful morsel, honest trade, the bazaar, the craft and its chivalry, partnership, enough, and what remains.",
  description:
    "A free Turaniya Academy course in ten lessons on work, trade and wealth in the Sufi tradition of Central Asia, with new translations from Ghazali, Shaybani, Shayzari, Kashifi, the Rashahat and Navoi, and an Afandi tale opening each lesson.",
};

export const workWealthAbout = `
**What it is.** *Hand at Work, Heart with God* is the first course of *Work and Wealth*, the Turaniya Academy's door on earning, trade and giving in the Sufi tradition of Central Asia. It has ten lessons. Each one reads a few short passages from the masters, jurists and poets of the region in our own translation, and asks what they mean for someone who works or runs a business today.

**Who it is for.** Two kinds of student: anyone who wants to understand how the Sufis of Bukhara, Samarkand and Herat lived and earned, and practising or would-be entrepreneurs, especially in Uzbekistan, who want to build a business on these values.

**The title.** The Persian saying *dast ba kār, dil ba yār*, "the hand at work, the heart with the Friend", is often given as the motto of the Naqshbandi path. In Sufi language the Friend (*yār*) is God, so we translate it "Hand at work, heart with God". The saying is widely attributed to Bahāʾ al-Dīn Naqshband. We have not yet found it in an early source, so the lessons do not quote it as his.

**How each lesson works.**

- *Opening question*: what the lesson asks.
- *The case*: a short new tale of Afandi (Nasreddin), set in Uzbekistan today. Afandi never fixes the business. He makes one problem impossible to ignore, and the people in the story choose what to do.
- *The source*: passages from the primary texts, in our own translation.
- *Context* and *The idea*: who wrote the texts and when, and what modern studies say about them.
- *Today*: one of the twelve pillars of the course, Afandi's question, and practical steps.
- *Check* and *Go further*: three questions, and where to read next.

**The sources.** The primary texts are translated by the Atlas from the Arabic, Persian and Chagatai originals. They include Ghazālī's *Book of Earning*, al-Shaybānī's *Kitāb al-Kasb*, al-Shayzarī's handbook for the market inspector, Kāshifī's *Futuwwat-nāma-yi sulṭānī* (Maḥjūb's edition), the *Rashaḥāt ʿayn al-ḥayāt*, the *Anīs al-ṭālibīn*, Ghijduvānī's *Testament*, Hamadānī's *Rutbat al-ḥayāt* and Navoi's *Maḥbūb al-qulūb*. The Arabic texts are read from the OpenITI digital corpus and cited by the pages of the printed editions behind it. Modern books are used as sources of ideas, rewritten in our own words and cited at the end of each lesson. Their texts are not reproduced.

**On sayings of the Prophet.** Ghazālī and the other authors quote hadith as these circulated in their time. Their chains differ in strength. The lessons translate them as the authors give them, and the editor's review will mark any that should not be presented as sound.

**Practices.** Where a lesson mentions remembrance (*dhikr*) or other practices of the path, it describes them as history. It does not teach them.

**Status.** Draft for the editor's review, December 2026. No lesson goes live before the editor marks it reviewed. Uzbek and Russian versions, and the lesson pages on the Atlas site, will follow that review.

**Credit and licence.** Munir Samarkandi and the Navoi Society, with AI assistance. Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0).
`;

export type WorkWealthLesson = { number: number; slug: string; title: string; question: string; body: string };

export const workWealthLessons: WorkWealthLesson[] = [
  {
    number: 1,
    slug: "the-masters-had-trades",
    title: "The masters had trades",
    question: "How did the Masters of Bukhara earn their bread?",
    body: `
## The case: the founder and the plasterer {#the-case}

In a new business centre in Tashkent, a young man named Sardor has printed business cards that say *Founder & CEO*. He has an office with a glass wall, a logo, and a slide deck that he has shown at three conferences. He has not yet sold anything.

One morning a plasterer is working on the corridor outside his office. He is an older man in a dusty cap, and he hums while he works. Sardor, who is waiting for an investor who is already forty minutes late, steps out to complain about the dust.

"Do you know who rents this office?" he asks.

The plasterer turns. It is Afandi. "A founder," he says, reading the card on the door. "What have you founded?"

"A company."

"What does it make?"

Sardor begins to explain the platform, the market size, the five-year projection. Afandi listens politely, then holds up his trowel. "This wall was cracked this morning," he says. "Tonight it will be smooth. Tomorrow nobody will remember me, but the wall will still be here. Tell me, between the two of us, who has already earned his lunch?"

Sardor laughs, a little uncomfortably. Afandi offers him half of his bread. "Eat," he says. "It is lawful. I plastered for it."

That afternoon Sardor cancels the meeting with the investor who never came and goes to the bazaar to talk to five people who might actually buy what he wants to make.

*A new tale in the Afandi tradition.*

## The source {#the-source}

The *Rashaḥāt ʿayn al-ḥayāt* ("Drops from the Spring of Life"), written in Persian by ʿAlī b. Ḥusayn Kāshifī in the early sixteenth century, is the great collective biography of the Masters, the *Khwājagān*, and of the Naqshbandi order. As it moves from master to master, it keeps telling us, almost in passing, how each of them earned his living.

On Khwāja Maḥmūd Anjīr Faghnawī, successor of Khwāja ʿĀrif Rīwgarī, and one of the links in the chain that leads to Bahāʾ al-Dīn Naqshband:

> His birthplace is Anjīr Faghnī, a village in the land of Bukhara among its dependencies, and Wābkanī, which is a great village containing many villages and farms, three farsakhs from the city. He lived in Wābkanī, and his blessed grave is there. He occupied himself with the trade of plastering and from it gained his living.

*Rashaḥāt*, p. 59

On Khwāja ʿAlī Rāmītanī, known as Ḥaḍrat-i ʿAzīzān, his successor:

> He had lofty stations and very wondrous marvels, and he was occupied with the craft of weaving. His Presence my master wrote in the book *Nafaḥāt al-uns*: "This poor one has heard from some of the great ones that what His Presence Mawlānā Jalāl al-Dīn Rūmī said in his ghazals points to him: *If the knowledge of state were not above the knowledge of speech, / how would the notables of Bukhara have become servants of the Khwāja the Weaver?*"

*Rashaḥāt*, p. 62

And on Amīr Ḥamza, son of Sayyid Amīr Kulāl:

> Amīr Ḥamza's trade was hunting, and from it he gained his living.

*Rashaḥāt*, p. 79

Sayyid Amīr Kulāl himself, the master of Bahāʾ al-Dīn Naqshband, carries the name *kulāl*, "potter". One of Naqshband's own disciples, Mawlānā Sayf al-Dīn of Bukhara, first met ʿAlāʾ al-Dīn ʿAṭṭār when "he had gone from Bukhara to Khwarazm on the business of trade" (*Rashaḥāt*, p. 132). The grandfather of Khwāja ʿUbayd Allāh Aḥrār "was occupied with farming and sometimes with trade" (*Rashaḥāt*, p. 386).

Another early source, the *Anīs al-ṭālibīn* of Ṣalāḥ b. Mubārak al-Bukhārī, a disciple of Naqshband, preserves the memory of a farmer:

> A dervish used to say: "Before I was honoured with the felicity of the company of the Presence of the Khwāja, I was for a while occupied with farming. I had sown a melon field. One day the Presence of the Khwāja passed by that place. I had nothing to offer. I searched the field and found a melon. I quickly took it to his Presence with humility and lowliness and excused myself that I had nothing to offer but this. The Presence of the Khwāja accepted it with complete kindness ..."

*Anīs al-ṭālibīn*, pp. 44–45

*All quotations are from the Atlas's draft translations from the Persian, awaiting the editor's review.*

## Context {#context}

The Masters lived in the villages around Bukhara between the twelfth and the fourteenth centuries: Rīwgar, Anjīr Faghna, Wābkana, Rāmītan, Sūkhār, Qaṣr-i ʿĀrifān. These were farming villages watered by the Zarafshan, close enough to the great city to sell in its markets. The *Rashaḥāt* was written later, around 1503, in Timurid and early Shaybanid times, by a member of the circle of Khwāja Aḥrār. When Kāshifī records that a master was a plasterer or a weaver, he is not apologising. He is presenting the trade as part of the master's dignity.

The Rūmī verse quoted by Jāmī makes the point sharply: the "notables of Bukhara", scholars and men of rank, became the servants of a weaver, because what he knew was "knowledge of state" (*ʿilm-i ḥāl*), lived knowledge, not only "knowledge of speech" (*ʿilm-i qāl*).

## The idea {#the-idea}

In this line, holiness did not mean leaving work. A master could be a plasterer, a weaver, a potter, a hunter, a farmer or a trader, and still be the axis of his community's spiritual life.

This was not an accident. Historians of Central Asian Sufism note that the Naqshbandis held income earned by one's own labour to be more trustworthy than gifts, and above all more trustworthy than gifts from rulers. The craftsmen of Bukhara and Samarkand absorbed this teaching so deeply that their own guild charters, the *risola*, retell the story of the prophet David, a king who asked God for a craft so that he could eat from the work of his hands (Dağyeli, in Ridgeon, ed., *Javanmardi*, drawing on Jürgen Paul's study of the Naqshbandiyya in the fifteenth century). Lesson 7 returns to these charters.

The wider Islamic tradition gives the same dignity to work. The Qur'an speaks constantly of *ʿamal*, deeds and labour, and treats trade (*tijāra*) as a lawful and honourable way of life. It even uses the language of trade, investment, profit and loss for the soul's dealings with God (Mushtaq Ahmad, *Business Ethics in Islam*, ch. 2 and 4). The Prophet himself worked as a merchant before his mission, and the first Muslim community grew in a trading town (Abbas Ali, *Islamic Perspectives on Management and Organization*, ch. 1).

What the Masters add is a particular emphasis. Earning one's bread by honest work is not only permitted. It is part of the path, because the bread that feeds the body also shapes the heart. Lesson 3 takes up this teaching of "the lawful morsel".

## Today {#today}

**Pillar: useful earning (*kasb*).** Afandi's question: *What have you earned besides the right to call yourself founder?*

Many young people in Uzbekistan today feel that a "startup" is the only respectable kind of business. The Masters suggest a different scale of values. A plasterer, a weaver, a farmer and a trader were not lesser people than a scholar or a ruler, and a craftsman, a family shop, a farm or a cooperative is not a lesser enterprise than a venture-funded startup.

| Form of enterprise | What success means |
|---|---|
| Self-employment | A reliable living and good service |
| Craft enterprise | Mastery, fair income, passing on the skill |
| Family business | Resilience, clear roles, fair succession |
| Small business | Profit, stable jobs, customers' trust |
| Cooperative | Shared ownership and bargaining power |
| Social enterprise | A living, plus a measurable public benefit |
| Startup | A tested, repeatable model that can grow responsibly |

The question is not which title you carry but what you actually make, and whether it is useful.

## Check {#check}

1. Name two trades practised by the Masters of the Khwajagan line, and the master who practised each.
2. What did Rūmī's verse mean by "the knowledge of state" and "the knowledge of speech"?
3. Which form of enterprise in the table describes your own work, or the work you hope to do? What would success honestly mean for it?

## Go further {#go-further}

- Atlas: the Khwajagan on the Map and Lineages pages.

**Sources.** Kāshifī, *Rashaḥāt ʿayn al-ḥayāt*, and Ṣalāḥ b. Mubārak, *Anīs al-ṭālibīn*, in the Atlas's draft translations. Ideas drawn from: Jeanine Elif Dağyeli, "Adab in the Workshop", in Lloyd Ridgeon (ed.), *Javanmardi: The Ethics and Practice of Persianate Perfection*; Mushtaq Ahmad, *Business Ethics in Islam*; Abbas J. Ali, *Islamic Perspectives on Management and Organization*; the Atlas's *Central Asian Sufi Entrepreneurship System* (forms of enterprise).
`,
  },
  {
    number: 2,
    slug: "outwardly-with-people-inwardly-with-god",
    title: "Outwardly with people, inwardly with God",
    question: "Can a person spend the whole day in the market and still keep the heart with God?",
    body: `
## The case: the pitch nobody understood {#the-case}

Kamol runs an online marketplace for craftspeople. On stage at a Tashkent startup evening he tells the audience that he has "eight thousand customers". The room applauds.

Afandi is in the second row. Afterwards he walks into the kitchen of the venue and begins, very seriously, to set out tea bowls on every table, then on the floor, then along the corridor.

"What are you doing?" Kamol asks.

"You have eight thousand customers," says Afandi. "Guests should be offered tea."

Kamol looks at the bowls. Then, quietly, he takes out his phone. Eight thousand people follow his page. Twelve have bought something. Three of the craftspeople whose work he sold are still waiting to be paid.

"Twelve," he says.

"Then twelve bowls," says Afandi, and begins to put the rest away. "And three of them should be for the weavers."

The next morning Kamol changes the number on his slides to twelve, pays part of what he owes, and telephones one of the twelve buyers to ask what she actually needed.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 01).*

## The source {#the-source}

The *Rashaḥāt* records the answer that Bahāʾ al-Dīn Naqshband gave when he was asked what his path was built on:

> They asked His Presence Khwāja Bahāʾ al-Dīn: "On what is the foundation of your Path?" He said: "Retreat in company: outwardly with the people, inwardly with the Real, glory be to Him."

> *From within, a friend; from without, a stranger in look: / such a beautiful way is rarely found in the world.*

> What the Real, glory be to Him, says, *Men whom neither trade nor selling diverts from the remembrance of God* [Q 24:37], points to this station.

*Rashaḥāt*, pp. 42–43

The same section continues:

> And they said: "Our Path is companionship. In retreat there is fame, and in fame there is calamity; the good is in gathering, and gathering is in companionship."

*Rashaḥāt*, p. 43

The *Rashaḥāt* also preserves a memory of where one of the earliest masters, Khwāja Awliyāʾ-i Kabīr, did his inner work: not in a cave in the mountains but "in the mosque at the head of the money-changers in the bazaar of Bukhara" (*Rashaḥāt*, p. 52).

And it tells of a twelve-year-old boy, the future Mawlānā Saʿd al-Dīn Kāshgharī, sitting at the door of a caravanserai while a group of merchants argued over their accounts:

> Their talk drew out far and long and lasted until noon. At last weeping overcame our father and he wept without choosing to, so that that company stopped their talk, turned to him and asked: "What has happened to you, that you fell to weeping without cause?" He said: "From morning until now I have been present, and you have not remembered your God at all; so much pity for you came over me that weeping fell on me without my choosing."

*Rashaḥāt*, pp. 205–206 (told by his son, Khwāja Kalān)

*Quotations from the Atlas's draft translation from the Persian, awaiting the editor's review.*

## Context {#context}

*Khalwat dar anjuman*, "retreat in company" or "solitude in the crowd", is one of the eleven principles that the Naqshbandi tradition traces back to ʿAbd al-Khāliq Ghijduvānī and Bahāʾ al-Dīn Naqshband. Many earlier Sufis had sought God by withdrawing: the forty-day retreat, the cell, the cave. The Masters of Bukhara did not reject retreat, but they moved its centre. The real retreat is inward, and it can be kept in the middle of a crowd, a workshop or a market.

The verse they chose as its scriptural sign, Q 24:37, describes "men whom neither trade nor selling diverts from the remembrance of God, from keeping up prayer and giving alms". The verse does not praise men who have given up trade. It praises men who trade, and whom trade does not distract.

The *Rashaḥāt* describes the inner practice of these masters in strong terms: absorption so deep that in the bazaar "he hears no word or sound". These are descriptions of an advanced state, taught by a living master to a disciple. The Academy reports them as history and does not teach them as practice.

## The idea {#the-idea}

The Naqshbandi answer to the question "can I be in the market and with God?" is yes, and more: the market is where the path is tested. Leaving the world is easy compared with staying in it without being owned by it.

This is why the young Kāshgharī wept. The merchants were not cheating anyone. They were simply arguing about money from dawn until noon without once remembering why they worked at all. The problem was not trade but forgetfulness.

The books on Islamic business ethics usually begin in the same place: with intention (*niyya*). An act of trade can be worship or it can be mere appetite, and the difference lies first in what the trader intends (Qadri, *Business Ethics in Islam*, ch. 1). Modern Muslim writers on productivity make a similar point in today's language: work done with a sincere intention, and without constantly admiring one's own effort, is where blessing (*baraka*) enters (Faris, *The Barakah Effect*; *The Productive Muslim*, ch. 3). The classical view is stricter than most modern productivity writing. For the Masters, the aim is not that remembrance should make you more productive. It is that productive work should not make you forget.

## Today {#today}

**Pillar: purpose (*niyya*, *khidma*).** Afandi's question: *If your customer disappeared, whom would your pitch serve?*

In Kamol's story, the problem is not ambition. It is that the performance of business has taken the place of business. Eight thousand followers become "customers", applause becomes "traction", and the craftspeople who make the product are forgotten.

A simple practice for any working person, taken from the spirit of *khalwat dar anjuman* rather than from its spiritual technique: once a day, in the middle of the work, ask what this work is for and whom it serves. If the honest answer is "my image", the work has drifted.

## Check {#check}

1. What did Bahāʾ al-Dīn Naqshband answer when he was asked about the foundation of his path?
2. Does Q 24:37 praise people who leave trade, or people who trade? Explain in one sentence.
3. Write one sentence on what your own work is for and whom it serves.

## Go further {#go-further}

- Atlas: the Naqshbandiyya and the eleven principles.

**Sources.** Kāshifī, *Rashaḥāt ʿayn al-ḥayāt*, in the Atlas's draft translation. Ideas drawn from: Hussain Mohi-ud-Din Qadri, *Business Ethics in Islam*; Mohammed A. Faris, *The Barakah Effect* and *The Productive Muslim*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 01.
`,
  },
  {
    number: 3,
    slug: "the-lawful-morsel",
    title: "The lawful morsel",
    question: "Why did the Masters care so much about where their bread came from?",
    body: `
## The case: the coin that travelled all day {#the-case}

A payments startup in Tashkent is preparing for an investor's visit. The numbers look wonderful: millions of som moved through the app in a single week. Farruh, the young finance manager, knows how. The team has been moving the same test money back and forth between its own accounts.

Afandi, who has been hired to cater the investor's lunch, overhears the rehearsal. When the investor arrives, Afandi takes a single banknote from his pocket and hands it to the person beside him. "Pass it on," he says. The note goes round the table, from hand to hand, twenty times.

"Now," says Afandi, "who has become richer?"

Nobody answers. The investor looks at Farruh. Farruh, after a long moment, opens his laptop and shows the real figures: the unique customers, the fees actually earned, the refunds. They are small.

The investor does not invest that day. But a week later she calls back. "I have seen many beautiful numbers," she says. "Yours is the first I believed."

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 02).*

## The source {#the-source}

ʿAbd al-Khāliq Ghijduvānī (d. probably 1179), the founder of the Khwajagan way, left a short testament (*Waṣiyyat-nāma*) to his disciple. Among its counsels:

> You must keep to retreat, and eat food from a lawful source, for the lawful morsel is the key to all good deeds. Beware of the unlawful, lest the fire of Hell burn you on the Day of Resurrection. Wear clothing from the lawful, so that you may taste the savour of obedience and worship.

> Ghijduvānī, *Testament*, p. 5

Two centuries later Bahāʾ al-Dīn Naqshband was asked by a scholar of Bukhara how one attains presence of heart in prayer. He answered:

> "By eating lawful food that is eaten with awareness and attentiveness."

*Anīs al-ṭālibīn*, p. 53

The same book records that he would not eat food that had been cooked in anger, and explains:

> He used to say: "In any work that is done in anger, heedlessness or reluctance there is no good or blessing; the self and Satan have found a way into that work; what fruit could come of such a work? The foundation from which good works and fine acts issue is lawful food eaten with awareness and wakefulness; and presence in all times, especially in prayer, comes from this."

*Anīs al-ṭālibīn*, pp. 38–39

His successor Khwāja ʿAlāʾ al-Dīn ʿAṭṭār repeated a saying of his master, and added a judgment of his own:

> He used to relate much from His Presence the Great Khwāja: *Worship is ten parts, nine of which are the seeking of the lawful.*

> He used to say: "The ways of earning of farming and gardening are nearer to lawfulness, in this time, than trade."

*Rashaḥāt*, p. 152

*Quotations from the Atlas's draft translations from the Persian, awaiting the editor's review. The saying "Worship is ten parts ..." also circulates as a prophetic hadith; its chain has not yet been checked for this lesson.*

## Context {#context}

"Morsel" (*luqma*) is a small word with a large meaning in these texts. It stands for everything a person lives on: food, clothing, house, and the money that pays for them. To ask whether a morsel is lawful (*ḥalāl*) is to ask where the money came from and how it was earned.

The Masters asked this question with unusual strictness. For Ghijduvānī the lawful morsel is "the key to all good deeds": prayer and remembrance cannot flourish in a body fed by injustice. For Naqshband it is not enough that the food be lawful in law; it must also be prepared and eaten with awareness, and not in anger. For ʿAṭṭār, writing in the turbulent fourteenth century, even ordinary trade had become risky enough that farming and gardening seemed the safer ways to earn.

## The idea {#the-idea}

The teaching of the lawful morsel joins two things that modern life often separates: how we earn and who we become. What a person lives on shapes the person.

The craftsmen of Central Asia carried this teaching into their workshops. Their guild charters (*risola*) speak of a craftsman's whole livelihood as his "morsel". One butchers' charter says that a butcher who sells meat without keeping the code of his craft eats a morsel "as forbidden as pork", however lawful the meat itself (Dağyeli, "Adab in the Workshop", in Ridgeon, ed., *Javanmardi*). The point is striking. Lawfulness is not only a property of the goods; it is a property of the way they are made and sold.

The jurists give the outer frame. The law distinguishes lawful from unlawful goods (wine, pork, stolen property), lawful from unlawful contracts (fraud, gambling, usury, hoarding of necessities), and doubtful matters in between, which the scrupulous avoid (Qadri, *Business Ethics in Islam*, ch. 3; Rizvi, *Islamic Business Ethics*, ch. 2 and 7). The Masters live inside this frame and then go further, into intention, attention and the state of the heart. The Academy describes these rulings in general terms; any particular question about a transaction should be taken to a qualified scholar.

## Today {#today}

**Pillar: scrupulousness (*waraʿ*).** Afandi's question: *Why does the doubtful deal need so many explanations?*

In the case, nothing illegal happened. No money was stolen. But the "volume" was a story told with the same note passed round the table, and a business built on that story would have fed its founders with a doubtful morsel.

Some questions a business can ask itself:

- Does any of our revenue depend on something we would not want to explain to our customers?
- Are our numbers counted the way an honest outsider would count them?
- Do we have a conflict of interest that we have not disclosed?
- If we are unsure whether something is lawful, have we asked someone qualified, before we earn from it?

## Check {#check}

1. What does "the lawful morsel" (*luqma-yi ḥalāl*) mean in the Masters' teaching?
2. According to the *Anīs al-ṭālibīn*, what two conditions did Naqshband attach to food, besides its being lawful?
3. Name one way of earning in a modern business that is legal but might still be "doubtful".

## Go further {#go-further}

- Atlas: Ghijduvānī and his *Testament*.

**Sources.** Ghijduvānī, *Testament* (Majlis MS 17920); Ṣalāḥ b. Mubārak, *Anīs al-ṭālibīn*; Kāshifī, *Rashaḥāt ʿayn al-ḥayāt*: all in the Atlas's draft translations. Ideas drawn from: Jeanine Elif Dağyeli, "Adab in the Workshop", in Ridgeon (ed.), *Javanmardi*; Hussain Mohi-ud-Din Qadri, *Business Ethics in Islam*; Sayyid Muhammad Rizvi, *Islamic Business Ethics*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 02.
`,
  },
  {
    number: 4,
    slug: "earning-as-a-duty-trust-as-a-strength",
    title: "Earning as a duty, trust as a strength",
    question: "Is seeking a living a distraction from God, or a duty owed to Him?",
    body: `
## The case: the horse that had not been bought {#the-case}

Rustam pitches his delivery app at a demo day in Samarkand. Afterwards an investor shakes his hand and says the idea is "very interesting". By the evening Rustam has decided that this means yes.

By the end of the week he has signed a lease on a bigger office, promised jobs to three friends and ordered forty jackets with the company logo. The investor has not called.

On Monday Afandi arrives at the new office with a sack of barley over his shoulder. He chalks a large rectangle on the car park and writes in it: RESERVED FOR THE COMPANY HORSE. Then he telephones a vet and books a visit for next month.

"Which horse?" asks Rustam.

"The one you will buy with the investor's money," says Afandi, "which he will send when he decides, which he will do after he sees the office, which you took because he will send the money. I did not want the horse to arrive and find nothing ready."

Rustam looks at the sack for a long time. Then he goes to the whiteboard and draws three columns: *What we know. What we hope. What is paid for.* The jackets go in the second column. So do the office and two of the three jobs. He calls the landlord that afternoon.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 4).*

## The source {#the-source}

Abū Ḥāmid al-Ghazālī (1058–1111) opens his *Book of the Proprieties of Earning and Living*, the thirteenth book of *The Revival of the Religious Sciences* (*Iḥyāʾ ʿulūm al-dīn*), with the merit of earning. He gathers what the Qur'an, the Prophet and the early Muslims said:

> The Prophet, God bless him and give him peace, was sitting with his Companions one day when they saw a strong and sturdy young man who had set out early and was hurrying to his work. They said: "What a pity! If only his youth and strength were spent in the way of God." He said: "Do not say that. If he is striving for himself, to keep himself from begging and free of need of other people, he is in the way of God. If he is striving for weak parents or small children, to provide for them and keep them from want, he is in the way of God. But if he is striving to boast and to pile up more, he is in the way of Satan."

*Iḥyāʾ*, Book 13, ch. 1 (vol. 2, p. 61)

> ʿUmar, God be pleased with him, said: "Let none of you sit back from seeking his provision and say, 'O God, provide for me', for you know that the sky does not rain gold or silver." ...

> Aḥmad [ibn Ḥanbal] was asked: "What do you say of a man who sits in his house or his mosque and says, 'I will do no work until my provision comes to me'?" Aḥmad said: "This is a man who does not know. Has he not heard ... the words of the Prophet about the birds, that they go out hungry in the morning and come home full in the evening?" He meant that they go out in search of their provision.

> Abū Sulaymān al-Dārānī said: "Worship, for us, is not that you stand with your feet in line while someone else earns your food. Begin with your two loaves. Secure them, and then worship."

*Iḥyāʾ*, Book 13, ch. 1 (vol. 2, pp. 62–63)

Three centuries earlier, Muḥammad al-Shaybānī (d. 805), the student of Abū Ḥanīfa whose books became the base of the Hanafi law of Central Asia, wrote a short *Book of Earning* (*Kitāb al-Kasb*). It survives inside the commentary of al-Sarakhsī (d. c. 1090), the great Hanafi jurist of Transoxiana:

> Muḥammad began the book with his words: "Seeking a living is an obligation on every Muslim, just as seeking knowledge is an obligation." ... ʿUmar ibn al-Khaṭṭāb used to rank earning above fighting in the way of God. He said: "That I should die between the two frames of my saddle, travelling the land in search of God's bounty, is dearer to me than to be killed fighting in the way of God," because God named "others who travel the land seeking God's bounty" before "others who fight in the way of God" (Q 73:20).

> al-Shaybānī, *Kitāb al-Kasb*, with al-Sarakhsī's commentary, p. 32

> One cannot carry out the obligations except by earning, so earning is itself an obligation, as purity is for prayer. ... A man cannot pray without purity, and for that he needs a jug to draw water, or a bucket and rope to raise it from the well. He cannot pray without covering his body, and that needs a garment, which as a rule comes only by earning. What an obligation cannot be carried out without is itself an obligation.

*Ibid.*, p. 33

*Our translations from the Arabic (OpenITI digital texts: Iḥyāʾ, Shamela 9472; Kitāb al-Kasb, Shamela 6163), awaiting the editor's review. Ghazālī and Sarakhsī quote these sayings as they circulated in their time. Scholars of hadith judge their chains differently; the edition's grading notes are reference only and will be checked before publication.*

## Context {#context}

Ghazālī does not stop at praise. In the same chapter he answers an objection: did Salmān al-Fārisī not say, "Do not die a merchant"? His answer is careful. Trade that seeks sufficiency for oneself and one's family is good, and better than living on gifts. Trade that seeks wealth beyond sufficiency, "to pile it up and store it, not to spend it on good works and charity", is blameworthy, because it turns the heart to the world (vol. 2, p. 63).

He then names four kinds of people for whom leaving trade can be better: the worshipper, the traveller on the inner path, the scholar whose teaching people need, and the person who serves the public, such as a judge. But only if they are supported from public funds or endowments set aside for that purpose, and not by begging.

Al-Shaybānī's argument is a lawyer's: what the duty needs becomes a duty. His commentator goes on to list the trades of the prophets: Adam farmed, Noah and Zechariah were carpenters, Idrīs a tailor, Abraham a cloth merchant, David an armourer (pp. 33–35). We met the same idea in Lesson 1, in the trades of the Khwājagān.

Bahāʾ al-Dīn Naqshband turns the saying "The earner is the beloved of God" inward: it "alludes to earning [God's] good pleasure, not earning the world" (*Anīs al-ṭālibīn*, p. 63, in our draft translation). The jurist says: earn. The master adds: and know what you are really earning.

## The idea {#the-idea}

Can a person trust God and still plan? Navoi's chapter on trust in God (*tavakkul*) pushes hard in one direction: "Anxious effort in earning one's bread comes from a defect of trust" (*Maḥbūb al-qulūb*, Part II, ch. 3, 1998 ed., pp. 50–51, in our draft translation). Ghazālī's birds push in the other: trust is shown by going out in the morning.

The two do not cancel each other. Navoi condemns *anxious* effort, the effort of a person who thinks the outcome is in his own hands. Ghazālī condemns *idle* waiting, the waiting of a person who calls laziness trust. Between them lies what Muslim writers on business call responsible effort: do the work fully, then leave the result to God (Rizvi, *Islamic Business Ethics*, ch. 2). Ghazālī places all of economic life under the "science of the hereafter": earning is judged by what it does to the soul as well as to the purse (Al-Daghistani, *The Ethical Teachings of Abū Ḥāmid al-Ghazālī*, ch. 3).

Modern writers on productivity make a similar point in their own language: intention and planning are part of the work, not a substitute for it (Faris, *The Productive Muslim*). Rustam's error was not that he hoped. It was that he spent his hope as if it were money.

## Today {#today}

**Pillar: responsible effort (*tawakkul* with effort).** Afandi's question: *Which of your numbers is a horse that has not been bought?*

- Split your plan into three columns: what you know, what you hope, and what is paid for. Spend only from the third.
- Make a small test before a large promise. One paying customer tells you more than a hundred compliments.
- If you live on other people's support while you build, ask whether that support is given freely and for this purpose, as Ghazālī asks of the scholar and the judge.

## Check {#check}

1. In the story of the young man, when is his work "in the way of God", and when is it not?
2. How does al-Shaybānī argue that earning is an obligation?
3. What kind of effort does Navoi reject, and what kind of waiting does Ghazālī reject?

## Go further {#go-further}

- Atlas: Abū Ḥāmid al-Ghazālī; Bahāʾ al-Dīn Naqshband.

**Sources.** al-Ghazālī, *Iḥyāʾ ʿulūm al-dīn*, Book 13, ch. 1; al-Shaybānī, *Kitāb al-Kasb*, with al-Sarakhsī's commentary: both in our translation from the Arabic. *Anīs al-ṭālibīn*; Navoi, *Maḥbūb al-qulūb*: in the Atlas's draft translations. Ideas drawn from: Sayyid Muhammad Rizvi, *Islamic Business Ethics*, ch. 2; Sami Al-Daghistani, *The Ethical Teachings of Abū Ḥāmid al-Ghazālī*; Mohammed Faris, *The Productive Muslim*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 4.
`,
  },
  {
    number: 5,
    slug: "honest-trade",
    title: "Honest trade",
    question: "What does honesty ask of a seller beyond not telling lies?",
    body: `
## The case: the self-boiling kettle {#the-case}

Farrukh sells kitchen appliances in Kokand. His best seller this winter is a new electric kettle, and his best advertisement is a short video. In it the kettle sits on a table with no cord, the water begins to bubble, and the words *Smart heating, no wires needed* float across the screen. The video has been edited. The kettle needs a plug like any other.

The orders pour in. A few buyers write to complain, and Farrukh answers that they must be using it wrongly.

On Saturday he holds a live demonstration in the shop. Afandi comes early, buys a kettle, fills it with water from his own bottle, sets it on the counter without plugging it in, and sits down beside it with a cup ready.

"I am in no hurry," he tells the crowd. "The video says it boils by itself. I will wait."

People stay to watch him wait. After ten minutes nobody is looking at the new blenders. After twenty, Farrukh switches off the screen showing the video. That evening he removes the advertisement, writes to every buyer offering a refund or an exchange, and sends the next model to a laboratory in Tashkent before he says anything about it.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 20).*

## The source {#the-source}

Ghazālī divides fair dealing into two levels. The first is justice (*ʿadl*): avoiding any harm to the other party, even when the sale is legally valid. His rule is a single sentence, and then four duties:

> The general rule is that he should not want for his brother anything but what he wants for himself. Whatever would weigh on his own heart if it were done to him, he should not do to another. His own dirham and the other man's dirham should be equal in his eyes. ...

> In detail it comes to four things: that he does not praise the goods for what is not in them; that he hides nothing of their defects and hidden qualities; that he hides nothing of their weight and measure; and that he hides nothing of their price that would make the buyer refuse if he knew it.

*Iḥyāʾ*, Book 13, ch. 3 (vol. 2, pp. 74–75)

Even true praise should be sparing, he says, and an oath should never be used to sell. He gives two examples of how seriously the early Muslims took this:

> Yūnus ibn ʿUbayd sold silk cloth. A customer asked for some, and his servant brought out a bolt, spread it and looked at it, and said, "O God, grant us Paradise." Yūnus told him, "Put it back," and would not sell it, for fear that this was a hint in praise of the goods.

*Iḥyāʾ*, Book 13, ch. 3 (vol. 2, p. 75)

> Wāthila ibn al-Asqaʿ was standing by when a man sold his she-camel for three hundred dirhams. Wāthila was distracted, and the buyer had already led the camel away. He ran after him calling out: "Did you buy her for meat or for riding?" The man said, "For riding." Wāthila said: "There is a hole in her hoof. I have seen it. She cannot keep up on a journey." The man came back and returned her, and the seller took a hundred dirhams off the price. He said to Wāthila, "God have mercy on you, you have spoiled my sale." Wāthila said: "We pledged to the Messenger of God to give sincere counsel to every Muslim."

*Iḥyāʾ*, Book 13, ch. 3 (vol. 2, p. 76)

The second level is excellence (*iḥsān*), which goes beyond what can be demanded:

> God commanded both justice and excellence. Justice is the cause of being saved, and it stands in trade as the capital stands. Excellence is the cause of winning and of happiness, and it stands in trade as the profit stands. No sensible person is content with his capital alone in the dealings of this world, and so in the dealings of the next world too.

*Iḥyāʾ*, Book 13, ch. 4 (vol. 2, p. 79)

*Our translations from the Arabic (OpenITI digital text, Shamela 9472), awaiting the editor's review.*

Navoi, writing in Herat about 1500, describes the opposite type, the dishonest trader of the town:

> When buying, he calls linen calico; when selling, in praising the calico he says a hundred words more than he would for linen. ... In his shop every ware is to be had except fairness.

> Navoi, *Maḥbūb al-qulūb*, Part I, ch. 27 (1998 ed., p. 31), in our draft translation

## Context {#context}

Ghazālī was writing in the eleventh century for townspeople who bought and sold every day. His four duties are not rules for saints. He says plainly that the Companions did not treat sincere counsel as an extra virtue for the few but "as one of the conditions of Islam" (vol. 2, p. 76).

His examples are all small: a bolt of silk, a camel's hoof, a word of praise. That is the point. Honesty in trade is tested in small things, where nobody would notice. He quotes an old line of verse: do not be fooled by a patched shirt or a mark of prayer on the forehead; look at the man when there is a dirham in front of him (vol. 2, p. 82).

Navoi's chapter shows the same values from the other side, through a portrait of their absence. His merchant who calls linen calico is the man Ghazālī warns against: he praises what he sells and runs down what he buys.

## The idea {#the-idea}

Modern writers on Islamic business ethics keep Ghazālī's two levels. Justice covers what can be required and enforced: accurate weights, full disclosure, keeping promises. Excellence covers what can only be offered: forgiving a debt, taking back a sale the buyer regrets, accepting a smaller profit (Al-Daghistani, ch. 3). Rizvi gathers the duties to customers in practical form: no fraud, no hidden defects, no false oaths, no exploiting a buyer who does not know the market (*Islamic Business Ethics*, ch. 4). Mushtaq Ahmad reads the Qur'an's language of trade the same way. Some trades are "gainful" and some "losing", and honest records belong to the first (*Business Ethics in Islam*, ch. 4).

Farrukh did not lie in words. His video lied for him. Ghazālī's first duty covers exactly this: do not praise goods "for what is not in them", by any means. The fix was not only to stop. It was to tell those already deceived and to make the next claim checkable.

## Today {#today}

**Pillar: truth (*ṣidq*).** Afandi's question: *If the customer watched you make the advertisement, would they still buy?*

- Check every claim in your marketing: is it true, and can the customer test it?
- List the known defects and limits of your product, and decide where the buyer will see them before paying.
- When you find a false claim already in the market, tell the people who bought on it. That is the repair Wāthila made when he ran after the buyer.

## Check {#check}

1. Give Ghazālī's general rule for fair dealing, and his four duties.
2. Why did Yūnus ibn ʿUbayd refuse to sell the silk?
3. How does Ghazālī compare justice and excellence to capital and profit?

## Go further {#go-further}

- Atlas: Navoi's *Maḥbūb al-qulūb*.

**Sources.** al-Ghazālī, *Iḥyāʾ ʿulūm al-dīn*, Book 13, chs. 3–4, in our translation from the Arabic; Navoi, *Maḥbūb al-qulūb*, in the Atlas's draft translation. Ideas drawn from: Sami Al-Daghistani, *The Ethical Teachings of Abū Ḥāmid al-Ghazālī*; Sayyid Muhammad Rizvi, *Islamic Business Ethics*, ch. 4; Mushtaq Ahmad, *Business Ethics in Islam*, ch. 4; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 20.
`,
  },
  {
    number: 6,
    slug: "the-bazaar-and-its-inspector",
    title: "The bazaar and its inspector",
    question: "Who kept the market honest, and how did they do it?",
    body: `
## The case: the locked complaint box {#the-case}

At a manufacturing plant in Navoi, the director, Akmal, is proud of his new complaint box. It hangs by the canteen door, painted blue, with a brass lock and a sign: *Your voice matters.* At every meeting he mentions that it has never received a single complaint.

The workers know why. The slot has been sealed with glue since the day it was installed, and the key hangs on a hook in Akmal's office.

One morning a small wooden frame appears on the wall beside the box. Inside the frame is a sheet of blank paper. Under it, in Afandi's careful handwriting: *The safest complaint in the factory. It has never been read, so it has never caused trouble.*

Akmal stands in front of the frame for some time. By the end of the month there is a new channel for complaints. A small committee that includes two shift workers reads every complaint. The time taken to answer each one is posted on the canteen wall. A written rule says that no one may be punished for making a complaint in good faith.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 33).*

## The source {#the-source}

Muslim cities had an officer whose whole task was the honesty of the market: the *muḥtasib*, the market inspector. Handbooks were written to guide him. One of the best known was by ʿAbd al-Raḥmān al-Shayzarī, a judge in Syria in the time of Saladin (late twelfth century): *The Utmost Rank in the Pursuit of Market Inspection* (*Nihāyat al-rutba fī ṭalab al-ḥisba*). Its second chapter concerns the market itself:

> Since the inspector cannot himself keep track of everything the traders do, he may appoint for the people of each craft a trusted overseer (*ʿarīf*) from among the upright members of that craft. He should know their work well, see through their frauds and tricks, and be known for reliability and honesty. He keeps watch over them and reports to the inspector on their affairs, on the goods brought to their market and the prices at which they settle. For it is related that the Prophet said: "Seek help in every craft from the upright among its people."

> al-Shayzarī, *Nihāyat al-rutba*, ch. 2 (p. 12)

> The inspector may not fix the prices of goods on their owners, nor force them to sell at a set price. ... But if he sees that someone has hoarded food, buying it when it is cheap and holding it back for the price to rise, he obliges him to sell, because hoarding is forbidden.

> No one may go out to meet the caravans: that is, when a caravan is arriving, a man goes out beyond the town, tells the travellers that there is no demand for what they carry, and buys it from them cheaply.

*Ibid.*, ch. 2 (pp. 12–13)

The handbook then goes through the market trade by trade. Of the brokers who sold goods on others' behalf it says:

> Some of them go to the cloth-makers and weavers and give them gold as a loan, on condition that they sell none of their work through anyone else. This is forbidden, for it is a loan that draws a benefit. ... And when the broker knows of a defect in the goods, he must tell the buyer and show it to him.

*Ibid.*, ch. 22 (p. 64)

Ghazālī, a century earlier, explains why hoarding food is a wrong that "harms everyone", and tells a story about it:

> One of the early Muslims in Wāsiṭ loaded a ship with wheat for Basra and wrote to his agent: "Sell this food on the day it arrives in Basra. Do not put it off until the next day." The agent arrived to find prices low. The merchants told him: "If you hold it back a week, you will make many times as much." He held it back a week and made many times the profit, and wrote to the owner to tell him. The owner wrote back: "We were content with a small profit and our religion safe. You have gone against my word. We do not want to make many times the profit by losing any part of our religion. You have done us a wrong. When this letter reaches you, take all the money and give it as alms to the poor of Basra. I only wish I could come away from the sin of hoarding even, neither owing nor owed."

*Iḥyāʾ*, Book 13, ch. 3 (vol. 2, pp. 72–73)

*Our translations from the Arabic (OpenITI digital texts: Nihāyat al-rutba, Shamela 21584; Iḥyāʾ, Shamela 9472), awaiting the editor's review. The pages are those of the printed editions behind the digital texts.*

## Context {#context}

The office of market inspection lasted a very long time. In the emirate of Bukhara it survived into the twentieth century under the title *raʾīs*, an officer who checked weights in the bazaar as well as public morals. Navoi's chapters on the traders and craftsmen of Herat (Lesson 5) show why such an officer was needed. His town trader "seeks profit for himself and dearth for the Muslims" (*Maḥbūb al-qulūb*, Part I, ch. 27, p. 31).

Two things in Shayzarī's handbook stand out. First, the inspector did not work alone. He relied on an overseer chosen *from inside each craft*, someone who knew where the frauds were hidden and whom the craftsmen themselves trusted. Second, the inspector was limited. He could not fix prices, because the Prophet had refused to do so when asked. What he could do was stop the practices that made prices unfair: hoarding, deceiving incoming caravans, false bidding, and loans that tied a weaver to one broker.

## The idea {#the-idea}

The market inspector belongs to a larger idea in Islamic thought: that the public good needs both a free market and someone who protects it. Ghazālī saw the market and the division of labour as part of a just social order, and he saw unfair dealing as a harm to the whole community (Al-Daghistani, ch. 3). Qadri lists the rules that bind traders as a class: no hoarding, no cornering of supply, no fraud in weights (*Business Ethics in Islam*, ch. 5). Writers on Islamic management add that accountability has to be built into the organisation itself and cannot rest on good intentions alone (Abbas Ali, *Islamic Perspectives on Management and Organization*).

Akmal's box was an inspector without eyes. What fixed it was close to Shayzarī's design: people from inside the work, trusted by their fellows, with a duty to report, and with protection for those who speak.

## Today {#today}

**Pillar: trust (*amāna*).** Afandi's question: *Who in your business can tell you about a fraud before your customers find it?*

- Give someone from inside each team the task, and the protection, to report problems, as the *ʿarīf* did for each craft.
- Publish how long you take to answer complaints, and keep to it.
- Check your contracts for modern forms of the old tricks: exclusivity bought with a loan, prices held back to wait for a shortage, buying from people who do not know the market price.

## Check {#check}

1. Who was the *ʿarīf*, and why did the inspector need him?
2. Which two practices does Shayzarī forbid in the market, although he forbids the inspector to fix prices?
3. Why did the merchant of Wāsiṭ give away his whole profit?

## Go further {#go-further}

- Atlas: the bazaars of Bukhara and Samarkand.

**Sources.** al-Shayzarī, *Nihāyat al-rutba fī ṭalab al-ḥisba*, chs. 2 and 22; al-Ghazālī, *Iḥyāʾ ʿulūm al-dīn*, Book 13, ch. 3: both in our translation from the Arabic. Navoi, *Maḥbūb al-qulūb*, in the Atlas's draft translation. Ideas drawn from: Sami Al-Daghistani, *The Ethical Teachings of Abū Ḥāmid al-Ghazālī*; Hussain Mohi-ud-Din Qadri, *Business Ethics in Islam*, ch. 5; Abbas J. Ali, *Islamic Perspectives on Management and Organization*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 33.
`,
  },
  {
    number: 7,
    slug: "the-craft-and-its-chivalry",
    title: "The craft and its chivalry",
    question: "What did a Central Asian craftsman promise when he became a master?",
    body: `
## The case: the empty certificate {#the-case}

Dilnoza has been an apprentice for seven months in a weaving workshop in Margilan, the town of *atlas* silk. She sweeps the floor, carries the dyed yarn, makes the tea, runs to the bazaar for thread and buttons, and minds the shop when the master, Rahim-aka, is out. She has never been allowed to sit at a loom.

At the end of the season Rahim-aka is proud to announce that his apprentices will receive certificates. He asks Afandi, whose handwriting is the best in the street, to fill them in.

Afandi arrives with a certificate in a fine frame. Dilnoza's name is written at the top in beautiful letters. Below it, where the skills should be, the paper is blank.

"Master," says Afandi, holding out the pen, "you only need to point to the skill she has learned, and I will write it in."

Rahim-aka takes the pen and holds it for a long time. Then he puts it down. The next week the workshop sets out a plan. Every apprentice will have paid hours at the loom each day, with a master beside them. The skills to be learned are written down by name. A certificate is signed only when the apprentice can show each skill on the loom.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 9).*

## The source {#the-source}

Ghazālī teaches that the craftsman serves the community, not only himself. The second of his seven duties for the trader reads:

> He should intend, in his craft or his trade, to carry out one of the communal obligations. For if crafts and trades were abandoned, livelihoods would fail and most people would perish. The order of the whole depends on everyone helping one another, each group taking charge of one kind of work. If all of them turned to a single craft, the rest would stand idle and they would perish.

*Iḥyāʾ*, Book 13, ch. 5 (vol. 2, p. 83)

> Most of the work of the best of the early Muslims was in ten crafts: sewing leather, trade, carrying loads, tailoring, shoemaking, fulling cloth, making boots, ironwork, making spindles, hunting on land and sea, and copying books. ʿAbd al-Wahhāb the copyist said: "Aḥmad ibn Ḥanbal asked me: 'What is your craft?' I said: 'Copying.' He said: 'A good living. If I worked with my hands, I would work at your craft.'"

*Iḥyāʾ*, Book 13, ch. 5 (vol. 2, p. 84)

The market inspector's handbook of al-Shayzarī (Lesson 6) shows what this meant in a weavers' street:

> The inspector orders the weavers to make the cloth well and close-woven, to its customary full length and width, with fine yarn, cleaned of black husks. He forbids them to sprinkle flour or baked gypsum on the cloth while weaving it, for this hides its thinness so that it looks close-woven, and that is deceiving the people. ... Some of them weave the face of the cloth from good, even yarn and the rest of it from coarse, knotted yarn, so the overseer of the craft keeps watch on them. When one of them takes yarn from a customer to weave into cloth, let him take it by weight. When he has woven it, let him wash it and hand it back by weight, so that he is clear of suspicion.

> al-Shayzarī, *Nihāyat al-rutba*, ch. 23 (pp. 65–66)

Around 1500, in Herat, the preacher Ḥusayn Vāʿiẓ Kāshifī wrote *The Royal Book of Chivalry* (*Futuwwat-nāma-yi sulṭānī*). In its chapter "On the manners of earning, selling and buying" he argues that earning is part of the path itself:

> Know that lawful earning is a necessity for the dervish, for the Prophet, God bless him and his family, said: "The earner is the beloved of God," that is, whoever makes a lawful living is a friend of God. ... Man is social by nature, and whoever takes benefit and gives no benefit has not acted on the word of God most high: "Help one another in righteousness and piety" (Q 5:2). So any dervish who is not busy with some earning has put his own load on the necks of other people and become a burden on the world, and that is not allowed on the path.

> If they ask how many are the manners of all earning in general, say eight. First, that he keeps his earning clean of unlawful wealth and of doubt. Second, that he earns for the needs of living, not to pile up wealth. Third, that he knows his earning to be only the means of his provision, and knows the provision to come from God most high, the Causer of causes. Fourth, that he does not deal with anyone whose wealth is unlawful. Fifth, that in his craft he does no faulty or glossed-over work, and keeps far from fraud and deceit. Sixth, that he keeps to fairness, and does not cheat [?] anyone who does not know the price of the goods. Seventh, if he is one who weighs, that he does not give short and take over. Eighth, if he is one who measures by the yard, that he does not measure long for himself and short for others, so that there may be blessing and peace of heart.

> Kāshifī, *Futuwwat-nāma-yi sulṭānī*, ch. 5, section 14 (ed. Maḥjūb, Tehran 1350/1971, pp. 260–261)

The same section gives eight manners of selling. Among them: speak gently to the buyer, do not over-praise your goods, name the defect of anything you sell, take back goods returned unspoiled, sell on credit to a decent person who has no cash, and do not sell above the going price (p. 262).

Al-Shaybānī's *Book of Earning* (Lesson 4) tells how the prophet David came to his craft:

> David used to go out in disguise and ask the people of his kingdom about his conduct, until one day Gabriel met him in the form of a young man. David said: "Young man, what do you know of David?" He said: "David is an excellent servant, except for one trait." "What is it?" "He eats from the public treasury, and the best of people is the one who eats from his own earning." David went back to his prayer-niche weeping and pleading, saying: "O God, teach me a craft by which You make me free of need of the treasury." And God taught him the making of coats of mail, and softened iron for him.

> al-Shaybānī, *Kitāb al-Kasb*, with al-Sarakhsī's commentary, pp. 34–35

*Our translations from the Arabic (OpenITI digital texts: Iḥyāʾ, Shamela 9472; Nihāyat al-rutba, Shamela 21584; Kitāb al-Kasb, Shamela 6163) and from the Persian (Kāshifī, Maḥjūb's edition), awaiting the editor's review. [?] marks a reading still to be checked. The saying "The earner is the beloved of God" is quoted by Kāshifī without a chain.*

## Context {#context}

In Central Asia each craft kept its own small book, the *risola* (from Arabic *risāla*, "treatise"). It told how the craft had come down from God through a prophet or saint, who became its patron (*pīr*). It also set out the rules of conduct and the prayers to be said at each stage of the work. A master might carry it in his pocket or keep it in the workshop. Some accounts say it was recited when an apprentice was made a master. The smiths' charters tell a story very close to Shaybānī's: David, hearing that his servants oppress the people, asks God for a craft so that he may live on pure earnings (Dağyeli, "Adab in the Workshop", in Ridgeon, ed., *Javanmardi*, pp. 215–224).

Purity is the charters' great theme, inward and outward: clean hands, clean clothes, a clean workshop, honest work. Dağyeli recorded a silversmith in Tajikistan remembering what a new master is told: work purely, which means never dilute the silver. Some charters divide the craftsman's income into shares: a quarter for God's path, a quarter for his family, and the rest for the workshop and savings. A bakers' charter asks for a loaf to be given away at every firing of the oven (Dağyeli, pp. 220–224).

Behind the charters lies the older ideal of chivalry, *futuwwa* (Persian *javānmardī*): generosity, keeping one's word, preferring others to oneself (Sulamī, *The Book of Sufi Chivalry*). Navoi plays on a double meaning: *hunar* is both a craft and a virtue (*Maḥbūb al-qulūb*, Part I, ch. 29, p. 32). Kāshifī, Navoi's younger contemporary, brings *futuwwa* into the town, to people in trades and occupations who could not follow a full-time Sufi path (Ridgeon, *Morals and Mysticism in Persian Sufism*, ch. 4).

## The idea {#the-idea}

In the old system the craft carried its own ethics. An apprentice learned the work and the conduct together, from a master who was responsible for both. This is what Rahim-aka had forgotten. He had an apprentice, but he was not a master to her.

Kāshifī's chapter on the master of the *futuwwa* initiation opens with words any workshop could hang on its wall: "Know that no work is possible without a master, and whoever works without a master has no foundation." It quotes a couplet: "Whoever began his work without a master, his work and its fruit are of no account. Take hold of the master's hem and be glad: serve for a while, and become a master." The master, in turn, must have every quality he is to pass on, and must look carefully whether the one he takes on is fit for it, for to give the rank to the unfit is a wrong, "putting a thing out of its place" (ch. 3, sections 3–4, pp. 96–101). Kāshifī is writing about initiation into the brotherhood, not about a particular trade. The craft guilds of Central Asia took over the same model of master and pupil.

Modern writers on Islamic leadership describe the leader as a guardian (*rāʿī*) and a coach as well as a manager. A good leader develops people as well as directing them (Beekun and Badawi, *Leadership: An Islamic Perspective*). A study of entrepreneurs in Saudi Arabia found that many tie their business to the same aims: earning a lawful income and helping fellow Muslims (Kayed and Hassan, *Islamic Entrepreneurship*).

Shayzarī's weavers show the other half of craft ethics: quality on the side the customer cannot see. Flour dusted on thin cloth and good yarn only on the face are the old forms of a modern habit: a fine surface on poor work.

## Today {#today}

**Pillars: excellence (*iḥsān*) and chivalry (*futuwwa*).** Afandi's question: *What would you write on your apprentice's certificate today?*

- If you take apprentices or interns, write down the skills they will learn, pay them for their learning hours, and sign off a skill only when they can show it.
- Look at the hidden side of your product: the back of the cloth, the code nobody reviews, the ingredient nobody sees.
- Weigh the yarn in and out: make it easy for customers to check that what they gave you comes back whole.

## Check {#check}

1. Why does Ghazālī call crafts and trades a communal obligation?
2. Name two frauds of the weavers that Shayzarī tells the inspector to watch for.
3. What was a *risola*, and what did it contain?

## Go further {#go-further}

- Atlas: Margilan and the silk road crafts; Ḥusayn Vāʿiẓ Kāshifī.

**Sources.** al-Ghazālī, *Iḥyāʾ ʿulūm al-dīn*, Book 13, ch. 5; al-Shayzarī, *Nihāyat al-rutba*, ch. 23; al-Shaybānī, *Kitāb al-Kasb*: in our translation from the Arabic. Navoi, *Maḥbūb al-qulūb*, in the Atlas's draft translation. Kāshifī, *Futuwwat-nāma-yi sulṭānī*, ed. Maḥjūb, in our translation from the Persian. Ideas drawn from: Jeanine Elif Dağyeli, "Adab in the Workshop", in Lloyd Ridgeon (ed.), *Javanmardi*; Lloyd Ridgeon, *Morals and Mysticism in Persian Sufism*, ch. 4; al-Sulamī, *The Book of Sufi Chivalry*; Rafik Issa Beekun and Jamal Badawi, *Leadership: An Islamic Perspective*; Rasem N. Kayed and M. Kabir Hassan, *Islamic Entrepreneurship*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 9.
`,
  },
  {
    number: 8,
    slug: "one-yoke-of-oxen",
    title: "One yoke of oxen",
    question: "How did the richest Naqshbandi master begin, and what did partnership mean to him?",
    body: `
## The case: the missing-ingredient meeting {#the-case}

Five friends in Bukhara start a bakery together. Nodira has the flour contract. Bobur has a share of oven time in his uncle's bakery. Lola designs the packaging. Javlon has a van. Sanjar has the savings.

Three months later they have held eleven meetings and baked no bread. When the flour arrives, the oven is booked. When the oven is free, the van is in Samarkand. When the van is back, the money is tied up in boxes.

At the twelfth meeting Afandi, who sells them tea, arranges the room before they arrive. He puts a sack of flour on one table, a tray on a second, a stack of boxes on a third, a set of car keys on a fourth and a purse on a fifth, each table in a different corner. Then he stands in the middle and announces, with great satisfaction: "The bread is almost ready."

The partners look at the five tables. Nobody laughs for a while. Then Lola takes a large sheet of paper and draws one line across it, a single week, and on it they write who brings what, on which day. They find that the van is the bottleneck. Javlon agrees to keep it free on Thursdays.

The first bread comes out of the oven the following Thursday.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 32).*

## The source {#the-source}

Khwāja ʿUbayd Allāh Aḥrār (1404–1490) was the leading Naqshbandi master of the fifteenth century and one of the largest landowners of Timurid Transoxiana. The *Rashaḥāt*, written by a member of his circle, records how his wealth began:

> At twenty-nine he returned to his familiar homeland, and there laid the foundation of farming. He became partner with someone, and in agreement with him set to work one yoke of draught oxen. After that the Real, glory be to Him, made much blessing appear in his farming. Let it not stay hidden that the wealth and riches, estates and lands, flocks and herds, cattle, goods and properties of His Presence were beyond bound and measure, and out of the compass of reckoning and the circle of counting. The second time that the writer of these letters was honoured to kiss the threshold of His Presence, he heard from some of his stewards that the fields of that Presence had passed one thousand three hundred.

*Rashaḥāt*, p. 404

The author then visits one of these estates, the Jūybār of Qarshī, and asks the steward how many teams of oxen work it:

> He said: "Every year, for clearing the canal, by the number of each yoke one man goes out; three thousand men gather."

*Rashaḥāt*, p. 405

Alisher Navoi (1441–1501), the great poet of Herat and a friend of the Naqshbandis, wrote in his *Maḥbūb al-qulūb* ("The Beloved of Hearts") a chapter in praise of the farmer:

> The farmer who sows his seed in honesty — God opens seven hundred doors for every one. Until the seed he sows turns green, until it is reaped, threshed into a heap and its yield carried off, worm and bird have their share of it and the wild beasts of the steppe make merry with it. ... From it the reaper has his daily bread, and from it the gleaner's eyes light up.

> Such a man should be free of stinginess and clear of lying and withholding. He should not balk at paying the king's due, nor wrong a weaker partner, so that his seed may yield the pearl of felicity.

> Navoi, *Maḥbūb al-qulūb*, Part I, ch. 31 (1998 ed., pp. 34–35)

*Quotations from the Atlas's draft translations from the Persian and Chagatai, awaiting the editor's review.*

## Context {#context}

Aḥrār was born near Tashkent and spent his twenties studying with the masters of Samarkand and Herat. When he began to farm, he did not begin alone, and he did not begin large. He began with a partner and one team of oxen. The *Rashaḥāt* does not tell us the terms of the partnership. It tells us that it was made "in agreement", and that what grew from it was understood as blessing.

What grew was enormous: thirteen hundred fields, estates in Samarkand, Tashkent and Qarshī, canals cleared each year by thousands of workers. With this wealth came influence over rulers, which, in Naqshbandi memory, he used to shield farmers and townspeople from unjust taxes. Historians still debate his political role. The *Rashaḥāt* presents his wealth as something held in trust, as Lesson 10 will show.

Navoi's chapter on farming shows the same ideal from the side of the field. A farmer's honest work feeds not only his family but the reaper, the gleaner, the birds, the baker, the traveller and the poor. And two duties close the chapter: pay what is owed, and do not wrong "a weaker partner".

## The idea {#the-idea}

Partnership is one of the oldest forms of Islamic enterprise, and the law has given it careful shapes. In one, partners bring both capital and work and share profit and loss according to their shares (*mushāraka*). In another, one partner brings capital and the other brings work; they share the profit, while a loss of capital falls on the investor unless the worker was negligent (*muḍāraba*). Farming has its own forms: the landowner and the farmer share the crop (*muzāraʿa*), or the orchard owner and the gardener share the fruit (*musāqāt*) (Rizvi, *Islamic Business Ethics*, ch. 6).

The same chapter collects the moral rules of partnership: carry your partner's burden when he is absent, work equally when he is present, decide nothing without his consent, guard his share as you guard your own, and never take from it secretly. It also stresses something that is often forgotten in family businesses: write the agreement down. The longest verse of the Qur'an (Q 2:282) commands that debts and agreements be written down, and Rizvi points out that this holds even between brothers.

Islamic social finance today builds on these forms: cooperatives, profit-sharing investment, crowdfunding and shared ownership as alternatives to borrowing at interest (Cattelan, ed., *Islamic Social Finance*, Parts I–II). And the modern literature on Islamic leadership insists that a leader decides through consultation (*shūrā*), not alone (Beekun and Badawi, *Leadership: An Islamic Perspective*; Abbas Ali, *Islamic Perspectives on Management and Organization*, ch. 5–8).

The bakers in Bukhara had a partnership but no shared plan. Aḥrār had one yoke of oxen and an agreement. The difference is not the size of the start but whether the partners are really working together.

## Today {#today}

**Pillar: consultation and companionship (*shūrā*, *ṣuḥba*).** Afandi's question: *Who is allowed to tell you that you are wrong?*

Many Uzbek businesses begin with relatives and friends, on trust and a handshake. That trust is a strength, but it is not a contract. Before you begin with a partner, agree and write down:

- what each partner brings (money, work, land, equipment, contacts);
- how profit is shared, and who carries which loss;
- who decides what, and how disagreements are settled;
- what happens if one partner wants to leave.

Then do what the bakers learned to do: put everyone's part on one shared plan, and find the bottleneck.

## Check {#check}

1. How did Khwāja Aḥrār begin his farming, according to the *Rashaḥāt*?
2. Name two forms of partnership in Islamic law and say how they differ.
3. What two duties does Navoi give the farmer at the end of his chapter?

## Go further {#go-further}

- Atlas: Khwāja ʿUbayd Allāh Aḥrār.

**Sources.** Kāshifī, *Rashaḥāt ʿayn al-ḥayāt*; Navoi, *Maḥbūb al-qulūb*: both in the Atlas's draft translations. Ideas drawn from: Sayyid Muhammad Rizvi, *Islamic Business Ethics*, ch. 6; Valentino Cattelan (ed.), *Islamic Social Finance*; Rafik Issa Beekun and Jamal Badawi, *Leadership: An Islamic Perspective*; Abbas J. Ali, *Islamic Perspectives on Management and Organization*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 32.
`,
  },
  {
    number: 9,
    slug: "enough",
    title: "Enough",
    question: "How much is enough, and how much is too much?",
    body: `
## The case: the apricot dryer everyone loved {#the-case}

In a village in the Andijan region, Kamol and his cousin Mavluda build a drying cabinet for apricots: a white metal box on wheels, with trays, a fan and a thermometer. The first trays come out evenly dried, even after a week of rain. Old Odil aka tastes one and says, "Good."

Kamol takes the dryer to an innovation fair in Tashkent. A mentor tells him to add an app and a subscription. An uncle tells him to add gold trim so that people can see success. An influencer tells him to add a camera and a ring light. An official tells him to give it an English name and a flag. A dozen visitors tell him to make it smarter, cheaper, more expensive, more original. Kamol says yes to all of them.

Afandi watches the machine grow. When Mavluda has to take out a drying tray to make room for the camera, Afandi asks only one question: "Does it still dry apricots?"

At the live demonstration, Odil aka walks in with a crate of fresh apricots and sets it beside the glittering machine. "Good," he says. "Show me."

Kamol opens the glass door. Behind the screen, the battery, the camera and the wires there is room for one apricot.

That evening Kamol and Mavluda unscrew the trim, the screen and the camera, and put the trays back. The next morning the dryer dries apricots again.

*A new tale in the Afandi tradition (Codex, "The Apricot Dryer Everyone Loved").*

## The source {#the-source}

Khwāja Yūsuf Hamadānī (d. 1140), the first of the Masters in the Naqshbandi line, wrote a short Persian treatise on "the rank of life", *Rutbat al-ḥayāt*. In it he gives the working person a simple measure:

> And let him make an effort with his outward limbs and members to avoid and keep far from the superfluous business of the world. If he is a man of the bazaar, let him go to the shop as much as need requires; if he is a merchant, let him trade to the measure of what clothing and maintenance require; if he is a craftsman, let him work to the measure of necessity for himself and his household. Understand all the classes of people on this pattern.

> It is necessary for everyone not to go to excess in gathering the world, and to be content with as much food, clothing, dwelling and marriage as need requires ... for the human being these things are a necessity for the survival of the self, which works and carries; and necessity is measured and bounded, not unlimited and extended.

> Hamadānī, *Rutbat al-ḥayāt*, p. 30

Alisher Navoi, in the second part of his *Maḥbūb al-qulūb*, devotes a chapter to contentment (*qanoat*):

> Contentment is a spring whose water does not dry up for all the drawing, a treasury whose coin does not run short for all the scattering. ... The contented dervish's dry bread is better than the covetous king's table of Chinese porcelain. ... A king is one who does not take, and gives; a beggar is one who does not scatter, and gathers.

> Navoi, *Maḥbūb al-qulūb*, Part II, ch. 4 (1998 ed., pp. 52–54)

And in the chapter before it, on trust in God (*tavakkul*), he goes further:

> Anxious effort in earning one's bread comes from a defect of trust, and wordless striving for a living from a weakness of certainty. One who knows that God is the Provider does not grieve over bread.

> Navoi, *Maḥbūb al-qulūb*, Part II, ch. 3 (1998 ed., pp. 50–52)

*Quotations from the Atlas's draft translations from the Persian and Chagatai, awaiting the editor's review.*

## Context {#context}

These passages seem to pull against the last lesson. Khwāja Aḥrār owned thirteen hundred fields; Hamadānī tells the merchant to trade only "to the measure of" his clothing and keep. Both stand in the same chain of Masters. How can both be right?

The tradition's answer is that "enough" is measured not by the size of the estate but by the place it holds in the heart. Hamadānī's whole treatise is about the difference between the human being and the beast of burden: the body is the "mount" that carries us, and food, clothing and house are its fodder and stable. Feeding the mount is necessary. Making the stable one's home is the mistake. Aḥrār, in the *Rashaḥāt*'s portrait, held vast wealth and spent it on others (Lesson 10). The danger both point to is the same: that gathering becomes the purpose of life.

Navoi's chapter on trust is the sharpest of all. He is speaking of the inner station of the saints, not giving advice on running a business, and Lesson 4 sets it beside the jurists' teaching that earning is a duty. But his warning stands: the anxious, endless chase for more is a sign of a heart that does not trust.

## The idea {#the-idea}

Persian ethical writing gave this idea a practical shape. Naṣīr al-Dīn Ṭūsī's *Nasirean Ethics* (1235), widely read in Timurid Central Asia, treats wealth under three headings: earning it, keeping it and spending it. Earning should avoid three faults: injustice (taking by force or false weights), disgrace (earning by self-abasement) and meanness (doing base work when one is able to do noble work). Keeping it requires that spending stay below income, that money not be sunk into things that can never be productive, and that steady small gain be preferred to large chance profits. Spending should avoid stinginess, extravagance, showing off and poor management. Ṭūsī also advises spreading what one owns across cash, goods and land, so that a loss on one side can be repaired from the others (Ṭūsī, *Nasirean Ethics*, Second Discourse, ch. 2).

Ghazālī, as a modern study of his economic thought shows, measured economic life by its contribution to happiness in the next world, not by accumulation. Extravagance and miserliness are both departures from the just middle (Al-Daghistani, *The Ethical Teachings of al-Ghazālī*, ch. 3.2–3.3). Rizvi likewise treats attachment to the world, rather than wealth itself, as the danger (*Islamic Business Ethics*, ch. 1).

Some modern "sacred commerce" writers say that "abundance is an inside job" (Engelhart, *Sacred Commerce*). The Masters would agree that the measure is inward, but they would add the outward measure too: need, household, honest work, and a limit.

## Today {#today}

**Pillar: inner freedom (*zuhd*, *muḥāsaba*).** Afandi's question: *Do you own the company, or does its applause own you?*

Kamol's dryer did not fail because he wanted it to succeed. It failed because every addition served someone's idea of success, and none of them served the apricots. Businesses do the same with offices, cars, events and titles.

Ṭūsī's three rules for keeping wealth still work as a test:

1. Is our spending below our income?
2. Are we buying things that will never produce anything?
3. Do we prefer steady, honest profit to the hope of one big win?

And one question from Hamadānī: if this business gave me only what my household needs, would I still be glad to do this work?

## Check {#check}

1. What measure does Hamadānī give the merchant and the craftsman?
2. How can the tradition praise both Hamadānī's "enough" and Aḥrār's great estates?
3. Name the three things Ṭūsī says to avoid when earning wealth.

## Go further {#go-further}

- Atlas: Yūsuf Hamadānī and the *Rutbat al-ḥayāt*; Navoi's *Maḥbūb al-qulūb*.

**Sources.** Hamadānī, *Rutbat al-ḥayāt* (ed. Riyāḥī, Tehran 1983); Navoi, *Maḥbūb al-qulūb*: both in the Atlas's draft translations. Ideas drawn from: Naṣīr al-Dīn Ṭūsī, *The Nasirean Ethics*, tr. G. M. Wickens, Second Discourse, ch. 2; Sami Al-Daghistani, *The Ethical Teachings of Abū Ḥāmid al-Ghazālī*; Sayyid Muhammad Rizvi, *Islamic Business Ethics*, ch. 1; Matthew and Terces Engelhart, *Sacred Commerce*; Codex, *The Apricot Dryer Everyone Loved*.
`,
  },
  {
    number: 10,
    slug: "what-remains-when-the-logo-is-gone",
    title: "What remains when the logo is gone",
    question: "Where should wealth go, and what will be left of a business when its owner is gone?",
    body: `
## The case: charity written in invisible ink {#the-case}

A large company in Tashkent holds a press conference to announce its new foundation. The director, standing in front of a banner with the company's logo, announces fifty scholarships for students from the regions. The cameras flash and the news runs that evening.

Six months later a journalist asks who received the scholarships. There is no answer, because there are no scholarships yet. No money has been set aside, no rules for choosing students have been written, and nobody has been put in charge.

At the foundation's anniversary event Afandi asks for the microphone. He thanks the company warmly and announces that he will now present the scholarship certificates. He hands empty air to the first empty chair, shakes an invisible hand, and gives a little bow. Then he moves on to the second chair.

The director stops him at the fourth chair. The next morning the company withdraws the announcement. It publishes it again only three months later, with the money held in a separate account, written rules for choosing students, a timetable, and a named person who answers for it.

*A new tale in the Afandi tradition (Codex modern Afandi stories, no. 46).*

## The source {#the-source}

We have followed Khwāja ʿUbayd Allāh Aḥrār from one yoke of oxen (Lesson 8) to thirteen hundred fields. The *Rashaḥāt* records what he said about that wealth:

> One day His Presence said: "Every year, from my own fields in Samarkand, I pay into the treasury of Sulṭān Aḥmad Mīrzā eighty thousand *mann* of grain, by the weight of Samarkand, as the tithe of my harvest." ... One of the attendants, to whom some of His Presence's granaries were entrusted, used to say: "Sometimes the grain given out was more than the grain coming in, and yet at the end of the year we would look and there would still be much grain left in the granary. Seeing this made us more certain about His Presence. Once I asked him about it. He said: 'Our goods are for the poor. This is the special property of such goods.'"

*Rashaḥāt*, p. 405 (the Atlas's draft translation from the Persian)

Ghazālī, describing the sixth way of excellence in trade, recalls an old custom of the market:

> Among the righteous early Muslims there were some who kept two account books. One of them had no title, and in it were the names of the weak and the poor whom they did not know. A poor man would see some food or fruit and want it, and would say: "I need five pounds of this, but I have no money with me." The merchant would say: "Take it, and pay when you are able." And they did not count this as the best. The best, they held, was the one who did not write the name in the book at all and did not make it a debt, but said: "Take what you want. If you are able, pay. If not, it is yours, freely." These are the ways of trade of the early Muslims, and they have been forgotten. Whoever revives them revives the custom.

*Iḥyāʾ*, Book 13, ch. 4 (vol. 2, p. 82; our translation from the Arabic)

And Navoi, in the third part of his book, writes on generosity:

> Generosity is the fruitful tree in the garden of humanity, nay, the useful fruit of that tree. ... Waste is not generosity, and the people of meaning do not call squandering generosity. ... To give for show is self-display, and to call oneself generous for it is shamelessness. He who does not give until people see is base, not generous. ... Call him generous who breaks one loaf in two and gives half to a hungry man.

> Navoi, *Maḥbūb al-qulūb*, Part III, Admonition 11 (1998 ed., pp. 78–84; the Atlas's draft translation from the Chagatai)

*All translations await the editor's review.*

## Context {#context}

Aḥrār's tithe was paid to the ruler's treasury as the law required. His saying "Our goods are for the poor" points further: it means that he held his wealth as a trust, not as his own. His endowments (*waqf*) supported madrasas, mosques and other foundations in Samarkand and elsewhere, and some of their deeds survive and have been studied by historians.

The craft charters of Central Asia brought the same idea down to the scale of a workshop. Some of them ask the craftsman to give a quarter of his income to God's path, to keep a quarter for his family, and to put the rest into his workshop and savings. A bakers' charter asks for one loaf to be given away at every firing of the oven (Dağyeli, "Adab in the Workshop", in Ridgeon, ed., *Javanmardi*, pp. 223–224).

Ghazālī's second account book is the most practical of these ideas. It is generosity built into the daily running of a business: a line of credit that the merchant has already decided not to collect.

## The idea {#the-idea}

Islamic law gives wealth several ways to keep moving. Zakat is the obligatory alms. *Ṣadaqa* is voluntary charity. The endowment (*waqf*) is property set aside for ever for a public good. The interest-free loan (*qarḍ ḥasan*) is help that asks for nothing back but the sum lent. Modern Islamic social finance is rebuilding these: endowment-based insurance and microfinance, zakat funds for small businesses, and cooperative ownership (Cattelan, ed., *Islamic Social Finance*). The prohibition of interest, which underlies all of them, is set out for policy-makers in the IIIE's *Blueprint of Islamic Financial System* and in Rizvi, *Islamic Business Ethics*, ch. 7. The course gives that only as background: questions of interest and finance belong to a qualified scholar.

A modern spiritual writer outside Islam, Ayman Sawaf, proposes a "fourth bottom line" for business beyond profit, people and planet: the inner, spiritual return (*Sacred Commerce*). The Masters would agree that the deepest return is inward. Navoi adds a hard test, though. Generosity done for the cameras is not generosity at all. The company in Tashkent learned this. A gift announced before it existed was only a picture of a gift.

## Today {#today}

**Pillar: wholesome circulation (*baraka*).** Afandi's question: *What would remain of your business if your logo were removed from everything it has given?*

- Decide in advance what share of your income goes out, and keep it in a separate account so that it is really there.
- Consider a "second account book": a small, fixed sum of credit or goods each month that you have already decided not to collect.
- Announce a gift only after the money, the rules, the timetable and the person responsible exist.
- Think about succession: who will hold your business, as a trust, when you can no longer hold it?

## Check {#check}

1. What did Khwāja Aḥrār say when asked why his granaries did not run out?
2. Describe the "second account book" in Ghazālī. Which form of it did the early Muslims consider best?
3. Name three kinds of giving that Navoi says are *not* true generosity.

## Capstone reflection {#capstone-reflection}

Choose one passage from the ten lessons, from Ghazālī, Shaybānī, Shayzarī, the *Rashaḥāt*, Navoi, or the Masters' sayings. In about 800 words, set it beside your own work, or the work you hope to do. What does the passage ask of you that you are not yet doing? What one change will you make in the next month? Use Afandi's questions from the lessons if they help.

## Go further {#go-further}

- Atlas: Khwāja ʿUbayd Allāh Aḥrār.

**Sources.** Kāshifī, *Rashaḥāt ʿayn al-ḥayāt*; Navoi, *Maḥbūb al-qulūb*: in the Atlas's draft translations. al-Ghazālī, *Iḥyāʾ ʿulūm al-dīn*, Book 13, ch. 4, in our translation from the Arabic. Ideas drawn from: Jeanine Elif Dağyeli, "Adab in the Workshop", in Lloyd Ridgeon (ed.), *Javanmardi*; Valentino Cattelan (ed.), *Islamic Social Finance*; International Institute of Islamic Economics, *Blueprint of Islamic Financial System*; Sayyid Muhammad Rizvi, *Islamic Business Ethics*, ch. 7; Ayman Sawaf and Rowan Gabrielle, *Sacred Commerce*; Codex, *Forty-Eight Modern Afandi Business Stories*, no. 46.
`,
  },
];
