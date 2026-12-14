// The Turaniya Vird: the school's daily litany, given freely by the editor (December 2026).
// Order and counts follow the editor's text. The prophets' tahlil is completed from the
// Rifāʿī noon vird (Evrâd-ı Rifâiyye, ed. Şeyh Hâfız İsmail Rüşdü, Buhara Yayınları 2011, pp. 48–49, 97),
// the editor's foundation, with Shīth kept from the editor's own text. Arabic of Qurʾanic passages is the standard text.
import type { Locale } from "../i18n/locale";

type T = Record<Locale, string>;

export type VirdLine = {
  ar?: string;
  tr: string;
  count?: number;
  mean?: T;
};

export type VirdSection = {
  id: string;
  title: T;
  intro?: T;
  lines: VirdLine[];
  note?: T;
  masters?: { name: T; slug: string }[];
};

export const virdSections: VirdSection[] = [
  {
    id: "quran",
    title: { en: "Opening: recitations from the Qurʾān", uz: "Ochilish: Qur’ondan tilovatlar", ru: "Начало: чтения из Корана" },
    intro: {
      en: "Each passage is recited once, opening with the Basmala.",
      uz: "Har bir parcha Basmala bilan boshlanib, bir martadan o‘qiladi.",
      ru: "Каждый отрывок читается один раз, начиная с басмалы.",
    },
    lines: [
      {
        ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
        tr: "Sūrat al-Ikhlāṣ (112) — Qul huwa Llāhu aḥad. Allāhu ṣ-Ṣamad. Lam yalid wa-lam yūlad. Wa-lam yakun lahu kufuwan aḥad.",
        mean: {
          en: "God is One, the Self-Sufficient; He neither begets nor is begotten, and none is like Him.",
          uz: "Alloh yagona, behojat; tug‘magan va tug‘ilmagan, Unga teng hech kim yo‘q.",
          ru: "Бог Един, Самодостаточен; Он не родил и не был рождён, и нет никого, равного Ему.",
        },
      },
      {
        ar: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        tr: "Sūrat al-Falaq (113) — Qul aʿūdhu bi-Rabbi l-falaq. Min sharri mā khalaq. Wa-min sharri ghāsiqin idhā waqab. Wa-min sharri n-naffāthāti fī l-ʿuqad. Wa-min sharri ḥāsidin idhā ḥasad.",
        mean: {
          en: "Refuge in the Lord of daybreak from outward harms: darkness, sorcery and envy.",
          uz: "Tong Parvardigoriga tashqi yomonliklardan — zulmat, sehr va hasaddan panoh so‘rash.",
          ru: "Прибежище у Господа рассвета от внешних бед: тьмы, колдовства и зависти.",
        },
      },
      {
        ar: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
        tr: "Sūrat al-Nās (114) — Qul aʿūdhu bi-Rabbi n-nās. Maliki n-nās. Ilāhi n-nās. Min sharri l-waswāsi l-khannās. Alladhī yuwaswisu fī ṣudūri n-nās. Min al-jinnati wa-n-nās.",
        mean: {
          en: "Refuge in the Lord of people from the whisperer who sows evil thoughts in the heart.",
          uz: "Odamlar Parvardigoriga qalbga yomon fikr soluvchi vasvasachidan panoh so‘rash.",
          ru: "Прибежище у Господа людей от нашёптывающего, сеющего дурные мысли в сердце.",
        },
      },
      {
        ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ۝ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝ مَٰلِكِ يَوْمِ ٱلدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ۝ صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ",
        tr: "Sūrat al-Fātiḥa (1) — Al-ḥamdu li-Llāhi Rabbi l-ʿālamīn. Ar-Raḥmāni r-Raḥīm. Māliki yawmi d-dīn. Iyyāka naʿbudu wa-iyyāka nastaʿīn. Ihdinā ṣ-ṣirāṭa l-mustaqīm. Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa-lā ḍ-ḍāllīn. Āmīn.",
        mean: {
          en: "Praise of God, and a plea for guidance on the straight path.",
          uz: "Allohga hamd va to‘g‘ri yo‘lga hidoyat so‘rab iltijo.",
          ru: "Хвала Богу и мольба о руководстве на прямой путь.",
        },
      },
      {
        ar: "الٓمٓ ۝ ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ ۝ ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ ۝ وَٱلَّذِينَ يُؤْمِنُونَ بِمَآ أُنزِلَ إِلَيْكَ وَمَآ أُنزِلَ مِن قَبْلِكَ وَبِٱلْءَاخِرَةِ هُمْ يُوقِنُونَ ۝ أُو۟لَٰٓئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُو۟لَٰٓئِكَ هُمُ ٱلْمُفْلِحُونَ",
        tr: "Sūrat al-Baqara 2:1–5 — Alif-Lām-Mīm. Dhālika l-kitābu lā rayba fīhi hudan lil-muttaqīn. Alladhīna yuʾminūna bi-l-ghaybi wa-yuqīmūna ṣ-ṣalāta wa-mimmā razaqnāhum yunfiqūn. Wa-lladhīna yuʾminūna bimā unzila ilayka wa-mā unzila min qablika wa-bi-l-ākhirati hum yūqinūn. Ulāʾika ʿalā hudan min Rabbihim wa-ulāʾika humu l-mufliḥūn.",
        mean: {
          en: "The marks of the rightly guided: faith in the unseen, prayer, giving, and certainty of the hereafter.",
          uz: "Hidoyat topganlar sifatlari: g‘aybga iymon, namoz, ehson va oxiratga ishonch.",
          ru: "Признаки ведомых верным путём: вера в сокровенное, молитва, пожертвование и убеждённость в будущей жизни.",
        },
      },
      {
        ar: "وَإِلَٰهُكُمْ إِلَٰهٌ وَٰحِدٌ ۖ لَّآ إِلَٰهَ إِلَّا هُوَ ٱلرَّحْمَٰنُ ٱلرَّحِيمُ",
        tr: "Sūrat al-Baqara 2:163 — Wa-ilāhukum ilāhun wāḥid, lā ilāha illā Huwa r-Raḥmānu r-Raḥīm.",
        mean: {
          en: "Your God is one God; there is no god but He, the All-Merciful, the Ever-Merciful.",
          uz: "Ilohingiz yagona Ilohdir; Undan o‘zga iloh yo‘q, U Rahmon va Rahimdir.",
          ru: "Ваш Бог — Бог Единый; нет бога, кроме Него, Милостивого, Милосердного.",
        },
      },
      {
        ar: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
        tr: "Āyat al-Kursī 2:255 — Allāhu lā ilāha illā Huwa l-Ḥayyu l-Qayyūm. Lā taʾkhudhuhu sinatun wa-lā nawm. Lahu mā fī s-samāwāti wa-mā fī l-arḍ. Man dhā lladhī yashfaʿu ʿindahu illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa-mā khalfahum. Wa-lā yuḥīṭūna bi-shayʾin min ʿilmihi illā bimā shāʾ. Wasiʿa kursiyyuhu s-samāwāti wa-l-arḍ. Wa-lā yaʾūduhu ḥifẓuhumā. Wa-Huwa l-ʿAliyyu l-ʿAẓīm.",
        mean: {
          en: "Praise of God's power and knowledge, which encompass all that exists.",
          uz: "Allohning butun mavjudotni qamrab olgan qudrati va ilmini madh etish.",
          ru: "Восхваление могущества и знания Бога, объемлющих всё сущее.",
        },
      },
    ],
  },
  {
    id: "salawat",
    title: { en: "1. Beginning with blessings on the Prophet", uz: "1. Salovot bilan boshlash", ru: "1. Начало с благословения Пророка" },
    lines: [
      {
        ar: "اللّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ عَبْدِكَ وَحَبِيبِكَ وَرَسُولِكَ النَّبِيِّ الْأُمِّيِّ وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ",
        tr: "Allāhumma ṣalli ʿalā Sayyidinā Muḥammadin ʿabdika wa-ḥabībika wa-rasūlika n-nabiyyi l-ummiyy, wa-ʿalā ālihi wa-ṣaḥbihi wa-sallim.",
        count: 2,
        mean: {
          en: "O God, bless our master Muhammad, Your servant, beloved and messenger, the unlettered Prophet, and his family and companions, and grant them peace.",
          uz: "Ey Alloh, bandang, habibing va rasuling, ummiy nabiy sayyidimiz Muhammadga, uning ahli va sahobalariga salovot va salom yo‘lla.",
          ru: "О Боже, благослови нашего господина Мухаммада, Твоего раба, возлюбленного и посланника, неграмотного Пророка, его семью и сподвижников, и приветствуй их.",
        },
      },
      {
        ar: "اللّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ بَحْرِ أَنْوَارِكَ وَمَعْدِنِ أَسْرَارِكَ …",
        tr: "Allāhumma ṣalli ʿalā Sayyidinā Muḥammadin baḥri anwārika wa-maʿdini asrārika …",
        count: 1,
        mean: {
          en: "O God, bless our master Muhammad, the sea of Your lights and the mine of Your secrets…",
          uz: "Ey Alloh, nurlaring dengizi va sirlaring koni sayyidimiz Muhammadga salovot yo‘lla…",
          ru: "О Боже, благослови нашего господина Мухаммада, море Твоих светов и рудник Твоих тайн…",
        },
      },
    ],
    note: {
      en: "This blessing expresses love for the Prophet and prepares the heart for remembrance.",
      uz: "Bu salovot Nabiyga muhabbatni chuqur ifoda etadi va qalbni zikrga tayyorlaydi.",
      ru: "Это благословение выражает любовь к Пророку и готовит сердце к поминанию.",
    },
  },
  {
    id: "prophets",
    title: { en: "2. The unity of God and His prophets", uz: "2. Payg‘ambarlar tavhidi", ru: "2. Единство Бога и Его пророки" },
    intro: {
      en: "Each line affirms that God is One and that each prophet is His envoy.",
      uz: "Har bir jumla Allohning yagona ekanini va har bir payg‘ambar Uning elchisi ekanini eslatadi.",
      ru: "Каждая строка утверждает, что Бог Един и что каждый пророк — Его посланник.",
    },
    lines: [
      { ar: "لَا إِلٰهَ إِلَّا اللهُ آدَمُ صَفِيُّ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Ādamu Ṣafiyyu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Adam, the chosen of God", uz: "Odam — Allohning tanlagani", ru: "Адам — избранник Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ شِيثٌ نَبِيُّ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Shīthun Nabiyyu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Seth, the prophet of God", uz: "Shis — Allohning nabiysi", ru: "Шис — пророк Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ نُوحٌ نَجِيُّ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Nūḥun Najiyyu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Noah, whom God saved", uz: "Nuh — Alloh najot bergan zot", ru: "Нух — спасённый Богом" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ إِبْرَاهِيمُ خَلِيلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Ibrāhīmu Khalīlu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Abraham, the intimate friend of God", uz: "Ibrohim — Allohning do‘sti", ru: "Ибрахим — друг Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ إِسْمَاعِيلُ ذَبِيحُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Ismāʿīlu Dhabīḥu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Ishmael, the offered one of God", uz: "Ismoil — Allohning zabihi", ru: "Исмаил — жертва Божья" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ يُوسُفُ صَدِيقُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Yūsufu Ṣadīqu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Joseph, the faithful friend of God", uz: "Yusuf — Allohga sodiq zot", ru: "Юсуф — верный друг Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ دَاوُدُ خَلِيفَةُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Dāwūdu Khalīfatu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "David, the vicegerent of God", uz: "Dovud — Allohning xalifasi", ru: "Дауд — наместник Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ مُوسَى كَلِيمُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, Mūsā Kalīmu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Moses, to whom God spoke", uz: "Muso — Alloh bilan so‘zlashgan zot", ru: "Муса — собеседник Божий" } },
      { ar: "لَا إِلٰهَ إِلَّا اللهُ عِيسَى رُوحُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", tr: "Lā ilāha illā Allāh, ʿĪsā Rūḥu-Llāh, ṣallā Llāhu ʿalayhi wa-sallam", mean: { en: "Jesus, the spirit from God", uz: "Iso — Allohning ruhi", ru: "Иса — дух Божий" } },
      {
        ar: "لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ",
        tr: "Lā ilāha illā Allāh, Muḥammadun Rasūlu-Llāh ṣallā Llāhu ʿalayhi wa-sallam",
        mean: { en: "Muhammad, the messenger of God", uz: "Muhammad — Allohning rasuli", ru: "Мухаммад — посланник Божий" },
      },
    ],
    note: {
      en: "With each line, feel the chain that links you to the prophet whose name is spoken.",
      uz: "Har bir satrda ismi zikr etilgan payg‘ambar bilan silsilaviy bog‘lanishni his qiling.",
      ru: "С каждой строкой почувствуйте цепь, связывающую вас с пророком, чьё имя произносится.",
    },
  },
  {
    id: "tawaffana",
    title: { en: "3. Supplications for a good end", uz: "3. Duolar va shafoat talablari", ru: "3. Мольбы о благом конце" },
    lines: [
      { tr: "Yā Allāh, bi-jāhi Ḥabībika, tawaffanā ṭayyibīn", ar: "يَا اللهُ بِجَاهِ حَبِيبِكَ تَوَفَّنَا طَيِّبِينَ", mean: { en: "O God, by the rank of Your Beloved, take us pure.", uz: "Ey Alloh, Habibing hurmati, bizni pok holda vafot ettir.", ru: "О Боже, ради достоинства Твоего Возлюбленного, упокой нас чистыми." } },
      { tr: "Yā Allāh, bi-jāhi Ḥabībika, tawaffanā muslimīn", ar: "يَا اللهُ بِجَاهِ حَبِيبِكَ تَوَفَّنَا مُسْلِمِينَ", mean: { en: "…take us as those who submit.", uz: "…bizni musulmon holda vafot ettir.", ru: "…упокой нас покорившимися." } },
      { tr: "Yā Allāh, bi-jāhi Ḥabībika, tawaffanā mukhliṣīn", ar: "يَا اللهُ بِجَاهِ حَبِيبِكَ تَوَفَّنَا مُخْلِصِينَ", mean: { en: "…take us sincere.", uz: "…bizni ixlosli holda vafot ettir.", ru: "…упокой нас искренними." } },
    ],
    note: {
      en: "Say these with sincerity: they ask to leave this life pure, submitting and sincere.",
      uz: "Bu duolarni ixlos bilan ayting: ular oxiratga toza, musulmon va ixlosli holda ketish niyatini ifodalaydi.",
      ru: "Произносите их искренне: они просят покинуть эту жизнь чистыми, покорными и искренними.",
    },
  },
  {
    id: "mustafa",
    title: { en: "4. Calling on the Chosen One (Yā Muṣṭafā)", uz: "4. Mustafoga murojaat (Yā Muṣṭafā)", ru: "4. Обращение к Избранному (Йа Мустафа)" },
    intro: { en: "Recite gently, with love.", uz: "Yumshoq, mehr bilan o‘qing.", ru: "Читайте мягко, с любовью." },
    lines: [
      { tr: "Yā Muṣṭafā shayʾan li-Llāh, yā sirran min sirri-Llāh", ar: "يَا مُصْطَفَى شَيْئًا لِلّٰهِ يَا سِرًّا مِنْ سِرِّ اللهِ", mean: { en: "O Chosen One, something for God's sake, O secret from the secret of God.", uz: "Ey Mustafo, Alloh uchun bir narsa; ey Alloh sirridan bir sir.", ru: "О Избранный, что-нибудь ради Бога, о тайна из тайны Божьей." } },
      { tr: "Yā Muṣṭafā shayʾan li-Llāh, yā fayḍan min fayḍi-Llāh", ar: "يَا مُصْطَفَى شَيْئًا لِلّٰهِ يَا فَيْضًا مِنْ فَيْضِ اللهِ", mean: { en: "…O outpouring from the outpouring of God.", uz: "…ey Alloh fayzidan bir fayz.", ru: "…о излияние из излияния Божьего." } },
      { tr: "Yā Muṣṭafā shayʾan li-Llāh, yā nūran min nūri-Llāh", ar: "يَا مُصْطَفَى شَيْئًا لِلّٰهِ يَا نُورًا مِنْ نُورِ اللهِ", mean: { en: "…O light from the light of God.", uz: "…ey Alloh nuridan bir nur.", ru: "…о свет из света Божьего." } },
      { tr: "Yā Mutajallī irḥam dhullī, yā Mutaʿālī aṣliḥ ḥālī", ar: "يَا مُتَجَلِّي ارْحَمْ ذُلِّي يَا مُتَعَالِي أَصْلِحْ حَالِي", count: 3, mean: { en: "O Self-Disclosing One, have mercy on my lowliness; O Most Exalted, set my state right.", uz: "Ey Tajalli qiluvchi, xorligimga rahm qil; ey Yuksak Zot, holimni isloh qil.", ru: "О Являющий Себя, помилуй моё ничтожество; о Всевышний, исправь моё состояние." } },
    ],
    note: {
      en: "Here lights, secrets and mercy are asked of God through the Chosen One.",
      uz: "Bu qismda Mustafo (s.a.v.) orqali Allohdan nurlar, sirlar va rahmat so‘raladi.",
      ru: "Здесь у Бога просят светов, тайн и милости через Избранного.",
    },
  },
  {
    id: "madad",
    title: { en: "5. Seeking help and intercession", uz: "5. Shifoga yondashuv va to‘g‘ridan-to‘g‘ri duo", ru: "5. Просьба о помощи и заступничестве" },
    lines: [
      { tr: "Allāh Allāh, yā Rasūla-Llāh, minka l-madad", ar: "اللهُ اللهُ يَا رَسُولَ اللهِ مِنْكَ الْمَدَدْ", mean: { en: "God, God, O Messenger of God: from you, help.", uz: "Alloh, Alloh, ey Allohning Rasuli, sendan madad.", ru: "Бог, Бог, о Посланник Божий, от тебя — помощь." } },
      { tr: "Yā Ḥabība-Llāh, ʿalayka l-muʿtamad", ar: "يَا حَبِيبَ اللهِ عَلَيْكَ الْمُعْتَمَدْ", mean: { en: "O Beloved of God, on you is our reliance.", uz: "Ey Allohning Habibi, senga tayanamiz.", ru: "О Возлюбленный Бога, на тебя наша опора." } },
      { tr: "Yā Nabiyya-Llāh, kun lanā shafīʿan", ar: "يَا نَبِيَّ اللهِ كُنْ لَنَا شَفِيعًا", mean: { en: "O Prophet of God, be our intercessor.", uz: "Ey Allohning Nabiysi, bizga shafoatchi bo‘l.", ru: "О Пророк Божий, будь нашим заступником." } },
      { tr: "Anta wa-Llāhi shāfiʿun lā turadd", ar: "أَنْتَ وَاللهِ شَافِعٌ لَا تُرَدّ", mean: { en: "By God, you are an intercessor who is not turned away.", uz: "Allohga qasamki, sen rad etilmaydigan shafoatchisan.", ru: "Клянусь Богом, ты заступник, которому не отказывают." } },
    ],
    note: {
      en: "Here healing, help and intercession are asked.",
      uz: "Bu joyda shifo, madad va shafoat so‘raladi.",
      ru: "Здесь просят исцеления, помощи и заступничества.",
    },
  },
  {
    id: "reliance",
    title: { en: "6. Unity, blessing and spiritual support", uz: "6. Tavhid, salovot va ruhiy tayanch", ru: "6. Единобожие, благословение и духовная опора" },
    lines: [
      { tr: "Yā Rabbī anta Llāh, yā Rabbī anta Llāh", ar: "يَا رَبِّي أَنْتَ اللهُ يَا رَبِّي أَنْتَ اللهُ", mean: { en: "O my Lord, You are God.", uz: "Ey Robbim, Sen Allohsan.", ru: "О мой Господь, Ты — Бог." } },
      { tr: "Yā Ḥasbī anta Llāh, yassir lanā l-ʿilm", ar: "يَا حَسْبِي أَنْتَ اللهُ يَسِّرْ لَنَا الْعِلْمَ", mean: { en: "O my Sufficiency, You are God; make knowledge easy for us.", uz: "Ey kifoyam, Sen Allohsan; bizga ilmni oson qil.", ru: "О моя Достаточность, Ты — Бог; облегчи нам знание." } },
      { tr: "Lā ilāha illā Allāh, Muḥammadun Rasūlu-Llāh", ar: "لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَسُولُ اللهِ", mean: { en: "There is no god but God; Muhammad is the messenger of God.", uz: "Allohdan o‘zga iloh yo‘q, Muhammad Allohning rasuli.", ru: "Нет бога, кроме Бога; Мухаммад — посланник Божий." } },
    ],
    note: {
      en: "A prayer for spiritual support and for knowledge.",
      uz: "Bu joyda ruhiy tayanch va ilm uchun duo qilinadi.",
      ru: "Мольба о духовной опоре и о знании.",
    },
  },
  {
    id: "masters",
    title: { en: "7. The friends of God and the chain of masters", uz: "7. Avliyolar va silsila xotirasi", ru: "7. Друзья Бога и цепь мастеров" },
    lines: [
      { tr: "Yā Rijāla-Llāh, yā Rijāla l-Ghayb", ar: "يَا رِجَالَ اللهِ يَا رِجَالَ الْغَيْبِ", mean: { en: "O men of God, O men of the Unseen.", uz: "Ey Alloh odamlari, ey g‘ayb erenlari.", ru: "О мужи Божьи, о мужи Сокровенного." } },
      { tr: "Murshidunā ilā Llāh:", mean: { en: "Our guides to God:", uz: "Allohga yo‘l ko‘rsatuvchilarimiz:", ru: "Наши наставники на пути к Богу:" } },
    ],
    masters: [
      { name: { en: "Khwaja Ahmad Yassavi — qaddasa Llāhu sirrah", uz: "Xoja Ahmad Yassaviy — quddisa sirruhu", ru: "Ходжа Ахмад Ясави — да освятит Бог его тайну" }, slug: "ahmad-yasawi" },
      { name: { en: "Khwaja Baha al-Din Naqshband — qaddasa Llāhu sirrah", uz: "Xoja Bahouddin Naqshband — quddisa sirruhu", ru: "Ходжа Баха ад-Дин Накшбанд — да освятит Бог его тайну" }, slug: "bahauddin-naqshband" },
      { name: { en: "Khwaja ʿUbaydullah Ahrar (Ahrar Vali) — qaddasa Llāhu sirrah", uz: "Xoja Ubaydulloh Ahror (Ahror Vali) — quddisa sirruhu", ru: "Ходжа Убайдуллах Ахрар (Ахрар Вали) — да освятит Бог его тайну" }, slug: "khwaja-ahrar" },
    ],
    note: {
      en: "Remembering your family line and your spiritual teachers calls down their blessing.",
      uz: "Oila silsilangizni va ruhiy ustozlarni zikr qilish ularning barakasini chaqiradi.",
      ru: "Поминание своего рода и духовных учителей призывает их благодать.",
    },
  },
  {
    id: "dhikr",
    title: { en: "8. The counted remembrance", uz: "8. Zikr mashqi", ru: "8. Поминание со счётом" },
    intro: {
      en: "Recite with stillness, calm and sincerity. Each Name or phrase is repeated to awaken nearness to God in the heart.",
      uz: "Bu zikrlar sukunat, xotirjamlik va ixlos bilan bajarilishi kerak. Har bir ism yoki ibora qalbda Allohga yaqinlikni uyg‘otish uchun takrorlanadi.",
      ru: "Читайте в тишине, спокойствии и искренности. Каждое Имя или фраза повторяется, чтобы пробудить в сердце близость к Богу.",
    },
    lines: [
      { tr: "Astaghfiru-Llāha l-ʿAẓīm", ar: "أَسْتَغْفِرُ اللهَ الْعَظِيمَ", count: 101, mean: { en: "I ask forgiveness of God the Mighty — for repentance and the cleansing of the heart.", uz: "Buyuk Allohdan kechirim so‘rayman — tavba va qalbni poklash uchun.", ru: "Прошу прощения у Великого Бога — для покаяния и очищения сердца." } },
      { tr: "Bismi Llāhi r-Raḥmāni r-Raḥīm", ar: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ", count: 33, mean: { en: "In the name of God, the All-Merciful, the Ever-Merciful — to begin every work in His name and fill the heart with mercy.", uz: "Mehribon va rahmli Alloh nomi bilan — har bir ishni Alloh nomi bilan boshlash va qalbni rahmat bilan to‘ldirish uchun.", ru: "Во имя Бога, Милостивого, Милосердного — чтобы начинать всякое дело Его именем и наполнять сердце милостью." } },
      { tr: "Allāhumma ṣalli ʿalā Sayyidinā Muḥammad", ar: "اللّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ", count: 101, mean: { en: "O God, bless our master Muhammad — to bind the heart to the Prophet in love.", uz: "Ey Alloh, sayyidimiz Muhammadga salovot ayla — Payg‘ambarga muhabbat bilan bog‘lanish uchun.", ru: "О Боже, благослови нашего господина Мухаммада — чтобы связать сердце с Пророком любовью." } },
      { tr: "Lā ilāha illā Allāh", ar: "لَا إِلٰهَ إِلَّا اللهُ", count: 101, mean: { en: "There is no god but God — right belief, turning the heart to God alone.", uz: "Allohdan o‘zga iloh yo‘q — to‘g‘ri e’tiqod, qalbni faqat Allohga qaratish.", ru: "Нет бога, кроме Бога — верное убеждение, обращение сердца к одному Богу." } },
      { tr: "Allāh", ar: "اللهُ", count: 301, mean: { en: "The Name of the Essence, remembered at the centre of the heart. Among the Naqshbandis, the remembrance of “Allāh” is the remembrance of the heart.", uz: "Allohning Zoti ulug‘ ismi — qalb markazida zikr qilish uchun. Naqshbandiylar orasida «Alloh» zikri yurak zikridir.", ru: "Имя Сущности, поминаемое в центре сердца. У накшбандиев поминание «Аллах» — это поминание сердцем." } },
      { tr: "Hū", ar: "هُو", count: 101, mean: { en: "“He” — God alone, the Absolute beyond all that exists. A secret, silent remembrance in the heart, used especially in the Naqshbandi way.", uz: "«U» — ya’ni faqat Alloh; mavjudot ortidagi Mutlaq Zot. Yurakda sirli, sokin zikr (Naqshbandiy uslubida ko‘proq ishlatiladi).", ru: "«Он» — только Бог, Абсолют за всем сущим. Тайное, безмолвное поминание в сердце (особенно на накшбандийском пути)." } },
    ],
  },
  {
    id: "duas",
    title: { en: "9. Qurʾanic supplications", uz: "9. Qur’oniy duolar", ru: "9. Коранические мольбы" },
    lines: [
      {
        ar: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ ٱلْوَهَّابُ",
        tr: "Rabbanā lā tuzigh qulūbanā baʿda idh hadaytanā wa-hab lanā min ladunka raḥmah, innaka anta l-Wahhāb. (Āl ʿImrān 3:8)",
        mean: {
          en: "Our Lord, do not let our hearts swerve after You have guided us, and grant us mercy from Yourself; You are the Bestower.",
          uz: "Ey Parvardigor, hidoyat berganingdan so‘ng qalbimizni og‘dirmagin va O‘zingdan bizga rahmat ato etgin; albatta, Sen Vahhobsan.",
          ru: "Господь наш, не уклоняй наши сердца после того, как Ты наставил нас, и даруй нам милость от Себя; Ты — Дарующий.",
        },
      },
      {
        ar: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ",
        tr: "Rabbanā ātinā fi d-dunyā ḥasanatan wa-fi l-ākhirati ḥasanatan wa-qinā ʿadhāba n-nār. (al-Baqara 2:201)",
        mean: {
          en: "Our Lord, give us good in this world and good in the hereafter, and shield us from the punishment of the Fire.",
          uz: "Ey Parvardigor, bizga dunyoda ham, oxiratda ham yaxshilik ber va do‘zax azobidan asra.",
          ru: "Господь наш, даруй нам благо в этом мире и благо в будущем и защити нас от наказания Огнём.",
        },
      },
    ],
  },
  {
    id: "closing",
    title: { en: "10. Closing prayers", uz: "10. Duolar bilan yopish", ru: "10. Заключительные мольбы" },
    lines: [
      { ar: "إِلٰهِي أَنْتَ مَقْصُودِي وَرِضَاكَ مَطْلُوبِي", tr: "Ilāhī anta maqṣūdī wa-riḍāka maṭlūbī", mean: { en: "My God, You are our Goal, and Your good pleasure is what we long for.", uz: "Ilohim, Sen bizning Maqsudimizsan, Roziliging esa orzu-matlubimizdir.", ru: "Боже мой, Ты — наша Цель, и Твоё благоволение — то, чего мы жаждем." } },
      { tr: "Yā Raḥmān, yā Raḥīm", mean: { en: "O All-Merciful, O Ever-Merciful, pardon us and do not part us from Your mercy.", uz: "Yā Raḥmān, Yā Raḥīm, bizni avf et va rahmingdan ayirma.", ru: "О Милостивый, о Милосердный, прости нас и не лишай нас Твоей милости." } },
      { tr: "", mean: { en: "O God, make us walk in the way of Your Prophet Muhammad ﷺ.", uz: "Allohim, bizni Payg‘ambaring Muhammad ﷺ yo‘lidan yuruvchi qilgin.", ru: "О Боже, сделай нас идущими путём Твоего Пророка Мухаммада ﷺ." } },
      { tr: "", mean: { en: "Fill our hearts with guidance, our bodies with health, and our provision with blessing.", uz: "Qalbimizni hidoyat, tanamizni sihat, rizqimizni baraka bilan to‘ldirgin.", ru: "Наполни наши сердца руководством, тела — здоровьем, удел — благодатью." } },
      { tr: "", mean: { en: "O Lord, keep our parents, our children and our descendants firm in faith.", uz: "Ya Rabb, ota-onamiz, bolalarimiz va avlodlarimizni dinda sobit qilgin.", ru: "Господи, утверди в вере наших родителей, детей и потомков." } },
      { tr: "Al-ḥamdu li-Llāhi Rabbi l-ʿālamīn. Āmīn.", mean: { en: "Praise be to God, Lord of the worlds. Amen.", uz: "Olamlarning Parvardigori bo‘lgan Allohga hamdu sanolar bo‘lsin. Omin.", ru: "Хвала Богу, Господу миров. Аминь." } },
    ],
  },
];

export const virdCounsel: T[] = [
  {
    en: "Recite each part in stillness, with the heart and with intention.",
    uz: "Har bir bandni sukunat bilan, dil va niyat bilan o‘qing.",
    ru: "Читайте каждую часть в тишине, сердцем и с намерением.",
  },
  {
    en: "Offer the reward as a gift to your departed parents and forebears.",
    uz: "Savobini marhum ota-bobolaringizga hadya qiling.",
    ru: "Дарите награду своим покойным родителям и предкам.",
  },
  {
    en: "At the end, recite al-Fātiḥa and dedicate its reward to the Prophet ﷺ, to the friends of God and to your chain of masters.",
    uz: "Oxirida Fotiha o‘qib, savobini Nabiy ﷺ ga, avliyolarga va silsilangizga bag‘ishlang.",
    ru: "В конце прочтите «аль-Фатиху» и посвятите её награду Пророку ﷺ, друзьям Божьим и своей цепи мастеров.",
  },
];

// The vird's roots: shown on the page under "Where this vird comes from".
export const virdRoots: { heading: T; paragraphs: T[]; shared: T[]; source: T } = {
  heading: { en: "Where this vird comes from", uz: "Bu vird qayerdan kelgan", ru: "Откуда этот вирд" },
  paragraphs: [
    {
      en: "The foundation of this vird is the litany of the Rifāʿī path, the way of Sayyid Aḥmad ar-Rifāʿī (d. 1182) of the Baṭāʾiḥ marshes of Iraq. Its noon vird, recited also in the gathering (muqābala), already joins the Qurʾanic opening, the long blessings on the Prophet, the remembrance of the prophets by their titles and the calls Yā Muṣṭafā, minka l-madad and Yā Rabbī anta Llāh.",
      uz: "Bu virdning asosi — Iroqning Batoih botqoqliklaridan chiqqan Sayyid Ahmad ar-Rifoiy (vaf. 1182) yo‘li, rifoiya avrodi. Uning peshin virdi — u majlisda (muqobala) ham o‘qiladi — Qur’on ochilishini, Payg‘ambarga uzun salovotlarni, payg‘ambarlarni unvonlari bilan zikr qilishni hamda «Yā Muṣṭafā», «minka l-madad» va «Yā Rabbī anta Llāh» murojaatlarini allaqachon birlashtiradi.",
      ru: "Основа этого вирда — литания рифаитского пути, пути Сейида Ахмада ар-Рифаи (ум. 1182) из болот Батаих в Ираке. Его полуденный вирд, читаемый и в собрании (мукабала), уже соединяет кораническое начало, долгие благословения Пророку, поминание пророков по их титулам и обращения «Йа Мустафа», «минка ль-мадад» и «Йа Рабби анта Ллах».",
    },
    {
      en: "Much of such a litany is universal: Qurʾān, blessings and the affirmation of unity belong to every Muslim. What changes from house to house is the name of the teacher. Where the Rifāʿī text asks leave of its founder (Destūr yā Sayyidī … Aḥmad ibn ar-Rifāʿī) and calls on him by name, the Turaniya vird names the masters of Central Asia: Yassavi, Naqshband and Ahrar. The Rifāʿī prayer of dedication itself already counts Naqshband among the great founders.",
      uz: "Bunday avrodning ko‘p qismi umumiy: Qur’on, salovot va tavhid har bir musulmonniki. Xonadondan xonadonga o‘zgaradigan narsa — ustozning ismi. Rifoiy matni o‘z piridan izn so‘ragan (Destūr yā Sayyidī … Aḥmad ibn ar-Rifāʿī) va uni ismi bilan chaqirgan joyda Turaniya virdi Markaziy Osiyo ustozlarini — Yassaviy, Naqshband va Ahrorni ataydi. Rifoiylarning bag‘ishlov duosining o‘zi ham Naqshbandni ulug‘ pirlar qatorida sanaydi.",
      ru: "Многое в такой литании всеобще: Коран, благословения и утверждение единства принадлежат каждому мусульманину. От дома к дому меняется имя учителя. Там, где рифаитский текст просит дозволения у основателя (Destūr yā Sayyidī … Aḥmad ibn ar-Rifāʿī) и взывает к нему по имени, вирд Турании называет мастеров Центральной Азии: Ясави, Накшбанда и Ахрара. Сама рифаитская молитва посвящения уже числит Накшбанда среди великих основателей.",
    },
  ],
  shared: [
    { en: "The Qurʾanic opening: al-Fātiḥa, al-Ikhlāṣ, al-Falaq, al-Nās, al-Baqara 2:1–5, 2:163 and Āyat al-Kursī", uz: "Qur’on ochilishi: Fotiha, Ixlos, Falaq, Nos, Baqara 2:1–5, 2:163 va Oyat al-Kursiy", ru: "Кораническое начало: «аль-Фатиха», «аль-Ихлас», «аль-Фалак», «ан-Нас», «аль-Бакара» 2:1–5, 2:163 и аят аль-Курси" },
    { en: "The remembrance of the prophets by their titles, from Adam to Muhammad", uz: "Payg‘ambarlarni Odamdan Muhammadgacha unvonlari bilan zikr qilish", ru: "Поминание пророков по их титулам, от Адама до Мухаммада" },
    { en: "Yā Muṣṭafā shayʾan li-Llāh, Yā Mutajallī irḥam dhullī", uz: "Yā Muṣṭafā shayʾan li-Llāh, Yā Mutajallī irḥam dhullī", ru: "Yā Muṣṭafā shayʾan li-Llāh, Yā Mutajallī irḥam dhullī" },
    { en: "The calls for help and intercession, and Yā Rabbī anta Llāh, yassir lanā l-ʿilm", uz: "Madad va shafoat so‘rash hamda Yā Rabbī anta Llāh, yassir lanā l-ʿilm", ru: "Призывы о помощи и заступничестве и Yā Rabbī anta Llāh, yassir lanā l-ʿilm" },
    { en: "Yā Ḥannān yā Mannān, tawaffanā ʿala l-īmān — the root of the supplications for a good end", uz: "Yā Ḥannān yā Mannān, tawaffanā ʿala l-īmān — yaxshi xotima duolarining ildizi", ru: "Yā Ḥannān yā Mannān, tawaffanā ʿala l-īmān — корень мольб о благом конце" },
  ],
  source: {
    en: "Evrâd-ı Rifâiyye: Ahmed er-Rifâî Hazretleri’nin Evrâdı, compiled by Şeyh Hâfız İsmail Rüşdü, ed. Gülser Keçeci (Istanbul: Buhara Yayınları, 2011), from an Arabic–Turkish manuscript; the noon vird is on pp. 41–56.",
    uz: "Evrâd-ı Rifâiyye: Ahmed er-Rifâî Hazretleri’nin Evrâdı, to‘plovchi Şeyh Hâfız İsmail Rüşdü, nashrga tayyorlovchi Gülser Keçeci (Istanbul: Buhara Yayınları, 2011), arabcha-turkcha qo‘lyozma asosida; peshin virdi 41–56-sahifalarda.",
    ru: "Evrâd-ı Rifâiyye: Ahmed er-Rifâî Hazretleri’nin Evrâdı, составитель Şeyh Hâfız İsmail Rüşdü, подготовила Gülser Keçeci (Стамбул: Buhara Yayınları, 2011), по арабско-турецкой рукописи; полуденный вирд — с. 41–56.",
  },
};

// Part two: the Naqshbandi daily wird of the beginner (mubtadiʾ), after the form published by
// naqshbandi.org (The Daily Awrad, Haqqani line of Grandshaykh ʿAbdullāh ad-Daghestānī).
// Counts follow that text; the dedication names the school's masters (teacher-name add-on).
export const naqshbandiIntro: { heading: T; paragraphs: T[]; source: T } = {
  heading: { en: "Part two: the Naqshbandi daily wird", uz: "Ikkinchi qism: naqshbandiya kundalik virdi", ru: "Часть вторая: ежедневный накшбандийский вирд" },
  paragraphs: [
    {
      en: "The second foundation of the school is the Naqshbandi way. Below is the daily wird of the beginner (mubtadiʾ) as it is kept today in the Naqshbandi line of Grandshaykh ʿAbdullāh ad-Daghestānī, recited once in every twenty-four hours. It is optional, like everything on this page.",
      uz: "Maktabning ikkinchi asosi — naqshbandiya yo‘li. Quyida boshlovchining (mubtadi’) kundalik virdi — u bugun Shayx Abdulloh ad-Dog‘istoniy naqshbandiy silsilasida qanday tutilsa, shunday — har yigirma to‘rt soatda bir marta o‘qiladi. Bu sahifadagi hamma narsa kabi, u ham ixtiyoriy.",
      ru: "Вторая основа школы — накшбандийский путь. Ниже — ежедневный вирд начинающего (мубтади), как его хранят сегодня в накшбандийской линии Великого шейха Абдуллаха ад-Дагестани; он читается раз в сутки. Как и всё на этой странице, он необязателен.",
    },
    {
      en: "The two Fātiḥas frame it: the first with the intention of sharing in the blessings that came with it when it was revealed in Mecca, the last with the intention of sharing in the graces that came with it when it was revealed again in Medina. In the dedication (ihdāʾ), the school names its own masters where the published form names the shaykhs of that line. Those who keep the wird steadily may, with a teacher, raise the counts: the dhikr “Allāh” to 2,500 and then 5,000, by tongue and by heart, and the salawat to 300 and then 1,000 a day.",
      uz: "Uni ikki Fotiha o‘rab turadi: birinchisi — Makkada nozil bo‘lganida u bilan kelgan barakalarga sherik bo‘lish niyatida, oxirgisi — Madinada qayta nozil bo‘lganida kelgan fayzlarga sherik bo‘lish niyatida. Bag‘ishlovda (ihdo) maktab, nashr etilgan shaklda o‘sha silsila shayxlari atalgan joyda, o‘z ustozlarini ataydi. Virdni barqaror tutganlar ustoz bilan sanoqni oshirishi mumkin: «Alloh» zikri 2 500 va keyin 5 000 ga, til va qalb bilan; salovot esa kuniga 300 va keyin 1 000 ga.",
      ru: "Его обрамляют две «Фатихи»: первая — с намерением разделить благодать, сошедшую с ней при ниспослании в Мекке, последняя — с намерением разделить милости, сошедшие при её повторном ниспослании в Медине. В посвящении (ихда) школа называет своих мастеров там, где опубликованная форма называет шейхов той линии. Те, кто держит вирд постоянно, могут с учителем увеличить счёт: зикр «Аллах» — до 2500, затем до 5000, языком и сердцем; салават — до 300, затем до 1000 в день.",
    },
  ],
  source: {
    en: "After “The Daily Awrad (Spiritual Practices)”, naqshbandi.org (2023).",
    uz: "«The Daily Awrad (Spiritual Practices)», naqshbandi.org (2023) asosida.",
    ru: "По «The Daily Awrad (Spiritual Practices)», naqshbandi.org (2023).",
  },
};

export const naqshbandiWird: VirdLine[] = [
  { ar: "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", tr: "Ashhadu an lā ilāha illā Llāh, wa-ashhadu anna Muḥammadan ʿabduhu wa-rasūluh", count: 3, mean: { en: "The testimony of faith.", uz: "Shahodat kalimasi.", ru: "Свидетельство веры." } },
  { ar: "أَسْتَغْفِرُ اللهَ", tr: "Astaghfiru-Llāh", count: 25, mean: { en: "I ask God's forgiveness.", uz: "Allohdan mag‘firat so‘rayman.", ru: "Прошу прощения у Бога." } },
  { tr: "Sūrat al-Fātiḥa", mean: { en: "Once, with the intention of sharing in the blessings of its revelation in Mecca.", uz: "Bir marta, Makkadagi nuzuli barakalariga sherik bo‘lish niyatida.", ru: "Один раз, с намерением разделить благодать её ниспослания в Мекке." } },
  {
    ar: "ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ",
    tr: "Āmana r-rasūlu (al-Baqara 2:285)",
    mean: { en: "Once: the Messenger and the believers believe in God, His angels, His books and His messengers.", uz: "Bir marta: Rasul va mo‘minlar Allohga, farishtalariga, kitoblariga va rasullariga iymon keltirdilar.", ru: "Один раз: Посланник и верующие уверовали в Бога, Его ангелов, Его книги и Его посланников." },
  },
  {
    ar: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝ وَوَضَعْنَا عَنكَ وِزْرَكَ ۝ ٱلَّذِىٓ أَنقَضَ ظَهْرَكَ ۝ وَرَفَعْنَا لَكَ ذِكْرَكَ ۝ فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝ فَإِذَا فَرَغْتَ فَٱنصَبْ ۝ وَإِلَىٰ رَبِّكَ فَٱرْغَب",
    tr: "Sūrat al-Inshirāḥ (94)",
    count: 7,
    mean: { en: "“Did We not expand your breast?… With hardship comes ease.”", uz: "«Ko‘ksingizni kengaytirmadikmi?… Albatta, qiyinchilik bilan birga yengillik bor.»", ru: "«Разве Мы не раскрыли тебе грудь?… Воистину, за тяготой — облегчение»." },
  },
  { tr: "Sūrat al-Ikhlāṣ (112)", count: 11, mean: { en: "As in Part one.", uz: "Birinchi qismdagidek.", ru: "Как в первой части." } },
  { tr: "Sūrat al-Falaq (113) · Sūrat al-Nās (114)", mean: { en: "Once each.", uz: "Bir martadan.", ru: "По одному разу." } },
  { ar: "لَا إِلٰهَ إِلَّا اللهُ", tr: "Lā ilāha illā Llāh — the last time adding: Muḥammadun Rasūlu-Llāh", count: 10, mean: { en: "There is no god but God; the tenth time closed with “Muhammad is the messenger of God”.", uz: "Allohdan o‘zga iloh yo‘q; o‘ninchisi «Muhammad Allohning rasuli» bilan yakunlanadi.", ru: "Нет бога, кроме Бога; в десятый раз — с добавлением «Мухаммад — посланник Божий»." } },
  { ar: "اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ وَسَلِّمْ", tr: "Allāhumma ṣalli ʿalā Muḥammadin wa-ʿalā āli Muḥammadin wa-sallim", count: 10, mean: { en: "O God, bless Muhammad and the family of Muhammad, and grant them peace.", uz: "Ey Alloh, Muhammadga va Muhammad oilasiga salovot va salom yo‘lla.", ru: "О Боже, благослови Мухаммада и семью Мухаммада и приветствуй их." } },
  {
    tr: "Ilā sharafi n-Nabī ṣallā Llāhu ʿalayhi wa-sallam wa-ālihi wa-ṣaḥbihi l-kirām, wa-ilā arwāḥi ikhwānihi mina l-anbiyāʾi wa-l-mursalīn, wa-ilā arwāḥi l-aʾimmati l-arbaʿa, wa-ilā arwāḥi mashāyikhinā fi ṭ-ṭarīqati n-Naqshbandiyyati l-ʿāliyya, khāṣṣatan ilā rūḥi imāmi ṭ-ṭarīqa Khwāja Bahāʾ ad-Dīn Naqshband Muḥammad al-Uwaysī al-Bukhārī, wa-ilā rūḥi Khwāja Aḥmad al-Yasawī wa-Khwāja ʿUbaydullāh Aḥrār — al-Fātiḥa",
    mean: {
      en: "The dedication (ihdāʾ): to the honour of the Prophet, his family and companions; to his brothers among the prophets and messengers; to the four imams; to the masters of the Naqshbandi way, above all Khwaja Baha al-Din Naqshband; and to Khwaja Ahmad Yassavi and Khwaja ʿUbaydullah Ahrar — then al-Fātiḥa.",
      uz: "Bag‘ishlov (ihdo): Payg‘ambar, uning ahli va sahobalari sharafiga; payg‘ambar va rasul birodarlari ruhlariga; to‘rt imom ruhlariga; naqshbandiya yo‘li mashoyixlari, ayniqsa Xoja Bahouddin Naqshband ruhiga; hamda Xoja Ahmad Yassaviy va Xoja Ubaydulloh Ahror ruhlariga — so‘ng Fotiha.",
      ru: "Посвящение (ихда): чести Пророка, его семьи и сподвижников; душам его братьев из пророков и посланников; душам четырёх имамов; душам мастеров накшбандийского пути, особенно Ходжи Баха ад-Дина Накшбанда; и душам Ходжи Ахмада Ясави и Ходжи Убайдуллаха Ахрара — затем «аль-Фатиха».",
    },
  },
  { tr: "Sūrat al-Fātiḥa", mean: { en: "Once, with the intention of sharing in the graces of its second revelation in Medina.", uz: "Bir marta, Madinadagi ikkinchi nuzuli fayzlariga sherik bo‘lish niyatida.", ru: "Один раз, с намерением разделить милости её второго ниспослания в Медине." } },
  { ar: "اللهُ اللهُ", tr: "Allāh, Allāh", count: 1500, mean: { en: "The dhikr of the Name of the Essence.", uz: "Zot ismi zikri.", ru: "Зикр Имени Сущности." } },
  { ar: "اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ وَسَلِّمْ", tr: "Ṣalawāt", count: 100, mean: { en: "Blessings on the Prophet: 100 a day, 300 on Mondays, Thursdays and Fridays.", uz: "Payg‘ambarga salovot: kuniga 100, dushanba, payshanba va juma kunlari 300.", ru: "Благословения Пророку: 100 в день, 300 по понедельникам, четвергам и пятницам." } },
  { tr: "Juzʾ of the Qurʾān — or Sūrat al-Ikhlāṣ ×100", mean: { en: "One thirtieth of the Qurʾān, or al-Ikhlāṣ a hundred times in its place.", uz: "Qur’onning bir pora (o‘ttizdan biri), yoki uning o‘rniga Ixlos yuz marta.", ru: "Одна тридцатая часть Корана или вместо неё «аль-Ихлас» сто раз." } },
  { tr: "Dalāʾil al-Khayrāt — or salawat ×100", mean: { en: "One section of al-Jazūlī's Dalāʾil al-Khayrāt, or a hundred salawat in its place.", uz: "Al-Jazuliyning «Dalo’il al-xayrot»idan bir bo‘lim, yoki uning o‘rniga yuz salovot.", ru: "Один раздел «Даляиль аль-хайрат» аль-Джазули или вместо него сто салаватов." } },
];
