export const respirationDetail = {
  uz: {
    why: "Bu kitob nega to‘plamga kiritilgan",
    editorial: "Tahririy yo‘l",
    editorialTitle: "Manba nashrdan inglizcha ochiq matngacha",
    editorialIntro:
      "O‘quvchi matnni ham, tahririy yondashuvni ham tushuna olishi uchun manba matn, atamalar, inglizcha talqin va nashrga tayyor tarjima bir-biridan ajratiladi.",
    plan: [
      "Lotin va kirill yozuvidagi o‘zbekcha PDF nashrlardan matnni ajratib olish.",
      "Sayqallangan tarjimaga kirishishdan oldin har bir bobning inglizcha qisqacha mazmunini tayyorlash.",
      "O‘zbekcha atama, transliteratsiya, so‘zma-so‘z ma’no va portalda xavfsizlik talablariga mos inglizcha qo‘llanishni o‘z ichiga olgan nafas atamalari lug‘atini tuzish.",
      "Boshlang‘ich bo‘limni sinov parchasi sifatida tarjima qilish.",
      "Sahifada madaniy va ma’naviy materiallar mas’uliyat bilan taqdim etilishi uchun xavfsizlikka oid ifodalarni tekshirish.",
    ],
    modulesEyebrow: "Inglizcha modullar",
    modulesTitle: "Bu kitob saytda qanday shakl oladi",
    modulesIntro:
      "Tayyor tarjimani bitta uzun hujjat shaklida berish shart emas. U tartibli, ochiq bilim modullari to‘plamiga aylanishi mumkin.",
    modules: [
      "Kitob sharhi",
      "Nafas atamalari lug‘ati",
      "Boblar xaritasi",
      "Tanlangan inglizcha parchalar",
      "Amaliyot chegaralari",
    ],
    glossaryEyebrow: "Boshlang‘ich lug‘at atamalari",
    glossaryTitle: "Ochiq tarjimadan oldin aniqlashtiriladigan atamalar",
    glossaryIntro:
      "Inglizcha mutolaa to‘plami kengaygani sari bu atamalar nafas, tabobat, zikr va Zurmergan bo‘yicha izchil yuritiladi.",
    position: "Tahririy bosqichlar",
    source: "Manba",
  },
  ru: {
    why: "Почему эта книга входит в собрание",
    editorial: "Редакционный путь",
    editorialTitle: "От исходного издания к открытому английскому тексту",
    editorialIntro:
      "Исходный текст, терминология, английская интерпретация и готовый к публикации перевод разграничены, чтобы читатель мог понять и сам текст, и его редакционную рамку.",
    plan: [
      "Извлечь текст из узбекских PDF-изданий на латинице и кириллице.",
      "Подготовить краткое содержание каждой главы на английском, прежде чем приступать к отточенному переводу.",
      "Составить словарь дыхательной терминологии: узбекский термин, транслитерация, буквальное значение и английское употребление с учётом требований безопасности портала.",
      "Перевести начальный раздел как пилотный отрывок.",
      "Проверить формулировки о безопасности, чтобы культурный и духовный материал был представлен на странице ответственно.",
    ],
    modulesEyebrow: "Англоязычные модули",
    modulesTitle: "Какое место эта книга займёт на сайте",
    modulesIntro:
      "Готовый перевод не обязательно представлять одним длинным документом. Он может стать упорядоченным набором открытых модулей знаний.",
    modules: [
      "Обзор книги",
      "Словарь дыхательной терминологии",
      "Карта глав",
      "Избранные отрывки на английском",
      "Границы практики",
    ],
    glossaryEyebrow: "Исходные термины для словаря",
    glossaryTitle: "Термины, которые нужно уточнить до публикации перевода",
    glossaryIntro:
      "По мере расширения англоязычного собрания эти термины последовательно отслеживаются в материалах о дыхании, медицине, зикре и Зурмергане.",
    position: "Редакционные этапы",
    source: "Источник",
  },
};

export const localizedTranslationDetails = {
  "nursafardiyya-nafasiyoti": {
    uz: { plan: respirationDetail.uz.plan, modules: respirationDetail.uz.modules },
    ru: { plan: respirationDetail.ru.plan, modules: respirationDetail.ru.modules },
  },
  "nursafardiyya-sufiy-jang-sanati": {
    uz: {
      plan: [
        "Lotin va kirill yozuvidagi o‘zbekcha nashrlardan matnni ajratib olish.",
        "Ustozlar, amaliyot, xavfsizlik va harakatga oid atamalarni aniqlash.",
        "Rasmli qo‘llanma bilan umumiy Zurmergan atamalari lug‘atini tuzish.",
        "Avval kirish qismini va tarixiy kontekstga oid bayonlarni tarjima qilish.",
        "Tahririy tekshiruvdan so‘ng harakat texnikasiga oid materialni ko‘rgazmali kartochkalarga joylashtirish.",
      ],
      modules: [
        "Zurmerganga kirish",
        "Harakat atamalari lug‘ati",
        "Silsila va ustozlarga oid qaydlar",
        "Xavfsizlik chegaralari",
        "Amaliyotga oid ko‘rgazmali kartochkalar",
      ],
    },
    ru: {
      plan: [
        "Извлечь текст из узбекских изданий на латинице и кириллице.",
        "Выделить терминологию наставничества, практики, безопасности и движения.",
        "Создать общий словарь терминов Зурмергана для этой книги и иллюстрированного руководства.",
        "Сначала перевести введение и все фрагменты, задающие исторический контекст.",
        "После редакционной проверки представить материал о технике движений в виде наглядных карточек.",
      ],
      modules: [
        "Введение в Зурмерган",
        "Словарь движений",
        "Заметки о преемственности и наставниках",
        "Границы безопасности",
        "Наглядные карточки практики",
      ],
    },
  },
  "zurmergan-illustrated-introduction": {
    uz: {
      plan: [
        "Sahifalar, tasvir osti izohlari va illyustratsiyalar ro‘yxatini tuzish.",
        "To‘liq nasriy matndan oldin tasvir osti izohlari va bo‘lim sarlavhalarini tarjima qilish.",
        "Tana holatlari va harakat atamalarining tasvirli lug‘atini tuzish.",
        "Illyustratsiyalarni Zurmerganga oid asosiy kirish qo‘llanmasi bilan bog‘lash.",
        "Amaliyotga oid qaydlar tekshirilmaguncha faqat kontekst beruvchi va ta’limiy materiallarni e’lon qilish.",
      ],
      modules: [
        "Illyustratsiyalar ro‘yxati",
        "Tasvir osti izohlarining tarjimalari",
        "Tasvirli lug‘at",
        "Harakat ketma-ketligi xaritasi",
        "Amaliyot chegaralari",
      ],
    },
    ru: {
      plan: [
        "Составить перечень страниц, подписей и иллюстраций.",
        "Перевести подписи и заголовки разделов до перевода полного прозаического текста.",
        "Создать наглядный словарь положений тела и терминов движения.",
        "Связать иллюстрации с основным введением в Зурмерган.",
        "До проверки заметок о практике публиковать только контекстуальные и образовательные материалы.",
      ],
      modules: [
        "Перечень иллюстраций",
        "Переводы подписей",
        "Наглядный словарь",
        "Карта последовательности движений",
        "Границы практики",
      ],
    },
  },
};

export type LocalizedTranslationSlug = keyof typeof localizedTranslationDetails;

export function isLocalizedTranslationSlug(slug: string): slug is LocalizedTranslationSlug {
  return Object.prototype.hasOwnProperty.call(localizedTranslationDetails, slug);
}
