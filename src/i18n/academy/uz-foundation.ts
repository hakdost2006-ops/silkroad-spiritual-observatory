import type { LessonText } from "./types";

// What Sufism Is: The Central Asian Way, Part I, Uzbek (Latin script). AI-assisted; editorial language review pending.
const RUTBAT =
  "Xoja Yusuf Hamadoniy, «Rutbat ul-hayot» (Hayot martabasi), M. A. Riyohiy nashri (Tehron, 1983); Sufi Atlas tadqiqot tarjimasi, qoralama (2026), forschadan.";
const TESTAMENT =
  "Xoja Abdulxoliq G‘ijduvoniy, «Vasiyatnoma», Majlis kutubxonasi qo‘lyozmasi № 17920, Tehron; Sufi Atlas tadqiqot tarjimasi, qoralama (2026), forschadan.";
const QUDSIYYA =
  "Muhammad Porso, «Qudsiya», A. Tohiriy Iroqiy nashri (Tehron, 1975); Sufi Atlas tadqiqot tarjimasi, qoralama (2026), forschadan.";
const HUJWIRI =
  "Ali ibn Usmon Hujviriy, «Kashf ul-mahjub», R. A. Nikolson inglizcha tarjimasi (1911, jamoat mulki); inglizchadan o‘zbekchaga Sufi Atlas o‘girgan.";

export const uzFoundation: Record<string, LessonText> = {
  "foundation/the-name-and-the-reality": {
    title: "Nom va haqiqat",
    question: "«Tasavvuf» so‘zi nimani anglatadi va bu yo‘l islom ichida qayerda turadi?",
    passage: {
      text: [
        "Islomning tarbiyasi va nurlanish uyi tana bo‘lganidek, iymonning tarbiyasi va nurlanish uyi qalb bo‘lganidek, ehsonning tarbiyasi va nurlanish uyi sirr va jondir. Jon «go‘yo Uni ko‘rayotgandek» ning uyidir; sirr «bilginki, U seni ko‘rib turibdi» ning uyidir.",
      ],
      source: `${RUTBAT} 11-bob, bosma 56-bet.`,
      note: "Markaziy Osiyoning ikki buyuk yo‘li ham ustoz deb biladigan Hamadoniy butun risolasini Payg‘ambarning uch so‘zi — islom, iymon va ehson ustiga quradi.",
    },
    reading: [
      {
        heading: "Kech kelgan nom",
        paragraphs: [
          "Arabcha «tasavvuf» so‘zi, so‘fiy esa «sufiy». Eng ehtimolli ildiz — «suf», ya’ni jun: ilk zohidlar faqirlik belgisi sifatida kiygan dag‘al jun to‘n. So‘fiylarning o‘zlari boshqa ildizlarni ham taklif qilgan: «safo» — poklik; «ahli suffa» — Madinadagi Payg‘ambar masjidi supasida yashagan kambag‘al sahobalar; «saff» — namozdagi birinchi saf. Xorazmlik olim Beruniy hatto yunoncha «sofiya» — donolikdan deb taxmin qilgan; tilshunoslar bu talqinni qabul qilmaydi.",
          "XI asrda G‘aznada yozgan Hujviriy Hirot yaqinidagi Bushanjlik ustoz Abul Hasan Bushanjiyning so‘zini keltiradi: «Bugun tasavvuf haqiqatsiz bir nomdir, ilgari esa u nomsiz bir haqiqat edi.» Haqiqat — qalbning Allohga yuzlanishi — musulmonlarning birinchi avlodidan bor edi. Nom esa VIII–IX asrlarda, bu ichki hayot tanilgan yo‘lga aylangach paydo bo‘ldi.",
          "X asr oxirida yozgan buxorolik Kalobodiy o‘z qo‘llanmasining muqaddimasida xuddi shunday shikoyat qiladi: so‘fiylar yo‘li tanazzulga yuz tutdi, «toki ma’no ketib, nom qoldi; haqiqat g‘oyib bo‘lib, uning o‘rnini tashqi shakl egalladi». U mahalliy bir nomni ham qayd etadi. Ilk so‘fiylar vatanlarini tark etgani uchun «g‘ariblar», safarlari ko‘pligi uchun «sayyohlar» deb atalgan; «sahrolarda kezib, zarurat paytida g‘orlarga panoh topganlari uchun yurt ahlining ba’zilari ularni shikaftiya deb atagan, chunki ularning tilida shikaft — g‘or demakdir». Shikaft — forscha so‘z, keyingi muallif Suhravardiy esa bu nomni Xurosonga bog‘laydi: so‘fiylarning eng qadimgi nomlaridan biri bizning mintaqada paydo bo‘lgan.",
        ],
      },
      {
        heading: "Izoh: Jabroil hadisi",
        paragraphs: [
          "Yangi boshlovchilar uchun: hadis — Payg‘ambar Muhammadning so‘zlari yoki ishlari haqidagi rivoyat. Imom Muslim to‘plamida saqlangan eng mashhurlaridan birida oq libosli notanish kishi Payg‘ambar huzuriga kelib, uch savol beradi. Islom nima? Tashqi amal: kalima shahodat, namoz, zakot, Ramazon ro‘zasi va haj. Iymon nima? Allohga, Uning farishtalariga, kitoblariga, payg‘ambarlariga, Oxirat kuniga va taqdirga ishonish. Ehson nima? «Allohga go‘yo Uni ko‘rayotgandek ibodat qilishing; agar sen Uni ko‘rmasang, U seni ko‘rib turibdi.» Kishi ketgach, Payg‘ambar bu Jabroil ekanini, ularga dinlarini o‘rgatgani kelganini aytadi.",
        ],
      },
      {
        heading: "Tasavvuf — ehson ilmi",
        paragraphs: [
          "So‘fiylar azaldan o‘z yo‘llarini uchinchi javobning amalga oshishi deb ta’riflagan. Islom — tananing amali; iymon — qalbning ishonchi; ehson — Allohning huzurida ekanini his qilib yashash. Tasavvuf bu uchtasiga to‘rtinchi narsa qo‘shmaydi. U insonni birinchi ikkisidan uchinchisiga olib boradigan tarbiyadir.",
          "Hamadoniy bunga g‘ayrioddiy shakl beradi. U so‘raydi: tirik kim va hayot nima? Inson nimada orom topsa, u bilan tirik, deydi u. Dunyo ne’matlarida orom topgan hayvonlar kabi tirik. Din amallarida orom topgan islom bilan tirik; Alloh oyatlarida orom topgan iymon bilan tirik; Alloh uni ko‘rib turganini anglashda orom topgan ehson bilan tirik. Yo‘l — hayot martabalari bo‘ylab yuksalishdir.",
        ],
      },
      {
        heading: "Nega Markaziy Osiyodan boshlaymiz",
        paragraphs: [
          "Bu kurs tasavvufni faqat Bag‘doddan emas, Buxoro, Samarqand, Termiz, Xorazm va Turkistondan turib o‘qiydi. Bu mahalliy g‘urur emas. Hamadoniy Marv va Buxoroda dars bergan; tasavvufning ilk qo‘llanmalaridan biri Buxoroda yozilgan; uchta buyuk tariqat shu yerda shakllangan. Kursning I qismi tasavvuf nima ekanini Markaziy Osiyo ustozlarining so‘zlari bilan tushuntiradi. II qism uning bu mintaqada turkiylarning islomni qabul qilishidan Sovet sukutigacha va qayta tiklanishgacha qanday yashaganini kuzatadi.",
        ],
      },
    ],
    terms: [
      { term: "tasavvuf", arabic: "تصوف", meaning: "so‘fiylik; so‘zma-so‘z «jun kiyish»" },
      { term: "islom", arabic: "إسلام", meaning: "bo‘ysunish; dinning tashqi amali" },
      { term: "iymon", arabic: "إيمان", meaning: "ishonch; qalbning e’tiqodi" },
      { term: "ehson", arabic: "إحسان", meaning: "go‘zal amal; Allohga Uni ko‘rayotgandek ibodat qilish" },
    ],
    evidence: {
      kind: "Asl matnlar va filologiya",
      text: "Jabroil hadisi Imom Muslimning «Sahih»ida. Bushanjiyning so‘zini Hujviriy keltiradi (Nikolson tarjimasi, 1911, 44-bet). Kalobodiy so‘zlarini Atlas «at-Ta’arruf»ning arabcha matnidan tarjima qilgan (muqaddima va 1-bob); Suhravardiyning Xuroson haqidagi izohi uning «Avorif ul-ma’orif» asarida. «Suf»dan kelib chiqish — tarixchilarning ko‘pchilik fikri; boshqalari an’anaviy izohlar. Hamadoniyning uch martabasi «Rutbat ul-hayot»ning Atlas qoralama tarjimasidan, 1–5 va 11-boblar.",
    },
    today:
      "Hamadoniyning savolini har qanday hayotga berish mumkin: men nimada orom topaman? Bir kun davomida charchaganda fikringiz qayerga borib qo‘nishini kuzating: ekran, ovqat, tashvish, biror inson, ibodat. Shulardan uchtasini hukm chiqarmasdan yozib qo‘ying. Bu yo‘lning birinchi kuzatuvi.",
    checks: [
      {
        prompt: "«Sufiy» so‘zining eng ehtimolli ildizi qaysi?",
        options: ["safo — poklik", "suf — jun", "yunoncha sofiya — donolik", "saff — saf"],
        explanation: "Ko‘pchilik tarixchilar uni ilk zohidlarning jun to‘ni — «suf»dan keltiradi; qolganlari an’anaviy yoki rad etilgan izohlar.",
      },
      {
        prompt: "Jabroil hadisida ehson nima?",
        options: ["Saxovat bilan zakot berish", "Farishtalar va Oxiratga ishonish", "Allohga go‘yo Uni ko‘rayotgandek ibodat qilish", "Makkaga haj qilish"],
        explanation: "«Allohga go‘yo Uni ko‘rayotgandek ibodat qilishing; agar sen Uni ko‘rmasang, U seni ko‘rib turibdi.»",
      },
      {
        prompt: "Hamadoniyga ko‘ra insonni nima «tirik» qiladi?",
        options: ["Bilim", "U orom topadigan narsa", "Mol va farzand", "Uzoq umr"],
        explanation: "«Tirik — orom topgan kishi»: inson dunyodan tortib Allohni anglashgacha, nimada orom topsa, u bilan tirik.",
      },
      {
        prompt: "Bushanjiy tasavvuf haqida nima degan?",
        options: ["U Yunonistondan kelgan", "Bugun u haqiqatsiz nom, ilgari esa nomsiz haqiqat edi", "U Yassaviydan boshlangan", "U alohida din"],
        explanation: "Hujviriy keltiradi: haqiqat birinchi avloddan bor edi; nom keyin paydo bo‘ldi.",
      },
    ],
    further: [
      { label: "Keyingisi: Zohidlardan ustozlarga", to: "/academy/foundation/from-renunciants-to-masters" },
      { label: "Atlas kutubxonasi: Hayot martabasi", to: "/editions/rutbat-al-hayat" },
    ],
  },
  "foundation/from-renunciants-to-masters": {
    title: "Zohidlardan ustozlarga",
    question: "Tarqoq taqvodor zohidlar harakati qanday qilib ustozlari, kitoblari va maktablari bo‘lgan yo‘lga aylandi va bunda Xuroson va Movarounnahr qanday rol o‘ynadi?",
    passage: {
      text: [
        "Ibrohim ibn Adham jun libos kiyib, eng muhtaram Imom Abu Hanifani ziyorat qilgani keldi. Imomning shogirdlari unga nafrat va kamsitish bilan qarashdi, toki Abu Hanifa: «Sayyidimiz Ibrohim ibn Adham keldi», — dedi. Shogirdlar: «Imom hazil qilmaydi: u bu sayyidlikka qanday erishdi?» — deyishdi. Abu Hanifa javob berdi: «Doimiy ibodat bilan.»",
      ],
      source: `${HUJWIRI} Bosma 46-bet.`,
      note: "Ibrohim ibn Adham taxtini tark etgan Balx shahzodasi sifatida eslanadi. Bu hikoyada o‘z davrining eng buyuk faqihi jun to‘ndagi zohidni ulug‘laydi.",
    },
    reading: [
      {
        heading: "Zohidlar",
        paragraphs: [
          "Islomning ilk asrlarida yangi saltanat boyib borar ekan, ba’zi musulmonlar teskari tomonga yuzlandi. Ularni «zuhhod» — zohidlar va «ubbod» — obidlar deb atashgan. Basralik Hasan (vaf. 728) Allohdan qo‘rqish va dunyoga beparvolikni va’z qilgan; basralik Robiya (vaf. 801) Allohni do‘zax qo‘rquvi yoki jannat umidi uchun emas, O‘zi uchun sevish kerakligini o‘rgatgan. Ularning quroli ro‘za, tungi namoz, faqirlik va ko‘z yoshi edi.",
          "Balx, Marv, Nishopur va Hirotni o‘z ichiga olgan buyuk sharqiy viloyat — Xuroson bu harakatga eng kuchli siymolaridan ba’zilarini berdi. Balxlik Ibrohim ibn Adham (vaf. taxm. 777) taxtini tark etgan shahzoda sifatida eslanadi. Uning izdoshi Shaqiq Balxiy (vaf. 810) Allohga tavakkulni yo‘lning markaziga qo‘ydi. Bistomlik Boyazid (vaf. 848 yoki 874) vaslat haqida shunday dadil so‘zlar aytganki, ular asrlar davomida olimlarni bezovta qilgan.",
        ],
      },
      {
        heading: "Izoh: Xuroson va Movarounnahr",
        paragraphs: [
          "Yangi boshlovchilar uchun: o‘rta asr geograflari sharqni Xuroson — taxminan bugungi Eronning shimoli-sharqi, Afg‘onistonning shimoli va Turkmaniston — va Movarounnahr — «daryoning narigi tomoni», ya’ni Amudaryo ortidagi yerlar, taxminan bugungi O‘zbekiston va Tojikiston, markazida Buxoro va Samarqand — deb ajratgan. IX–X asrlarda Buxorodan hukmronlik qilgan Somoniylar sulolasi mintaqani fors va arab ilmining markaziga aylantirgan.",
        ],
      },
      {
        heading: "Ustozlar va ilk kitoblar",
        paragraphs: [
          "IX asrga kelib zohidlik ta’limotga aylandi. Bag‘dodda Junayd (vaf. 910) hushyor yo‘lni o‘rgatgan: solik Allohda fano bo‘ladi va dunyoda Unga xizmat qilish uchun qaytadi. Amudaryo bo‘yidagi Termizda Hakim Termiziy (vaf. taxm. 910) avliyolar — Alloh do‘stlari va ichki inson haqidagi ilk nazariyalardan birini yozgan. Uning qabri hozir ham daryo bo‘yida turibdi, «Qudsiya» esa Termizdagi bir ruhiy voqeani qayd etadi: unda Termiziy o‘n ikki yildan so‘ng Buxoroda bo‘ladigan uchrashuvni oldindan aytgan.",
          "Termiziy islomdagi ilk tarjimai hollardan birini ham qoldirgan — «Abu Abdullohning ishi boshlanishi». «Ishimning boshlanishi shu edi, — deb yozadi u, — Alloh, ismi muborak bo‘lsin, sakkiz yoshga yetganimdan boshlab menga shayximni yo‘liqtirdi. U meni ilm o‘rganishga undadi, o‘rgatdi va qiynalganda ham, oson paytda ham rag‘batlantirdi, toki bu menga odat bo‘lib, bolaligimda o‘yin o‘rnini egalladi.» Taxminan yigirma yetti yoshida u Makkaga yo‘l oldi: «Har kecha saharda Multazam yonida menga duo eshigi ochildi; qalbimga chin tavba va kichigu kattadan voz kechish tushdi. Haj qildim va qalbimni topib qaytdim.» Termizga qaytgach, deydi u, xilvatni sevib qoldi va shahar atrofidagi xarobalar va eski qabrlar orasida kezardi. Movarounnahrlik so‘fiy, ming yil avval, o‘z so‘zlari bilan.",
          "Keyin undan keyingi hamma uchun tasavvufni ta’riflab bergan qo‘llanmalar paydo bo‘ldi. Tuslik Abu Nasr Sarroj «Kitob ul-luma’»ni yozdi; buxorolik Abu Bakr Kalobodiy (vaf. taxm. 990) so‘fiylar sunniy musulmonlar ekanini ko‘rsatish uchun «at-Ta’arruf» — «Tanitish»ni yozdi; nishopurlik Qushayriy 1045-yilda o‘z «Risola»sini yozdi; g‘aznalik Hujviriy esa tasavvuf haqidagi forscha birinchi risola — «Kashf ul-mahjub»ni yozdi. To‘rt muallifning to‘rttasi ham Xuroson va Movarounnahrdan edi.",
        ],
      },
      {
        heading: "Ustozlardan tariqatlarga",
        paragraphs: [
          "XII asrgacha so‘fiyning ustozlari bo‘lgan, tariqati emas. Keyin ustozlar o‘z nomi, qoidasi va amaliyoti bo‘lgan barqaror silsilalarni — tariqatlarni asos sola boshladi. Marv va Buxoroda dars bergan Yusuf Hamadoniy (vaf. 1140) aynan shu burilish nuqtasida turadi. Uning shogirdlaridan Buxoro Xojagoni — keyinchalik Naqshbandiya va Turkistonning Yassaviyasi chiqdi. Biroz keyin Najmiddin Kubro Xorazmda Kubraviyani asos soldi. Kursning II qismi shu uchtasini kuzatadi.",
        ],
      },
    ],
    terms: [
      { term: "zuhd", arabic: "زهد", meaning: "zohidlik; dunyodan ko‘ngil uzish" },
      { term: "tavakkul", arabic: "توكل", meaning: "Allohga tayanish" },
      { term: "valiy, ko‘pl. avliyo", arabic: "ولي", meaning: "Alloh do‘sti; avliyo" },
      { term: "tariqat", arabic: "طريقة", meaning: "yo‘l; o‘z ustozlar silsilasiga ega so‘fiy tariqati" },
    ],
    evidence: {
      kind: "Manoqib va ilk qo‘llanmalar",
      text: "Ilk zohidlarning sanalari keyingi tazkiralardan olingan va taxminiy. Ibrohim ibn Adham va Abu Hanifa haqidagi hikoya Hujviriydan (Nikolson tarjimasi). Qo‘llanmalar mualliflari va sanalari yaxshi aniqlangan. Termizdagi ruhiy voqea «Qudsiya»ning Atlas qoralama tarjimasidan, bosma 46-bet. Termiziyning tarjimai holi — «Budvu sha’ni Abi Abdulloh» — Atlas tomonidan Usmon Yahyo nashr etgan «Xatm ul-avliyo» (Bayrut, 1965) ichidagi arabcha matndan tarjima qilingan, 1–2-bo‘limlar.",
    },
    today:
      "Ibrohim ibn Adham hikoyasi kimni va nega ulug‘lashimizni so‘raydi. Shogirdlar ko‘zida jun to‘n faqirlik edi; Abu Hanifa ko‘zida — ibodat. Shu hafta tashqi ko‘rinishiga qarab mensimaslikka moyil bo‘lgan bir kishini payqang va Abu Hanifa ko‘rgan narsani izlang.",
    checks: [
      {
        prompt: "Ilk zohidlardan qaysi biri taxtini tark etgan Balx shahzodasi sifatida eslanadi?",
        options: ["Basralik Hasan", "Ibrohim ibn Adham", "Junayd", "Shaqiq Balxiy"],
        explanation: "Balxlik Ibrohim ibn Adham, vaf. taxm. 777.",
      },
      {
        prompt: "Kalobodiy tasavvufning ilk qo‘llanmalaridan biri «at-Ta’arruf»ni qayerda yozgan?",
        options: ["Bag‘dodda", "Qohirada", "Buxoroda", "Qo‘niyada"],
        explanation: "Abu Bakr Kalobodiy X asr oxirida Buxoroda yozgan.",
      },
      {
        prompt: "«Kashf ul-mahjub» nima?",
        options: ["Yassaviyning she’rlar kitobi", "Hujviriyning tasavvuf haqidagi forscha birinchi risolasi", "Naqshbandiya virdi", "Turkiy tarix kitobi"],
        explanation: "G‘aznalik Hujviriy uni XI asrda yozgan; Nikolson 1911-yilda tarjima qilgan.",
      },
      {
        prompt: "Markaziy Osiyoda ustozlardan tariqatlarga o‘tish nuqtasida kim turadi?",
        options: ["Yusuf Hamadoniy", "Beruniy", "Basralik Robiya", "Ibn Sino"],
        explanation: "Hamadoniyning shogirdlaridan Buxoro Xojagoni va Yassaviya chiqdi.",
      },
    ],
    further: [
      { label: "Keyingisi: Ichki insonning xaritasi", to: "/academy/foundation/a-map-of-the-inner-person" },
      { label: "Ustoz: Yusuf Hamadoniy", to: "/masters/yusuf-hamadani" },
      { label: "Xronologiya", to: "/timeline" },
    ],
  },
  "foundation/a-map-of-the-inner-person": {
    title: "Ichki insonning xaritasi",
    question: "So‘fiylar nafs, qalb, ruh va sirr deganda nimani tushunadi va inson qanday o‘zgaradi?",
    passage: {
      text: [
        "Bu maqomlarning misoli bodom yoki yong‘oqdir: uning po‘chog‘i, mag‘zi va yog‘i bor. Yog‘ mag‘izda, mag‘iz esa po‘choqda yashiringan. Agar dunyoning barcha o‘tkir ko‘zlari yong‘oq po‘chog‘i va mag‘zidagi yog‘ni ko‘rish uchun yig‘ilsa ham, uni ko‘ra olmaydi. Mag‘izni ko‘rishning chorasi — po‘choqni sindirish: po‘choqni sindirmaguncha mag‘izni ko‘rmadilar, mag‘izni og‘ir yuk ostida ezmaguncha yog‘ni ko‘rmadilar.",
        "Din olamida po‘choq — tananing amallari va so‘zlari; mag‘iz — qalbning fikrlari; yog‘ esa sirrning hozirligidir, jon esa shu muborak yog‘dan nurga to‘la chiroqdir.",
      ],
      source: `${RUTBAT} 11-bob, bosma 56–57-betlar.`,
    },
    reading: [
      {
        heading: "Buyuruvchi, malomat qiluvchi va orom topgan nafs",
        paragraphs: [
          "So‘fiylarning inson xaritasi Qur’on so‘zlaridan boshlanadi. Nafs uch shaklda keladi. Yomonlikka buyuruvchi nafs (nafsi ammora, Yusuf, 53) shahvat va kibrga undaydi. Malomat qiluvchi nafs (lavvoma, Qiyomat, 2) vijdonni his qila boshlagan. Orom topgan nafs (mutmainna, Fajr, 27) uyiga chaqiriladi: «Ey orom topgan nafs, Robbingga rozi bo‘lgan va rozi bo‘linganingda qayt.» Yo‘lning ishi — birinchisidan uchinchisiga o‘tishdir.",
        ],
      },
      {
        heading: "Aylanuvchi qalb",
        paragraphs: [
          "Qalb faqat his-tuyg‘u a’zosi emas. U inson Allohni taniydigan joy. Arabcha ildizi «aylanmoq» ma’nosini beradi, hadisda esa qalb Rahmonning ikki barmog‘i orasida bo‘lib, U uni xohlaganicha aylantirishi aytiladi. Hamadoniy shunga tayanadi: qalb doim aylanadi — goh farishtalarga, goh payg‘ambarlarga, goh qiyomatga. Shuning uchun unga tayanch kerak.",
          "Qalbdan ichkarida Hamadoniy sirrni qo‘yadi: u aylanmaydi, balki Alloh uni ko‘rib turganini anglashda barqaror turadi; undan ham ichkarida jon yoki ruh — u butunlay Allohni ko‘rishga qaratilgan ko‘zdir. Tana, qalb, sirr va jon — uning po‘chog‘i, mag‘zi, yog‘i va chirog‘i. Keyingi Markaziy Osiyo ustozlari, ayniqsa Kubraviya va Naqshbandiya, buni latoif — har biri tanada o‘z joyi va o‘z nur rangiga ega nozik markazlar xaritasiga aylantirgan.",
        ],
      },
      {
        heading: "Hol va maqom",
        paragraphs: [
          "Yana ikki so‘z butun so‘fiy ruhshunosligini ko‘tarib turadi. Hol — in’om: kelib-ketadigan sog‘inch, qo‘rquv, uns yoki kenglik lahzasi. Maqom — mehnat bilan erishiladi: tavba, sabr yoki tavakkul kabi, solik sa’y bilan o‘rnashadigan sifat. Hollar kelib ketadi; maqomlar qoladi. Qushayriy va Kalobodiy qo‘llanmalari maqomlarni tavbadan boshlab tartib bilan sanab beradi.",
          "Yo‘l oxirida ustozlar fano — nafsning borliqqa da’vosi Alloh oldida yo‘qolishi — va baqo — insonning nafs bilan emas, Alloh bilan yashab dunyoga qaytishi haqida gapiradi.",
        ],
      },
      {
        heading: "Izoh: Qur’on",
        paragraphs: [
          "Yangi boshlovchilar uchun: musulmonlar uchun Qur’on — taxminan 610–632-yillar orasida Payg‘ambar Muhammadga nozil qilingan Alloh kalomi. «Fajr, 27» kabi havolalar sura va oyatni bildiradi. Deyarli har bir so‘fiy atamasi Qur’on so‘zidan o‘sib chiqqan, ustozlar esa uni sharhlashdan oldin doim oyatni keltiradi.",
        ],
      },
    ],
    terms: [
      { term: "nafs", arabic: "نفس", meaning: "nafs, men; uch darajada" },
      { term: "qalb", arabic: "قلب", meaning: "yurak; Allohni taniydigan joy; «aylanuvchi»" },
      { term: "sirr", arabic: "سر", meaning: "sir, eng ichki qatlam" },
      { term: "ruh / jon", arabic: "روح / جان", meaning: "ruh, jon" },
      { term: "hol / maqom", arabic: "حال / مقام", meaning: "o‘tkinchi in’om / qoladigan sifat" },
      { term: "fano / baqo", arabic: "فناء / بقاء", meaning: "Allohda yo‘qolish / Alloh bilan boqiy bo‘lish" },
    ],
    evidence: {
      kind: "Qur’on va so‘fiy qo‘llanmalari",
      text: "Nafsning uch darajasi so‘fiylar tizimlashtirgan Qur’on atamalari. Ikki barmoq haqidagi hadis Imom Muslimning «Sahih»ida. Hamadoniy xaritasi «Rutbat ul-hayot»ning Atlas qoralama tarjimasidan, 11-bob. Hol va maqomlar ro‘yxati Qushayriy va Kalobodiyga ergashadi.",
    },
    today:
      "Hamadoniy qalb doim aylanadi, deydi. Uch kun davomida uch belgilangan vaqtda — ertalab, tushda, kechqurun — bir nafasga to‘xtang va so‘rang: qalbim hozir qayoqqa qaragan? Tashvishgami, ishgami, biror insongami, Allohgami? Uni tuzatmang. Siz po‘choqni sindirishdan oldin uni ko‘rishni o‘rganyapsiz.",
    checks: [
      {
        prompt: "«Orom topgan nafs» qaysi?",
        options: ["nafsi ammora", "nafsi lavvoma", "nafsi mutmainna", "qalb"],
        explanation: "Fajr, 27: «Ey orom topgan nafs, Robbingga rozi bo‘lgan va rozi bo‘linganingda qayt.»",
      },
      {
        prompt: "Hamadoniyning yong‘oq misolida yog‘ nima?",
        options: ["Tananing amallari", "Qalbning fikrlari", "Sirrning hozirligi", "Dunyo"],
        explanation: "Po‘choq — tananing amallari va so‘zlari; mag‘iz — qalb fikrlari; yog‘ — sirrning hozirligi. Jon — chiroq.",
      },
      {
        prompt: "Hol va maqomning farqi nima?",
        options: ["Farqi yo‘q", "Hol — o‘tkinchi in’om; maqom — qoladigan sifat", "Maqom faqat boshlovchilar uchun", "Hol mehnat bilan erishiladi, maqom beriladi"],
        explanation: "Hollar kelib ketadi; maqomlar qoladi.",
      },
      {
        prompt: "Bu darsga ko‘ra qalbga nega tayanch kerak?",
        options: ["Chunki u hazm a’zosi", "Chunki uning ildizi «aylanmoq» va u doim aylanadi", "Chunki u hech qachon qimirlamaydi", "Chunki u faqat tanaga tegishli"],
        explanation: "Qalb — «aylanuvchi»; Hamadoniy uni olamlar orasida doim aylanib turadigan «munqalib» deydi.",
      },
    ],
    further: [
      { label: "Keyingisi: Shariat, tariqat va haqiqat", to: "/academy/foundation/law-path-and-reality" },
      { label: "Atlas kutubxonasi: Hayot martabasi", to: "/editions/rutbat-al-hayat" },
    ],
  },
  "foundation/law-path-and-reality": {
    title: "Shariat, tariqat va haqiqat",
    question: "Tasavvuf diniy qonunni aylanib o‘tish yo‘limi yoki u orqali o‘tish yo‘limi?",
    passage: {
      text: [
        "Islom, shariat hukmlariga bo‘ysunish, taqvoni lozim tutish, azimat bilan amal qilish va ruxsatlardan, kuch yetguncha, uzoq turish — bularning hammasi nur, poklik va rahmatdir hamda valoyat darajalariga yetish vositasidir. Alloh do‘stlari oliy manzil va maqomlarga aynan shu sifatlarning tarbiyasi bilan yetadi.",
        "Ulug‘lardan biri aytadi: «Men qalbimdan hech narsani ikki adolatli guvohsiz qabul qilmayman: Kitob va Sunnat.»",
      ],
      source: `${QUDSIYYA} Bosma 8 va 46-betlar. Birinchi xatboshi Bahouddin Naqshbandning so‘zlari.`,
    },
    reading: [
      {
        heading: "Uch so‘z",
        paragraphs: [
          "So‘fiylar dinni ko‘pincha uch qatlamda ta’riflaydi. Shariat — hammaga berilgan tashqi yo‘l: namoz, ro‘za, halol muomala. Tariqat — qonunni tirik qiladigan ichki tarbiya. Haqiqat — yo‘l ochadigan narsa: Allohni bevosita tajriba orqali bilish, ko‘pincha ma’rifat deb ataladi. Bu uch alohida narsa emas, balki tashqaridan ichkariga qaraladigan bitta mevadir.",
        ],
      },
      {
        heading: "Izoh: shariat va sunnat",
        paragraphs: [
          "Yangi boshlovchilar uchun: shariat ko‘pincha «islom huquqi» deb tarjima qilinadi, lekin u ibodatdan axloqqacha bo‘lgan butun ilohiy yo‘lni anglatadi; fiqh — olimlarning uning hukmlari haqidagi batafsil ilmi. Sunnat — hadislardan ma’lum bo‘lgan Payg‘ambar namunasi. Ustozlar «Kitob va Sunnat» deganda har bir ichki tajribaning o‘lchovi sifatida Qur’on va Payg‘ambar namunasini nazarda tutadi.",
        ],
      },
      {
        heading: "Hushyorlar va mastlar",
        paragraphs: [
          "Boshidanoq ikki xil tabiat bo‘lgan. Vaslat hollari g‘olib kelgan ba’zi ustozlar kufrdek eshitiladigan so‘zlar aytgan; Bistomlik Boyazid «Subhoniy — men pokman!» degani bilan eslanadi. Bular «shath» — vajdli so‘zlar deb atalgan. Boshqalar Bag‘dodlik Junayd bilan birga komil ustoz «hushyor» bo‘ladi, deb hisoblagan: u bunday hollardan o‘tib qaytadi, so‘zi va xulqi shariat doirasida qoladi.",
          "Markaziy Osiyo asosan hushyorlikni tanladi. «Qudsiya»da Naqshband valoyat vositasi oson ruxsat emas, qat’iy azimat ekanini aytadi, Porso esa Naqshband ruhiy voqealarida olgan birinchi amr sunnatga ergashish va bid’atlardan saqlanish bo‘lganini qayd etadi. G‘ijduvoniy «Vasiyatnoma»sida o‘g‘lini «johil so‘fiylar»dan uzoq turishga chaqiradi. «Qudsiya»ga ko‘ra ichki hollar «shariat tarozisida» tortilishi kerak.",
        ],
      },
      {
        heading: "Yashirin taqvo",
        paragraphs: [
          "IX asr Nishopurida Malomatiya — «malomat ahli» deb atalgan harakat yana ham uzoqqa bordi: ular ibodatlarini butunlay yashirgan, oddiy kasb qilgan va hatto hech kim maqtamasligi uchun malomatga o‘zlarini qo‘ygan. Ularning ruhi Markaziy Osiyo tasavvufiga o‘tgan. Xojagon alohida libos kiymagan, zikrini yashirin tutgan va bozorda qolgan. Hamadoniy savdogarga ehtiyojicha savdo qilishni, hunarmandga oilasi uchun ishlashni buyuradi; yo‘l oddiy hayotni aylanib emas, u orqali o‘tadi.",
        ],
      },
    ],
    terms: [
      { term: "shariat", arabic: "شريعة", meaning: "ilohiy yo‘l; qonun" },
      { term: "tariqat", arabic: "طريقة", meaning: "yo‘l; ichki tarbiya; tariqat" },
      { term: "haqiqat / ma’rifat", arabic: "حقيقة / معرفة", meaning: "haqiqat / Allohni tajriba orqali bilish" },
      { term: "azimat / ruxsat", arabic: "عزيمة / رخصة", meaning: "qat’iy yo‘l / shar’iy yengillik" },
      { term: "shath", arabic: "شطح", meaning: "vajdli so‘z" },
    ],
    evidence: {
      kind: "Asl matnlar va tarixiy tadqiqotlar",
      text: "Naqshband so‘zlari va «ikki adolatli guvoh» «Qudsiya»ning Atlas qoralama tarjimasidan, 8–9 va 46-betlar. G‘ijduvoniyning ogohlantirishi «Vasiyatnoma»dan. Malomatiya Sulamiyning ular haqidagi risolasida va Hujviriyda tasvirlangan. Malomatiyadan Xojagonga bog‘liqlik ko‘plab tarixchilarning fikri, hujjatlangan silsila emas.",
    },
    today:
      "Ustozlar har bir ichki tajribani «ikki adolatli guvoh» bilan o‘lchagan. Shu haftada boshdan kechirgan bir kuchli tuyg‘uni — ishonch, ilhom yoki g‘azabni oling va ikki oddiy savol bering: u har qanday halol o‘lchov bo‘yicha to‘g‘rimi va u meni mehribonroq qiladimi? Bu tarozining boshlovchilar uchun shakli.",
    checks: [
      {
        prompt: "Uch so‘zli tizimda haqiqat nima?",
        options: ["Qonun", "Yo‘l", "Tajriba orqali bilinadigan haqiqat", "So‘fiylar xonaqohi"],
        explanation: "Shariat — tashqi yo‘l, tariqat — yo‘l, haqiqat — u ochadigan voqelik.",
      },
      {
        prompt: "Naqshband nimani «nur, poklik va rahmat» deb atagan?",
        options: ["Vajdli so‘zlarni", "Shariat va azimatga ergashishni, ruxsatlardan uzoq turishni", "Musiqa va raqsni", "Tog‘lardagi xilvatni"],
        explanation: "«Qudsiya», 8-bet: shariatga bo‘ysunish, taqvo va azimat — «valoyat darajalariga yetish vositasi».",
      },
      {
        prompt: "Malomatiya kimlar edi?",
        options: ["Tasavvufga qarshi chiqqan Bag‘dod faqihlari", "Taqvosini yashirgan Nishopurning «malomat ahli»", "Turkiy jangchilar", "Boyazidning vajdli so‘zlari izdoshlari"],
        explanation: "Ular ibodatlarini yashirib, oddiy kasb qilgan; ruhi Markaziy Osiyo tasavvufiga o‘tgan.",
      },
      {
        prompt: "«Qudsiya»dagi «ikki adolatli guvoh» kimlar?",
        options: ["Ikki shayx", "Qalb va aql", "Kitob va Sunnat", "Ikki farishta"],
        explanation: "«Men qalbimdan hech narsani ikki adolatli guvohsiz qabul qilmayman: Kitob va Sunnat.»",
      },
    ],
    further: [
      { label: "Keyingisi: Yo‘l qanday ishlaydi", to: "/academy/foundation/how-a-path-works" },
      { label: "Atlas kutubxonasi: Muqaddas so‘zlar («Qudsiya»)", to: "/editions/qudsiyya" },
    ],
  },
  "foundation/how-a-path-works": {
    title: "Yo‘l qanday ishlaydi",
    question: "So‘fiy yo‘lida aslida nima bo‘ladi: kim kimga, qanday va qanday qoidalar bilan ta’lim beradi?",
    passage: {
      text: [
        "«Shayxlar haqqini doim ado et, chunki Payg‘ambar aytgan: Osmonning ziynati — yulduzlar, yerning ziynati — shayxlar. Shayx murid uchun otasidan yaxshiroq va otasidan mehribonroqdir, chunki u uni qurb maqomiga yetkazadi.»",
        "«Xilvatni lozim tut va halol manbadan taom ye, chunki halol luqma barcha yaxshi amallarning kalitidir. Barcha ishlarda, yaxshiyu yomon har kim bilan odobni saqla, barcha maxluqotga shafqat qil va ularning kattayu kichigiga rahm-shafqat ko‘zi bilan qara.»",
      ],
      source: `${TESTAMENT} Qisqartirilgan.`,
      note: "G‘ijduvoniyning o‘g‘liga nasihati — yo‘l qoidalarining Markaziy Osiyodagi eng qadimgi bayoni.",
    },
    reading: [
      {
        heading: "Ustoz va murid",
        paragraphs: [
          "Har bir yo‘lning markazida munosabat turadi: shayx yoki pir — keksa ustoz va murid — «iroda qiluvchi», shogird. Shayx ruhoniy emas; islomda ruhoniylik yo‘q. U yo‘lni bosib o‘tgan va solikka tajribalaridan qaysi birini saqlash, qaysi birini tashlash kerakligini ayta oladigan yo‘lboshchi. G‘ijduvoniy shayx «otasidan mehribonroq» deydi, chunki u muridni Allohga yaqinlikka yetkazadi.",
          "Bu bog‘liqlik bay’at — odatda ustozning qo‘lini tutish bilan muhrlanadi. Ba’zi tariqatlarda murid uzatishning belgisi sifatida xirqa — to‘n ham oladi.",
        ],
      },
      {
        heading: "Silsila",
        paragraphs: [
          "Har bir tariqat Payg‘ambargacha yetadigan ustozlar zanjiri — silsilani saqlaydi. Ko‘p silsilalar Ali orqali o‘tadi. Naqshbandiya silsilasi esa g‘ayrioddiy: u Abu Bakr va Salmon Forsiy orqali, so‘ngra Hamadoniy, G‘ijduvoniy va Buxoro Xojagoni orqali o‘tadi. Silsila qo‘ldan qo‘lga o‘tgan obro‘ va baraka da’vosidir. Tarixchilar ilk halqalarni tanqidiy o‘qiydi; muridlar ularni tirik silsila sifatida o‘qiydi.",
        ],
      },
      {
        heading: "Yo‘l qurollari",
        paragraphs: [
          "Kundalik vird — Qur’on, duolar va zikrdan iborat belgilangan to‘plam — kunga ramka beradi. Xilvat — zikr uchun yolg‘izlik davri; yassaviy va kubraviy ustozlar qirq kunlik chillani buyurgan. Suhbat — ustoz va birodarlar bilan hamrohlik — ko‘p tariqatlar uchun uzatishning asosiy vositasi: naqshbandiylar butun yo‘limiz suhbat, degan. Bularning hammasi ustida odob turadi: Allohga, ustozga, birodarlarga va har bir maxluqqa nisbatan to‘g‘ri xulq.",
          "Muhit — xonaqoh, ko‘pincha musofir va kambag‘allarni to‘ydiradigan oshxonasi — langari bilan. G‘ijduvoniy «Vasiyatnoma»sida esa, hayratlanarlisi, o‘g‘liga xonaqoh qurmaslikni buyuradi: ilk Xojagonda yo‘l oddiy hayot ichida yashashi kerak edi.",
        ],
      },
      {
        heading: "Izoh: halol luqma",
        paragraphs: [
          "Yangi boshlovchilar uchun: islom huquqi taom va daromadni halol va haromga ajratadi. Markaziy Osiyo ustozlari bundan ham nariga borgan: ular nohaq pulga olingan taom qalbni qoraytiradi, deb hisoblagan. Shuning uchun G‘ijduvoniy halol luqmani «barcha yaxshi amallarning kaliti» deydi, Naqshband esa nonini o‘z mehnati bilan topgan deb eslanadi.",
        ],
      },
    ],
    terms: [
      { term: "shayx / pir", arabic: "شيخ / پیر", meaning: "ustoz, keksa murshid" },
      { term: "murid", arabic: "مريد", meaning: "shogird; «iroda qiluvchi»" },
      { term: "bay’at", arabic: "بيعة", meaning: "muridlik ahdi" },
      { term: "silsila", arabic: "سلسلة", meaning: "ustozlar zanjiri" },
      { term: "vird", arabic: "ورد", meaning: "kundalik zikr to‘plami" },
      { term: "xilvat / chilla", arabic: "خلوة / چله", meaning: "yolg‘izlik / qirq kunlik xilvat" },
      { term: "suhbat", arabic: "صحبة", meaning: "hamrohlik" },
      { term: "odob", arabic: "أدب", meaning: "to‘g‘ri xulq" },
    ],
    evidence: {
      kind: "Asl matn va muassasalar tarixi",
      text: "Parcha va xonaqoh qurmaslik haqidagi maslahat G‘ijduvoniy «Vasiyatnoma»sining Atlas qoralama tarjimasidan (Tehrondagi yagona qo‘lyozma; ba’zi o‘qishlar shubhali deb belgilangan). Abu Bakr orqali naqshbandiya silsilasi — tariqatning o‘z an’anasi. Chilla va langarli xonaqoh yassaviya va kubraviya uchun yaxshi hujjatlangan.",
    },
    today:
      "G‘ijduvoniy «barcha ishlarda, yaxshiyu yomon har kim bilan odob»ni so‘raydi. Har kuni muomala qiladigan bir kishini — uyda, ishda yoki internetda — tanlang va bir hafta u bilan har bir muloqotni odob amaliga aylantiring: to‘liq e’tibor, bitta ham achchiq so‘zsiz, oxirida rahmat. Unda va sizda nima o‘zgarishini qayd eting.",
    checks: [
      {
        prompt: "Murid so‘zi nimani anglatadi?",
        options: ["Ustoz", "«Iroda qiluvchi», shogird", "Xonaqoh", "Vird"],
        explanation: "Murid — irodasini Allohga qaratgan kishi.",
      },
      {
        prompt: "Naqshbandiya silsilasi Payg‘ambarga kim orqali yetadi?",
        options: ["Ali", "Abu Bakr va Salmon Forsiy", "Basralik Robiya", "Ibrohim ibn Adham"],
        explanation: "Ko‘p tariqatlardan farqli o‘laroq, naqshbandiya silsilasi Abu Bakr orqali o‘tadi.",
      },
      {
        prompt: "G‘ijduvoniy nimani «barcha yaxshi amallarning kaliti» deydi?",
        options: ["Xilvatni", "Halol luqmani", "Musiqani", "Xonaqoh qurishni"],
        explanation: "«Halol luqma barcha yaxshi amallarning kalitidir.»",
      },
      {
        prompt: "«Vasiyatnoma» xonaqoh haqida qanday kutilmagan maslahat beradi?",
        options: ["Har shaharda qur", "Xonaqoh qurma", "Unda qirq yil yasha", "Faqat ayollar kirishi mumkin"],
        explanation: "G‘ijduvoniy o‘g‘liga xonaqoh qurmaslikni aytadi: yo‘l oddiy hayot ichida yashashi kerak edi.",
      },
    ],
    further: [
      { label: "Keyingisi: Zikr — ishning yuragi", to: "/academy/foundation/remembrance" },
      { label: "Atlas kutubxonasi: G‘ijduvoniy vasiyatnomasi", to: "/editions/ghijduvani-testament" },
      { label: "Turaniya virdi", to: "/academy/vird" },
    ],
  },
  "foundation/remembrance": {
    title: "Zikr — ishning yuragi",
    question: "Zikr nima, u insonni qanday o‘zgartiradi va nima ustoz huzurida qoladi?",
    passage: {
      text: [
        "«U o‘z riyozatini shu tartibda davom ettirganda, unda zikrning ilk hollari paydo bo‘ladi. Uning belgisi shuki, zikrdan og‘zi va tomog‘ida boshqa hech narsada topmaydigan shirinlik paydo bo‘ladi va bu unga asaldan shirinroq tuyuladi. So‘ngra u bundan o‘tadi, go‘yo butun a’zolaridan — teri, go‘sht va suyagidan — Haq taoloning zikrini eshitadi.",
        "«Bu yerda solik ustozsiz — adolatli va komil muallim, murshid pirsiz qila olmaydi: toki unga nima zohir bo‘lsa, shayxga aytsin, shayx esa qabul qilinishi kerakni qabul qilsin, tashlanishi kerakni tashlashni buyursin.»",
      ],
      source: `${TESTAMENT} Qisqartirilgan.`,
    },
    reading: [
      {
        heading: "Meni yod eting",
        paragraphs: [
          "Zikr — eslash, shuningdek tilga olish. Qur’on unga vazn beradi: «Meni yod etinglar, Men ham sizlarni yod etaman» (Baqara, 152); «Ogoh bo‘lingki, Allohning zikri bilan qalblar orom topadi» (Ra’d, 28). Bu ikkinchi oyat Hamadoniyning 1-darsdagi savoliga javob beradi: Allohda orom topgan qalb to‘la tirikdir.",
          "Amalda zikr — ilohiy ism yoki so‘zni, avvalo «La ilaha illalloh»ni yolg‘iz yoki jamoada, ovoz chiqarib yoki jim, tasbeh yoki nafas bilan sanab takrorlash. Ustozlar uni ichkariga harakat deb ta’riflaydi: tildan qalbga, qalbdan sirrga, toki G‘ijduvoniy aytganidek, butun tana zikr qilayotgandek tuyulguncha.",
        ],
      },
      {
        heading: "Jahriy va xufiya",
        paragraphs: [
          "Markaziy Osiyo bu haqda asrlar davomida bahslashgan. Yassaviy ustozlar ovozli majlislar o‘tkazgan, jumladan xirillagan nafasi uchun nomlangan «arra zikri» — zikri arra. Xojagon esa G‘ijduvoniydan boshlab atrofdagilar eshitmaydigan qalbning xufiya zikrini o‘rgatgan. Naqshband ustozlarining jahriy zikridan xufiya zikrga o‘tgani bilan eslanadi. Kursning II qismi bu bahsni kuzatadi; bu yerda ikkala tomon ham Payg‘ambar namunasiga tayanganini bilish kifoya.",
        ],
      },
      {
        heading: "Nafas va diqqat",
        paragraphs: [
          "Xojagon zikrni nafas bilan bog‘lagan. Hush dar dam — nafasda ogohlik — ularning o‘n bir tamoyilining birinchisi: hech bir nafas g‘aflatda o‘tmasligi kerak. Najmiddin Kubro nafasning o‘zi allaqachon ilohiy «U» — «Huva»ning belgisi bo‘lgan «ho» harfini aytishini, shuning uchun har bir tirik jon xohlasa-xohlamasa zikr qilishini o‘rgatgan; solikning ishi buni anglashdir. Boshqa tamoyillar ham shu diqqatni hayotga olib kiradi: nazar bar qadam — qadamga nazar; xilvat dar anjuman — xalq ichida xilvat.",
        ],
      },
      {
        heading: "Nima ustoz huzurida qoladi",
        paragraphs: [
          "G‘ijduvoniy to‘g‘ridan-to‘g‘ri aytadi: zikr meva bera boshlagach, «solik ustozsiz qila olmaydi». Nurlar, ovozlar, shirinlik, ba’zan kibr kabi tajribalar paydo bo‘ladi va boshlovchi ularni yolg‘iz baholay olmaydi. Shuning uchun Turaniya an’ana doim ochiq bergan narsani — kundalik vird va nafas asoslarini — ochiq beradi, ushlab turilgan nafasdagi sanoqli zikr, uzoq xilvatlar va latoif tarbiyasini esa tirik ustozga qoldiradi.",
        ],
      },
    ],
    terms: [
      { term: "zikr", arabic: "ذكر", meaning: "eslash; Allohni yod etish" },
      { term: "zikri xufiy / jahriy", arabic: "ذكر خفی / جهری", meaning: "yashirin / ovozli zikr" },
      { term: "hush dar dam", arabic: "هوش در دم", meaning: "nafasda ogohlik" },
      { term: "xilvat dar anjuman", arabic: "خلوت در انجمن", meaning: "xalq ichida xilvat" },
    ],
    evidence: {
      kind: "Asl matnlar",
      text: "Parcha G‘ijduvoniy «Vasiyatnoma»sining Atlas qoralama tarjimasidan. O‘n bir tamoyil va Kubroning nafas haqidagi ta’limoti «Rashahot»da berilgan (Atlas qoralama tarjimasi, «Maqola»). Yassaviya zikri arrasi XVI–XVII asr yassaviya manoqiblarida tasvirlangan.",
    },
    today:
      "Bir hafta davomida kuniga uch marta, uch daqiqadan hush dar damni mashq qiling: o‘tiring, ko‘zingizni yuming va har bir nafas chiqishi va kirishini o‘zgartirmasdan kuzating. Xohlasangiz, hech bir nafas Allohdan xoli bo‘lmasin degan sokin niyatni saqlang. Har kechqurun bir qator yozing. Bu I qismni yakunlaydi; keyingi qadamlarni «Nafas» darsi beradi.",
    checks: [
      {
        prompt: "Qaysi oyatda qalblar Allohning zikri bilan orom topishi aytilgan?",
        options: ["Baqara, 152", "Ra’d, 28", "Fajr, 27", "Fotiha, 1"],
        explanation: "Ra’d, 28: «Allohning zikri bilan qalblar orom topadi.»",
      },
      {
        prompt: "Xojagon G‘ijduvoniydan boshlab qaysi zikrni o‘rgatgan?",
        options: ["Musiqali ovozli zikrni", "Qalbning xufiya zikrini", "Hech qanday zikrni", "Faqat arra zikrini"],
        explanation: "Qalbning xufiya zikri; yassaviy ustozlar ovozli shakllarni ham qo‘llagan.",
      },
      {
        prompt: "Hush dar dam nima?",
        options: ["Xalq ichida xilvat", "Qadamga nazar", "Nafasda ogohlik", "Vatanda safar"],
        explanation: "O‘n bir tamoyilning birinchisi: hech bir nafas g‘aflatda o‘tmasligi kerak.",
      },
      {
        prompt: "G‘ijduvoniyga ko‘ra solikka qachon ustoz kerak bo‘ladi?",
        options: ["Hech qachon", "Faqat eng oxirida", "Zikr meva bera boshlab, tajribalar paydo bo‘lganda", "Faqat kasal bo‘lganda"],
        explanation: "«Bu yerda solik ustozsiz qila olmaydi… toki unga nima zohir bo‘lsa, shayxga aytsin.»",
      },
    ],
    further: [
      { label: "Nafas: nafas amaliyoti asoslari", to: "/academy/nafas" },
      { label: "Turaniya virdi", to: "/academy/vird" },
      { label: "Atlas kutubxonasi: Hayot bulog‘idan tomchilar", to: "/editions/rashahat" },
    ],
  },
};
