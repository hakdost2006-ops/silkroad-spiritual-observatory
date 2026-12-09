import type { LessonText } from "./types";

// Door C, the Arabic letters, Uzbek (Latin script). AI-assisted; editorial language review pending.
export const uzLetters: Record<string, LessonText> = {
  "letters/letters-and-their-sounds": {
    title: "Harflar va ularning tovushlari",
    question: "Har bir arab harfi og‘iz va tomoqning qayerida tug‘iladi?",
    passage: {
      text: ["Rahmon Qur’onni o‘rgatdi. Insonni yaratdi va unga bayonni o‘rgatdi."],
      source: "Qur’on 55:1–4 (ar-Rahmon surasi). Sufi Atlas muharrirlari tarjimasi.",
      note: "«Bayon» deb tarjima qilingan so‘z — al-bayon: biror narsani ravshan qilish. Oyat nutqni insonga berilgan ilk ne’matlar qatoriga qo‘yadi, harflar ilmi ahli esa uni til tovushlarini o‘rganish uchun asos deb bilgan.",
    },
    reading: [
      {
        heading: "Harflar avval tovushdir",
        paragraphs: [
          "Arab harflari sahifadagi shakl bo‘lishidan oldin nafasdagi tovush edi. Qur’on avval o‘qilmagan, tilovat qilingan va alifboga oid eng qadimgi ilmlar uni aniq tilovat qilish ehtiyojidan o‘sib chiqqan.",
          "Arab nahvchilari har bir harfni uning maxraji (ko‘pligi maxorij) — «chiqish joyi», ya’ni nafas shakl oladigan tomoq yoki og‘izdagi nuqta bilan tasvirlagan. VIII asrning buyuk nahvchisi Sibavayh bunday o‘n olti joyni sanagan. Keyingi Qur’on tilovati — tajvid ilmi ustozlari odatda o‘n yettitasini sanaydi.",
        ],
      },
      {
        heading: "Besh mintaqa",
        paragraphs: [
          "Tilovat ustozlari maxrajlarni tananing ichkarisidan tashqariga qarab besh mintaqaga ajratadi.",
          "Og‘iz va tomoqning ochiq bo‘shlig‘i (al-javf) uchta cho‘ziq unlini beradi: alifdagi «o», vovdagi «u» va yodagi «i». Ularning qat’iy nuqtasi yo‘q; ular rang berilgan nafasdir.",
          "Tomoq uch chuqurlikda oltita harf beradi: eng chuqur qismidan hamza (ovozdagi to‘xtam, ء) va ho (ه); o‘rtasidan ayn (ع) va ho (ح); og‘izga eng yaqin qismidan g‘ayn (غ) va xo (خ).",
          "Alifboning ko‘p qismini til beradi: eng orqadagi qofdan (ق) tortib til uchini tishlarga tegizib aytiladigan to (ت), dol (د) va hushtaksimon sin (س) kabi harflargacha.",
          "Lablar fo (ف)ni, birgalikda esa bo (ب), mim (م) va undosh vov (و)ni beradi. Burun nun va mimda eshitiladigan g‘unna — g‘uvillagan rezonansni beradi.",
        ],
      },
      {
        heading: "Og‘ir va yengil",
        paragraphs: [
          "Yetti harf til orqasi ko‘tarilgan holda aytiladi va bu ularga to‘liq, «og‘ir» tovush beradi: xo, sod, zod, g‘ayn, to, qof va zo (خ ص ض غ ط ق ظ). Tilovat talabalari ularni aynan shu harflardan tuzilgan ibora bilan eslab qoladi: xussa zag‘tin qiz.",
          "Ulardan to‘rttasi — sod, zod, to va zo — arab tilini qo‘shnilaridan eng ko‘p ajratib turadigan urg‘uli harflardir. Bu tovushlar bo‘lmagan fors va turkiy tillarda so‘zlashuvchilar ularni ko‘pincha oddiy s, z va t deb talaffuz qiladi. Shuning uchun bitta arabcha so‘z Buxoro, Qohira va Istanbulda turlicha eshitiladi.",
        ],
      },
      {
        heading: "Qisqa unlilar belgilari",
        paragraphs: [
          "Alifbo undoshlar va cho‘ziq unlilarni yozadi. Qisqa unlilar, agar ko‘rsatilsa, kichik belgilar bilan ko‘rsatiladi: «a» uchun ustidan chiziqcha (fatha), «i» uchun ostidan (kasra), «u» uchun ustidan kichik vov (zamma), unli yo‘qligi uchun kichik doiracha (sukun) va qo‘sh undosh uchun kichik «w»ga o‘xshash belgi (tashdid). Qur’on nusxalari ularni to‘liq qo‘yadi; boshqa kitoblarning ko‘pi ularni tushirib qoldiradi va o‘quvchi ularni tilni bilishiga tayanib o‘zi qo‘yadi.",
          "Temuriylar Hirotidagi harflar ilmi ustozi Ibn Turka «Tadqiqotlar kitobi»ning butun bir qismini talaffuzdagi harf, nafas va uchta cho‘ziq unliga bag‘ishlagan. U o‘qish bu eshikning Tahsil bosqichiga tegishli. Bu yerda shuni bilish kifoya: u uchun ham, qorilar uchun ham harf nafasdan boshlanadi.",
        ],
      },
    ],
    terms: [
      { term: "maxraj", arabic: "مخرج", meaning: "harf talaffuz qilinadigan joy" },
      { term: "tajvid", arabic: "تجويد", meaning: "Qur’onni to‘g‘ri tilovat qilish ilmi" },
      { term: "g‘unna", arabic: "غنّة", meaning: "nun va mimda eshitiladigan burun rezonansi" },
      { term: "harakat", arabic: "حركات", meaning: "qisqa unli belgilari" },
      { term: "al-bayon", arabic: "البيان", meaning: "ravshan nutq; ochiq bayon qilish" },
    ],
    evidence: {
      kind: "Matniy an’ana",
      text: "Maxrajlar soni Sibavayh (o‘n olti) va keyingi qorilar (ko‘pincha Ibn al-Jazariyga ergashib, o‘n yetti) o‘rtasida farq qiladi. Bu yerdagi tavsiflar standart tajvid qo‘llanmalariga ergashadi.",
    },
    today:
      "Tovush qayerda hosil bo‘lishini o‘rganish tilni qanday eshitishingizni o‘zgartiradi. Ayn yoki zodni aytishga uringan har kim alifbo avvalo tanani mashq qildirish ekanini biladi, qorilarning har bir harfga g‘amxo‘rligi esa mayda narsalarga diqqat darsidir.",
    checks: [
      {
        prompt: "Maxraj nima?",
        options: ["Xat uslubi", "Harf talaffuz qilinadigan og‘iz yoki tomoqdagi joy", "Sonli qiymat", "Qur’on surasi"],
        explanation: "Maxraj — «chiqish joyi»: nafas harf shakliga kiradigan joy.",
      },
      {
        prompt: "Qaysi harflar qat’iy nuqtasiz, og‘iz va tomoqning ochiq bo‘shlig‘idan chiqadi?",
        options: ["ب م و", "Alif, vov va yodagi uchta cho‘ziq unli", "ق ك", "ص ض ط ظ"],
        explanation: "«O», «u» va «i» cho‘ziq unlilari al-javf — ochiq bo‘shliqdan chiqadi.",
      },
      {
        prompt: "Qaysi juftlik tomoqning eng chuqur qismida hosil bo‘ladi?",
        options: ["g‘ayn va xo", "ayn va ho (ح)", "hamza va ho (ه)", "qof va kof"],
        explanation: "Hamza va ho (ه) tomoqning eng chuqur qismidan; ayn va ho (ح) o‘rtasidan; g‘ayn va xo eng yaqin qismidan chiqadi.",
      },
      {
        prompt: "«Xussa zag‘tin qiz» iborasi talabalarga nimani eslab qolishga yordam beradi?",
        options: ["Quyosh harflarini", "Til orqasi ko‘tarilib aytiladigan yettita «og‘ir» harfni", "Abjad tartibini", "Qur’on suralari boshidagi harflarni"],
        explanation: "U aynan yettita og‘ir harfdan tuzilgan: خ ص ض غ ط ق ظ.",
      },
    ],
    further: [
      { label: "Yigirma sakkiz harf (kursda keyingisi, inglizcha)", to: "/sciences/letters/the-twenty-eight-letters" },
      { label: "Harflar ilmi (inglizcha)", to: "/sciences/letters" },
    ],
  },
  "letters/shapes-dots-and-families": {
    title: "Shakllar, nuqtalar va oilalar",
    question: "O‘n sakkizta shakl qanday qilib yigirma sakkizta harfga aylanadi?",
    passage: {
      text: ["Nun. Qalamga va ular yozayotgan narsaga qasamki."],
      source: "Qur’on 68:1 (al-Qalam surasi). Sufi Atlas muharrirlari tarjimasi.",
      note: "Qur’onning bir surasi bitta harf va qalamga qasam bilan ochiladi. Yozuvning o‘zi ulug‘lanadi; harflar ilmi ahli siyohdon yoki bir nuqtali kosaga o‘xshash nun harfini shu sharafning belgisi deb o‘qigan.",
    },
    reading: [
      {
        heading: "Skelet va nuqtalar",
        paragraphs: [
          "Arab alifbosida yigirma sakkizta harf bor, ammo atigi o‘n sakkizga yaqin asosiy shakl mavjud. So‘zning nuqta va unlilarsiz yozilgan yalang‘och chizmasi uning rasmi, ya’ni skeleti deyiladi. Bir nechta harf bitta skeletga ega bo‘lib, faqat ustidagi yoki ostidagi nuqtalar (i’jom) bilan farqlanadi.",
          "Ilk arab yozuvida nuqtalar ko‘pincha qo‘yilmagan va o‘quvchilar kontekstga tayangan. Qur’on ilk bor jamlangandan keyingi o‘n yilliklarda olimlar hech bir so‘z noto‘g‘ri o‘qilmasligi uchun nuqtalarni tizimli ravishda qo‘shgan. An’ana unlilar uchun ilk belgilarni nahvchi Abul Asvad ad-Duvaliyga, harflarni ajratadigan nuqtalarni esa uning shogirdlariga, VII asr oxiriga nisbat beradi.",
        ],
      },
      {
        heading: "Harflar oilalari",
        paragraphs: [
          "Alifboni oilalar bo‘yicha o‘rgansangiz, ancha osonlashadi. Bo, to va so (ب ت ث) bitta shaklga ega bo‘lib, bir, ikki va uch nuqtasi bor. Jim, ho va xo (ج ح خ) boshqa shaklga ega: ostida nuqta, nuqtasiz va ustida nuqta. Dol va zol (د ذ), ro va ze (ر ز), sin va shin (س ش), sod va zod (ص ض), to va zo (ط ظ), ayn va g‘ayn (ع غ) juftliklar hosil qiladi. Fo va qof (ف ق) ham ko‘p holatlarda juftlikdir.",
          "Sanab chiqsak, o‘n beshta harfda nuqta bor, o‘n uchtasida yo‘q. Nuqtasiz harflar: alif, ho (ح), dol, ro, sin, sod, to (ط), ayn, kof, lom, mim, ho (ه) va vov.",
        ],
      },
      {
        heading: "To‘rt shakl va qo‘shilmaydigan olti harf",
        paragraphs: [
          "Arabcha o‘ngdan chapga, qo‘shib yoziladi, shuning uchun ko‘p harflarning to‘rt shakli bor: alohida, so‘z boshida, o‘rtasida va oxirida. Masalan, ho (ه) harfi har bir holatda ancha boshqacha ko‘rinadi.",
          "Oltita harf o‘zidan keyingi harfga hech qachon qo‘shilmaydi: alif, dol, zol, ro, ze va vov (ا د ذ ر ز و). Shuning uchun «dor» (uy) kabi so‘z alohida bo‘laklar bilan yoziladi. Harflar ilmi ahli bunga ham ma’no bergan: birinchi harf alif tik va yolg‘iz turadi, o‘zidan keyingi hech narsaga qo‘shilmaydi.",
        ],
      },
      {
        heading: "Fors va turkiy alifbo",
        paragraphs: [
          "Fors, keyinroq esa chig‘atoy turkiysi arab harflari bilan yozila boshlaganda, arab tilida yo‘q tovushlar uchun to‘rtta harf qo‘shildi: pe (پ), che (چ), je (ژ) va gof (گ); har biri mavjud shaklga nuqta yoki chiziq qo‘shish bilan yasalgan. Navoiy, Jomiy va naqshbandiy ustozlar shu o‘ttiz ikki harfli alifboda yozgan; o‘zbek tili undan XX asrgacha foydalangan.",
          "Keyingi darslardagi sonli hisobda bu qo‘shilgan harflar odatda o‘zi yasalgan harfning qiymatini oladi: pe bo, che jim, je ze, gof esa kof hisoblanadi.",
        ],
      },
    ],
    terms: [
      { term: "rasm", arabic: "رسم", meaning: "so‘zning nuqta va unlilarsiz skeleti" },
      { term: "i’jom", arabic: "إعجام", meaning: "bir xil shakldagi harflarni farqlaydigan nuqtalar" },
      { term: "qalam", arabic: "قلم", meaning: "qamish qalam" },
      { term: "nun", arabic: "ن", meaning: "«n» harfi; shuningdek, 68-suraning boshi" },
    ],
    evidence: {
      kind: "Tarixiy qayd va matniy an’ana",
      text: "Ilk Qur’on parchalarida nuqtalar siyrak, bu tizimli nuqtalar keyinroq paydo bo‘lganini tasdiqlaydi. Abul Asvad ad-Duvaliy va shogirdlariga berilgan sharaf an’anaviydir. Fors harflarining abjad hisobidagi qiymati keng tarqalgan amaliyotga ergashadi; ayrim mualliflar ba’zan farq qiladi.",
    },
    today:
      "Nuqtalar tarixi — g‘amxo‘rlik tarixi: olimlar muqaddas matn noto‘g‘ri o‘qilmasligi uchun belgilar qo‘shgan. Har bir alifbo shunday qarorlarni olib yuradi va ularni bilish harflarni kamroq begona, ko‘proq insoniy qiladi.",
    checks: [
      {
        prompt: "So‘zning rasmi nima?",
        options: ["Uning sonli qiymati", "Nuqta va unlilarsiz yozilgan skeleti", "O‘zak harflari", "Talaffuzi"],
        explanation: "Rasm — yalang‘och chizma; nuqta va unli belgilari unga qo‘shiladi.",
      },
      {
        prompt: "Nechta arab harfida nuqta bor?",
        options: ["O‘n uchta", "O‘n to‘rtta", "O‘n beshta", "O‘n sakkizta"],
        explanation: "O‘n beshta harfda nuqta bor, o‘n uchtasida yo‘q.",
      },
      {
        prompt: "Ulardan qaysi biri o‘zidan keyingi harfga hech qachon qo‘shilmaydi?",
        options: ["bo", "ro", "mim", "sin"],
        explanation: "Qo‘shilmaydigan oltita harf: alif, dol, zol, ro, ze va vov.",
      },
      {
        prompt: "Fors tili arab alifbosiga qaysi harflarni qo‘shgan?",
        options: ["ص ض ط ظ", "پ چ ژ گ", "ع غ", "ث ذ"],
        explanation: "Pe, che, je va gof arab tilida yo‘q tovushlar uchun qo‘shilgan.",
      },
    ],
    further: [{ label: "Yigirma sakkiz harf (inglizcha)", to: "/sciences/letters/the-twenty-eight-letters" }],
  },
  "letters/opening-letters-of-the-quran": {
    title: "Qur’on suralari boshidagi harflar",
    question: "Qur’onning yigirma to‘qqiz surasini ochadigan alohida harflar nima va ular qanday o‘qilgan?",
    passage: {
      text: ["Alif. Lom. Mim. Bu — shubha yo‘q Kitob, taqvodorlar uchun hidoyatdir."],
      source: "Qur’on 2:1–2 (al-Baqara surasi). Sufi Atlas muharrirlari tarjimasi.",
      note: "Qur’onning ikkinchi va eng uzun surasi nomlari bilan o‘qiladigan uchta harf bilan ochiladi: alif, lom, mim.",
    },
    reading: [
      {
        heading: "Muqatta’ harflar",
        paragraphs: [
          "Qur’onning 114 surasidan yigirma to‘qqiztasi so‘z sifatida emas, nomlari bilan birma-bir o‘qiladigan harflar bilan ochiladi. Ular al-huruf al-muqatta’a — «uzuq-uzuq harflar» yoki favotih as-suvar — «suralar ochqichlari» deyiladi.",
          "Ba’zi suralar bitta harf bilan ochiladi: sod (38), qof (50), nun (68). Boshqalari ikkita bilan: to-ho (20), yo-sin (36) va ho-mim (40-dan 46-gacha yetti sura). Eng uzun guruhda beshta harf bor: kof-ho-yo-ayn-sod (19, Maryam surasi).",
        ],
      },
      {
        heading: "O‘n to‘rt harf — alifboning yarmi",
        paragraphs: [
          "Bu ochqichlarda atigi o‘n to‘rtta turli harf uchraydi: alif, lom, mim, sod, ro, kof, ho (ه), yo, ayn, to (ط), sin, ho (ح), qof va nun. Talabalar ularni aynan shu harflardan tuzilgan «nassun hakimun qoti’un lahu sirr» — «sirri bor hikmatli, qat’iy matn» iborasi bilan eslab qoladi.",
          "O‘n to‘rt — yigirma sakkizning yarmi. Mufassir az-Zamaxshariy (vaf. 1144) bu to‘plam har bir tovush sinfining ham taxminan yarmini olishini qayd etgan: tomoq harflarining yarmi, og‘ir harflarning yarmi va hokazo. Harflar ilmi ahliga bu muvozanat qasddan qilingandek tuyulgan va ochqichlar ularning ilmi asoslaridan biriga aylangan.",
        ],
      },
      {
        heading: "Mufassirlar ularni qanday o‘qigan",
        paragraphs: [
          "Musulmon olimlari ularning ma’nosi bo‘yicha hech qachon kelishmagan va bu ixtilofning o‘zi ibratlidir. Ko‘plari ular faqat Allohga ma’lum sir deb hisoblagan; Abu Bakrga nisbat berilgan so‘zda aytilishicha: «Allohning har bir kitobda siri bor, Uning Qur’ondagi siri — suralar ochqichlaridir.»",
          "Boshqalar ularni qisqartma deb o‘qigan. Ibn Abbosga nisbat berilgan rivoyat alif-lom-mimni «ano Allohu a’lam» — «Men Allohman, eng Biluvchi» deb izohlaydi. Yana boshqalar ularni suralar nomi yoki da’vat deb bilgan: Qur’on arablar ishlatgan harflarning o‘zidan tuzilgan, ammo ular uning misolini keltira olmagan.",
          "Harflar ilmi ahli o‘z qatlamini qo‘shgan: harflarni sonlari, maxrajlari va shakllari orqali o‘qigan. Ibn Turkaning to-ho va yo-sin doiralari haqidagi boblari shu an’anaga mansub va Tahsil bosqichida o‘qiladi.",
        ],
      },
    ],
    terms: [
      { term: "al-huruf al-muqatta’a", arabic: "الحروف المقطّعة", meaning: "muqatta’ (uzuq-uzuq) harflar" },
      { term: "favotih as-suvar", arabic: "فواتح السور", meaning: "suralar ochqichlari" },
      { term: "sura", arabic: "سورة", meaning: "Qur’on bobi" },
    ],
    evidence: {
      kind: "Matniy an’ana",
      text: "Harflar va ularning taqsimoti — Qur’on matnining dalili. Abu Bakr va Ibn Abbosga nisbat berilgan so‘zlar tafsir an’anasida rivoyat qilinadi; nisbat an’anaviy. Az-Zamaxshariyning kuzatuvi uning «al-Kashshof» tafsirida, 2:1 oyati ostida.",
    },
    today:
      "Ochqich harflar kamyob aqliy odatni o‘rgatadi: bir vaqtning o‘zida bir nechta talqinni ushlab turish va matnda har qanday o‘quvchi hal qila oladigandan ko‘prog‘i bo‘lishi mumkinligini tan olish. Mumtoz mufassirlar bitta javobni majburlash o‘rniga o‘z ixtiloflarini ochiq qayd etgan.",
    checks: [
      {
        prompt: "Qur’onning nechta surasi muqatta’ harflar bilan ochiladi?",
        options: ["O‘n to‘rtta", "O‘n to‘qqizta", "Yigirma to‘qqizta", "Bir yuz o‘n to‘rtta"],
        explanation: "Yigirma to‘qqizta sura ular bilan ochiladi.",
      },
      {
        prompt: "Ochqichlarda nechta turli harf uchraydi?",
        options: ["Yettita", "O‘n to‘rtta", "Yigirma bitta", "Yigirma sakkizta"],
        explanation: "O‘n to‘rtta harf — alifboning aynan yarmi.",
      },
      {
        prompt: "Qaysi sura kof-ho-yo-ayn-sod beshta harfi bilan ochiladi?",
        options: ["Baqara (2)", "Maryam (19)", "Yosin (36)", "Qalam (68)"],
        explanation: "Maryam surasi, 19-sura.",
      },
      {
        prompt: "Abu Bakrga nisbat berilgan so‘z qanday qarashni ifodalaydi?",
        options: ["Harflar Alloh ismlarining qisqartmasi", "Harflar Qur’onning Allohga ma’lum siri", "Harflarni kotiblar qo‘shgan", "Harflar sana belgilash uchun sonlar"],
        explanation: "«Uning Qur’ondagi siri — suralar ochqichlaridir.»",
      },
    ],
    further: [{ label: "Abjad: son sifatidagi harflar (inglizcha)", to: "/sciences/letters/abjad-numbers" }],
  },
  "letters/the-point-and-the-alif": {
    title: "Nuqta va alif",
    question: "Nega xattotlar va harflar ilmi ahli butun alifboni bitta nuqtada ko‘rgan?",
    passage: {
      text: [
        "Qur’ondagi hamma narsa Fotihada; Fotihadagi hamma narsa «Bismilloh»da; «Bismilloh»dagi hamma narsa bo harfida; men esa bo ostidagi nuqtaman.",
      ],
      source: "Ali ibn Abu Tolibga nisbat berilgan, so‘fiyona va harflar ilmiga oid asarlarda keng iqtibos qilinadigan so‘z. Sufi Atlas muharrirlari tarjimasi.",
      note: "Bu so‘z ilk hadis to‘plamlarida uchramaydi; u keyingi so‘fiyona an’anaga mansub. Bu yerda tasdiqlangan rivoyat sifatida emas, o‘sha an’ana sifatida o‘rgatiladi.",
    },
    reading: [
      {
        heading: "Xattotning nuqtasi",
        paragraphs: [
          "Xattot uchun nuqta o‘lchov birligidir: kesilgan qamish qalamni qog‘ozga bir marta bosganda qoladigan kichik romb. Bag‘dodlik vazir Ibn Muqla (vaf. 940) har bir harf shu nuqtalarda o‘lchanadigan «mutanosib xat»ning asoschisi hisoblanadi.",
          "Uning tizimida alif — bitta tik chiziq — muayyan sondagi nuqta balandligida bo‘ladi va uning balandligi boshqa harflar chiziladigan doiraning diametriga aylanadi. Bir nuqta alifni beradi; alif doirani beradi; doira har bir harfni beradi.",
        ],
      },
      {
        heading: "Alif",
        paragraphs: [
          "Alif — birinchi harf, abjaddagi qiymati bir va o‘zidan keyingi harfga qo‘shilmay tik turadi. Harflar haqida yozganlar — so‘fiylar ham, harflar ilmi ahli ham — uni birlik belgisiga aylantirgan: boshqa harflar egib yasaladigan yagona chiziq. Hofiz mashhur baytida bunga ishora qiladi: «Ko‘nglim lavhida yorning qomati alifidan o‘zga harf yo‘q.»",
          "Nutqda alif — cho‘ziq «o» unlisi, deyarli shakllanmagan nafas. Harflar ilmi tasavvurida bu uni sukut bilan nutq o‘rtasidagi ko‘prikka aylantirgan.",
        ],
      },
      {
        heading: "Harflar ilmi ahlida nuqta",
        paragraphs: [
          "Harflar ilmi ahli xattotning o‘lchovini yaratilish manzarasiga aylantirgan. Har qanday harf yozilishidan oldin nuqta bor; har bir harf — cho‘zilgan nuqta. Hirotlik Ibn Turka o‘z kitobidagi tadqiqotlarni harfning nuqtaga munosabati bilan ochadi va keyinroq nuqta va shakllar haqidagi bobda unga qaytadi. Uning uchun nuqta yagona manbani, harflar esa uning ko‘p zuhurlarini ifodalaydi.",
          "Bu dars parchasidagi so‘z xuddi shu manzarani Qur’onga olib kiradi: butun kitob uning ochilishida, ochilishi birinchi so‘zida, birinchi so‘zi birinchi harfida, o‘sha harf esa uning ostidagi nuqtada. Turaniya Ibn Turkaning to‘liq dalilini Tahsil bosqichida o‘qiydi; bu dars uning dalili boshlanadigan tasvirni beradi.",
        ],
      },
    ],
    terms: [
      { term: "nuqta", arabic: "نقطة", meaning: "nuqta; shuningdek, xattotning o‘lchov birligi" },
      { term: "alif", arabic: "ا", meaning: "birinchi harf, qiymati bir" },
      { term: "al-xatt al-mansub", arabic: "الخط المنسوب", meaning: "Ibn Muqlaga nisbat beriladigan mutanosib xat" },
    ],
    evidence: {
      kind: "Matniy an’ana va manoqib xotirasi",
      text: "Ibn Muqlaning mutanosib xati keyingi xattotlar qo‘llanmalarida tasdiqlangan; uning o‘z asarlari yo‘qolgan. Bo ostidagi nuqta haqidagi so‘z Aliga keyinroq nisbat berilgan. Ibn Turka boblarining nomlari Sufi Atlasning «Tadqiqotlar kitobi» tarjimasidan.",
    },
    today:
      "Xattot bitta nuqtani to‘g‘ri qo‘yish uchun yillar davomida mashq qiladi. An’ananing butun narsa uning eng kichik qismida topilishi mumkin degan da’vosi amaliy dars hamdir: har qanday ishdagi mahorat eng kichik birlikni yaxshi bajarishdan boshlanadi.",
    checks: [
      {
        prompt: "Xattot uchun nuqta nima?",
        options: ["Siyoh turi", "Qamish qalamni bir bosishda qoladigan, o‘lchov birligi bo‘lgan romb", "Xat uslubi", "Unli belgisi"],
        explanation: "Nuqta — xattotning har bir harfni o‘lchash birligi.",
      },
      {
        prompt: "Mutanosib xat kimga nisbat beriladi?",
        options: ["Ibn Muqla", "Ibn Turka", "al-Buniy", "Sibavayh"],
        explanation: "Bag‘dodlik vazir Ibn Muqla (vaf. 940).",
      },
      {
        prompt: "Abjadda alifning qiymati qancha?",
        options: ["Bir", "O‘n", "Ellik", "Ming"],
        explanation: "Birinchi harf alifning qiymati — bir.",
      },
      {
        prompt: "Bu kurs «men bo ostidagi nuqtaman» so‘ziga qanday qaraydi?",
        options: ["Tasdiqlangan hadis sifatida", "Aliga nisbat berilgan keyingi so‘fiyona an’ana sifatida", "Qur’on oyati sifatida", "Ibn Turkaning o‘z so‘zi sifatida"],
        explanation: "U ilk hadis to‘plamlarida yo‘q; keyingi so‘fiyona an’anaga mansub.",
      },
    ],
    further: [{ label: "Al-Buniydan temuriylar Hirotigacha (inglizcha)", to: "/sciences/letters/from-buni-to-herat" }],
  },
};
