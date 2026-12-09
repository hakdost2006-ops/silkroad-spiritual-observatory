import type { LessonText } from "./types";

// The Hoja's Mirror, Uzbek (Latin script). AI-assisted; editorial language review pending.
const borrow = (tale: number) =>
  `Jorj Borrou tarjimasi, «The Turkish Jester; or, The Pleasantries of Cogia Nasr Eddin Efendi» (Ipsvich, 1884). Jamoat mulki. ${tale}-latifa; ingliz tilidan o‘zbekchaga Sufi Atlas o‘girgan.`;

export const uzHoja: Record<string, LessonText> = {
  "hoja/who-was-the-hoja": {
    title: "Xo‘ja kim edi?",
    question: "Nasriddin kim bo‘lgan va nega ustozlar maktabi kursni masxarabozdan boshlaydi?",
    passage: {
      text: [
        "Rivoyat qilishlaricha, — yuz latifaning biri, — bir kuni Nasriddin Xo‘ja Afandi va’z aytish uchun minbarga chiqib: «Ey mo‘minlar, men sizlarga nima demoqchi ekanimni bilasizlarmi?» — dedi. Jamoat: «Aziz Xo‘ja Afandi, bilmaymiz», — deb javob berdi. Shunda Xo‘ja: «Bilmasangiz, sizlarga nima ham deyman?» — dedi.",
        "Boshqa bir kuni Xo‘ja yana minbarga chiqib: «Ey musulmonlar, men sizlarga nima demoqchi ekanimni bilasizlarmi?» — dedi. «Bilamiz», — deyishdi. Shunda Xo‘ja: «Bilar ekansiz, menga nima gap qoldi?» — dedi-da, minbardan tushib chiqib ketdi.",
        "Xo‘ja yana bir kuni minbarga chiqib: «Ey birodarlar, men sizlardan “Nima deyishimni bilasizlarmi?” deb so‘raganimda, ba’zilaringiz “Bilamiz”, ba’zilaringiz “Bilmaymiz” dedingiz. Endi Xo‘ja nima deganini bilganlaringiz bilmaganlaringizga o‘rgatsangiz, yaxshi bo‘lardi», — dedi.",
      ],
      source: `${borrow(1)} Qisqartirilgan.`,
      note: "Eng qadimgi to‘plamlardagi birinchi latifa ta’limning o‘zi haqida: Xo‘ja va’zni namoyish qilishdan bosh tortadi va jamoatni o‘z-o‘zining maktabiga aylantiradi.",
    },
    reading: [
      {
        heading: "Bir yuz, ko‘p nom",
        paragraphs: [
          "Xuddi shu dono telba eshagiga minib Osiyoning yarmi folklorini kezib chiqadi. Anatoliyada u Nasreddin Hoca — «muallim». Eron va Afg‘onistonda — Mulla Nasriddin. O‘zbekistonda va uyg‘urlar orasida — Afandi, usmonlicha «efendi» — «janob» unvonidan. Arab olamida unga yaqin qahramon — Juho — undan ham qadimroq: u IX asr adibi al-Johizda uchraydi.",
          "Har bir xalq uni o‘ziniki qilib olgan. Buxoroda Labi hovuz yonida eshagiga mingan bronza Afandi o‘tiradi, o‘zbek to‘plamlarida esa uning mingdan ortiq latifasi saqlangan.",
        ],
      },
      {
        heading: "Nimani bilamiz va nima aytiladi",
        paragraphs: [
          "An’anaga ko‘ra, Nasriddin 1208-yilda Sivrihisor yaqinidagi Xortu qishlog‘ida tug‘ilgan, imom va qozi bo‘lib xizmat qilgan va 1284-yilda Anatoliyadagi Oqshahrda vafot etgan; uning qabri hozir ham o‘sha yerda. Bu sanalar keyingi an’ana, qabr va mahalliy qaydlardan olingan; uning hayotligidagi biror hujjat u haqda gapirmaydi.",
          "Eng qadimgi yozma eslatma 1480-yillar atrofida yozib olingan chegara afsonalari turkumi — «Saltuqnoma»da uchraydi. Latifalarining saqlanib qolgan eng qadimgi qo‘lyozmasi 1571-yil 3-oktabrga oid bo‘lib, Oksforddagi Bodli kutubxonasida saqlanadi. Unda siz hozir o‘qigan va’z allaqachon bor. Keyingi asrlarda to‘plamlar kengaygan va boshqa masxarabozlarning latifalari ham uning nomiga qo‘shilgan.",
        ],
      },
      {
        heading: "U so‘fiy bo‘lganmi?",
        paragraphs: [
          "Keyingi afsonalar uni darvesh ustozning muridi qilib ko‘rsatadi, XX asrda esa yozuvchi Idris Shoh Nasriddin latifalarini so‘fiyona ta’limiy hikoyalar sifatida taqdim etgan. Bu talqin zamonaviy va shunday deb aytilishi kerak. Qadimiy narsa esa soddaroq: latifalarni asrlar davomida ularni sevgan musulmonlar, jumladan darveshlar ham aytib kelgan va ularning ko‘pi ustozlar ta’limi qiladigan ishni qiladi. Ular nafsni fosh qiladi, namoyishni teshib qo‘yadi va tinglovchini o‘z ustidan kuldiradi.",
          "Shuning uchun bu kurs uch belgidan foydalanadi. An’anaviy latifa sanasi ma’lum to‘plamdan iqtibos qilinadi. Erkin qayta hikoya qilingan latifa qadimiy syujetni yangi so‘zlar bilan beradi. Ustozlar ta’limoti ularning o‘z kitoblaridan iqtibos qilinadi. Xo‘ja hech qachon aqida masalasini isbotlash uchun ishlatilmaydi; u ko‘zgu tutib turadi.",
        ],
      },
      {
        heading: "Va’z va ustozlarning ta’lim haqidagi so‘zi",
        paragraphs: [
          "Va’zni yana o‘qing. Xo‘ja bilaman deb da’vo qilganlarga ham, harakat qilmaydiganlarga ham bilim tarqatmaydi. Uning so‘nggi yurishi eng o‘tkiri: bilganlar bilmaganlarga o‘rgatsin. Minbar bo‘shaydi, jamoat esa maktabga aylanadi.",
          "Turaniya markazidagi kitobda Muhammad Porso ta’lim haqidagi bir jumlada xuddi shu muvozanatni qayd etadi: «Ilmni unga loyiq bo‘lganlardan man qilish zulmdir, uni noloyiqlar orasida yoyish ham shunday.» («Fasl ul-xitob», bosma sahifa 22.) Xo‘janing uch va’zi — shu jumlaning sahnadagi ijrosi.",
        ],
      },
    ],
    terms: [
      { term: "Xo‘ja", arabic: "خواجه", meaning: "muallim, ustoz; Xo‘janing unvoni" },
      { term: "Afandi", meaning: "Xo‘janing Markaziy Osiyodagi nomi, «efendi» unvonidan" },
      { term: "Juho", arabic: "جحا", meaning: "arab masxarabozi, Xo‘jadan qadimroq va ko‘pincha u bilan qo‘shilib ketgan" },
      { term: "latifa", arabic: "لطيفة", meaning: "hazil hikoya; shuningdek, nozik nukta" },
    ],
    evidence: {
      kind: "Matniy an’ana va manoqib xotirasi",
      text: "1571-yilgi qo‘lyozma (Bodli, MS. Bodl. Or. 185) va taxminan 1480-yilgi «Saltuqnoma» hujjatlashtirilgan. Tug‘ilish va vafot sanalari an’anaviy. Latifalarni bir butun sifatida so‘fiyona talqin qilish zamonaviydir.",
    },
    today:
      "Xo‘janing va’zi ko‘p yig‘ilishlar, darslar va onlayn bahslarning aniq tasviri: allaqachon biladiganlar, so‘ramaydiganlar va namoyish kutilayotgan notiq. Uning javobi hali ham ishlaydi: namoyishni to‘xtating va tushunganlar tushunmaganlarga o‘rgatsin.",
    checks: [
      {
        prompt: "O‘zbekistonda Xo‘jani qanday atashadi?",
        options: ["Juho", "Afandi", "Mulla Shoh", "Darvesh Ali"],
        explanation: "Afandi — usmonlicha «efendi» unvonidan.",
      },
      {
        prompt: "Uning latifalarining saqlanib qolgan eng qadimgi qo‘lyozmasi qachongi?",
        options: ["XIII asr, uning hayotligi davri", "1571-yilga oid", "XIX asr", "Hech qanday qo‘lyozma saqlanmagan"],
        explanation: "Eng qadimgi to‘plam 1571-yil 3-oktabrga oid va Oksforddagi Bodli kutubxonasida saqlanadi.",
      },
      {
        prompt: "Va’z latifasida Xo‘ja oxirida jamoatga nima qilishni aytadi?",
        options: ["Uyga borib namoz o‘qishni", "Va’z uchun haq to‘lashni", "Bilganlar bilmaganlarga o‘rgatishni", "Keyingi juma qaytib kelishni"],
        explanation: "«Xo‘ja nima deganini bilganlaringiz bilmaganlaringizga o‘rgatsangiz, yaxshi bo‘lardi.»",
      },
      {
        prompt: "Bu kurs Xo‘ja so‘fiy ustoz bo‘lgan degan da’voga qanday qaraydi?",
        options: ["Isbotlangan tarix sifatida", "Keyingi afsona va zamonaviy talqin sifatida, shunday deb atab", "Bid’at sifatida", "Uni tilga olmaydi"],
        explanation: "Keyingi afsonalar va Idris Shohning zamonaviy talqini uni so‘fiy qiladi; kurs buni aniq belgilaydi.",
      },
    ],
    further: [
      { label: "Keyingisi: Choponga ovqat bering", to: "/academy/hoja/feed-the-coat" },
      { label: "Kirish: manbani qanday o‘qish kerak", to: "/academy/orientation/how-to-read-a-source" },
    ],
  },
  "hoja/feed-the-coat": {
    title: "Choponga ovqat bering",
    question: "Odamlar kimni hurmat qiladi: insonnimi yoki uning egnidagi kiyimnimi?",
    passage: {
      text: [
        "Bir kuni Xo‘ja Afandi to‘yga bordi. To‘y egasi uning eski, juldur kiyimini ko‘rib, unga hech e’tibor bermadi. Xo‘ja bu yerda unga qaraydigan odam yo‘qligini ko‘rib, chiqib uyiga shoshildi va hashamatli po‘stin kiyib, to‘yga qaytib keldi.",
        "Eshikdan kirishi bilan to‘y egasi peshvoz chiqib: «Xush kelibsiz, Xo‘ja Afandi!» — dedi-da, butun izzat-ikrom bilan uni to‘rga o‘tqazdi va: «Marhamat, taqsir, oling», — dedi. Xo‘ja darhol po‘stinining bir etagini ushlab: «Xush kelibsan, po‘stinim, marhamat, taqsir, ol», — dedi.",
        "To‘y egasi Xo‘jaga hayron bo‘lib qarab: «Nima qilyapsiz?» — dedi. Xo‘ja javob berdi: «Ko‘rinib turibdiki, bu yerdagi butun izzat po‘stinimga ko‘rsatilyapti, bas, ovqatdan u ham yesin.»",
      ],
      source: borrow(43),
    },
    reading: [
      {
        heading: "Hazil",
        paragraphs: [
          "Xo‘janing ikki kirishi orasida po‘stindan boshqa hech narsa o‘zgarmaydi. Mezbonning qutlovi, to‘rdagi o‘rin va «taqsir» unvoni — hammasi mo‘ynaning ortidan keladi. Shuning uchun Xo‘ja mantiqiy ishni qiladi: sho‘rvani hurmatli mehmonga tutadi.",
          "Kulgi mezbonga tegadi, ammo u bilan to‘xtamaydi. Notanish odamni mashinasi, unvoni yoki profil surati bo‘yicha baholagan har kim o‘sha dasturxon atrofida o‘tiribdi.",
        ],
      },
      {
        heading: "Ustozlar va malomatiylar",
        paragraphs: [
          "So‘fiy ustozlar bu tuzoqni ichkaridan bilardi. Dindor odam uchun eng katta xavf boshqalar uning eski choponini mensimasligi emas, boy po‘stinini maqtashidir: taqvodorlik obro‘si po‘stinga aylanadi. Xurosonning ba’zi so‘fiylari — malomatiylar, ya’ni «malomat ahli» — ixloslarini butunlay yashirgan va hatto malomatni o‘zlariga chaqirgan, toki hech kim po‘stinni hurmat qilmasin.",
          "Porso «Kashf ul-mahjub» muallifi al-Hujviriydan dunyo qanday o‘zgargani haqida iqtibos keltiradi: «U kunlarda malomatga uchrash uchun odamlar e’tiroz bildiradigan, odatga zid biror ish kerak edi. Endi esa kim ikkiyuzlamachi va riyokor deb atalishni istasa, ikki rakat nafl namozini uzaytirsa kifoya.» («Fasl ul-xitob», bosma sahifa 325.) Boshqacha aytganda, olomon masjidda ham po‘stinga qaraydi.",
        ],
      },
      {
        heading: "To‘g‘ri tarozida tortish",
        paragraphs: [
          "Bahouddin Naqshband so‘zlariga yozgan muqaddimasida Porso ustozlardan birining nasihatini qayd etadi: «Boshqalarni o‘z tarozingda tortma; o‘zingni siddiqlar tarozisida tort, toki ularning fazlini va o‘z muflisligingni bilgaysan.» Mezbon mehmonini mo‘yna tarozisida tortdi. Xo‘ja unga hazil bilan to‘g‘ri tarozini tutqazadi.",
        ],
      },
    ],
    terms: [
      { term: "Malomatiya", arabic: "ملامتية", meaning: "«malomat ahli» — ixlosini yashirganlar" },
      { term: "po‘stin", meaning: "mo‘ynali to‘n, martaba belgisi" },
    ],
    evidence: {
      kind: "An’anaviy latifa va matniy an’ana",
      text: "Latifa Borrouning 1884-yilgi tarjimasida (43-latifa) va Vesselskiyning 1911-yilgi nemischa to‘plamida bor. Hujviriy parchasini Porso iqtibos qiladi; «Qudsiya» muqaddimasi Sufi Atlasning davom etayotgan tarjimasidan, 1975-yilgi Tehron nashrining 5-bosma sahifasi.",
    },
    today:
      "Har bir davrning o‘z po‘stini bor: brend, obunachilar soni, tashrif qog‘ozidagi unvon. Xo‘janing sinovi oddiy va noqulay: kimnidir hurmat qilishdan oldin, po‘stin yechilsa nima qilardingiz, deb o‘zingizdan so‘rang.",
    checks: [
      {
        prompt: "Xo‘janing to‘yga ikki kelishi orasida nima o‘zgardi?",
        options: ["Odobi", "Kiyimi", "Nutqi", "Hamrohlari"],
        explanation: "Faqat po‘stin o‘zgardi; izzat mo‘ynaning ortidan keldi.",
      },
      {
        prompt: "Malomatiylar kimlar edi?",
        options: ["Sultonlar saroyidagi masxarabozlar", "Ixloslarini yashirib, maqtov o‘rniga malomatni qabul qilgan so‘fiylar", "Buxoro qozilari", "Ipak yo‘li savdogarlari"],
        explanation: "«Malomat ahli» taqvodorlik obro‘sining po‘stinini rad etgan.",
      },
      {
        prompt: "Porso iqtibos qilgan al-Hujviriyga ko‘ra, uning davrida riyokor deb atalish uchun nima kifoya?",
        options: ["Mo‘ynali to‘n kiyish", "Ikki rakat nafl namozini uzaytirish", "Bozorda gapirish", "Hazil aytish"],
        explanation: "«Ikki rakat nafl namozini uzaytirsa kifoya.»",
      },
      {
        prompt: "«Qudsiya»dagi ustoz nasihati bizga nima qilishni aytadi?",
        options: ["Boshqalarni o‘z tarozimizda tortishni", "O‘zimizni siddiqlar tarozisida tortishni", "Barcha to‘ylardan qochishni", "Faqat oddiy kiyim kiyishni"],
        explanation: "«O‘zingni siddiqlar tarozisida tort, toki ularning fazlini va o‘z muflisligingni bilgaysan.»",
      },
    ],
    further: [{ label: "Keyingisi: O‘lgan qozon", to: "/academy/hoja/the-cauldron-that-died" }],
  },
  "hoja/the-cauldron-that-died": {
    title: "O‘lgan qozon",
    question: "Nega biz foydamizga bo‘lsa imkonsizga ishonamiz, zararimizga bo‘lsa shubha qilamiz?",
    passage: {
      text: [
        "Bir kuni Xo‘ja misgardan qozon so‘rab olib, uyiga keltirdi, ichiga bir qozoncha solib, egasiga qaytarib berdi. Egasi qozon ichidagi qozonchani ko‘rib: «Bu nima?» — dedi. «Qozoningiz tug‘di», — dedi Xo‘ja. Egasi qozonchani olib qo‘ydi.",
        "Bir kuni Xo‘ja yana qozonni so‘radi va olib, uyiga ketdi. Qozon egasi bir kun, hatto besh kun idishini kutdi, ammo qozondan darak bo‘lmagach, Xo‘janing uyiga borib eshik qoqdi. Xo‘ja chiqib: «Nima kerak?» — dedi. «Qozon», — dedi u. «E, ko‘nglingizni to‘q qiling, — dedi Xo‘ja, — qozon o‘ldi.» «Ey Xo‘ja, — dedi u, — qozon ham o‘ladimi?» «E, — dedi Xo‘ja, — tug‘ishiga ishongan ekansiz, o‘lishiga nega ishonmaysiz?»",
      ],
      source: borrow(26),
    },
    reading: [
      {
        heading: "Ikki imkonsizlik",
        paragraphs: [
          "Qozon tug‘a olmaydi va o‘la olmaydi. Egasi ikkalasini ham biladi. Ammo birinchi imkonsizlik unga tekin qozoncha keltirgani uchun u indamay qabul qildi. Imkonsiz narsa unga qimmatga tushgandagina dunyo qanday ishlashini esladi.",
          "Xo‘ja qozonni o‘g‘irlashdan ko‘ra egasining o‘z mantig‘ini uning yuziga tutadi. Tuzoqni Xo‘janing ayyorligi emas, egasining ochko‘zligi qo‘ygan edi.",
        ],
      },
      {
        heading: "O‘z aybini ko‘rish",
        paragraphs: [
          "Xojagon silsilasining ildizida turgan ustoz Yusuf Hamadoniy yo‘lni bir qator ufqlar sifatida tasvirlaydi. Ularning dastlabkilaridan biri qalbning «o‘z aybi bilan mashg‘ul bo‘lib, o‘zgalar aybidan xalos bo‘lish» ishidir. (Porso iqtibosi, «Fasl ul-xitob», bosma sahifa 14.)",
          "Qozon egasi bu jumla uchun mukammal shogird. U Xo‘janing hiylasini tez ko‘radi, o‘ziniki esa ko‘rmaydi. Latifa avval bizni uning ustidan kuldiradi, keyin esa, agar ish bersa, o‘zimiz qozoncha qayerdan kelganini so‘ramay olgan damlarimiz ustidan.",
        ],
      },
      {
        heading: "Halol mulohaza intizom sifatida",
        paragraphs: [
          "Porsoning butun kitobi halol o‘qish darsidir: qulay ma’noga yoqqani uchun ishonmaslik, qiyin ma’noni qimmatga tushgani uchun rad etmaslik. Qozon — oshxonadagi xuddi shu dars. Faqat foydamizga bo‘lganda qabul qiladigan qoidamiz — biz ishonadigan qoida emas.",
        ],
      },
    ],
    terms: [{ term: "misgar", meaning: "bu yerda: qozon yasaydigan va ijaraga beradigan usta" }],
    evidence: {
      kind: "An’anaviy latifa va matniy an’ana",
      text: "Latifa Borrou (26-latifa), Vesselskiy (1911) va Barnem (1923) to‘plamlarida bor. Hamadoniy so‘zlarini Porso oldingi manbadan iqtibos qiladi.",
    },
    today:
      "Har birimizning tuqqan qozonlarimiz bor: foydamizga bo‘lgan xato, bizni maqtaydigan mish-mish, yoqadigan statistika. Sinov shuki, xuddi shu mulohaza teskari tomonga ishlaganda ham unga ishonarmidik?",
    checks: [
      {
        prompt: "Nega egasi qozon tug‘ganiga rozi bo‘ldi?",
        options: ["U mo‘jizalarga ishonardi", "Bu unga tekin qozoncha keltirdi", "Xo‘ja qozi edi", "U e’tibor bermayotgan edi"],
        explanation: "Imkonsiz narsa foydali edi, shuning uchun u qabul qildi.",
      },
      {
        prompt: "Xo‘janing so‘nggi dalili nima?",
        options: ["Qozonlar tirik", "Tug‘ishiga ishongan bo‘lsangiz, o‘lishiga ham ishonishingiz kerak", "U pulini to‘laydi", "Kostryulka uniki edi"],
        explanation: "U egasining o‘z mantig‘ini unga qaytaradi.",
      },
      {
        prompt: "Dars bu latifani Hamadoniyning qaysi ta’limoti bilan juftlaydi?",
        options: ["Daryo va dengiz", "O‘z aybi bilan mashg‘ul bo‘lib, o‘zgalar aybidan xalos bo‘lish", "Kuniga sakkiz sahifa o‘qish", "Xufiy zikr"],
        explanation: "Egasi Xo‘janing hiylasini ko‘radi, o‘z ochko‘zligini esa ko‘rmaydi.",
      },
      {
        prompt: "Bugungi dars nima?",
        options: ["Hech narsani qarzga bermang", "Xuddi shu mulohaza sizga qarshi ishlasa ham qabul qilarmidingiz, tekshiring", "Misgarlardan qoching", "Hazillar doim adolatsiz"],
        explanation: "Faqat foydamizga bo‘lganda qabul qiladigan qoida — biz ishonadigan qoida emas.",
      },
    ],
    further: [{ label: "Keyingisi: Quyonning sho‘rvasining sho‘rvasi", to: "/academy/hoja/soup-of-the-soup-of-the-hare" }],
  },
  "hoja/soup-of-the-soup-of-the-hare": {
    title: "Quyonning sho‘rvasining sho‘rvasi",
    question: "Aloqa qanchalik cho‘zilsa, undan hech narsa qolmaydi?",
    passage: {
      text: [
        "Bir kuni qishloqdan bir kishi kelib, Xo‘jaga quyon keltirdi. Xo‘ja juda xushmuomalalik va iltifot bilan unga sho‘rva berdi. Bir haftadan keyin u yana keldi; Xo‘ja uni unutganday: «Siz kim bo‘lasiz?» — dedi. «Men quyon keltirgan odamman», — dedi u. Xo‘ja uni yana mehmon qildi.",
        "Bir necha kundan keyin bir to‘da odam kelib, mehmon bo‘lmoqchi bo‘ldi. «Sizlar kim bo‘lasizlar?» — dedi Xo‘ja. «Biz quyon keltirgan odamning qo‘shnilarimiz», — deyishdi. Yana bir necha kundan keyin butun bir guruh kelganda, Xo‘ja ulardan kimligini so‘radi. «Biz quyon keltirgan odamning qo‘shnilarining qo‘shnilarimiz», — deyishdi. «Xush kelibsizlar», — dedi Xo‘ja va oldilariga bir katta ko‘za toza suv qo‘ydi. Ular buni ko‘rib: «Bu nima?» — deyishdi. «Bu quyon suvining suvi», — dedi Xo‘ja.",
      ],
      source: borrow(85),
    },
    reading: [
      {
        heading: "Borgan sari suyuqroq",
        paragraphs: [
          "Birinchi mehmon haqiqiy sovg‘a keltirdi va haqiqiy mehmondorchilik ko‘rdi. Har bir yangi guruh xuddi shu izzatni tobora uzunroq zanjir orqali talab qiladi: qo‘shni, so‘ng qo‘shnining qo‘shnisi. Xo‘ja ham shunga yarasha javob beradi. Aloqa suyultirilgan, sho‘rva ham shunday, oxiri faqat suv qoladi.",
        ],
      },
      {
        heading: "Tariqatlardagi zanjirlar",
        paragraphs: [
          "Tasavvuf rivoyat zanjirlariga qurilgan: har bir ustoz o‘zidan oldingi ustozdan olgan. Bu quyon sho‘rvasini juda so‘fiyona hazilga aylantiradi. Tirik ustoz bilan haqiqiy bog‘liqlik nimanidir olib o‘tadi; ikkinchi va uchinchi qo‘ldan takrorlangan da’vo qilingan bog‘liqlik esa faqat nomni olib o‘tishi mumkin. Shuning uchun Sufi Atlas silsila sahifalarida har bir bo‘g‘inni hujjatlashtirilgan suhbatdan keyingi xotiragacha bo‘lgan dalil turiga qarab belgilaydi.",
          "Porso Bahouddin Naqshband so‘zlariga muqaddimasida qalbni ustozga haqiqatan nima tortishi haqida bir baytni keltiradi: «Mo‘jiza iymon sababi emas: / jinsdoshlik isi jinsni jinsga tortar.» Ruhiy qarindoshlik kim kimni tanigani bilan bog‘liq emas. Qo‘shnilarning qo‘shnilarida quyonning nomi bor, ta’mi yo‘q.",
        ],
      },
    ],
    terms: [
      { term: "silsila", arabic: "سلسلة", meaning: "tariqatdagi rivoyat zanjiri" },
      { term: "nisbat", arabic: "نسبة", meaning: "nisbat berish; ustoz bilan ma’naviy bog‘liqlik" },
    ],
    evidence: {
      kind: "An’anaviy latifa va matniy an’ana",
      text: "Latifa Borrou (85-latifa), Vesselskiy (1911) va Barnem (1923) to‘plamlarida bor. Baytni Porso «Qudsiya» muqaddimasida (3-bosma sahifa) keltiradi; Sufi Atlasning davom etayotgan tarjimasidan.",
    },
    today:
      "Nomlar mazmundan uzoqroqqa yetib boradi: mashhur kishining do‘stining do‘sti, shunchalik ko‘p ulashilganki, hech kim manbasini bilmaydigan iqtibos. Xo‘janing suvli ko‘zasi shuncha qo‘ldan keyin aslida nima qolganini so‘raydi.",
    checks: [
      {
        prompt: "Xo‘ja qo‘shnilarning qo‘shnilariga nima tortadi?",
        options: ["Quyon go‘shti", "Non", "Bir ko‘za toza suv", "Hech narsa"],
        explanation: "«Bu quyon suvining suvi.»",
      },
      {
        prompt: "Nega dars buni juda so‘fiyona hazil deydi?",
        options: ["Quyonlar muqaddas bo‘lgani uchun", "Tasavvuf haqiqiy yoki shunchaki da’vo qilingan bo‘lishi mumkin bo‘lgan rivoyat zanjirlariga tayangani uchun", "Xo‘ja darvesh bo‘lgani uchun", "Sho‘rva marosim taomi bo‘lgani uchun"],
        explanation: "Haqiqiy bog‘liqlik nimanidir olib o‘tadi; da’vo qilingani faqat nomni olib o‘tishi mumkin.",
      },
      {
        prompt: "Porso keltirgan baytga ko‘ra, jinsni jinsga nima tortadi?",
        options: ["Mo‘jizalar", "Boylik", "Jinsdoshlik isi", "Shuhrat"],
        explanation: "«Mo‘jiza iymon sababi emas: jinsdoshlik isi jinsni jinsga tortar.»",
      },
      {
        prompt: "Sufi Atlas ustozlar orasidagi bog‘liqliklarga qanday yondashadi?",
        options: ["Har bir da’voni qabul qiladi", "Har bir bo‘g‘inni ortidagi dalil turiga qarab belgilaydi", "Faqat hujjatlashtirilgan bog‘liqliklarni sanaydi", "Silsilalarni muhokama qilmaydi"],
        explanation: "Silsila sahifalari bo‘g‘inlarni hujjatlashtirilgan suhbatdan keyingi xotiragacha dalil turiga qarab belgilaydi.",
      },
    ],
    further: [
      { label: "Atlas silsilalari", to: "/lineages" },
      { label: "Keyingisi: Qiyomat ertaga", to: "/academy/hoja/judgment-is-tomorrow" },
    ],
  },
  "hoja/judgment-is-tomorrow": {
    title: "Qiyomat ertaga",
    question: "Odamlar xohlagan narsasiga erishish uchun muqaddas so‘zlarni ishlatsa nima bo‘ladi?",
    passage: {
      text: [
        "Nasriddin Xo‘ja Afandining juda semirtirgan bir qo‘zisi bor edi. Bir kuni do‘stlaridan bir nechtasi yig‘ilib: «Kelinglar, Xo‘jadan qo‘zini olib, ziyofat qilaylik», — deyishdi. Ular tezda Xo‘janing oldiga kelib: «Ey Xo‘ja, ertaga qiyomat; bu qo‘zini nima qilasiz? Keling, so‘yib, yeb qo‘yaylik», — deyishdi.",
        "Xo‘ja ularga ishonmadi. Ammo ular yana kelib, xuddi shu gapni aytishdi va Xo‘ja nihoyat ularning so‘zi rost deb ishonib, qo‘zini so‘ydi, yelkasiga ortib sayilgohga olib bordi, olov yoqib, kabob qila boshladi. Bu orada ular yechinib, kiyimlarini Xo‘jaga topshirishdi va har biri bir chetga borib uxladi.",
        "Shunda Xo‘ja ularning kiyimlarini olib, hammasini olovga tashlab yoqib yubordi. Bir ozdan keyin uyqudan qorinlari ochib, qaytib kelishdi va kiyimlari deyarli ko‘mirga aylanganini ko‘rishdi. «Kiyimlarimizni kim yoqdi?» — deyishdi Xo‘jaga. «Aziz do‘stlarim, — dedi Xo‘ja, — ertaga qiyomat, kiyimning sizlarga nima keragi bor?»",
      ],
      source: borrow(23),
    },
    reading: [
      {
        heading: "Hazil kimning ustidan?",
        paragraphs: [
          "Do‘stlar dunyoning oxiri yaqin ekaniga hech qachon ishonmagan. Ular tekin ziyofat uchun dinlarining eng jiddiy so‘zlarini qarzga olishdi. Xo‘ja shunchaki ularning so‘zini jiddiy qabul qiladi va ularning kiyimlari o‘zlari ishlatgan mantiq bilan birga olovga tushadi.",
          "Latifa nimani masxara qilmasligiga e’tibor bering. Qiyomat kuni hazil emas, unga bo‘lgan iymon ham. Hazil muqaddas tilni nafs quroliga aylantirganlar ustidan. Bu chegara muhim: bu kurs hech qachon Alloh, payg‘ambarlar, muqaddas kitob yoki samimiy mo‘minlar ustidan kulmaydi, eng yaxshi Xo‘ja latifalari ham shunday.",
        ],
      },
      {
        heading: "Havo va sidq",
        paragraphs: [
          "Porso al-Hujviriydan aynan shu mexanizm haqida iqtibos keltiradi: «Havo hech qachon sidq bilan muvofiq kelmaydi. U doim egri yo‘l bilan yopishib olish uchun biror narsa izlaydi.» («Fasl ul-xitob», bosma sahifa 6.) Do‘stlarning havosi qo‘y kabobi edi, topgan egri yo‘li esa taqvodor bir jumla bo‘ldi.",
          "Porso kursining 2-modulidagi yetti burch o‘quvchilarni muqaddas so‘zlarni o‘z maqsadiga egmaslikka chaqiradi. Xo‘janing do‘stlari bir taom uchun bu qoidani buzdi va to‘nlari bilan to‘ladi.",
        ],
      },
    ],
    terms: [
      { term: "Yavm al-Qiyoma", arabic: "يوم القيامة", meaning: "Qiyomat kuni" },
      { term: "havo", arabic: "هوى", meaning: "nafs xohishi, hoyu havas" },
    ],
    evidence: {
      kind: "An’anaviy latifa va matniy an’ana",
      text: "Latifa Borrouning 1884-yilgi tarjimasida (23-latifa) bor. Hujviriy parchasini Porso «Kashf ul-mahjub»dan iqtibos qiladi.",
    },
    today:
      "Muqaddas va jiddiy so‘zlar hali ham nafs uchun qarzga olinadi: reklamada, siyosatda, diniy xayriya yig‘ishda. Xo‘janing javobi bu so‘zlarga nisbatan kinizm emas. U ularni ishlatayotganlardan ko‘ra jiddiyroq qabul qilishdir.",
    checks: [
      {
        prompt: "Nega do‘stlar qiyomat ertaga dedi?",
        options: ["Undan qo‘rqishgan", "Xo‘janing qo‘zisini yemoqchi bo‘lishgan", "Va’zxon aytgan", "Bayram edi"],
        explanation: "Ular ziyofat uchun muqaddas e’tiqodni hiyla sifatida ishlatishdi.",
      },
      {
        prompt: "Latifa nimaning ustidan kuladi?",
        options: ["Qiyomatga ishonishning", "Muqaddas so‘zlarni nafsi uchun ishlatadiganlarning", "Xo‘janing pazandaligining", "Qo‘zilarning"],
        explanation: "Hazil e’tiqodning o‘zi ustidan emas, muqaddas tildan noto‘g‘ri foydalanish ustidan.",
      },
      {
        prompt: "Al-Hujviriy jumlasini to‘ldiring: «Havo hech qachon … bilan muvofiq kelmaydi»",
        options: ["sabr", "sidq", "ilm", "faqr"],
        explanation: "«Havo hech qachon sidq bilan muvofiq kelmaydi.»",
      },
      {
        prompt: "Bu kurs ulardan qaysi birini hech qachon hazil nishoniga aylantirmaydi?",
        options: ["Ochko‘z mezbonni", "Maqtanchoq olimni", "Muqaddas kitob yoki samimiy mo‘minlarni", "Aldamchi savdogarni"],
        explanation: "Hazil nafs va namoyishni fosh qiladi; u hech qachon Alloh, payg‘ambarlar, muqaddas kitob yoki samimiy mo‘minlarni masxara qilmaydi.",
      },
    ],
    further: [
      { label: "Porso, 2-modul: yetti burch", to: "/academy/parsa/seven-duties-first-four" },
      { label: "Keyingisi: Buxorolik Afandi", to: "/academy/hoja/afandi-of-bukhara" },
    ],
  },
  "hoja/afandi-of-bukhara": {
    title: "Buxorolik Afandi",
    question: "Xo‘ja Markaziy Osiyoga o‘tganda kimga aylandi?",
    passage: {
      text: [
        "Mehmon bo‘lib kelgan bir olim Afandinikida qovurilgan no‘xat yeb, maqtashdan to‘xtamadi. «Qayerdan olasiz?» — deb so‘radi. Afandi bozordagi rastani aytdi. Olim o‘sha no‘xatdan bir qop olib, uyda qovurdi va ta’msiz chiqdi. Shikoyat qilgani qaytib keldi. Afandi yelka qisdi: «Siz no‘xatni sotib oldingiz. Uni qovuradigan qo‘lni sotib olmadingiz.»",
      ],
      source:
        "O‘zbek Afandi latifasidan erkin qayta hikoya qilingan (Ne’mat Aminov, «Afandining yigirma to‘rt qiyofasi», Toshkent, 2001, 648-latifa). Qayta hikoya va so‘nggi jumla Sufi Atlas muharrirlariniki.",
      note: "Erkin qayta hikoya qilingan latifa: syujet an’anaviy, so‘zlar bizniki.",
    },
    reading: [
      {
        heading: "Efendidan Afandiga",
        paragraphs: [
          "Markaziy Osiyoda Xo‘ja Anatoliya qishlog‘ini yo‘qotib, yangi uy topdi. Afandi yoki Nasriddin Afandi sifatida u Buxoro va Farg‘ona vodiysi shaharlarida yashaydi, amirlar va qozilar bilan bahslashadi, tumanning boy beki ustidan g‘olib chiqadi. O‘zbek to‘plovchilar uning latifalarini juda ko‘p yig‘ishgan: Ne’mat Aminov antologiyasida «Afandining yigirma to‘rt qiyofasi» tartibida mingdan ortiq latifa bor.",
          "Markaziy Osiyo Afandisi hokimiyatga nisbatan Anatoliya Xo‘jasidan o‘tkirroq. Ko‘p latifalar uni qozi yoki hukmdorga qarshi qo‘yadi va hazil odatda adolatni unutgan martaba ustidan tushadi.",
        ],
      },
      {
        heading: "Erkin qayta hikoya qilingan uch qisqa latifa",
        paragraphs: [
          "No‘xat. Olim xuddi shu xomashyoni sotib ola oladi, mahoratni emas. Porso 1-modulda keltirgan G‘azzoliyning uch darajasida bu ilm bilan zavq o‘rtasidagi farqdir: «holning o‘ziga sherik bo‘lish — zavqdir». Hech kim birovning zavqini sotib ololmaydi.",
          "O‘rtadagi odam. Bir kuni qozi Afandini aqlli dedi, savdogar esa ahmoq dedi. «Demak, men ikki fikringiz o‘rtasida turgan bitta odamman», — dedi Afandi. Maqtov ham, malomat ham so‘zlovchinikidir; 2-darsdagi malomatiylar jilmaygan bo‘lardi.",
          "Yangi qozi. Eski qo‘shnisi qozi etib tayinlangach, ko‘chada Afandini tanimaganday o‘tib ketdi. Afandi ertasi kuni uning uyiga bordi. «Eshitdim, siz g‘oyib bo‘libsiz, — dedi u, — holingizni so‘rab keldim.» Martaba odamni g‘oyib qildi, Afandi esa unga ta’ziyaga keldi.",
        ],
      },
      {
        heading: "Nega ustozlar kulishda davom etgan",
        paragraphs: [
          "Xojagon, naqshbandiylar va yassaviylar bu latifalar aytilgan o‘sha shaharlarda yashagan. Ularning kamtarlik, martabaning behudaligi, eshitganlik bilan zavq o‘rtasidagi farq haqidagi ta’limoti Afandi hazillari bilan yonma-yon yuradi. Kulgi — an’ananing o‘zini halol saqlashining eng qadimgi yo‘llaridan biri: u shogirdlarga o‘z nafsini po‘stinga aylanib qotib qolmasdan oldin ko‘rishga imkon beradi.",
        ],
      },
    ],
    terms: [
      { term: "Afandi", meaning: "Markaziy Osiyodagi Nasriddin" },
      { term: "bek", meaning: "mahalliy hokim yoki amaldor" },
      { term: "zavq", arabic: "ذوق", meaning: "totish: bevosita tajriba orqali bilish" },
    ],
    evidence: {
      kind: "Tirik qabul va erkin qayta hikoya qilingan an’ana",
      text: "Uchala latifa Aminovning 2001-yilgi antologiyasidan (648, 488 va 497-latifalar) erkin qayta hikoya qilingan; so‘zlar muharrirlarniki. Aminov to‘plami o‘zbek og‘zaki va bosma an’anasini jamlaydi; alohida latifalar sanalanmagan.",
    },
    today:
      "Kurslar, kitoblar va onlayn dasturlar no‘xat sotadi. Ularning ko‘pi yaxshi. Ammo siz o‘tayotgan kurs sizga no‘xatni qovuradigan qo‘lni sota olmaydi; u amaliyotdan va izlaganlar uchun yillar davomida qovurgan kishi bilan birga o‘tirishdan keladi.",
    checks: [
      {
        prompt: "Olim bozordan nimani sotib ola olmadi?",
        options: ["No‘xatni", "Tuzni", "Uni qovuradigan qo‘lni", "Tovani"],
        explanation: "Xomashyoni sotib olish mumkin; mahoratni emas.",
      },
      {
        prompt: "No‘xat latifasi G‘azzoliyning uch darajasidan qaysi birini ko‘rsatadi?",
        options: ["Burhon orqali ilm", "Zavq", "Eshitish orqali iymon", "Hech birini"],
        explanation: "«Holning o‘ziga sherik bo‘lish — zavqdir»: hech kim birovning zavqini sotib ololmaydi.",
      },
      {
        prompt: "Nega Afandi yangi qoziga ta’ziyaga bordi?",
        options: ["Qozi kasal bo‘lib qolgan edi", "Lavozimga ko‘tarilgach, qozi eski qo‘shnisini tanimaganday tutgan edi", "Qozi boshqa joyga ko‘chib ketgan edi", "Afandi undan biror yaxshilik kutgan edi"],
        explanation: "Martaba odamni «g‘oyib» qildi, shuning uchun Afandi holini so‘rab keldi.",
      },
      {
        prompt: "Darsga ko‘ra, Markaziy Osiyo Afandisi Anatoliya Xo‘jasidan nimasi bilan farq qiladi?",
        options: ["U hech qachon hazil qilmaydi", "U hokimiyatga nisbatan o‘tkirroq: ko‘p latifalar uni qozilar va hukmdorlarga qarshi qo‘yadi", "U ayol", "U faqat diniy hikoyalar aytadi"],
        explanation: "Hazil odatda adolatni unutgan martaba ustidan tushadi.",
      },
    ],
    further: [
      { label: "Porso, 1-modul: bilishning uch yo‘li", to: "/academy/parsa/three-ways-of-knowing" },
      { label: "Turaniyaga qaytish", to: "/academy#doors" },
    ],
  },
};
