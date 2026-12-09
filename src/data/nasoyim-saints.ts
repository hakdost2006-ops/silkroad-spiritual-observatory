// Saints of the Nasoyim: evidence-labelled profiles of the figures in Alisher Navoi's
// Nasoyim ul-muhabbat (1495-96). Generated from the Sufipedia research records
// (entries 1-10 accepted 2026-11-01; entries 11-20 revised 2026-12-09). Edit the records, not this file.

export type EvidenceStatus =
  | "TEXTUALLY_ATTESTED"
  | "HISTORICALLY_SUPPORTED"
  | "PROBABLE"
  | "TRADITIONAL_ACCOUNT"
  | "DISPUTED"
  | "UNVERIFIED"
  | "UNKNOWN";

export type NasoyimSaint = {
  id: string;
  entry: number;
  slug: string;
  name: string;
  original: string;
  variants: string[];
  dates: { label: string; start: number; end: number; calendar: string; status: string }[];
  roles: string[];
  pages: number[];
  account: string;
  portrait: string[];
  biography: string[];
  chronology: { date: string; event: string; status: string; refs: string[] }[];
  teachings: { title: string; text: string; status: string; refs: string[] }[];
  relationships: { name: string; type: string; status: string; note: string; refs: string[] }[];
  works: { title: string; type: string; attribution: string; note: string; refs: string[] }[];
  worksNote: string;
  burial: {
    status: string;
    site: string;
    place: string;
    country: string;
    pilgrimage: string;
    notes: string[];
    alternatives: string[];
  };
  burialNote: string;
  afterlife: string[];
  claims: { id: string; statement: string; status: string; refs: string[]; limit: string }[];
  sources: {
    id: string;
    kind: string;
    author: string;
    title: string;
    locator: string;
    url: string;
  }[];
  unresolved: string[];
};

export const evidenceLabels: Record<string, string> = {
  TEXTUALLY_ATTESTED: "Attested in the texts",
  HISTORICALLY_SUPPORTED: "Historically supported",
  PROBABLE: "Probable",
  TRADITIONAL_ACCOUNT: "Traditional account",
  DISPUTED: "Disputed",
  UNVERIFIED: "Unverified",
  UNKNOWN: "Unknown",
};

export const burialLabels: Record<string, string> = {
  supported: "Burial place supported",
  attributed: "Burial place attributed",
  disputed: "Burial place disputed",
  memorial_only: "Memorial only",
  unknown: "Burial place unknown",
};

export const pilgrimageLabels: Record<string, string> = {
  ACTIVE_REGIONAL_PILGRIMAGE: "Active regional pilgrimage",
  LOCAL_DEVOTIONAL_SITE: "Local devotional site",
  HISTORIC_MAUSOLEUM_WITH_VISITATION: "Historic mausoleum, still visited",
  MEMORIAL_NOT_CONFIRMED_BURIAL: "Memorial, burial not confirmed",
  TRADITIONALLY_ATTRIBUTED_OR_DISPUTED: "Attributed or disputed site",
  BURIAL_KNOWN_NO_PILGRIMAGE_EVIDENCE: "Grave known; no evidence of pilgrimage",
  BURIAL_UNKNOWN: "No known grave",
};

export const sourceKindLabels: Record<string, string> = {
  nasoyim: "Navoi",
  classical_parallel: "Classical source",
  authored_work: "Work by the figure",
  manuscript: "Manuscript",
  modern_scholarship: "Modern scholarship",
  heritage: "Heritage record",
  custodial: "Custodian",
  reference: "Reference work",
  image: "Image",
};

export function lifeDates(s: NasoyimSaint): string {
  if (!s.dates.length) return "Dates not recorded";
  return s.dates
    .map((d) => `${d.label} ${d.start === d.end ? d.start : `${d.start}–${d.end}`} ${d.calendar}`)
    .join("; ");
}

export function getNasoyimSaint(slug: string): NasoyimSaint | undefined {
  return nasoyimSaints.find((s) => s.slug === slug);
}

export const nasoyimSaints: NasoyimSaint[] = [
  {
    id: "NM-001",
    entry: 1,
    slug: "shaykh-uways-al-qarani",
    name: "Shaykh Uways al-Qarani",
    original: "أويس القرني",
    variants: ["Uways al-Qarani", "Uways al-Karani", "Oveys-e Qarani"],
    dates: [
      {
        label: "death traditionally placed at Siffin",
        start: 657,
        end: 657,
        calendar: "CE",
        status: "TRADITIONAL_ACCOUNT",
      },
    ],
    roles: ["early ascetic", "Successor (Tabi'i)", "figure of Uwaysi reception"],
    pages: [9, 10],
    account:
      "Navoi presents Uways as the finest of the Successors, hidden in worship, sought in Yemen by Umar and Ali, entrusted with the Prophet's patched cloak, and formed through spiritual presence without outward meeting. The cloak, angels, tooth-breaking, and invisible formation are transmitted hagiographic reports, not independently demonstrated events.",
    portrait: [
      "Uways al-Qarani stands at the threshold between recoverable early Muslim memory and a vast devotional afterlife. Early biographical reports remember an austere Yemeni contemporary of the Prophet's generation; later Sufi literature makes his unseen bond with the Prophet the model for Uwaysi formation.",
      "Navoi receives that later sacred memory in concentrated form. His account is not a modern biography: it gathers praise, concealment, the patched cloak, bodily imitation, and an explanation of spiritual nurture without ordinary encounter.",
    ],
    biography: [
      "A hadith preserved in Sahih Muslim names Uways ibn Amir, associates him with the Murad tribe and Qaran, and depicts Umar asking Yemeni reinforcements about him. This supplies firmer early testimony for the pious Yemeni figure than the later cloak and tooth narratives.",
      "The date and manner of his death are not secure. A prominent later tradition places him with Ali at Siffin in 37/657, while other reports circulate; the catalogue therefore does not turn a remembered martyrdom into settled chronology.",
    ],
    chronology: [
      {
        date: "early 7th century",
        event:
          "Remembered as living in Yemen during the Prophetic generation without an outward meeting",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-001-MUSLIM", "NM-001-NASOYIM"],
      },
      {
        date: "37 AH / 657 CE",
        event: "Later tradition places his death at Siffin",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-001-EI"],
      },
    ],
    teachings: [
      {
        title: "Hidden sanctity",
        text: "The received narratives emphasize concealment from public recognition rather than institutional office.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-001-NASOYIM"],
      },
      {
        title: "Uwaysi reception",
        text: "Later Sufis used his remembered unseen formation to describe guidance attributed to a saint's spiritual presence rather than an outward teacher.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-001-EI"],
      },
    ],
    relationships: [
      {
        name: "Muhammad",
        type: "traditional association",
        status: "TRADITIONAL_ACCOUNT",
        note: "No outward meeting is claimed in the received account.",
        refs: ["NM-001-MUSLIM", "NM-001-NASOYIM"],
      },
      {
        name: "Umar ibn al-Khattab",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "Encounter appears in the hadith tradition.",
        refs: ["NM-001-MUSLIM"],
      },
      {
        name: "Ali ibn Abi Talib",
        type: "traditional association",
        status: "TRADITIONAL_ACCOUNT",
        note: "Later cloak and Siffin traditions; not formal Sufi lineage.",
        refs: ["NM-001-NASOYIM", "NM-001-EI"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "disputed",
      site: "Multiple attributed tombs",
      place: "Raqqa region; Khiva region; other memorial traditions",
      country: "Syria / Uzbekistan / disputed",
      pilgrimage: "TRADITIONALLY_ATTRIBUTED_OR_DISPUTED",
      notes: [
        "Later devotional traditions established more than one attributed tomb or memorial.",
        "Encyclopaedia of Islam notes prominent tomb traditions at Raqqa and near Khiva.",
      ],
      alternatives: ["Raqqa, Syria", "near Khiva, Uzbekistan"],
    },
    burialNote: "",
    afterlife: [
      "Uways became the emblematic source for Uwaysi affiliation, a category of remembered spiritual formation without ordinary physical discipleship.",
      "Shrine traditions in several regions show the geographic spread of devotion, but multiplicity prevents the Atlas from certifying one grave.",
    ],
    claims: [
      {
        id: "NM-001-C1",
        statement:
          "An early hadith tradition identifies Uways ibn Amir with Murad and Qaran in Yemen and reports Umar seeking him.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-001-MUSLIM"],
        limit: "Hadith testimony does not authenticate later cloak, tooth, or tomb narratives.",
      },
      {
        id: "NM-001-C2",
        statement:
          "Navoi transmits cloak, concealment, angels, tooth-breaking, and unseen formation narratives.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-001-NASOYIM"],
        limit:
          "This is evidence for Navoi's received hagiography, not independent event verification.",
      },
      {
        id: "NM-001-C3",
        statement: "Later Sufi usage made Uways a model for Uwaysi spiritual formation.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-001-EI"],
        limit: "Later reception must not be projected backward as a formal early order.",
      },
      {
        id: "NM-001-C4",
        statement:
          "Burial traditions at Raqqa and near Khiva are multiple and cannot establish a unique grave.",
        status: "DISPUTED",
        refs: ["NM-001-EI"],
        limit: "No exact coordinates are admitted.",
      },
    ],
    sources: [
      {
        id: "NM-001-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 9, 10 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-001-MUSLIM",
        kind: "classical_parallel",
        author: "Muslim ibn al-Hajjaj",
        title: "Sahih Muslim, virtues of Uways al-Qarani",
        locator: "Book 44, hadith 2542",
        url: "https://sunnah.com/muslim:2542c",
      },
      {
        id: "NM-001-EI",
        kind: "modern_scholarship",
        author: "C. E. Bosworth",
        title: "Uways al-Karani",
        locator: "p. 958",
        url: "https://isamveri.org/pdfdkm/21/DKM210249.pdf",
      },
    ],
    unresolved: [
      "Immediate source of Navoi's entry beyond its Attar referral",
      "Original Arabic of the opening sayings",
      "Death report and unique burial location",
      "Meaning of unresolved q. r. abbreviation",
    ],
  },
  {
    id: "NM-002",
    entry: 2,
    slug: "habib-al-ajami",
    name: "Habib al-Ajami",
    original: "حبيب العجمي",
    variants: ["Habib al-Ajami", "Habib al-Farsi", "Habib ibn Muhammad al-Basri"],
    dates: [
      {
        label: "reported death",
        start: 737,
        end: 737,
        calendar: "CE",
        status: "PROBABLE",
      },
    ],
    roles: ["Basran ascetic", "hadith transmitter", "figure in later Sufi chains"],
    pages: [10],
    account:
      "Navoi remembers Habib as a wealthy moneylender who repented after refusing a beggar and seeing the meal turn to blood, restored property, studied with Hasan al-Basri, and became a renowned practitioner despite imperfect Arabic recitation. A posthumous dream magnifies the blessing of his glance.",
    portrait: [
      "Habib al-Ajami is remembered as a Persian-speaking ascetic of Basra whose moral reversal became more famous than the sparse outline of his historical life. Biographical tradition places him among transmitters associated with Hasan al-Basri and Ibn Sirin.",
      "Navoi's portrait makes repentance visible through restitution, study, night worship, and two marvels. These episodes belong to sacred memory; they are not evidence that food physically changed or that a glance altered a dead man's fate.",
    ],
    biography: [
      "Hadith biographical data identifies Habib ibn Muhammad, Abu Muhammad al-Basri, and records transmission from Hasan al-Basri and Ibn Sirin. This supports a historical Basran ascetic-transmitter beneath the later wonder stories.",
      "The familiar conversion narrative is preserved by Attar and Hujwiri in differing elaborations. It is best read as a hagiographic account of repentance from usury, not as a documentary chronology.",
    ],
    chronology: [
      {
        date: "late 1st / early 2nd century AH",
        event: "Associated with the Basran circle of Hasan al-Basri",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-002-RIJAAL"],
      },
    ],
    teachings: [
      {
        title: "Repentance joined to restitution",
        text: "Navoi's narrative does not end with remorse: Habib relinquishes claims and devotes himself to learning and practice.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-002-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Hasan al-Basri",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Early transmitter association and later discipleship memory converge.",
        refs: ["NM-002-RIJAAL", "NM-002-ATTAR"],
      },
      {
        name: "Dawud al-Ta'i",
        type: "later order reception",
        status: "TRADITIONAL_ACCOUNT",
        note: "Later silsila placement is not proof of an institutional order in Habib's lifetime.",
        refs: ["NM-002-ATTAR"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Later Sufi lineages place Habib between Hasan al-Basri and Dawud al-Ta'i, a retrospective chain memory that must remain distinct from demonstrable institutional descent.",
      "His Persian speech and imperfect Arabic became part of a devotional theme in which sincerity outranks eloquence.",
    ],
    claims: [
      {
        id: "NM-002-C1",
        statement:
          "Habib ibn Muhammad al-Ajami was remembered as a Basran transmitter associated with Hasan al-Basri.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-002-RIJAAL"],
        limit: "The reference record does not establish all later hagiographic episodes.",
      },
      {
        id: "NM-002-C2",
        statement:
          "Navoi presents repentance from usury through refusal of a beggar, transformed food, restitution, and discipleship.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-002-NASOYIM"],
        limit: "The transformation is a transmitted marvel.",
      },
      {
        id: "NM-002-C3",
        statement: "Later sources place Habib in retrospective Sufi transmission chains.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-002-ATTAR"],
        limit: "No formal order is projected into the early Basran setting.",
      },
      {
        id: "NM-002-C4",
        statement: "A responsible burial location cannot presently be established.",
        status: "UNKNOWN",
        refs: [],
        limit:
          "Modern mosque attributions require separate custodial and classical burial evidence.",
      },
    ],
    sources: [
      {
        id: "NM-002-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 10 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-002-RIJAAL",
        kind: "reference",
        author: "Hadith narrator compilers",
        title: "Habib ibn Muhammad al-Ajmi narrator record",
        locator: "Narrator 14422",
        url: "https://sunnah.com/narrator/14422",
      },
      {
        id: "NM-002-ATTAR",
        kind: "classical_parallel",
        author: "Farid al-Din Attar; A. J. Arberry translation",
        title: "Tadhkirat al-awliya / Muslim Saints and Mystics",
        locator: "Habib al-Ajami chapter",
        url: "https://sufism.ir/library-files/attar/en/mussm.pdf",
      },
    ],
    unresolved: [
      "Death date and place",
      "Burial location",
      "Historical basis of the name explanation",
      "Immediate source of Navoi's account",
    ],
  },
  {
    id: "NM-003",
    entry: 3,
    slug: "abu-hazim-al-makki",
    name: "Abu Hazim al-Makki",
    original: "أبو حازم المكي",
    variants: ["Abu Hazim al-Makki", "Abu Hazim al-A'raj", "Salama ibn Dinar al-Madani"],
    dates: [
      {
        label: "death of Salama ibn Dinar",
        start: 754,
        end: 758,
        calendar: "CE",
        status: "PROBABLE",
      },
    ],
    roles: ["ascetic", "preacher", "identity under review"],
    pages: [10],
    account:
      "Navoi calls Abu Hazim al-Makki a long-lived associate of Hasan al-Basri and other shaykhs. He answers Hisham ibn Abd al-Malik that salvation requires taking only lawfully and placing things where right, a standard only one who fears Hell, seeks Paradise, and aims at God's pleasure can bear.",
    portrait: [
      "This dossier begins with a warning rather than a smooth identity. Navoi names Abu Hazim al-Makki, following the Attar tradition, but the ruler-counsel attached to him is also transmitted of Abu Hazim Salama ibn Dinar al-A'raj, the Medinan ascetic.",
      "The safest profile therefore preserves Navoi's title while refusing to merge two biographical identities. The page presents an identity problem in the transmission of sacred memory, not a solved life.",
    ],
    biography: [
      "Attar's chapter heading explicitly gives Abu Hazim al-Makki and transmits the Hisham exchange. Arabic biographical material for Salama ibn Dinar al-A'raj, however, also gives a closely matching exchange with Hisham and locates that ascetic in Medina.",
      "Because the epithet, teacher claim, ruler, and Medinan biography do not settle into one secure identity, dates and geography remain disputed. No burial or formal teacher chain is asserted.",
    ],
    chronology: [
      {
        date: "Umayyad period",
        event: "Counsel to Hisham ibn Abd al-Malik appears in the received tradition",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-003-ATTAR", "NM-003-DIMASHQ"],
      },
    ],
    teachings: [
      {
        title: "Lawful acquisition and rightful expenditure",
        text: "The maxim binds ethical means to ethical destination and frames power as answerable to the afterlife.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-003-NASOYIM", "NM-003-DIMASHQ"],
      },
    ],
    relationships: [
      {
        name: "Hasan al-Basri",
        type: "disputed relation",
        status: "DISPUTED",
        note: "Claim belongs to Navoi/Attar's al-Makki profile and should not be assigned automatically to Salama ibn Dinar.",
        refs: ["NM-003-NASOYIM"],
      },
      {
        name: "Hisham ibn Abd al-Malik",
        type: "traditional association",
        status: "TEXTUALLY_ATTESTED",
        note: "The exchange is textually transmitted, but profile identity remains disputed.",
        refs: ["NM-003-ATTAR", "NM-003-DIMASHQ"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "The transmission appears to have fused or relabeled ascetic material, illustrating how exemplary sayings could migrate between named profiles.",
      "The Atlas retains Abu Hazim al-Makki as Navoi's entry title while indexing Salama ibn Dinar only as a probable identity control.",
    ],
    claims: [
      {
        id: "NM-003-C1",
        statement: "Navoi and the inspected Attar translation title the figure Abu Hazim al-Makki.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-003-NASOYIM", "NM-003-ATTAR"],
        limit: "A transmitted heading is not enough to settle historical identity.",
      },
      {
        id: "NM-003-C2",
        statement:
          "The closely matching Hisham counsel is also transmitted of Salama ibn Dinar al-A'raj of Medina.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-003-DIMASHQ"],
        limit: "Textual overlap indicates probable conflation but does not prove its exact stage.",
      },
      {
        id: "NM-003-C3",
        statement:
          "The catalogue should not merge al-Makki and Salama ibn Dinar without stronger source criticism.",
        status: "PROBABLE",
        refs: ["NM-003-ATTAR", "NM-003-DIMASHQ"],
        limit: "Identity remains deliberately unresolved.",
      },
      {
        id: "NM-003-C4",
        statement: "No responsible burial claim can be made while identity is unresolved.",
        status: "UNKNOWN",
        refs: [],
        limit: "No coordinates or shrine attribution admitted.",
      },
    ],
    sources: [
      {
        id: "NM-003-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 10 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-003-ATTAR",
        kind: "classical_parallel",
        author: "Farid al-Din Attar; Arabic translation by Manal al-Yumna",
        title: "Tadhkirat al-awliya, Abu Hazim al-Makki",
        locator: "p. 253",
        url: "https://ablibrary.net/book_content/b/1173/253?lang=ar",
      },
      {
        id: "NM-003-DIMASHQ",
        kind: "classical_parallel",
        author: "Ibn Manzur, abridging Ibn Asakir",
        title: "Mukhtasar Tarikh Dimashq, Salama ibn Dinar",
        locator: "vol. 10, p. 65 reference view",
        url: "https://ketabonline.com/ar/books/3923/read?index=17691922%2F2695363&page=3380&part=10",
      },
    ],
    unresolved: [
      "Probable identity conflation between Abu Hazim al-Makki and Salama ibn Dinar al-A'raj",
      "Hasan al-Basri relation",
      "Dates and burial",
      "Working verb reading in the maxim",
    ],
  },
  {
    id: "NM-004",
    entry: 4,
    slug: "ataba-ibn-ghulam",
    name: "Ataba ibn Ghulam",
    original: "عتبة الغلام",
    variants: ["Utba al-Ghulam", "Ataba ibn Ghulam", "Utba ibn Aban ibn Sam'a"],
    dates: [],
    roles: ["Basran ascetic", "devotional exemplar"],
    pages: [10],
    account:
      "Navoi depicts Ataba as an ascetic who disciplined the lower self and as a disciple of Hasan al-Basri. A woman, told that he loved her eyes, sends them to him; the shock brings repentance and entrance upon the path.",
    portrait: [
      "Utba al-Ghulam survives more clearly as an ascetic type than as a securely dated biography. Ibn Hibban names Utba ibn Aban ibn Sam'a among the worshippers and ascetics of Basra who sat with Hasan al-Basri, while noting the absence of sound musnad hadith from him.",
      "Navoi preserves a far more dramatic conversion story. Its violent imagery belongs to exemplary hagiography and must not be recast as either verified event or spiritual instruction.",
    ],
    biography: [
      "The inspected Arabic biographical notice identifies Utba ibn Aban ibn Sam'a as a Basran worshipper and ascetic associated with Hasan al-Basri. It also states that Basrans transmitted stories about him but that he had no sound musnad hadith.",
      "The eye narrative is therefore treated as later sacred memory around a minimally recoverable Basran ascetic, not as a basis for reconstructing dates, family, or travels.",
    ],
    chronology: [
      {
        date: "early Islamic Basra",
        event: "Remembered among ascetics associated with Hasan al-Basri",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-004-IBNHIBBAN"],
      },
    ],
    teachings: [
      {
        title: "Repentance through rupture",
        text: "The hagiographic episode turns attachment to physical beauty into a sudden ethical and spiritual break.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-004-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Hasan al-Basri",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Association is supported; the exact form of discipleship remains less precise.",
        refs: ["NM-004-IBNHIBBAN", "NM-004-NASOYIM"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Later hagiography remembers Utba through severe asceticism and conversion narratives rather than authored works or an institutional legacy.",
    ],
    claims: [
      {
        id: "NM-004-C1",
        statement:
          "Ibn Hibban identifies Utba ibn Aban ibn Sam'a as a Basran worshipper and ascetic associated with Hasan al-Basri.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-004-IBNHIBBAN"],
        limit: "The notice is brief and does not supply dates or burial.",
      },
      {
        id: "NM-004-C2",
        statement: "Navoi transmits the eye narrative as the cause of repentance.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-004-NASOYIM"],
        limit: "The episode is hagiographic and involves bodily harm; it is not instruction.",
      },
      {
        id: "NM-004-C3",
        statement: "No sound musnad hadith was attributed to Utba in Ibn Hibban's notice.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-004-IBNHIBBAN"],
        limit: "This does not erase the later ascetic-story tradition.",
      },
      {
        id: "NM-004-C4",
        statement: "His burial is not responsibly identifiable from inspected evidence.",
        status: "UNKNOWN",
        refs: [],
        limit: "No site or coordinate admitted.",
      },
    ],
    sources: [
      {
        id: "NM-004-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 10 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-004-IBNHIBBAN",
        kind: "classical_parallel",
        author: "Ibn Hibban",
        title: "al-Thiqat, entry on Utba al-Ghulam",
        locator: "vol. 7, entry Utba ibn Aban ibn Sam'a",
        url: "https://www.islamweb.net/ar/library/content/1079/10227/index.php",
      },
    ],
    unresolved: [
      "Name normalization Ataba/Utba",
      "Dates",
      "Immediate source and development of the eye story",
      "Burial",
    ],
  },
  {
    id: "NM-005",
    entry: 5,
    slug: "malik-dinar",
    name: "Malik Dinar",
    original: "مالك بن دينار",
    variants: ["Malik ibn Dinar", "Malik b. Dinar al-Basri", "Abu Yahya Malik ibn Dinar"],
    dates: [
      {
        label: "death before 131 AH",
        start: 748,
        end: 748,
        calendar: "CE terminus",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: ["Basran ascetic", "Qur'an copyist", "hadith transmitter"],
    pages: [10, 11],
    account:
      "Navoi calls Malik a great early saint, son of an enslaved man yet free of both worlds. A fish supplies a dinar for ship fare; Malik quotes Qur'an 2:152 and 40:60; posthumous dreams emphasize hope in God and his single shirt.",
    portrait: [
      "Malik ibn Dinar belongs to the first generations of Basran asceticism, remembered for Qur'an copying, renunciant sayings, and a life close enough to early hadith culture to leave a historical trace.",
      "Navoi's entry is shaped differently: it frames his very name through a fish miracle, then joins Qur'anic remembrance, hope in God, and dream comparison with Muhammad ibn Wasi. History and devotional memory overlap but do not become identical.",
    ],
    biography: [
      "Modern Turkish scholarship drawing on early biographical sources identifies Abu Yahya Malik ibn Dinar al-Basri as an early ascetic born in Basra, associated with manuscript copying and traditionally said to have traveled as far as Khurasan and India.",
      "Most sources place his death in Basra before 131/748, while alternative Khurasan and South Asian memories circulate. The catalogue separates the broad Basran death tradition from later shrine claims.",
    ],
    chronology: [
      {
        date: "1st-2nd century AH",
        event: "Life and teaching centered in Basra",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-005-TDV"],
      },
      {
        date: "before 131 AH / 748 CE",
        event: "Death, placed by most sources in Basra",
        status: "PROBABLE",
        refs: ["NM-005-TDV"],
      },
    ],
    teachings: [
      {
        title: "Remembrance and response",
        text: "Navoi attributes to Malik a pairing of Qur'an 2:152 and 40:60: divine remembrance and response to prayer.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-005-NASOYIM"],
      },
      {
        title: "Hope in God",
        text: "A posthumous dream in the received account makes good opinion of God the ground of forgiveness.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-005-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Hasan al-Basri",
        type: "teacher",
        status: "TRADITIONAL_ACCOUNT",
        note: "Association is widely transmitted; exact study relationship requires closer early-source control.",
        refs: ["NM-005-NASOYIM", "NM-005-TDV"],
      },
      {
        name: "Muhammad ibn Wasi",
        type: "contemporary",
        status: "TRADITIONAL_ACCOUNT",
        note: "Appears in a posthumous dream comparison.",
        refs: ["NM-005-NASOYIM"],
      },
    ],
    works: [
      {
        title: "Qur'an codices copied by Malik ibn Dinar",
        type: "manuscript copying",
        attribution: "probable",
        note: "",
        refs: ["NM-005-TDV"],
      },
    ],
    worksNote: "",
    burial: {
      status: "attributed",
      site: "Basra burial tradition; later alternative sites",
      place: "Basra, Iraq; alternative South Asian attribution",
      country: "Iraq / India",
      pilgrimage: "TRADITIONALLY_ATTRIBUTED_OR_DISPUTED",
      notes: [
        "Most biographical sources place death in Basra; later South Asian traditions associate him with Kerala.",
      ],
      alternatives: ["Kasaragod/Thalangara, Kerala, India"],
    },
    burialNote: "",
    afterlife: [
      "Malik became a major exemplar of Basran renunciation in Sufi literature.",
      "South Asian traditions attach his name to the early Islamization of the Malabar coast, but those memories require separate historical and custodial review before being joined to his burial record.",
    ],
    claims: [
      {
        id: "NM-005-C1",
        statement:
          "Malik ibn Dinar was an early Basran ascetic and Qur'an copyist who died before 131 AH.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-005-TDV"],
        limit: "Exact year and full travel itinerary remain less secure.",
      },
      {
        id: "NM-005-C2",
        statement: "Navoi transmits the fish-dinar etymology, Qur'anic sayings, and two dreams.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-005-NASOYIM"],
        limit: "Miracle and dreams are traditional accounts.",
      },
      {
        id: "NM-005-C3",
        statement:
          "Most sources place his death in Basra, while alternative Khurasan and South Asian memories exist.",
        status: "PROBABLE",
        refs: ["NM-005-TDV"],
        limit: "No exact grave coordinates or public access claim admitted.",
      },
      {
        id: "NM-005-C4",
        statement: "The Qur'anic citations in Navoi correspond to 2:152 and 40:60.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-005-NASOYIM"],
        limit: "The recovered Arabic is a scripture control, not the missing Navoi appendix.",
      },
    ],
    sources: [
      {
        id: "NM-005-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 10, 11 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-005-TDV",
        kind: "modern_scholarship",
        author: "Mehmet Demirci",
        title: "Malik b. Dinar",
        locator: "online article",
        url: "https://islamansiklopedisi.org.tr/malik-b-dinar",
      },
    ],
    unresolved: [
      "Exact death year",
      "Extent of travel to India",
      "Historical relation between the Basran figure and Kerala traditions",
      "Unique burial site",
    ],
  },
  {
    id: "NM-006",
    entry: 6,
    slug: "muhammad-ibn-wasi",
    name: "Muhammad ibn Wasi",
    original: "محمد بن واسع",
    variants: ["Muhammad ibn Wasi", "Muhammad ibn Wasi al-Azdi", "Abu Bakr al-Basri"],
    dates: [
      {
        label: "reported death range",
        start: 738,
        end: 751,
        calendar: "CE",
        status: "DISPUTED",
      },
    ],
    roles: ["Basran ascetic", "hadith transmitter", "campaign participant in Khurasan reports"],
    pages: [11],
    account:
      "Navoi says Muhammad ibn Wasi served many Successors and shaykhs, including Hasan al-Basri. He praises contentment while hungry and counsels freedom from coveting what others possess as true sovereignty.",
    portrait: [
      "Muhammad ibn Wasi is remembered as a Basran transmitter and ascetic whose authority rested less on institution than on gravity of presence, prayer, and freedom from worldly dependence.",
      "Navoi condenses that memory into two sayings: hunger borne with contentment and a counsel that calls non-covetous independence a form of kingship in both worlds. These remain premodern ascetic teachings, not dietary or financial prescriptions.",
    ],
    biography: [
      "Arabic reference material identifies Muhammad ibn Wasi ibn Jabir al-Azdi, Abu Bakr, as a Basran known for asceticism, worship, and hadith transmission. Reports also place him with Qutayba ibn Muslim's forces in Khurasan.",
      "Death dates vary in the inspected secondary transmission, including 120 and 133 AH. The profile therefore keeps a range rather than choosing a single year.",
    ],
    chronology: [
      {
        date: "early 2nd century AH",
        event: "Known in Basra as an ascetic and transmitter",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-006-AWQAF"],
      },
      {
        date: "Khurasan campaigns",
        event: "Remembered in reports connected with Qutayba ibn Muslim",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-006-AWQAF"],
      },
    ],
    teachings: [
      {
        title: "Contentment under want",
        text: "Navoi attributes blessedness to hunger joined with contentment in God, not hunger as an end in itself.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-006-NASOYIM"],
      },
      {
        title: "Freedom from covetous dependence",
        text: "His counsel names needlessness toward people's possessions as sovereignty.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-006-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Hasan al-Basri",
        type: "traditional association",
        status: "TEXTUALLY_ATTESTED",
        note: "Navoi names companionship; exact teacher relation remains under review.",
        refs: ["NM-006-NASOYIM"],
      },
      {
        name: "Qutayba ibn Muslim",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "Campaign-context report, not Sufi transmission.",
        refs: ["NM-006-AWQAF"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Later ascetic literature made Muhammad ibn Wasi an emblem of quiet prayer and detachment.",
      "Navoi's paired profile with Malik Dinar preserves a comparative devotional memory, not a rank table that can be historically measured.",
    ],
    claims: [
      {
        id: "NM-006-C1",
        statement: "Muhammad ibn Wasi was remembered as a Basran ascetic and hadith transmitter.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-006-AWQAF"],
        limit: "The government reference synthesizes earlier biographical literature.",
      },
      {
        id: "NM-006-C2",
        statement:
          "Navoi transmits sayings on contented hunger and freedom from covetous dependence.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-006-NASOYIM"],
        limit: "Not modern health or financial advice.",
      },
      {
        id: "NM-006-C3",
        statement: "Reports connect him with Qutayba ibn Muslim in Khurasan.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-006-AWQAF"],
        limit: "The exact itinerary and chronology need early-source collation.",
      },
      {
        id: "NM-006-C4",
        statement: "The exact death year and burial remain unresolved.",
        status: "DISPUTED",
        refs: ["NM-006-AWQAF"],
        limit: "No burial location admitted.",
      },
    ],
    sources: [
      {
        id: "NM-006-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 11 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-006-AWQAF",
        kind: "reference",
        author: "Kuwait Ministry of Awqaf and Islamic Affairs",
        title: "Images from the lives of the predecessors in their attachment to mosques",
        locator: "biographical note on Muhammad ibn Wasi",
        url: "https://content.awqaf.gov.kw/esdaratt/2022/12/05171d1ca9ce4936882bc2e3109325e6.pdf",
      },
    ],
    unresolved: [
      "Death year variants",
      "Exact relation to Hasan al-Basri",
      "Burial",
      "Unresolved q. r. abbreviation",
    ],
  },
  {
    id: "NM-007",
    entry: 7,
    slug: "abd-allah-ibn-al-mubarak",
    name: "Abd Allah ibn al-Mubarak",
    original: "عبد الله بن المبارك",
    variants: ["Abd Allah ibn al-Mubarak", "Abdullah b. Mubarak", "Abu Abd al-Rahman al-Marwazi"],
    dates: [
      {
        label: "life",
        start: 736,
        end: 797,
        calendar: "CE",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: ["hadith scholar", "jurist", "ascetic", "author", "traveler"],
    pages: [11, 12],
    account:
      "Navoi remembers Ibn al-Mubarak as learned in law and renunciation, converted by a lover's Qur'anic reply from a wall, trusting God as protector of the righteous, and carried toward burial while Qur'an 37:61 was recited.",
    portrait: [
      "Abd Allah ibn al-Mubarak is the most historically legible figure among these opening profiles: a scholar from Merv, traveler, hadith collector, jurist, patron, and ascetic whose memory crossed the learned and devotional worlds.",
      "Navoi selects not the archive of scholarship but a conversion legend, a sentence of trust, a deathbed journey, and a reference to Attar. The contrast is instructive: hagiography illuminates remembered character while modern history reconstructs a much wider career.",
    ],
    biography: [
      "Born in Merv in 118/736 to a Turk father and Khwarazmian mother, Ibn al-Mubarak traveled widely for hadith and learning, supported scholars and pilgrims, and participated in frontier warfare according to his biographers.",
      "He died at Hit on the Euphrates in Ramadan 181/797 and was buried there. His learned corpus and the extensive transmission of his teachings distinguish him from figures known mainly through later saintly narrative.",
    ],
    chronology: [
      {
        date: "118 AH / 736 CE",
        event: "Born in Merv",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-IRANICA", "NM-007-TDV"],
      },
      {
        date: "181 AH / 797 CE",
        event: "Died and was buried at Hit",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-TDV"],
      },
    ],
    teachings: [
      {
        title: "Learning as disciplined transmission",
        text: "Modern scholarship emphasizes his hadith collecting, selectivity, and patronage of learning.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-IRANICA", "NM-007-TDV"],
      },
      {
        title: "Trust in divine protection",
        text: "Navoi frames his response with the close of Qur'an 7:196.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-007-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Sufyan al-Thawri",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Hadith transmission relation.",
        refs: ["NM-007-TDV"],
      },
      {
        name: "Malik ibn Anas",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Hadith study relation.",
        refs: ["NM-007-TDV"],
      },
      {
        name: "Farid al-Din Attar",
        type: "textual transmitter",
        status: "TEXTUALLY_ATTESTED",
        note: "Navoi directs readers to Attar for a fuller hagiographic account.",
        refs: ["NM-007-NASOYIM"],
      },
    ],
    works: [
      {
        title: "Kitab al-Zuhd wa-l-Raqa'iq",
        type: "hadith and ascetic compilation",
        attribution: "authenticated",
        note: "Multiple printed editions and hadith transmission",
        refs: ["NM-007-TDV"],
      },
      {
        title: "Kitab al-Jihad",
        type: "hadith compilation",
        attribution: "authenticated",
        note: "Printed editions",
        refs: ["NM-007-TDV"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Burial at Hit",
      place: "Hit, Anbar Governorate",
      country: "Iraq",
      pilgrimage: "BURIAL_KNOWN_NO_PILGRIMAGE_EVIDENCE",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Ibn al-Mubarak remained authoritative in hadith, law, ascetic literature, and ethical memory.",
      "Sufi literature amplified conversion and deathbed scenes, while scholarly transmission preserved works and teacher networks.",
    ],
    claims: [
      {
        id: "NM-007-C1",
        statement: "Ibn al-Mubarak lived 118-181 AH / 736-797 CE and was born in Merv.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-IRANICA", "NM-007-TDV"],
        limit: "Minor details in early-life narratives still vary.",
      },
      {
        id: "NM-007-C2",
        statement: "He was a major hadith scholar, traveler, jurist, patron, and ascetic author.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-IRANICA", "NM-007-TDV"],
        limit: "Later miraculous conversion scenes are separate.",
      },
      {
        id: "NM-007-C3",
        statement:
          "Navoi transmits conversion and deathbed narratives framed by Qur'an 7:196 and 37:61.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-007-NASOYIM"],
        limit: "These are Navoi's received hagiographic accounts.",
      },
      {
        id: "NM-007-C4",
        statement: "He died and was buried at Hit on the Euphrates.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-007-TDV"],
        limit: "Current access and pilgrimage practice were not verified.",
      },
    ],
    sources: [
      {
        id: "NM-007-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 11, 12 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-007-IRANICA",
        kind: "modern_scholarship",
        author: "Paul Nwyia",
        title: "Abdallah b. Mobarak",
        locator: "vol. I, fasc. 2, pp. 184-185",
        url: "https://www.iranicaonline.org/articles/abdallah-b-mobarak-736-97-traditionist/",
      },
      {
        id: "NM-007-TDV",
        kind: "modern_scholarship",
        author: "Rasit Kucuk",
        title: "Abdullah b. Mubarek",
        locator: "online article",
        url: "https://islamansiklopedisi.org.tr/abdullah-b-mubarek",
      },
    ],
    unresolved: [
      "Current monument and custodial status at Hit",
      "Source history of Navoi's conversion narrative",
      "Full work-attribution audit",
    ],
  },
  {
    id: "NM-008",
    entry: 8,
    slug: "abu-hashim-al-sufi",
    name: "Abu Hashim al-Sufi",
    original: "أبو هاشم الصوفي الكوفي",
    variants: ["Abu Hashim al-Sufi", "Abu Hashim al-Kufi"],
    dates: [
      {
        label: "contemporary of Sufyan al-Thawri",
        start: 750,
        end: 780,
        calendar: "CE approximate",
        status: "PROBABLE",
      },
    ],
    roles: [
      "early ascetic",
      "early bearer of the Sufi epithet",
      "figure in khanaqah origin memory",
    ],
    pages: [12],
    account:
      "Navoi calls Abu Hashim the first to be called Sufi and links him to the first Sufi lodge at Ramla, built after a Christian ruler saw two Sufis meet and share. He transmits sayings against pride and useless knowledge and a deathbed exchange on devotion.",
    portrait: [
      "Abu Hashim al-Sufi appears where the vocabulary and institutions of Sufism begin to enter historical view. Later sources call him the first person known by the epithet Sufi and place him at a lodge in Ramla, but modern scholarship treats both origin claims cautiously.",
      "Navoi, following Jami, preserves precisely this threshold memory: pride is harder to uproot than mountains, useful knowledge matters more than accumulation, and a Christian patron recognizes the need for a dwelling where companions may gather.",
    ],
    biography: [
      "The historical Abu Hashim is remembered as a Kufan contemporary of Sufyan al-Thawri. Jami and Ansari transmit the Ramla lodge narrative and the claim that the Sufi epithet first attached to him.",
      "Encyclopaedia Iranica notes that an 8th-century Sufi colony at Ramla is not certain and that the story's institutional vocabulary may reflect later memory. The dossier therefore admits the narrative but not a secure foundation date.",
    ],
    chronology: [
      {
        date: "2nd century AH",
        event: "Remembered as a Kufan contemporary of Sufyan al-Thawri",
        status: "PROBABLE",
        refs: ["NM-008-IRANICA"],
      },
      {
        date: "later institutional memory",
        event: "Associated with a first Sufi lodge at Ramla",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-008-JAMI", "NM-008-IRANICA"],
      },
    ],
    teachings: [
      {
        title: "Pride as the harder mountain",
        text: "Jami and Navoi transmit the aphorism that removing pride from hearts is harder than uprooting mountains with needles.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-008-JAMI", "NM-008-NASOYIM"],
      },
      {
        title: "Beneficial knowledge",
        text: "The received prayer seeks refuge from knowledge that does not benefit.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-008-JAMI", "NM-008-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Sufyan al-Thawri",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "Sufyan is reported to praise Abu Hashim's insight into ostentation.",
        refs: ["NM-008-JAMI", "NM-008-IRANICA"],
      },
      {
        name: "Unnamed Christian ruler at Ramla",
        type: "traditional association",
        status: "TRADITIONAL_ACCOUNT",
        note: "Patron in the lodge foundation story; not independently identified.",
        refs: ["NM-008-JAMI"],
      },
    ],
    works: [],
    worksNote: "",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Abu Hashim became a retrospective marker for the emergence of the name Sufi.",
      "The Ramla story became part of Sufi institutional memory even though the earliest securely documented lodge history remains later and more complex.",
    ],
    claims: [
      {
        id: "NM-008-C1",
        statement:
          "Jami and Navoi transmit Abu Hashim as the first person called Sufi and associate him with a Ramla lodge.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-008-JAMI", "NM-008-NASOYIM"],
        limit: "Textual attestation does not make either origin claim certain history.",
      },
      {
        id: "NM-008-C2",
        statement: "Modern scholarship regards an 8th-century Sufi colony at Ramla as uncertain.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-008-IRANICA"],
        limit: "The later story remains important evidence of institutional memory.",
      },
      {
        id: "NM-008-C3",
        statement: "Abu Hashim was remembered as a Kufan contemporary of Sufyan al-Thawri.",
        status: "PROBABLE",
        refs: ["NM-008-JAMI", "NM-008-IRANICA"],
        limit: "Detailed chronology is lacking.",
      },
      {
        id: "NM-008-C4",
        statement: "No responsible burial location can presently be stated.",
        status: "UNKNOWN",
        refs: [],
        limit: "No site or coordinates admitted.",
      },
    ],
    sources: [
      {
        id: "NM-008-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 12 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-008-JAMI",
        kind: "classical_parallel",
        author: "Abd al-Rahman Jami",
        title: "Nafahat al-uns",
        locator: "PDF pp. 33-34",
        url: "https://sufism.ir/library-files/jami/fa/nafahat-jami.pdf",
      },
      {
        id: "NM-008-IRANICA",
        kind: "modern_scholarship",
        author: "Leonard Lewisohn",
        title: "Khanaqah",
        locator: "online article, origins section",
        url: "https://www.iranicaonline.org/articles/kanaqah/",
      },
    ],
    unresolved: [
      "Dates and full name",
      "Historicity and date of the Ramla lodge",
      "Identity of the Christian patron",
      "Burial",
    ],
  },
  {
    id: "NM-009",
    entry: 9,
    slug: "dhul-nun-al-misri",
    name: "Dhu'l-Nun al-Misri",
    original: "ذو النون المصري",
    variants: ["Dhu'l-Nun al-Misri", "Dhu al-Nun al-Ikhmimi", "Abu al-Fayd Thawban ibn Ibrahim"],
    dates: [
      {
        label: "conventional life",
        start: 796,
        end: 859,
        calendar: "CE",
        status: "PROBABLE",
      },
    ],
    roles: [
      "Egyptian mystic",
      "ascetic",
      "teacher",
      "hadith transmitter",
      "alchemical author in later bibliography",
    ],
    pages: [12, 13],
    account:
      "Navoi presents Dhu'l-Nun as an Egyptian knower linked to al-Shafi'i and Malik, master of states and stations, traveler on three journeys, teacher of sayings on the self and gnosis, and subject of funeral marvels. The working witness's Akhmim grave for al-Shafi'i and Malik chronology remain visible problems.",
    portrait: [
      "Dhu'l-Nun al-Misri is a formative Egyptian mystic whose remembered speech helped later writers articulate knowledge of God, spiritual states, repentance, and bewilderment. Around that historical importance grew an exceptionally rich hagiographic and intellectual afterlife.",
      "Navoi, closely parallel to Jami, lets the density remain: sayings, three journeys, contested knowledge, a ruler's hearing, death, birds, an inscription, and disputed chronology. This page separates those textual layers from modern reconstruction.",
    ],
    biography: [
      "Modern Egyptian reference material identifies Abu al-Fayd Thawban ibn Ibrahim, associated with Akhmim and Nubian family origins, as a major early mystic who died in Egypt around 245/859. Reports place his death at Giza and burial in the Fustat cemetery zone.",
      "Classical and modern notices disagree over the death year, commonly 245, 246, or 248 AH. Claims of direct study with Malik ibn Anas and transmission of the Muwatta are textually present but chronologically difficult and remain disputed.",
    ],
    chronology: [
      {
        date: "c. 180 AH / 796 CE",
        event: "Traditional birth placement at Akhmim",
        status: "PROBABLE",
        refs: ["NM-009-CULTNAT"],
      },
      {
        date: "245 AH / 859 CE, with variants",
        event: "Death in Egypt and burial in the Fustat cemetery zone",
        status: "PROBABLE",
        refs: ["NM-009-REFERENCE"],
      },
    ],
    teachings: [
      {
        title: "Gnosis as bewilderment",
        text: "Jami preserves the Arabic maxim that the reality of knowledge of God is bewilderment, while warning against imagining the divine essence as an object.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-009-JAMI"],
      },
      {
        title: "The self as hidden veil",
        text: "The received sayings identify self-regard and self-management as especially subtle veils.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-009-JAMI", "NM-009-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Malik ibn Anas",
        type: "disputed relation",
        status: "DISPUTED",
        note: "Jami and Navoi transmit discipleship and Muwatta study; chronology requires review.",
        refs: ["NM-009-JAMI", "NM-009-NASOYIM"],
      },
      {
        name: "Al-Mutawakkil",
        type: "traditional association",
        status: "TEXTUALLY_ATTESTED",
        note: "Trial and reception at the Abbasid court appear in biographical tradition.",
        refs: ["NM-009-CULTNAT"],
      },
      {
        name: "Abd Allah ibn Abd al-Hakam",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "Remembered critic of Dhu'l-Nun's discourse.",
        refs: ["NM-009-CULTNAT"],
      },
    ],
    works: [
      {
        title: "al-Rukn al-Akbar",
        type: "alchemical or esoteric treatise",
        attribution: "attributed",
        note: "Named in later bibliography",
        refs: ["NM-009-CULTNAT"],
      },
      {
        title: "al-Thiqa fi al-San'a",
        type: "alchemical treatise",
        attribution: "attributed",
        note: "Named by Ibn al-Nadim tradition",
        refs: ["NM-009-CULTNAT"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Tomb attributed to Dhu'l-Nun in the Cairo cemetery zone",
      place: "al-Qarafa / Cairo City of the Dead",
      country: "Egypt",
      pilgrimage: "LOCAL_DEVOTIONAL_SITE",
      notes: [
        "Classical reports place transport from Giza to burial near the Ma'afir cemetery; a later tomb is attributed in the Cairo cemetery zone.",
        "Modern Egyptian cultural reporting identifies the attributed tomb as a visited Sufi shrine.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Later Sufi manuals made Dhu'l-Nun a central transmitter of language about states, stations, love, knowledge, and bewilderment.",
      "Bibliographic and cultural memory also made him an alchemist, physician, and reader of Egyptian wisdom; each attribution requires work-level review.",
    ],
    claims: [
      {
        id: "NM-009-C1",
        statement:
          "Dhu'l-Nun was an early Egyptian mystic associated with Akhmim and conventionally dated to about 180-245 AH.",
        status: "PROBABLE",
        refs: ["NM-009-CULTNAT", "NM-009-REFERENCE"],
        limit: "Birth and death dates have variants.",
      },
      {
        id: "NM-009-C2",
        statement: "Navoi and Jami transmit a dense set of sayings, journeys, and funeral marvels.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-009-NASOYIM", "NM-009-JAMI"],
        limit: "Textual presence does not authenticate marvels as historical events.",
      },
      {
        id: "NM-009-C3",
        statement:
          "The Malik ibn Anas discipleship and Muwatta claim is chronologically problematic despite appearing in Jami and Navoi.",
        status: "DISPUTED",
        refs: ["NM-009-JAMI", "NM-009-NASOYIM"],
        limit: "Do not silently delete or certify the claim.",
      },
      {
        id: "NM-009-C4",
        statement:
          "Classical burial memory places him in the Fustat cemetery zone after death at Giza, with a later attributed tomb in Cairo.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-009-REFERENCE"],
        limit: "Exact monument continuity and coordinates require custodial verification.",
      },
      {
        id: "NM-009-C5",
        statement: "Works on alchemy are attributed to him in later bibliography.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-009-CULTNAT"],
        limit: "Attribution is not authentication.",
      },
    ],
    sources: [
      {
        id: "NM-009-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 12, 13 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-009-JAMI",
        kind: "classical_parallel",
        author: "Abd al-Rahman Jami",
        title: "Nafahat al-uns",
        locator: "PDF pp. 34-36",
        url: "https://sufism.ir/library-files/jami/fa/nafahat-jami.pdf",
      },
      {
        id: "NM-009-CULTNAT",
        kind: "heritage",
        author: "Center for Documentation of Cultural and Natural Heritage",
        title: "Dhu al-Nun al-Misri",
        locator: "person record 47",
        url: "https://islamicscientists.cultnat.org/scientists/details/47",
      },
      {
        id: "NM-009-REFERENCE",
        kind: "reference",
        author: "Sufipedia research synthesis",
        title: "Dhu al-Nun al-Misri source map",
        locator: "death and burial section",
        url: "https://islamicpedia.org/people/per-000450?lang=en",
      },
    ],
    unresolved: [
      "Death year 245/246/248 AH",
      "Malik ibn Anas chronology",
      "Akhmim statement about al-Shafi'i's grave",
      "Exact continuity and custodian of the Cairo tomb",
      "Authentication of attributed works",
    ],
  },
  {
    id: "NM-010",
    entry: 10,
    slug: "imam-al-azam-abu-hanifa",
    name: "Imam al-Azam Abu Hanifa",
    original: "أبو حنيفة النعمان بن ثابت",
    variants: ["Abu Hanifa", "al-Imam al-Azam", "Nu'man ibn Thabit"],
    dates: [
      {
        label: "life",
        start: 699,
        end: 767,
        calendar: "CE",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: ["jurist", "theologian", "teacher", "eponym of the Hanafi school", "merchant"],
    pages: [13, 14],
    account:
      "Navoi names Abu Hanifa the great imam, transmits a lamp report attributed to Anas, calls Fudayl, Ibrahim ibn Adham, Bishr al-Hafi, and Dawud al-Ta'i his teachers despite chronological tension, and records tomb greetings and dreams ending with Qur'an 31:34.",
    portrait: [
      "Abu Hanifa is not merely a saint of later memory but one of the decisive jurists of Islamic history, the eponym of the Hanafi school and a major figure in the intellectual life of Kufa.",
      "Navoi receives him through a Sufi-hagiographic lens: prophetic praise, inverted teacher names, a tomb greeting, dreams, and a Qur'anic answer about death. The historical jurist and the devotional imam must remain visible together without one swallowing the other.",
    ],
    biography: [
      "Nu'man ibn Thabit, 80-150/699-767, emerged as a leading Kufan jurist. His teaching became the foundation of the largest Sunni legal school through students and later school transmission.",
      "He died in Baghdad after conflict with Abbasid authority and imprisonment in reports. His burial became the nucleus of the Abu Hanifa Mosque in the district now called al-A'zamiyya.",
    ],
    chronology: [
      {
        date: "80 AH / 699 CE",
        event: "Born in Kufa",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA"],
      },
      {
        date: "150 AH / 767 CE",
        event: "Died in Baghdad and was buried there",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA"],
      },
    ],
    teachings: [
      {
        title: "Juristic reasoning and school formation",
        text: "His historical legacy rests on a Kufan teaching tradition developed and transmitted by students, not on the later saintly narratives alone.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA"],
      },
      {
        title: "Death and the limits of knowledge",
        text: "Navoi's final dream turns to Qur'an 31:34, where knowledge of death's place belongs to God.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-010-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Hammad ibn Abi Sulayman",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Central Kufan legal teacher.",
        refs: ["NM-010-IRANICA"],
      },
      {
        name: "Abu Yusuf",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Major transmitter of the school.",
        refs: ["NM-010-IRANICA"],
      },
      {
        name: "Muhammad al-Shaybani",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Major transmitter of Hanafi doctrine.",
        refs: ["NM-010-IRANICA"],
      },
      {
        name: "Fudayl ibn Iyad; Ibrahim ibn Adham; Bishr al-Hafi; Dawud al-Ta'i",
        type: "disputed relation",
        status: "DISPUTED",
        note: "Navoi's witness calls them his teachers; chronology makes this materially problematic.",
        refs: ["NM-010-NASOYIM"],
      },
    ],
    works: [
      {
        title: "al-Fiqh al-Akbar",
        type: "creedal treatise",
        attribution: "disputed",
        note: "Multiple recensions attributed to Abu Hanifa",
        refs: ["NM-010-IRANICA"],
      },
      {
        title: "al-Alim wa-l-Muta'allim",
        type: "theological dialogue",
        attribution: "attributed",
        note: "Hanafi transmission",
        refs: ["NM-010-IRANICA"],
      },
      {
        title: "Legal teaching transmitted by Abu Yusuf and al-Shaybani",
        type: "school doctrine",
        attribution: "authenticated",
        note: "Student compilations and school literature",
        refs: ["NM-010-IRANICA"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Abu Hanifa Mosque and tomb",
      place: "al-A'zamiyya, Baghdad",
      country: "Iraq",
      pilgrimage: "HISTORIC_MAUSOLEUM_WITH_VISITATION",
      notes: [
        "The mosque complex developed around the tomb and gave the district its name.",
        "The tomb remains the identifying core of a prominent functioning mosque complex.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "The Hanafi school spread far beyond Iraq and became especially important across Central and South Asia, the Ottoman lands, and other regions.",
      "Devotional memory made Abu Hanifa an imam who could answer from the tomb and appear in dreams; these stories express reverence but do not replace legal-intellectual history.",
    ],
    claims: [
      {
        id: "NM-010-C1",
        statement:
          "Abu Hanifa, Nu'man ibn Thabit, lived 80-150 AH / 699-767 CE and became the eponym of the Hanafi school.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA"],
        limit: "Later school formation was carried by students and institutions.",
      },
      {
        id: "NM-010-C2",
        statement:
          "Navoi transmits prophetic praise, tomb speech, dreams, and a list of teachers with chronological problems.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-010-NASOYIM"],
        limit: "Textual attestation does not certify the hadith or reverse chronology.",
      },
      {
        id: "NM-010-C3",
        statement:
          "The claim that Fudayl, Ibrahim ibn Adham, Bishr al-Hafi, and Dawud al-Ta'i were Abu Hanifa's teachers is chronologically problematic.",
        status: "DISPUTED",
        refs: ["NM-010-NASOYIM", "NM-010-IRANICA"],
        limit: "The inherited translation preserves the source reading pending witness collation.",
      },
      {
        id: "NM-010-C4",
        statement:
          "He died in Baghdad and the Abu Hanifa Mosque complex developed around his tomb.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA", "NM-010-HERITAGE"],
        limit: "No current access schedule or custodian claim is made.",
      },
      {
        id: "NM-010-C5",
        statement:
          "Several theological works are attributed to Abu Hanifa, while the legal school is securely transmitted through students.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-010-IRANICA"],
        limit: "Each attributed text needs recension-level study.",
      },
    ],
    sources: [
      {
        id: "NM-010-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 13, 14 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-010-IRANICA",
        kind: "modern_scholarship",
        author: "Umar Faruq Abd-Allah",
        title: "Abu Hanifa",
        locator: "vol. I, fasc. 3, pp. 295-301",
        url: "https://www.iranicaonline.org/articles/abu-hanifa-noman-b/",
      },
      {
        id: "NM-010-HERITAGE",
        kind: "heritage",
        author: "World Bank cultural heritage briefing",
        title: "Iraq cultural heritage and pilgrimage context",
        locator: "Baghdad tomb and mosque references",
        url: "https://documents1.worldbank.org/curated/en/547671468040505626/pdf/780700BRI0QN870nowledge0note0series.pdf",
      },
    ],
    unresolved: [
      "Authentication and exact Arabic of the lamp report",
      "Source-witness cause of the reversed teacher list",
      "Recension-level work attribution",
      "Current custodial and access details of the mosque-tomb",
    ],
  },
  {
    id: "NM-011",
    entry: 11,
    slug: "imam-al-shafii",
    name: "Imam al-Shafi'i",
    original: "محمد بن إدريس الشافعي",
    variants: [
      "Muhammad ibn Idris al-Shafi'i",
      "Abu 'Abd Allah Muhammad ibn Idris al-Qurashi al-Muttalibi",
      "al-Imam al-Shafi'i",
    ],
    dates: [
      {
        label: "life",
        start: 767,
        end: 820,
        calendar: "CE (150-204 AH)",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: [
      "jurist",
      "legal theorist",
      "hadith scholar",
      "teacher",
      "eponym of the Shafi'i school",
    ],
    pages: [14],
    account:
      "Navoi praises al-Shafi'i beyond description, reports that he invited questions at thirteen and issued legal opinions at fifteen, and depicts Ahmad ibn Hanbal carrying his saddlecloth. A dream then conveys prophetic saliva and Ali's ring as signs of transmitted knowledge.",
    portrait: [
      "Al-Shafi'i belongs first to the history of law: a mobile scholar formed in Mecca and Medina, engaged with Iraqi jurists, and active finally in Egypt. His Risala and the teaching preserved in al-Umm became central to later accounts of Sunni legal method.",
      "Navoi remembers the same jurist through precocity, Ahmad ibn Hanbal's reverence, and a dream of knowledge passing through the Prophet and Ali. Those scenes disclose devotional memory; they are not evidence that learning was supernaturally transferred or that the ages in the pupil episode are internally coherent.",
    ],
    biography: [
      "Ibn Khallikan and al-Dhahabi both place his birth in 150/767 at Gaza; Ibn Khallikan records the alternatives Ascalon and Yemen and prefers Gaza. Orphaned young, he was taken to Mecca at about two and studied there with the mufti Muslim ibn Khalid al-Zanji and with Sufyan ibn 'Uyayna.",
      "In Medina he read the Muwatta to Malik ibn Anas from memory, and he later engaged the Iraqi law of Muhammad al-Shaybani. Al-Dhahabi reports that he wrote the Risala at the request of the Basran traditionist 'Abd al-Rahman ibn Mahdi. He reached Egypt in 199 or 201 AH and died there on the last day of Rajab 204 (January 820). The school that carries his name was built by his students and later jurists.",
    ],
    chronology: [
      {
        date: "150 AH / 767 CE",
        event: "Born at Gaza (variants: Ascalon, Yemen); taken to Mecca about two years later",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT", "NM-011-SIYAR"],
      },
      {
        date: "before 179 AH / 795 CE",
        event: "Reads the Muwatta to Malik in Medina",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT"],
      },
      {
        date: "199 or 201 AH / 815 or 816-17 CE",
        event: "Arrives in Egypt",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT"],
      },
      {
        date: "end of Rajab 204 AH / January 820 CE",
        event: "Dies in Egypt; buried the same day in al-Qarafa al-Sughra",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT"],
      },
    ],
    teachings: [
      {
        title: "The Risala and the ordering of legal proof",
        text: "Al-Dhahabi describes the Risala as a book on the meanings of the Qur'an, the acceptance of transmitted reports, the authority of consensus, and abrogation. Its argument that a sound prophetic report binds the jurist became the backbone of later Sunni legal theory. Later school doctrine should not be read back into every line of it.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-SIYAR", "NM-011-FEQH"],
      },
      {
        title: "A dream of authorized knowledge",
        text: "Navoi ends with a dream in which the Prophet places his saliva in al-Shafi'i's mouth and 'Ali gives him his ring. The scene says, in devotional language, that his learning was blessed and inherited. It is recorded here as Navoi's report, not as biography.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-011-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Muslim ibn Khalid al-Zanji",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Mufti of Mecca; one of his first teachers.",
        refs: ["NM-011-SIYAR"],
      },
      {
        name: "Sufyan ibn 'Uyayna",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Meccan traditionist.",
        refs: ["NM-011-SIYAR"],
      },
      {
        name: "Malik ibn Anas",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "He read the Muwatta to Malik in Medina.",
        refs: ["NM-011-WAFAYAT", "NM-011-SIYAR"],
      },
      {
        name: "Muhammad ibn al-Hasan al-Shaybani",
        type: "contemporary",
        status: "PROBABLE",
        note: "Iraqi jurist whose law al-Shafi'i studied and debated; teacher in some reports.",
        refs: ["NM-011-FEQH"],
      },
      {
        name: "Ahmad ibn Hanbal",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Al-Dhahabi lists al-Shafi'i among Ahmad's teachers. Navoi's 'child' wording cannot be literal: Ahmad was born in 164, when al-Shafi'i was fourteen.",
        refs: ["NM-012-SIYAR"],
      },
      {
        name: "al-Rabi' ibn Sulayman al-Muradi",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Egyptian transmitter; reports the night of the funeral.",
        refs: ["NM-011-WAFAYAT"],
      },
    ],
    works: [
      {
        title: "al-Risala",
        type: "legal theory",
        attribution: "authenticated",
        note: "Extant. The surviving text is the later, Egyptian form of the book.",
        refs: ["NM-011-SIYAR", "NM-011-FEQH"],
      },
      {
        title: "Kitab al-Umm",
        type: "legal corpus",
        attribution: "probable",
        note: "His Egyptian teaching as compiled and transmitted by al-Rabi' ibn Sulayman; authorial in substance, compiled in form.",
        refs: ["NM-011-FEQH"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Mausoleum of Imam al-Shafi'i",
      place: "Southern Cemetery, Cairo",
      country: "Egypt",
      pilgrimage: "HISTORIC_MAUSOLEUM_WITH_VISITATION",
      notes: [
        "Ibn Khallikan (13th century) says he was buried the afternoon of his death in al-Qarafa al-Sughra near al-Muqattam, and that his grave is visited.",
        "The carved wooden cenotaph was made in 1178-79 at Saladin's behest; the domed mausoleum was erected by al-Malik al-Kamil in 1211.",
        "Restored by Qaytbay and by 'Ali Bey al-Kabir (1772); conserved 2016-2021 and reopened to visitors in April 2021.",
        "Visitation is attested from Ibn Khallikan to the 2021 reopening.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "The Shafi'i school became one of the four Sunni schools of law, carried by Egyptian students such as al-Rabi' and al-Muzani and by later jurists in Iraq and Khurasan.",
      "His Cairo tomb became a centre of visitation under the Ayyubids and remains one. Navoi's precocity reports and dream belong to this saintly afterlife, not to the evidence for his legal career.",
    ],
    claims: [
      {
        id: "NM-011-C1",
        statement:
          "Al-Shafi'i was born in 150/767, by the preferred report at Gaza, and died in Egypt at the end of Rajab 204/820.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT", "NM-011-SIYAR"],
        limit: "Birthplace has variants.",
      },
      {
        id: "NM-011-C2",
        statement:
          "Navoi reports precocious legal authority, Ahmad ibn Hanbal's service, and a dream involving the Prophet's saliva and 'Ali's ring.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-011-NASOYIM"],
        limit: "Evidence for reception, not for supernatural transmission.",
      },
      {
        id: "NM-011-C3",
        statement:
          "Navoi's picture of Ahmad revering a 'child' cannot be literal: Ahmad was born in 164, when al-Shafi'i was fourteen.",
        status: "DISPUTED",
        refs: ["NM-011-NASOYIM", "NM-012-SIYAR"],
        limit: "The age rhetoric may be Navoi's or his source's; not silently corrected.",
      },
      {
        id: "NM-011-C4",
        statement:
          "Al-Shafi'i wrote the Risala; Kitab al-Umm preserves his Egyptian teaching as compiled by al-Rabi'.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-SIYAR", "NM-011-FEQH"],
        limit: "Recension questions remain.",
      },
      {
        id: "NM-011-C5",
        statement:
          "He was buried in al-Qarafa al-Sughra; the present mausoleum dates to al-Malik al-Kamil (1211) and holds a cenotaph of 1178-79.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-WAFAYAT", "NM-011-ARCHNET", "NM-011-AHRAM"],
        limit: "Continuity of the exact grave under the cenotaph is traditional.",
      },
      {
        id: "NM-011-C6",
        statement:
          "His teachers included Muslim ibn Khalid al-Zanji, Sufyan ibn 'Uyayna and Malik ibn Anas.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-011-SIYAR", "NM-011-WAFAYAT"],
        limit: "Selection, not a complete list.",
      },
    ],
    sources: [
      {
        id: "NM-011-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 14 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-011-WAFAYAT",
        kind: "classical_parallel",
        author: "Ibn Khallikan (d. 681/1282)",
        title: "Wafayat al-a'yan",
        locator:
          "4:163-169 (entry 'al-Imam al-Shafi'i'); birth at Gaza and burial at al-Qarafa al-Sughra on 4:165",
        url: "https://raw.githubusercontent.com/OpenITI/0700AH/master/data/0681IbnKhallikan/0681IbnKhallikan.WafayatAcyan/0681IbnKhallikan.WafayatAcyan.Shamela0001000-ara1.mARkdown",
      },
      {
        id: "NM-011-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator: "10:5-99 (entry 1, 'al-Imam al-Shafi'i'); teachers 10:6; Risala 10:44",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
      {
        id: "NM-011-FEQH",
        kind: "modern_scholarship",
        author: "Encyclopaedia Iranica contributors",
        title: "FEQH",
        locator: "article overview of the Sunni schools",
        url: "https://www.iranicaonline.org/articles/feqh/",
      },
      {
        id: "NM-011-ARCHNET",
        kind: "heritage",
        author: "Archnet (Aga Khan Documentation Center, MIT)",
        title: "Mausoleum of Imam al-Shafi'i",
        locator: "site record 2268",
        url: "https://next.archnet.org/sites/2268",
      },
      {
        id: "NM-011-AHRAM",
        kind: "heritage",
        author: "Al-Ahram Weekly",
        title: "Al-Shafei Mausoleum reopens",
        locator: "news report",
        url: "https://english.ahram.org.eg/News/409644.aspx",
      },
      {
        id: "NM-012-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator:
          "11:177-358 (entry 78); teachers 11:179-181; travels 11:183; final illness 11:334ff.",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
    ],
    unresolved: [
      "Navoi's immediate source for this entry",
      "Earliest witness of the saliva-and-ring dream",
      "Origin of the 'child' wording in the Ahmad episode",
      "Recension history of al-Umm",
    ],
  },
  {
    id: "NM-012",
    entry: 12,
    slug: "ahmad-ibn-hanbal",
    name: "Imam Ahmad ibn Hanbal",
    original: "أحمد بن محمد بن حنبل",
    variants: ["Ahmad ibn Hanbal", "Ahmad ibn Muhammad ibn Hanbal", "Abu Abd Allah al-Shaybani"],
    dates: [
      {
        label: "life",
        start: 780,
        end: 855,
        calendar: "CE (164-241 AH)",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: ["hadith scholar", "jurist", "teacher", "eponym of the Hanbali school"],
    pages: [14],
    account:
      "Navoi calls Ahmad a defender of the Sunna, recounts his refusal to gesture bodily when speaking of God's hand, names four ascetic companions, and presents his resistance to the created-Qur'an demand as endurance through a thousand lashes ending in death.",
    portrait: [
      "Ahmad ibn Hanbal's historical profile joins wide-ranging hadith collection to a public refusal during the Abbasid Mihna. His Musnad and the questions transmitted by students became foundational to a later Hanbali scholarly tradition.",
      "Navoi sharpens that memory into two moral scenes: restraint in anthropomorphic speech and bodily steadfastness under coercion. The second scene compresses chronology, because Ahmad survived his flogging and died years later.",
    ],
    biography: [
      "Born in Baghdad in 164/780, Ahmad began hearing hadith in 179 in the circle of Hushaym. He travelled to Kufa, Basra, the Hijaz and Yemen, and al-Dhahabi lists al-Shafi'i, Sufyan ibn 'Uyayna and 'Abd al-Razzaq among his many teachers.",
      "In the Mihna, the caliphal inquisition that required scholars to affirm a created Qur'an (833-848), he refused, was imprisoned and was flogged under al-Mu'tasim. He survived, taught again, and died in Baghdad in Rabi' I 241/855. Navoi's sentence that he 'departed this world under that suffering' compresses fourteen or more years into one scene.",
    ],
    chronology: [
      {
        date: "164 AH / 780 CE",
        event: "Born in Baghdad",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-BRITANNICA"],
      },
      {
        date: "179-187 AH / 795-803 CE",
        event:
          "Begins hadith study with Hushaym; travels to Kufa (183), Basra (186) and to Sufyan ibn 'Uyayna (187)",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR"],
      },
      {
        date: "c. 219-220 AH / 834-35 CE",
        event: "Imprisoned and flogged under al-Mu'tasim during the Mihna",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-BRITANNICA"],
      },
      {
        date: "Rabi' I 241 AH / 855 CE",
        event: "Dies in Baghdad; buried in the Bab Harb cemetery",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-WAFAYAT"],
      },
    ],
    teachings: [
      {
        title: "Guarding speech about God",
        text: "Navoi's anecdote: when his son lifted a hand while reciting a report about God's 'hands', Ahmad stopped him: speak the words, do not gesture. The scene teaches restraint in describing divine attributes.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-012-NASOYIM"],
      },
      {
        title: "Hadith, answers, and tested authority",
        text: "His authority rested on hadith collection and on his answers to questions (masa'il), which al-Khallal later gathered. His stand in the Mihna became the emblem of that authority.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-SWARTZ"],
      },
    ],
    relationships: [
      {
        name: "Hushaym ibn Bashir",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "His first major hadith teacher.",
        refs: ["NM-012-SIYAR"],
      },
      {
        name: "al-Shafi'i",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Listed among his teachers by al-Dhahabi; Navoi reverses the age relation.",
        refs: ["NM-012-SIYAR"],
      },
      {
        name: "'Abd al-Razzaq al-San'ani",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Yemeni traditionist.",
        refs: ["NM-012-SIYAR"],
      },
      {
        name: "'Abd Allah ibn Ahmad",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "His son; transmitter of the Musnad.",
        refs: ["NM-012-SWARTZ"],
      },
      {
        name: "Salih ibn Ahmad",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "His son; narrator of his last illness.",
        refs: ["NM-012-SWARTZ", "NM-012-SIYAR"],
      },
      {
        name: "Dhu'l-Nun al-Misri, Sari al-Saqati, Bishr al-Hafi, Ma'ruf al-Karkhi",
        type: "traditional association",
        status: "TRADITIONAL_ACCOUNT",
        note: "Navoi's 'companionship of the great shaykhs'. Contacts with Bishr are widely reported in Baghdad; each relation still needs its own source.",
        refs: ["NM-012-NASOYIM"],
      },
    ],
    works: [
      {
        title: "al-Musnad",
        type: "hadith collection",
        attribution: "authenticated",
        note: "Transmitted by his son 'Abd Allah; the extent of Ahmad's own arrangement is debated.",
        refs: ["NM-012-BRITANNICA", "NM-012-SWARTZ"],
      },
      {
        title: "Masa'il (collected answers)",
        type: "legal responsa",
        attribution: "authenticated",
        note: "Several recensions by students; gathered by al-Khallal.",
        refs: ["NM-012-SIYAR", "NM-012-SWARTZ"],
      },
      {
        title: "Kitab al-Zuhd",
        type: "ascetic reports",
        attribution: "attributed",
        note: "Transmitted under his name; edition-level study still needed.",
        refs: ["NM-012-SIYAR"],
      },
    ],
    worksNote: "",
    burial: {
      status: "disputed",
      site: "Shrine of Imam Ahmad ibn Hanbal ('Arif Agha mosque)",
      place: "Haydar Khana, Rusafa, Baghdad",
      country: "Iraq",
      pilgrimage: "TRADITIONALLY_ATTRIBUTED_OR_DISPUTED",
      notes: [
        "Ibn Khallikan: buried in the Bab Harb cemetery; 'his grave is well known there and visited' (13th century).",
        "Tigris floods, including that of 466/1074, damaged the Bab Harb cemetery.",
        "The present shrine is in the Ottoman-era 'Arif Agha mosque on the Rusafa side; its custodian says the remains were moved there after the 1937 flood. Researchers quoted by Al Jazeera (2021) say no historical source confirms the spot.",
        "Al Jazeera (2021) reports hundreds of visitors before the pandemic, from the Gulf, South Asia, China, Turkey and Africa.",
      ],
      alternatives: ["Original grave in the Bab Harb cemetery (lost)"],
    },
    burialNote: "",
    afterlife: [
      "The Hanbali school grew from his sons' and students' collections of his answers and hadith, organised by al-Khallal; the eponym and the mature school are not the same thing.",
      "Mihna narratives made endurance the defining image of Ahmad. Navoi intensifies that image into death under the lash. This profile restores the fourteen years between the flogging and his death.",
    ],
    claims: [
      {
        id: "NM-012-C1",
        statement:
          "Ahmad ibn Hanbal was born in Baghdad in 164/780 and died there in Rabi' I 241/855.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-WAFAYAT", "NM-012-BRITANNICA"],
        limit: "Day of death has variants.",
      },
      {
        id: "NM-012-C2",
        statement:
          "Navoi records a warning against gesturing when speaking of God's hand and a Mihna narrative that ends in death.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-012-NASOYIM"],
        limit: "Navoi's account is devotional.",
      },
      {
        id: "NM-012-C3",
        statement: "He was flogged under al-Mu'tasim but survived and died years later.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-BRITANNICA"],
        limit: "Contradicts a literal reading of Navoi.",
      },
      {
        id: "NM-012-C4",
        statement:
          "The Musnad and his collected answers (masa'il) are his principal textual legacy; Kitab al-Zuhd is transmitted under his name.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-012-SIYAR", "NM-012-SWARTZ", "NM-012-BRITANNICA"],
        limit: "Compilation histories differ.",
      },
      {
        id: "NM-012-C5",
        statement:
          "He was buried in the Bab Harb cemetery; the present shrine in the 'Arif Agha mosque rests on a reported 1937 transfer and is disputed.",
        status: "DISPUTED",
        refs: ["NM-012-WAFAYAT", "NM-012-FLOOD", "NM-012-ALJAZEERA"],
        limit: "No coordinates are given.",
      },
      {
        id: "NM-012-C6",
        statement:
          "Navoi's four Sufi companionships are textually present but not individually corroborated here.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-012-NASOYIM"],
        limit: "Needs relation-by-relation sources.",
      },
    ],
    sources: [
      {
        id: "NM-012-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 14 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-012-FLOOD",
        kind: "classical_parallel",
        author: "Ibn al-Jawzi and later chronicle transmission",
        title: "Baghdad flood of 466 AH",
        locator: "cemetery of Ahmad ibn Hanbal inundated",
        url: "https://www.islamweb.net/ar/library/content/59/1833/غرق-بغداد",
      },
      {
        id: "NM-012-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator:
          "11:177-358 (entry 78); teachers 11:179-181; travels 11:183; final illness 11:334ff.",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
      {
        id: "NM-012-WAFAYAT",
        kind: "classical_parallel",
        author: "Ibn Khallikan (d. 681/1282)",
        title: "Wafayat al-a'yan",
        locator: "1:63-65 (entry 'Ahmad ibn Hanbal'); burial on 1:64",
        url: "https://raw.githubusercontent.com/OpenITI/0700AH/master/data/0681IbnKhallikan/0681IbnKhallikan.WafayatAcyan/0681IbnKhallikan.WafayatAcyan.Shamela0001000-ara1.mARkdown",
      },
      {
        id: "NM-012-SWARTZ",
        kind: "modern_scholarship",
        author: "Merlin Swartz",
        title: "HANBALITE MADHAB",
        locator: "article",
        url: "https://www.iranicaonline.org/articles/hanbalite-madhab",
      },
      {
        id: "NM-012-BRITANNICA",
        kind: "reference",
        author: "Encyclopaedia Britannica editors",
        title: "Ahmad ibn Hanbal",
        locator: "biography article",
        url: "https://www.britannica.com/biography/Ahmad-ibn-Hanbal",
      },
      {
        id: "NM-012-ALJAZEERA",
        kind: "heritage",
        author: "Al Jazeera Net (culture desk)",
        title: "How does the shrine of Imam Ibn Hanbal in Baghdad look after more than 1200 years?",
        locator: "news feature, Arabic",
        url: "https://www.aljazeera.net/culture/2021/7/1/بعد-أكثر-من-1200-عام-على-وفاته-كيف-بدى-ضريح",
      },
    ],
    unresolved: [
      "Navoi's immediate source for this entry",
      "Source for each of the four Sufi companionships",
      "Earliest witness of the hand-gesture report",
      "Documentation of the 1937 transfer",
    ],
  },
  {
    id: "NM-013",
    entry: 13,
    slug: "imam-malik",
    name: "Imam Malik ibn Anas",
    original: "مالك بن أنس",
    variants: ["Malik ibn Anas", "Malik b. Anas", "Abu Abd Allah al-Asbahi"],
    dates: [
      {
        label: "life",
        start: 711,
        end: 795,
        calendar: "CE (c. 93-179 AH; birth variants 90-97)",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: [
      "jurist",
      "hadith scholar",
      "teacher",
      "author of the Muwatta",
      "eponym of the Maliki school",
    ],
    pages: [14, 15],
    account:
      "Navoi's compact entry places Malik among four juristic imams, credits him with independent legal judgment and a school, and says one quarter of the community followed that school, including eminent shaykhs and scholars.",
    portrait: [
      "Malik ibn Anas was a Medinan jurist and hadith scholar whose Muwatta survives in multiple recensions. His authority grew from teaching in Medina and from students who carried his legal positions far beyond the city.",
      "Navoi does not tell a marvel about Malik. He measures sanctified authority through law, learned followers, and geographic reach; the numerical claim that a quarter of the community followed him remains Navoi's rhetoric rather than a modern demographic finding.",
    ],
    biography: [
      "Ibn Khallikan gives his birth as 95 AH and records the variants 90 and 93-94; the conventional date is about 93/711. He spent his life in Medina, the city of the Prophet, as hadith teacher and mufti.",
      "His Muwatta joins hadith with the practice of the people of Medina and his own judgments. He died on 14 Rabi' I 179/795 and was buried in al-Baqi. Students such as al-Shafi'i, Ibn al-Qasim and Ibn Wahb carried his teaching to Egypt, and from there to North Africa and al-Andalus.",
    ],
    chronology: [
      {
        date: "c. 93 AH / 711 CE (variants 90-97)",
        event: "Born in Medina",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-WAFAYAT", "NM-013-ENCYCLOPEDIA"],
      },
      {
        date: "2nd / 8th century",
        event: "Teaches hadith and law in Medina; the Muwatta circulates through his students",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-MUWATTA", "NM-013-ENCYCLOPEDIA"],
      },
      {
        date: "14 Rabi' I 179 AH / 795 CE",
        event: "Dies in Medina; buried in al-Baqi",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-SIYAR", "NM-013-WAFAYAT"],
      },
    ],
    teachings: [
      {
        title: "The practice of Medina",
        text: "Brockopp describes Malik's distinctive authority as the practice (sunna) of the people of Medina: what the city's scholars did was itself evidence of the Prophet's way. This is his principal doctrinal association.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-ENCYCLOPEDIA"],
      },
      {
        title: "The Muwatta as a taught book",
        text: "El Shamsy shows that the Muwatta circulated in several recensions shaped by Malik's teaching sessions, so no single later text is a pristine authorial copy.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-MUWATTA"],
      },
      {
        title: "Law as saintly remembrance",
        text: "Navoi tells no marvel about Malik. Founding a school and the esteem of shaykhs are enough to place him among the saints. His 'one quarter of the community' is praise, not a statistic.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-013-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Nafi', client of Ibn 'Umar",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Medinan transmitter central to his isnads.",
        refs: ["NM-013-ENCYCLOPEDIA"],
      },
      {
        name: "Ibn Shihab al-Zuhri",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Medinan traditionist.",
        refs: ["NM-013-ENCYCLOPEDIA"],
      },
      {
        name: "al-Layth ibn Sa'd",
        type: "contemporary",
        status: "HISTORICALLY_SUPPORTED",
        note: "Egyptian jurist; listed by al-Dhahabi among Malik's peers.",
        refs: ["NM-013-SIYAR"],
      },
      {
        name: "al-Shafi'i",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Read the Muwatta to him.",
        refs: ["NM-011-WAFAYAT"],
      },
      {
        name: "'Abd al-Rahman ibn al-Qasim",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Central to the Egyptian transmission of his doctrine.",
        refs: ["NM-013-ENCYCLOPEDIA"],
      },
    ],
    works: [
      {
        title: "al-Muwatta'",
        type: "hadith and law",
        attribution: "authenticated",
        note: "Authorship supported; several student recensions.",
        refs: ["NM-013-MUWATTA"],
      },
      {
        title: "Other books recording his opinions",
        type: "legal opinions",
        attribution: "attributed",
        note: "Brockopp notes several other books, some recently identified, that preserve his opinions outside the Muwatta.",
        refs: ["NM-013-ENCYCLOPEDIA"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Grave of Malik ibn Anas in al-Baqi",
      place: "al-Baqi cemetery, Medina",
      country: "Saudi Arabia",
      pilgrimage: "BURIAL_KNOWN_NO_PILGRIMAGE_EVIDENCE",
      notes: [
        "Al-Dhahabi: buried in al-Baqi 'by agreement', and 'his grave is well known and visited' (14th century).",
        "Ibn Khallikan also places the grave in al-Baqi.",
        "The cemetery's domed tombs were demolished in the 20th century; the exact present marker was not verified for this profile.",
        "Historic visitation is attested; no current source was found for visitation of this grave specifically. Al-Baqi as a whole is visited by pilgrims to Medina.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "The Maliki school spread through Egypt, North and West Africa and al-Andalus. Navoi's 'quarter of the community' registers that reach without measuring it.",
      "The Muwatta's recensions show his afterlife carried by teaching networks; the later school is both indebted to him and larger than any one recension.",
    ],
    claims: [
      {
        id: "NM-013-C1",
        statement:
          "Malik lived in Medina, was born about 93/711 (variants 90-97) and died on 14 Rabi' I 179/795.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-SIYAR", "NM-013-WAFAYAT"],
        limit: "Birth year varies.",
      },
      {
        id: "NM-013-C2",
        statement:
          "Navoi names Malik as one of four juristic imams and says a quarter of the community follows his school.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-013-NASOYIM"],
        limit: "The fraction is praise, not data.",
      },
      {
        id: "NM-013-C3",
        statement:
          "The Muwatta is attributable to Malik but survives in materially different recensions.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-MUWATTA"],
        limit: "Quote only with recension named.",
      },
      {
        id: "NM-013-C4",
        statement: "Malik's distinctive authority rested on the practice of the people of Medina.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-ENCYCLOPEDIA"],
        limit: "Theory of 'amal developed further in the later school.",
      },
      {
        id: "NM-013-C5",
        statement: "He was buried in al-Baqi; al-Dhahabi calls the grave well known and visited.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-SIYAR", "NM-013-WAFAYAT"],
        limit: "Present marker not verified.",
      },
      {
        id: "NM-013-C6",
        statement:
          "Named teachers and students place him in the Medinan network that sustained Maliki law.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-013-ENCYCLOPEDIA", "NM-013-SIYAR"],
        limit: "Selection.",
      },
    ],
    sources: [
      {
        id: "NM-013-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 14, 15 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-013-FEQH",
        kind: "modern_scholarship",
        author: "Various authors",
        title: "FEQH",
        locator: "death date and school context",
        url: "https://www.iranicaonline.org/articles/feqh/",
      },
      {
        id: "NM-013-ENCYCLOPEDIA",
        kind: "reference",
        author: "Jonathan E. Brockopp",
        title: "Malik ibn Anas",
        locator: "biographical reference entry",
        url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/malik-ibn-anas-c-708-795",
      },
      {
        id: "NM-013-MUWATTA",
        kind: "modern_scholarship",
        author: "Ahmed El Shamsy",
        title: "The Ur-Muwatta and Its Recensions",
        locator: "Islamic Law and Society 28 (2021), 352-381",
        url: "https://knowledge.uchicago.edu/records/a14wz-9hc46",
      },
      {
        id: "NM-013-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator: "8:48-135 (entry 10); death 8:130; burial 8:132",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
      {
        id: "NM-013-WAFAYAT",
        kind: "classical_parallel",
        author: "Ibn Khallikan (d. 681/1282)",
        title: "Wafayat al-a'yan",
        locator: "4:135-139 (entry 'al-Imam Malik'); dates 4:137; burial 4:137-138",
        url: "https://raw.githubusercontent.com/OpenITI/0700AH/master/data/0681IbnKhallikan/0681IbnKhallikan.WafayatAcyan/0681IbnKhallikan.WafayatAcyan.Shamela0001000-ara1.mARkdown",
      },
      {
        id: "NM-011-WAFAYAT",
        kind: "classical_parallel",
        author: "Ibn Khallikan (d. 681/1282)",
        title: "Wafayat al-a'yan",
        locator:
          "4:163-169 (entry 'al-Imam al-Shafi'i'); birth at Gaza and burial at al-Qarafa al-Sughra on 4:165",
        url: "https://raw.githubusercontent.com/OpenITI/0700AH/master/data/0681IbnKhallikan/0681IbnKhallikan.WafayatAcyan/0681IbnKhallikan.WafayatAcyan.Shamela0001000-ara1.mARkdown",
      },
    ],
    unresolved: [
      "Navoi's immediate source",
      "Malik's letter to al-Layth ibn Sa'd and the Risala fi'l-qadar: attributed in later Maliki literature, not yet checked",
      "Recension to use for any quotation",
      "Present marker of the grave in al-Baqi",
    ],
  },
  {
    id: "NM-014",
    entry: 14,
    slug: "muhammad-ibn-aslam-al-tusi",
    name: "Muhammad ibn Aslam al-Tusi",
    original: "محمد بن أسلم الطوسي",
    variants: [
      "Muhammad ibn Aslam ibn Salim al-Kindi (by clientage) al-Tusi",
      "Abu al-Hasan al-Tusi",
      "Muhammad Aslam (Navoi)",
    ],
    dates: [
      {
        label: "life",
        start: 796,
        end: 856,
        calendar: "CE (born c. 180 AH; died 27 Muharram 242 AH)",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: [
      "hadith scholar",
      "ascetic",
      "author of a Musnad, an Arba'un and a refutation of the Jahmiyya",
      "teacher",
    ],
    pages: [15],
    account:
      "Navoi calls Muhammad ibn Aslam uniquely guided, 'the Tongue of the Messenger' and 'the Warden of Khurasan'. He entered Nishapur sharing a camel-litter with Imam 'Ali al-Rida while Ishaq ibn Rahawayh held the rein. The governor 'Abd Allah ibn Tahir waited at his door, fell at his feet and prayed, and a voice answered. At his death his felt mat and patched cloak were all he left.",
    portrait: [
      "Muhammad ibn Aslam was a hadith scholar of Tus who lived and died in Nishapur, remembered by his contemporaries for following the Prophet's example with unusual strictness. Ibn Khuzayma called him 'the godly master of this community', and Ishaq ibn Rahawayh said he had heard of no scholar in fifty years who held more closely to the Prophet's practice.",
      "Navoi tells his life through three scenes: a royal entry into Nishapur at the side of 'Ali al-Rida, a governor humbled at his door, and a funeral that showed his poverty. Al-Dhahabi's Siyar gives a harder version of the second: the governor 'Abd Allah ibn Tahir imprisoned him for fourteen months.",
    ],
    biography: [
      "Al-Dhahabi places his birth around 180/796 and lists teachers such as Yazid ibn Harun and Abu Nu'aym al-Fadl ibn Dukayn. Among those who transmitted from him were Ibn Khuzayma and Abu Bakr ibn Abi Dawud. He wrote a Musnad, a forty-hadith collection, and a refutation of the Jahmiyya that Ahmad ibn Hanbal is said to have admired.",
      "Brought before 'Abd Allah ibn Tahir, governor of Khurasan, he refused to greet him as emir and was imprisoned with thirteen other shaykhs for fourteen months; letters from Yahya ibn Yahya secured their release. He died at Nishapur on 27 Muharram 242/856. Tahir ibn 'Abd Allah led the funeral prayer and he was buried beside Ishaq ibn Rahawayh. His own will asked that his felt mat be spread on the bier and his cloak laid over it, the source of Navoi's closing image.",
      "The al-Rida scene has a classical parallel. Ibn al-Sabbagh's al-Fusul al-muhimma (15th century) names Abu Zur'a al-Razi and Muhammad ibn Aslam al-Tusi as the scholars who stopped al-Rida's litter in Nishapur and wrote down the 'golden chain' hadith. Al-Rida passed through Nishapur around 200-201/816 on his way to Merv, when Muhammad ibn Aslam was about twenty. Abu Zur'a, born about 200, cannot have been there. Navoi's version, in which Ibn Aslam shares the litter and Ishaq ibn Rahawayh holds the rein, is a further devotional elaboration.",
    ],
    chronology: [
      {
        date: "c. 180 AH / 796 CE",
        event: "Born (al-Dhahabi: 'around the year 180')",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
      },
      {
        date: "c. 200-201 AH / 816 CE",
        event:
          "'Ali al-Rida passes through Nishapur; later sources place Ibn Aslam among the scholars who met him",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-014-FUSUL", "NM-014-NASOYIM"],
      },
      {
        date: "before 230 AH / 844-45 CE",
        event: "Imprisoned fourteen months by 'Abd Allah ibn Tahir, governor of Khurasan",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
      },
      {
        date: "27 Muharram 242 AH / 856 CE (variant 245)",
        event: "Dies at Nishapur; buried beside Ishaq ibn Rahawayh",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR", "NM-014-IRSHAD"],
      },
    ],
    teachings: [
      {
        title: "Following the report",
        text: "His motto, recorded by his servant Muhammad ibn al-Qasim: duty lies in two words, what God and His Messenger said 'do' and what they said 'do not'. He set the transmitted report against the jurists' opinion.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
      },
      {
        title: "Hidden devotion",
        text: "He prayed supererogatory prayers only where no one could see and washed his face so that weeping left no trace: piety guarded against display.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
      },
      {
        title: "Sanctity and the ruler",
        text: "In Navoi the governor is humbled and forgiven for loving God's servant. In al-Dhahabi the same governor jails him. Both versions make independence from power the mark of the saint.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-014-NASOYIM", "NM-014-SIYAR"],
      },
    ],
    relationships: [
      {
        name: "Yazid ibn Harun",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Among his listed teachers.",
        refs: ["NM-014-SIYAR"],
      },
      {
        name: "Ibn Khuzayma",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Transmitted from him and praised him.",
        refs: ["NM-014-SIYAR"],
      },
      {
        name: "Ishaq ibn Rahawayh",
        type: "contemporary",
        status: "HISTORICALLY_SUPPORTED",
        note: "Praised him; buried beside him. Navoi has Ishaq lead his camel.",
        refs: ["NM-014-SIYAR"],
      },
      {
        name: "'Ali ibn Musa al-Rida",
        type: "traditional association",
        status: "TRADITIONAL_ACCOUNT",
        note: "Meeting in Nishapur reported in later sources; chronologically possible.",
        refs: ["NM-014-FUSUL", "NM-014-NASOYIM"],
      },
      {
        name: "'Abd Allah ibn Tahir",
        type: "contemporary",
        status: "HISTORICALLY_SUPPORTED",
        note: "Tahirid governor of Khurasan who imprisoned him; in Navoi, a penitent visitor.",
        refs: ["NM-014-SIYAR"],
      },
    ],
    works: [
      {
        title: "al-Musnad",
        type: "hadith collection",
        attribution: "attributed",
        note: "Named by al-Dhahabi; survival not established.",
        refs: ["NM-014-SIYAR"],
      },
      {
        title: "al-Arba'un",
        type: "forty-hadith collection",
        attribution: "attributed",
        note: "Named by al-Dhahabi and al-Khalili; edition not verified.",
        refs: ["NM-014-SIYAR", "NM-014-IRSHAD"],
      },
      {
        title: "al-Radd 'ala al-Jahmiyya",
        type: "theological refutation",
        attribution: "attributed",
        note: "Al-Dhahabi reports Ahmad ibn Hanbal read it with admiration.",
        refs: ["NM-014-SIYAR"],
      },
    ],
    worksNote: "",
    burial: {
      status: "supported",
      site: "Grave beside Ishaq ibn Rahawayh, Nishapur",
      place: "Neyshabur",
      country: "Iran",
      pilgrimage: "BURIAL_KNOWN_NO_PILGRIMAGE_EVIDENCE",
      notes: [
        "Al-Dhahabi: his body was carried to the Shadyakh cemetery for Tahir ibn 'Abd Allah's prayer, and he was buried beside Ishaq ibn Rahawayh.",
        "No present-day marker or shrine was found.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "His contemporaries compared him to the Prophet's companions and to Ibn al-Mubarak. Later biography joined rigorous hadith practice to severe poverty.",
      "The titles 'Tongue of the Messenger' and 'Warden of Khurasan' are honorifics of reception, not offices. Shi'i and Sunni memory both keep him at al-Rida's side in Nishapur.",
    ],
    claims: [
      {
        id: "NM-014-C1",
        statement:
          "Muhammad ibn Aslam al-Tusi, born about 180, was a hadith scholar and ascetic of Tus active in Nishapur.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
        limit: "",
      },
      {
        id: "NM-014-C2",
        statement:
          "Navoi reports the litter with al-Rida and Ishaq ibn Rahawayh, the governor's abasement, and the poor funeral.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-014-NASOYIM"],
        limit: "Devotional report.",
      },
      {
        id: "NM-014-C3",
        statement:
          "Al-Dhahabi dates his death to 27 Muharram 242 at Nishapur; al-Khalili gives 245.",
        status: "DISPUTED",
        refs: ["NM-014-SIYAR", "NM-014-IRSHAD"],
        limit: "242 is better attested.",
      },
      {
        id: "NM-014-C4",
        statement:
          "Ibn al-Sabbagh names Muhammad ibn Aslam among the scholars who met al-Rida's litter in Nishapur.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-014-FUSUL"],
        limit: "Late source; his companion Abu Zur'a is chronologically impossible.",
      },
      {
        id: "NM-014-C5",
        statement: "'Abd Allah ibn Tahir imprisoned him for fourteen months.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
        limit: "Reported in his own words via Ahmad ibn Salama.",
      },
      {
        id: "NM-014-C6",
        statement:
          "He was buried in Nishapur beside Ishaq ibn Rahawayh after Tahir ibn 'Abd Allah led the prayer.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
        limit: "Present site unknown.",
      },
      {
        id: "NM-014-C7",
        statement: "He wrote a Musnad, an Arba'un and a refutation of the Jahmiyya.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-014-SIYAR"],
        limit: "Survival unverified.",
      },
    ],
    sources: [
      {
        id: "NM-014-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 15 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-014-IRSHAD",
        kind: "classical_parallel",
        author: "al-Khalili",
        title: "al-Irshad fi ma'rifat ulama al-hadith",
        locator: "Muhammad ibn Aslam notice; death-date variant 245 AH",
        url: "https://hadithportal.com/index.php?bab_id=753&book=607&chapter_id=1&e=955&f=1&show=bab",
      },
      {
        id: "NM-014-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator: "12:195-206 (entry 70); imprisonment 12:201-203; death and burial 12:203-204",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
      {
        id: "NM-014-FUSUL",
        kind: "classical_parallel",
        author: "Ibn al-Sabbagh al-Maliki (d. 855/1451)",
        title: "al-Fusul al-muhimma fi ma'rifat al-a'imma",
        locator: "vol. 2, pp. 1001-1002 (chapter on 'Ali al-Rida)",
        url: "https://raw.githubusercontent.com/OpenITI/0875AH/master/data/0855IbnSabbaghMakki/0855IbnSabbaghMakki.FusulMuhimma/0855IbnSabbaghMakki.FusulMuhimma.Shia003727Vols-ara1",
      },
    ],
    unresolved: [
      "Earliest source for the al-Rida meeting (check al-Hakim's lost Tarikh Naysabur via later quotations, and al-Saduq's 'Uyun akhbar al-Rida)",
      "Navoi's immediate source for the governor's prayer and the heavenly voice",
      "Survival of the Musnad, Arba'un and Radd",
      "Present location of the grave in Nishapur",
    ],
  },
  {
    id: "NM-015",
    entry: 15,
    slug: "ahmad-ibn-harb",
    name: "Ahmad ibn Harb al-Nishapuri",
    original: "أحمد بن حرب النيسابوري",
    variants: [
      "Ahmad ibn Harb ibn Fayruz al-Nishapuri",
      "Abu 'Abd Allah al-Nishapuri al-Zahid",
      "Ahmad Harb (Navoi)",
    ],
    dates: [
      {
        label: "death",
        start: 848,
        end: 849,
        calendar: "CE (234 AH, 'close to sixty')",
        status: "HISTORICALLY_SUPPORTED",
      },
    ],
    roles: ["ascetic", "hadith transmitter", "teacher", "Nishapuri religious leader"],
    pages: [15],
    account:
      "Navoi presents Ahmad ibn Harb as so absorbed in remembrance that he refuses to still his lip while a barber trims it and is cut. A second report says the dying Yahya ibn Mu'adh asked that his head be placed toward Ahmad's feet.",
    portrait: [
      "Ahmad ibn Harb was a Nishapuri ascetic and traditionist who died in 234/848-49. Modern scholarship on the Karramiyya identifies him as an important teacher of Ibn Karram and a model for the latter's severe asceticism.",
      "Navoi's two scenes concern postures of devotion rather than an institutional lineage: remembrance outranks bodily convenience, and Yahya ibn Mu'adh's burial request expresses reverence after Ahmad's death. Neither scene licenses self-injury or establishes a modern shrine.",
    ],
    biography: [
      "Al-Dhahabi calls him 'the shaykh of Nishapur'. He began fasting as a schoolboy, travelled with his brother al-Husayn to study in Kufa, Basra and Baghdad, and heard Sufyan ibn 'Uyayna and Abu Dawud al-Tayalisi, among others. He then gave himself to worship and preaching, wrote several books, went on campaign in the Turkish lands, and lived for a time in Mecca.",
      "His following worried the authorities: he was summoned before Ibn Tahir, who accused him of gathering crowds, then let him go. He died in 234/848-49, close to sixty. Yahya ibn Mu'adh al-Razi died in Nishapur in 258/871-72, so Navoi's report that Yahya asked to be buried 'with his head toward Ahmad's feet' is chronologically possible.",
    ],
    chronology: [
      {
        date: "c. 175 AH / 791 CE (derived)",
        event: "Born; al-Dhahabi says he was close to sixty at death",
        status: "PROBABLE",
        refs: ["NM-015-SIYAR"],
      },
      {
        date: "220 AH / 835 CE",
        event: "After his mother's death, makes the pilgrimage and returns to campaigning",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-015-SIYAR"],
      },
      {
        date: "234 AH / 848-49 CE",
        event: "Dies",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-015-SIYAR", "NM-015-IRANICA"],
      },
      {
        date: "258 AH / 871-72 CE",
        event: "Death of Yahya ibn Mu'adh, who asked to be buried toward Ahmad's feet",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-015-NASOYIM"],
      },
    ],
    teachings: [
      {
        title: "Remembrance without pause",
        text: "Al-Dhahabi gives the barber story on the authority of Zakariyya ibn Dalawayh: Ahmad kept glorifying God while his moustache was trimmed, and his lip was sometimes cut without his noticing. Navoi keeps the story. It is a picture of absorption, not an exercise to imitate.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-015-SIYAR", "NM-015-NASOYIM"],
      },
      {
        title: "Three things left behind",
        text: "His saying in the Siyar: he found the sweetness of worship only after giving up people's approval, the company of the corrupt, and the sweetness of this world.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-015-SIYAR"],
      },
      {
        title: "Ascetic teacher of Ibn Karram",
        text: "He was the teacher of Muhammad ibn Karram, and the Karramiyya later claimed him. Al-Dhahabi adds that his own belief was sound; his teaching should not be read as Karrami doctrine.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-015-SIYAR", "NM-015-IRANICA"],
      },
    ],
    relationships: [
      {
        name: "Sufyan ibn 'Uyayna",
        type: "teacher",
        status: "HISTORICALLY_SUPPORTED",
        note: "Among the teachers he heard on his travels.",
        refs: ["NM-015-SIYAR"],
      },
      {
        name: "Muhammad ibn Karram",
        type: "student",
        status: "HISTORICALLY_SUPPORTED",
        note: "Founder of the Karramiyya.",
        refs: ["NM-015-SIYAR", "NM-015-IRANICA"],
      },
      {
        name: "Yahya ibn Yahya al-Tamimi",
        type: "contemporary",
        status: "HISTORICALLY_SUPPORTED",
        note: "Said that if Ahmad was not one of the abdal, he did not know who was.",
        refs: ["NM-015-SIYAR"],
      },
      {
        name: "Yahya ibn Mu'adh al-Razi",
        type: "traditional association",
        status: "TEXTUALLY_ATTESTED",
        note: "Asked to be buried toward Ahmad's feet.",
        refs: ["NM-015-NASOYIM"],
      },
      {
        name: "'Abd Allah ibn Tahir",
        type: "contemporary",
        status: "HISTORICALLY_SUPPORTED",
        note: "Summoned him, then released him.",
        refs: ["NM-015-SIYAR"],
      },
    ],
    works: [
      {
        title: "Kitab al-Arba'in",
        type: "forty hadith",
        attribution: "attributed",
        note: "Listed by al-Dhahabi and Hajji Khalifa; no manuscript identified.",
        refs: ["NM-015-SIYAR", "NM-015-KASHF"],
      },
      {
        title:
          "Kitab 'Iyal Allah; Kitab al-Zuhd; Kitab al-Du'a'; Kitab al-Hikma; Kitab al-Manasik; Kitab al-Takassub",
        type: "devotional and legal treatises",
        attribution: "lost",
        note: "Titles listed by al-Dhahabi; no surviving copies identified.",
        refs: ["NM-015-SIYAR"],
      },
    ],
    worksNote: "",
    burial: {
      status: "attributed",
      site: "Grave of Ahmad ibn Harb (implied by Yahya ibn Mu'adh's instruction)",
      place: "Neyshabur",
      country: "Iran",
      pilgrimage: "TRADITIONALLY_ATTRIBUTED_OR_DISPUTED",
      notes: [
        "No source consulted names his burial place. Yahya ibn Mu'adh's request presupposes a known grave, presumably in Nishapur, where Yahya died.",
      ],
      alternatives: [],
    },
    burialNote: "",
    afterlife: [
      "Remembered in Sufi biography for absorption in remembrance, and in heresiography as the teacher the Karramiyya claimed. Al-Dhahabi defends his orthodoxy while recording a critic who said he related reports 'without basis'.",
      "Al-Dhahabi also records a rain-prayer at Bukhara answered at once: the kind of report that made a hadith-scholar into a regional saint.",
    ],
    claims: [
      {
        id: "NM-015-C1",
        statement:
          "Ahmad ibn Harb ibn Fayruz, 'shaykh of Nishapur', was an ascetic and hadith scholar who died in 234/848-49 near the age of sixty.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-015-SIYAR", "NM-015-IRANICA"],
        limit: "",
      },
      {
        id: "NM-015-C2",
        statement:
          "The barber anecdote is reported by Zakariyya ibn Dalawayh in al-Dhahabi and retold by Navoi.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-015-SIYAR", "NM-015-NASOYIM"],
        limit: "Anecdote, not event history.",
      },
      {
        id: "NM-015-C3",
        statement: "He was the teacher of Muhammad ibn Karram, and the Karramiyya claimed him.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-015-SIYAR", "NM-015-IRANICA"],
        limit: "Doctrinal continuity not implied.",
      },
      {
        id: "NM-015-C4",
        statement:
          "Al-Dhahabi lists seven titles by him, including an Arba'in and a Kitab al-Zuhd.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-015-SIYAR", "NM-015-KASHF"],
        limit: "No copies identified.",
      },
      {
        id: "NM-015-C5",
        statement:
          "Yahya ibn Mu'adh's death in 258 follows Ahmad's in 234, so the burial request is chronologically possible.",
        status: "PROBABLE",
        refs: ["NM-015-SIYAR", "NM-015-NASOYIM"],
        limit: "Request itself is Navoi's report.",
      },
      {
        id: "NM-015-C6",
        statement: "His burial place is not named in the sources consulted.",
        status: "UNKNOWN",
        refs: ["NM-015-SIYAR"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-015-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 15 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-015-IRANICA",
        kind: "modern_scholarship",
        author: "Aron Zysow",
        title: "Karramiya",
        locator: "Ahmad ibn Harb as Ibn Karram's Nishapuri teacher",
        url: "https://www.iranicaonline.org/articles/karramiya/",
      },
      {
        id: "NM-015-KASHF",
        kind: "classical_parallel",
        author: "Hajji Khalifa",
        title: "Kashf al-zunun",
        locator: "entry attributing an Arba'un to Ahmad ibn Harb",
        url: "https://download.almohsinlibrary.com/OBooks/OB1692.pdf",
      },
      {
        id: "NM-015-SIYAR",
        kind: "classical_parallel",
        author: "Shams al-Din al-Dhahabi (d. 748/1348)",
        title: "Siyar a'lam al-nubala'",
        locator: "11:32-34 (entry 14); works 11:32-33; death 11:34",
        url: "https://raw.githubusercontent.com/OpenITI/0750AH/master/data/0748Dhahabi/0748Dhahabi.SiyarAclamNubala/0748Dhahabi.SiyarAclamNubala.Shamela0010906-ara1.mARkdown",
      },
    ],
    unresolved: [
      "Birthplace and exact birth year",
      "Burial place in Nishapur and whether Yahya's request was carried out",
      "Survival of any of the seven listed books",
      "Navoi's immediate source",
    ],
  },
  {
    id: "NM-016",
    entry: 16,
    slug: "israfil-al-maghribi",
    name: "Israfil al-Maghribi",
    original: "إسرافيل المغربي",
    variants: ["Israfil the Maghribi", "Israfil al-Maghribi al-Misri"],
    dates: [],
    roles: [
      "early Sufi teacher in textual tradition",
      "ascetic teacher",
      "figure associated with Egypt",
    ],
    pages: [15],
    account:
      "Through Shaykh al-Islam, Navoi calls Israfil a Maghribi leader in Egypt and one of Dhu'l-Nun's spiritual masters, with sayings on asceticism, trust, and conduct. Fath Shahraf travels six hundred yighach to ask whether punishment can precede sin; after requesting three days, Israfil answers by analogy with reward before action, cries out, and dies three days later.",
    portrait: [
      "Israfil al-Maghribi survives as a name in the early Egyptian circle of Dhu'l-Nun. Ansari, quoted by Jami and Navoi, calls him a man of the Maghrib who led in Egypt, one of Dhu'l-Nun's elders, with fine sayings on renunciation, trust in God and conduct.",
      "The sources do not agree on how he stood to Dhu'l-Nun. Ansari's own Dhu'l-Nun notice says Dhu'l-Nun 'followed Israfil in the Maghrib', and in the next lines names a brother of Dhu'l-Nun called Israfil. Abu Nu'aym's Hilya has an Israfil who hands down Dhu'l-Nun's sayings as his disciple. Whether these are one man is unknown; this profile keeps the three relations side by side.",
    ],
    biography: [
      "No genealogy, dates or burial are recorded. What can be dated is the man who came to question him. Jami's 'Fath Shakhraf' is al-Fath ibn Shakhraf, Abu Nasr al-Marwazi al-Kissi, an ascetic of Khurasan who settled in Baghdad and died there in mid-Sha'ban 273/886 (Jami's own entry; Ibn al-Mulaqqin). Abu Nu'aym places Fath in Fustat at Dhu'l-Nun's circle, and Ibn al-Jawzi has him at Dhu'l-Nun's deathbed in 245.",
      "If Fath's Egyptian journey and his question to Israfil are historical, Israfil was alive in Egypt in the 230s-240s/850s, the same years Fath frequented Dhu'l-Nun. That would make Israfil an elder contemporary of Dhu'l-Nun rather than a figure of an earlier generation.",
    ],
    chronology: [
      {
        date: "before 245 AH / 859-60 CE",
        event:
          "Active in Egypt among Dhu'l-Nun's circle (relation disputed: elder, brother, or disciple)",
        status: "DISPUTED",
        refs: ["NM-016-JAMI", "NM-016-ANSARI", "NM-016-HILYA"],
      },
      {
        date: "c. 230s-240s AH / 845-60 CE (conditional)",
        event:
          "Fath ibn Shakhraf travels to Egypt; asks Israfil whether punishment can precede sin",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-016-JAMI", "NM-016-NASOYIM", "NM-016-F-HILYA"],
      },
      {
        date: "three days after the answer",
        event: "Dies after crying out, in the narrative",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-016-JAMI", "NM-016-NASOYIM"],
      },
    ],
    teachings: [
      {
        title: "Reward and punishment before the act",
        text: "Asked whether the wicked can be punished before they sin, Israfil asked for three days and answered: if reward before action is possible, punishment before transgression is possible too. Ansari comments that the three days he asked for were the three days he had left. The answer is a reported saying, not a doctrine adopted here.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-016-JAMI", "NM-016-NASOYIM"],
      },
      {
        title: "Renunciation, trust and conduct",
        text: "Ansari credits him with sayings in these three fields; none is quoted.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-016-JAMI"],
      },
    ],
    relationships: [
      {
        name: "Dhu'l-Nun al-Misri",
        type: "disputed relation",
        status: "DISPUTED",
        note: "Elder and guide (Ansari via Jami; Navoi), brother (Ansari's Dhu'l-Nun notice), or disciple and transmitter (Hilya, Sifat al-safwa).",
        refs: ["NM-016-JAMI", "NM-016-ANSARI", "NM-016-HILYA", "NM-016-SAFWA"],
      },
      {
        name: "al-Fath ibn Shakhraf (d. 273/886)",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "The questioner; Khurasani ascetic of Baghdad who visited Dhu'l-Nun in Egypt.",
        refs: ["NM-016-JAMI", "NM-016-MULAQQIN", "NM-016-F-HILYA"],
      },
    ],
    works: [],
    worksNote:
      "No book is attributed to him in Jami, Ansari, Abu Nu'aym, Ibn al-Jawzi or al-Munawi. Ansari mentions sayings on renunciation, trust and conduct but quotes none; the Hilya's Israfil transmits Dhu'l-Nun's words, not his own.",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote:
      "Jami and Navoi say only that he died three days after answering Fath. Abu Nu'aym, Ibn al-Jawzi, Ibn al-Mulaqqin and al-Munawi give no grave, and no shrine under his name was found in Egypt.",
    afterlife: [
      "Israfil lives in the sources as the subject of one sharp question. Jami and Navoi kept the story because Ansari's comment, that the three days of waiting were the three days of life, made it memorable.",
      "Later lineage writing sometimes places him in chains around Dhu'l-Nun. That is reception, not documented initiation.",
    ],
    claims: [
      {
        id: "NM-016-C1",
        statement:
          "Ansari, quoted by Jami and Navoi, calls Israfil a Maghribi who led in Egypt and was one of Dhu'l-Nun's elders.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-016-JAMI", "NM-016-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-016-C2",
        statement:
          "Other early sources make an Israfil Dhu'l-Nun's brother (Ansari) or his disciple and transmitter (Hilya, Sifat al-safwa).",
        status: "DISPUTED",
        refs: ["NM-016-ANSARI", "NM-016-HILYA", "NM-016-SAFWA"],
        limit: "Identity of these Israfils not established.",
      },
      {
        id: "NM-016-C3",
        statement:
          "The questioner 'Fath Shahraf' is al-Fath ibn Shakhraf, d. 273/886 in Baghdad, who visited Dhu'l-Nun in Egypt.",
        status: "HISTORICALLY_SUPPORTED",
        refs: ["NM-016-JAMI", "NM-016-MULAQQIN", "NM-016-F-HILYA"],
        limit: "Identification by name, kunya and Egyptian contact.",
      },
      {
        id: "NM-016-C4",
        statement:
          "Jami and Navoi report a journey of six hundred farsakh/yighach, a three-day delay, the answer on reward and punishment, and Israfil's death three days later.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-016-JAMI", "NM-016-NASOYIM"],
        limit: "Narrative, not event history.",
      },
      {
        id: "NM-016-C5",
        statement: "No work, death date or burial place is recorded in the sources searched.",
        status: "UNKNOWN",
        refs: ["NM-016-JAMI", "NM-016-HILYA", "NM-016-KAWAKIB"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-016-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 15 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-016-JAMI",
        kind: "classical_parallel",
        author: "'Abd al-Rahman Jami (d. 898/1492)",
        title: "Nafahat al-uns min hadarat al-quds",
        locator:
          "Nawal Kishore 1915 lithograph p. [37] (OCR file 00000540); Fath ibn Shakhraf's own entry p. 50 (OCR file 00000527)",
        url: "",
      },
      {
        id: "NM-016-ANSARI",
        kind: "classical_parallel",
        author: "'Abd Allah Ansari (d. 481/1089)",
        title: "Tabaqat al-sufiyya (Persian amali)",
        locator: "Ganjoor section 3",
        url: "https://ganjoor.net/abdullah/tabaghat/sh3",
      },
      {
        id: "NM-016-HILYA",
        kind: "classical_parallel",
        author: "Abu Nu'aym al-Isfahani (d. 430/1038)",
        title: "Hilyat al-awliya' wa-tabaqat al-asfiya'",
        locator: "9:345-347 (Dhu'l-Nun entry)",
        url: "https://raw.githubusercontent.com/OpenITI/0450AH/master/data/0430AbuNucaymIsbahani/0430AbuNucaymIsbahani.HilyatAwliya/0430AbuNucaymIsbahani.HilyatAwliya.JK000022-ara1.mARkdown",
      },
      {
        id: "NM-016-SAFWA",
        kind: "classical_parallel",
        author: "Ibn al-Jawzi (d. 597/1201)",
        title: "Sifat al-safwa",
        locator: "2:444 and 2:488",
        url: "https://raw.githubusercontent.com/OpenITI/0600AH/master/data/0597IbnJawzi/0597IbnJawzi.SifatSafwa/0597IbnJawzi.SifatSafwa.Shamela0012031-ara1.mARkdown",
      },
      {
        id: "NM-016-KAWAKIB",
        kind: "classical_parallel",
        author: "'Abd al-Ra'uf al-Munawi (d. 1031/1622)",
        title: "al-Kawakib al-durriyya fi tarajim al-sada al-sufiyya (al-Tabaqat al-kubra)",
        locator: "entry 233 'Israfil al-Maghribi'",
        url: "https://raw.githubusercontent.com/OpenITI/1050AH/master/data/1031CabdRaufMunawi/1031CabdRaufMunawi.KawakibDurriyya/1031CabdRaufMunawi.KawakibDurriyya.Kraken220208041040-ara1",
      },
      {
        id: "NM-016-MULAQQIN",
        kind: "classical_parallel",
        author: "Ibn al-Mulaqqin (d. 804/1401)",
        title: "Tabaqat al-awliya'",
        locator: "p. 273-274 (entry 'Fath ibn Shakhraf al-Kissi')",
        url: "https://raw.githubusercontent.com/OpenITI/0825AH/master/data/0804IbnMulaqqin/0804IbnMulaqqin.TabaqatAwliya/0804IbnMulaqqin.TabaqatAwliya.Shamela0001347-ara1.completed",
      },
      {
        id: "NM-016-F-HILYA",
        kind: "classical_parallel",
        author: "Abu Nu'aym al-Isfahani (d. 430/1038)",
        title: "Hilyat al-awliya' wa-tabaqat al-asfiya'",
        locator: "9:371 (Dhu'l-Nun entry)",
        url: "https://raw.githubusercontent.com/OpenITI/0450AH/master/data/0430AbuNucaymIsbahani/0430AbuNucaymIsbahani.HilyatAwliya/0430AbuNucaymIsbahani.HilyatAwliya.JK000022-ara1.mARkdown",
      },
    ],
    unresolved: [
      "Whether Ansari's Israfil (elder or brother) and the Hilya's Israfil (disciple) are the same man",
      "Ansari's own Israfil notice in a printed edition of the Tabaqat (the Ganjoor text lacks it)",
      "Death date and burial",
      "Any quoted saying of his own",
    ],
  },
  {
    id: "NM-017",
    entry: 17,
    slug: "abu-al-aswad-al-makki",
    name: "Abu al-Aswad al-Makki",
    original: "أبو الأسود المكي",
    variants: ["Abu'l-Aswad al-Makki", "Abu al-Aswad of Mecca"],
    dates: [],
    roles: ["early Sufi figure in textual tradition", "visitor in an encounter narrative"],
    pages: [15],
    account:
      "Navoi says Abu al-Aswad visited a saintly friend and introduced himself. The man rose, greeted him, and three times passed into an absence from ordinary awareness; Abu al-Aswad interpreted the state as beyond elemental and customary human form, valued the encounter, and left.",
    portrait: [
      "Abu al-Aswad of Mecca is known from one visit. Ansari, followed by Jami and Navoi, calls him one of the early masters, a peer of Junayd and older than him, and gives the story on Junayd's authority.",
      "He went to see a saintly man and said: 'I am your friend, Abu al-Aswad.' The man rose, returned the greeting, and at once passed out of himself, three times over. Abu al-Aswad understood that his host had gone beyond 'earth and water' and ordinary human ways, counted the sight a gift, and left.",
    ],
    biography: [
      "Beyond the nisba al-Makki, nothing is recorded: no full name, teachers, students, travels or death. Being Junayd's elder peer places him in the third/ninth century; Junayd died in 298/910.",
      "Al-Munawi's later collection gives a mirror version in which Abu al-Aswad is the one overwhelmed, swooning for three days when a visitor says 'I love you'. His modern editor found no earlier biography for either Abu al-Aswad, which suggests the late notices depend on Jami.",
    ],
    chronology: [
      {
        date: "3rd / 9th century (relative)",
        event: "Older peer of Junayd (d. 298/910)",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-ANSARI", "NM-017-JAMI"],
      },
      {
        date: "undated",
        event: "Visits a saintly friend and witnesses three absences",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-ANSARI", "NM-017-JAMI", "NM-017-NASOYIM"],
      },
    ],
    teachings: [
      {
        title: "Seeing another's state",
        text: "The lesson is in Abu al-Aswad's reading: he recognises the absence as a sign that the man has passed beyond 'earth and water', the bodily make-up of a human being, and he does not disturb it. The state is described in the sources' own spiritual terms, not diagnosed.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-NASOYIM", "NM-017-JAMI"],
      },
    ],
    relationships: [
      {
        name: "al-Junayd al-Baghdadi",
        type: "contemporary",
        status: "TEXTUALLY_ATTESTED",
        note: "Ansari's 'peer of Junayd and older'; Junayd is the narrator of the visit.",
        refs: ["NM-017-ANSARI"],
      },
      {
        name: "Unnamed saintly host",
        type: "companion",
        status: "TEXTUALLY_ATTESTED",
        note: "Called simply 'azizi' ('a dear one'); not to be guessed.",
        refs: ["NM-017-ANSARI", "NM-017-JAMI", "NM-017-NASOYIM"],
      },
    ],
    works: [],
    worksNote:
      "Ansari, Jami and al-Munawi record one story and no writings, and no work under his name appears in the Arabic biographical collections searched (Sulami, Abu Nu'aym, Ibn al-Jawzi, Ibn al-Mulaqqin).",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote:
      "No death place is recorded. The nisba suggests Mecca but does not establish a grave there.",
    afterlife: [
      "His afterlife is the story itself. Ansari's chain through Junayd gave it authority, Jami kept it, and Navoi carried it into Turkic.",
      "Al-Munawi's reversal, with Abu al-Aswad as the one overcome, shows how a short anecdote could change hands within a single tradition.",
    ],
    claims: [
      {
        id: "NM-017-C1",
        statement:
          "Ansari calls Abu al-Aswad al-Makki an early master, a peer of Junayd and older than him.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-ANSARI"],
        limit: "",
      },
      {
        id: "NM-017-C2",
        statement: "Ansari gives the visit story on Junayd's authority; Jami and Navoi retell it.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-ANSARI", "NM-017-JAMI", "NM-017-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-017-C3",
        statement: "Al-Munawi gives a reversed version in which Abu al-Aswad himself swoons.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-017-KAWAKIB"],
        limit: "Late, OCR text.",
      },
      {
        id: "NM-017-C4",
        statement: "No full name, work, death date or burial is recorded.",
        status: "UNKNOWN",
        refs: ["NM-017-ANSARI", "NM-017-JAMI", "NM-017-KAWAKIB"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-017-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 15 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-017-JAMI",
        kind: "classical_parallel",
        author: "'Abd al-Rahman Jami (d. 898/1492)",
        title: "Nafahat al-uns min hadarat al-quds",
        locator: "Nawal Kishore 1915 lithograph p. [37] (OCR file 00000540)",
        url: "",
      },
      {
        id: "NM-017-ANSARI",
        kind: "classical_parallel",
        author: "'Abd Allah Ansari (d. 481/1089)",
        title: "Tabaqat al-sufiyya (Persian amali)",
        locator: "Ganjoor section 3",
        url: "https://ganjoor.net/abdullah/tabaghat/sh3",
      },
      {
        id: "NM-017-KAWAKIB",
        kind: "classical_parallel",
        author: "'Abd al-Ra'uf al-Munawi (d. 1031/1622)",
        title: "al-Kawakib al-durriyya fi tarajim al-sada al-sufiyya (al-Tabaqat al-kubra)",
        locator: "entries 228 and 26 'Abu al-Aswad al-Makki'",
        url: "https://raw.githubusercontent.com/OpenITI/1050AH/master/data/1031CabdRaufMunawi/1031CabdRaufMunawi.KawakibDurriyya/1031CabdRaufMunawi.KawakibDurriyya.Kraken220208041040-ara1",
      },
    ],
    unresolved: [
      "Full name",
      "Ansari's text checked against a printed edition",
      "Identity of the host",
      "Death and burial",
    ],
  },
  {
    id: "NM-018",
    entry: 18,
    slug: "abu-al-aswad-al-rai",
    name: "Abu al-Aswad al-Ra'i",
    original: "أبو الأسود الراعي",
    variants: [
      "Abu al-Aswad al-Ra'i ('the shepherd')",
      "Abu'l-Aswad al-Ra'i",
      "Abu al-Aswad al-Dar'i / al-Darra'i (al-Munawi's spelling)",
    ],
    dates: [],
    roles: ["early Sufi figure in textual tradition", "desert ascetic in a marvel narrative"],
    pages: [15, 16],
    account:
      "Navoi tells that Abu al-Aswad's sister filled his ablution vessel with milk as he left for the desert. He returned because water was needed for ablution; after she replaced the milk, the vessel thereafter yielded water at ablution and milk when hunger or thirst arose.",
    portrait: [
      "Abu al-Aswad al-Ra'i is distinct in the source sequence from Abu al-Aswad al-Makki. His epithet means the shepherd, and his surviving notice centers on departure for the desert, a sister's provision, and a vessel that alternates between water and milk.",
      "The story is a subsistence marvel shaped by ritual priority: water for ablution is valued before nourishment, then both needs are met. It is not a report that can be operationalized, medically recommended, or used to identify a modern relic.",
    ],
    biography: [
      "Nothing is recorded of his name, dates or region beyond the story. The epithet is spelled al-Ra'i, 'the shepherd', by Ansari, Jami and Navoi, and al-Dar'i or al-Darra'i in al-Munawi's later collection; the OCR text of al-Munawi needs checking against print.",
      "The story exists in three shapes. In Jami and Navoi, his sister fills his ablution vessel with milk; when prayer-time comes he turns back because water matters more, and she refills it. In the Ganjoor text of Ansari he deals with the vessel himself on the road. In al-Munawi he fills it with water from the start. All three end the same way: thereafter the vessel gave water for ablution and milk for hunger or thirst.",
    ],
    chronology: [
      {
        date: "undated (Ansari's first generation)",
        event: "Sets out into the desert with the vessel",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-018-ANSARI", "NM-018-JAMI", "NM-018-NASOYIM"],
      },
    ],
    teachings: [
      {
        title: "Water before milk",
        text: "He turns back because ritual purity comes before nourishment. The marvel then answers both needs. The point is the order of priorities, and it is not a practice to reproduce.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-018-JAMI", "NM-018-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Unnamed sister",
        type: "companion",
        status: "TEXTUALLY_ATTESTED",
        note: "Fills and refills the vessel in Jami and Navoi; absent in al-Munawi.",
        refs: ["NM-018-JAMI", "NM-018-NASOYIM"],
      },
      {
        name: "Abu al-Aswad al-Makki",
        type: "disputed relation",
        status: "TEXTUALLY_ATTESTED",
        note: "Separate notice and epithet in every source; not to be merged.",
        refs: ["NM-018-ANSARI", "NM-018-JAMI"],
      },
    ],
    works: [],
    worksNote:
      "He is a man of one story in Ansari, Jami and al-Munawi, and the Arabic Sufi biographies searched (Sulami, Abu Nu'aym, Ibn al-Jawzi, Ibn al-Mulaqqin) give no entry and no writings under either spelling of his epithet.",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote:
      "The story is set in 'the desert' (badiya) with no named place. No death or grave is recorded in Ansari, Jami or al-Munawi.",
    afterlife: [
      "The notice travelled from Ansari through Jami into Navoi with its domestic opening intact. Al-Munawi's later retelling drops the sister, a sign of how the story was simplified.",
    ],
    claims: [
      {
        id: "NM-018-C1",
        statement:
          "Ansari, Jami and Navoi preserve a distinct Abu al-Aswad al-Ra'i and the water-and-milk vessel.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-018-ANSARI", "NM-018-JAMI", "NM-018-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-018-C2",
        statement:
          "The story's opening varies: the sister refills the vessel (Jami, Navoi), he changes it himself (Ansari, Ganjoor text), or he fills it with water from the start (al-Munawi).",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-018-JAMI", "NM-018-ANSARI", "NM-018-KAWAKIB"],
        limit: "Ansari to be checked in print.",
      },
      {
        id: "NM-018-C3",
        statement: "The vessel is a devotional marvel, not instruction or a relic.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-018-JAMI", "NM-018-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-018-C4",
        statement: "No name, date, place, work or burial is recorded.",
        status: "UNKNOWN",
        refs: ["NM-018-ANSARI", "NM-018-JAMI", "NM-018-KAWAKIB"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-018-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "pages 15, 16 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-018-JAMI",
        kind: "classical_parallel",
        author: "'Abd al-Rahman Jami (d. 898/1492)",
        title: "Nafahat al-uns min hadarat al-quds",
        locator: "Nawal Kishore 1915 lithograph p. [37] (OCR file 00000540)",
        url: "",
      },
      {
        id: "NM-018-ANSARI",
        kind: "classical_parallel",
        author: "'Abd Allah Ansari (d. 481/1089)",
        title: "Tabaqat al-sufiyya (Persian amali)",
        locator: "Ganjoor section 3",
        url: "https://ganjoor.net/abdullah/tabaghat/sh3",
      },
      {
        id: "NM-018-KAWAKIB",
        kind: "classical_parallel",
        author: "'Abd al-Ra'uf al-Munawi (d. 1031/1622)",
        title: "al-Kawakib al-durriyya fi tarajim al-sada al-sufiyya (al-Tabaqat al-kubra)",
        locator: "entry 229 'Abu al-Aswad al-Dar'i'",
        url: "https://raw.githubusercontent.com/OpenITI/1050AH/master/data/1031CabdRaufMunawi/1031CabdRaufMunawi.KawakibDurriyya/1031CabdRaufMunawi.KawakibDurriyya.Kraken220208041040-ara1",
      },
    ],
    unresolved: [
      "Correct form of the epithet (al-Ra'i or al-Dar'i)",
      "Ansari's wording in a printed edition",
      "Dates and region",
    ],
  },
  {
    id: "NM-019",
    entry: 19,
    slug: "abu-yaqub-al-hashimi",
    name: "Abu Ya'qub al-Hashimi",
    original: "أبو يعقوب الهاشمي",
    variants: ["Abu Yaqub al-Hashimi", "Abu Ya'qub the Hashimite"],
    dates: [],
    roles: ["companion of Dhu'l-Nun in textual tradition", "early Sufi narrator"],
    pages: [16],
    account:
      "Abu Ya'qub says he walked with Dhu'l-Nun on a festival day as people returned joyfully from prayer. Dhu'l-Nun observed that they rejoiced after fulfilling Ramadan's trust without knowing whether it had been accepted and proposed withdrawing to weep for them.",
    portrait: [
      "Abu Ya'qub al-Hashimi is preserved as the first-person witness to one Eid encounter with Dhu'l-Nun. The scene turns public celebration toward uncertainty about acceptance, making Abu Ya'qub's narrative memory more securely visible than his biography.",
      "Searches surfaced homonymous hadith transmitters, including men named Ishaq in Hashimite networks. Their dates and identities do not establish a match, and one early candidate is incompatible with companionship with Dhu'l-Nun. This dossier therefore refuses conflation.",
    ],
    biography: [
      "The sources give only the kunya and the nisba. Al-Munawi calls him 'one of the great companions of Dhu'l-Nun', which places him in Egypt before 245/859-60, but that rests on this one story.",
      "The same name belongs to an Abbasid prince, Ishaq ibn Sulayman ibn 'Ali, Abu Ya'qub al-Hashimi, governor of Medina, Basra and Egypt for Harun al-Rashid (Tarikh Baghdad 7:339). Nothing links him to Dhu'l-Nun, and he is not identified with the narrator here.",
    ],
    chronology: [
      {
        date: "before 245 AH / 859-60 CE (conditional)",
        event: "Walks with Dhu'l-Nun on the day of Eid after Ramadan",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-JAMI", "NM-019-NASOYIM"],
      },
    ],
    teachings: [
      {
        title: "Joy and acceptance",
        text: "The people rejoice because they have discharged Ramadan's trust; Dhu'l-Nun says they do not know whether it was accepted, and invites Abu Ya'qub to step aside and weep for them. The teaching is Dhu'l-Nun's; Abu Ya'qub is the witness who remembered it.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-JAMI", "NM-019-NASOYIM"],
      },
      {
        title: "Ansari's comment",
        text: "Jami adds Ansari's gloss: this is the story of the jewel and the jeweller. Those who do not know the jewel's worth handle it carelessly; those who do are afraid to pierce it.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-JAMI", "NM-019-KAWAKIB"],
      },
    ],
    relationships: [
      {
        name: "Dhu'l-Nun al-Misri",
        type: "companion",
        status: "TEXTUALLY_ATTESTED",
        note: "The only recorded relation.",
        refs: ["NM-019-JAMI", "NM-019-NASOYIM", "NM-019-KAWAKIB"],
      },
      {
        name: "Ishaq ibn Sulayman al-Hashimi",
        type: "disputed relation",
        status: "UNVERIFIED",
        note: "Abbasid namesake; no evidence of identity.",
        refs: ["NM-019-TBAGHDAD"],
      },
    ],
    works: [],
    worksNote:
      "Jami and al-Munawi record only his report of Dhu'l-Nun's words, and none of the classical collections searched names a book or saying of his own.",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote:
      "His death is not mentioned in Jami or al-Munawi, and with no full name there is nothing to trace in the cemetery literature of Egypt.",
    afterlife: [
      "He survives as the companion who remembered one of Dhu'l-Nun's sharpest sayings. Al-Munawi's editor points to Ibn al-Jawzi's Sifat al-safwa and Ibn al-Athir's al-Mukhtar for earlier notices, which still need checking.",
      "Because his name matches an Abbasid prince, careless indexing could turn a Sufi witness into a governor. The profile keeps them apart.",
    ],
    claims: [
      {
        id: "NM-019-C1",
        statement:
          "Jami and Navoi preserve Abu Ya'qub al-Hashimi as the narrator of an Eid walk with Dhu'l-Nun.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-JAMI", "NM-019-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-019-C2",
        statement: "The saying is Dhu'l-Nun's; Abu Ya'qub is the witness.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-JAMI", "NM-019-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-019-C3",
        statement: "Al-Munawi calls him one of the great companions of Dhu'l-Nun.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-019-KAWAKIB"],
        limit: "Late; based on the same story.",
      },
      {
        id: "NM-019-C4",
        statement:
          "He is not identified with the Abbasid prince Ishaq ibn Sulayman, Abu Ya'qub al-Hashimi.",
        status: "UNVERIFIED",
        refs: ["NM-019-TBAGHDAD"],
        limit: "Non-identification by default.",
      },
      {
        id: "NM-019-C5",
        statement: "No work, death date or burial is recorded.",
        status: "UNKNOWN",
        refs: ["NM-019-JAMI", "NM-019-KAWAKIB"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-019-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 16 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-019-JAMI",
        kind: "classical_parallel",
        author: "'Abd al-Rahman Jami (d. 898/1492)",
        title: "Nafahat al-uns min hadarat al-quds",
        locator:
          "Nawal Kishore 1915 lithograph p. [37] (OCR file 00000540) to p. 38 (OCR file 00000539)",
        url: "",
      },
      {
        id: "NM-019-KAWAKIB",
        kind: "classical_parallel",
        author: "'Abd al-Ra'uf al-Munawi (d. 1031/1622)",
        title: "al-Kawakib al-durriyya fi tarajim al-sada al-sufiyya (al-Tabaqat al-kubra)",
        locator: "entries 224 and 138 'Abu Ya'qub al-Hashimi'",
        url: "https://raw.githubusercontent.com/OpenITI/1050AH/master/data/1031CabdRaufMunawi/1031CabdRaufMunawi.KawakibDurriyya/1031CabdRaufMunawi.KawakibDurriyya.Kraken220208041040-ara1",
      },
      {
        id: "NM-019-TBAGHDAD",
        kind: "classical_parallel",
        author: "al-Khatib al-Baghdadi (d. 463/1071)",
        title: "Tarikh Baghdad",
        locator: "7:339 (entry 'Ishaq ibn Sulayman ... Abu Ya'qub al-Hashimi')",
        url: "https://raw.githubusercontent.com/OpenITI/0475AH/master/data/0463KhatibBaghdadi/0463KhatibBaghdadi.TarikhBaghdad/0463KhatibBaghdadi.TarikhBaghdad.Shamela0000736-ara2.mARkdown",
      },
    ],
    unresolved: [
      "Notices cited by al-Munawi's editor: Sifat al-safwa 2:243 (not found under this name in the OpenITI text) and Ibn al-Athir, al-Mukhtar",
      "Full name",
      "Death and burial",
    ],
  },
  {
    id: "NM-020",
    entry: 20,
    slug: "walid-ibn-abd-allah-al-saqqa",
    name: "Walid ibn Abd Allah al-Saqqa",
    original: "الوليد بن عبد الله السقاء",
    variants: ["al-Walid ibn Abd Allah al-Saqqa", "Walid al-Saqqa", "Abu Ishaq al-Saqqa"],
    dates: [
      {
        label: "death",
        start: 932,
        end: 938,
        calendar: "CE (320 AH, variant 326 AH)",
        status: "DISPUTED",
      },
    ],
    roles: [
      "Sufi teacher in textual tradition",
      "companion of Dhu'l-Nun in textual tradition",
      "teacher on remembrance and poverty",
    ],
    pages: [16],
    account:
      "Navoi gives Walid the kunya Abu Ishaq and places him among Dhu'l-Nun's companions. Walid reports Dhu'l-Nun's racialized marvel about a Black man from the Zanj and a saying that remembrance severs an attribute; Abu Abd Allah al-Razi then asks Walid about poverty, which Walid defines as admitting nothing other than the Real into the mind.",
    portrait: [
      "Walid al-Saqqa's dossier has two distinct voices. He transmits sayings from Dhu'l-Nun, then answers Abu Abd Allah al-Razi in his own name about spiritual poverty and accepts responsibility for the wording at Judgment.",
      "The Zanj story is retained as a racialized report from the source history, not as an endorsed association between whiteness and sanctity. Editorial separation is essential here: the source's marvel, Walid's doctrine of poverty, and modern ethical framing cannot be collapsed.",
    ],
    biography: [
      "Jami and Ibn al-Mulaqqin both count him among Dhu'l-Nun's companions. Jami dates his death to 320/932, 'and it is said 326/937-38'; Ibn al-Mulaqqin gives 320 alone.",
      "Dhu'l-Nun died in 245/859-60. If Walid knew him in person and died in 320, he outlived his teacher by seventy-five lunar years, possible only if he was very young in Dhu'l-Nun's circle. The dates and the companionship are therefore kept with a chronology flag, not harmonised.",
    ],
    chronology: [
      {
        date: "before 245 AH / 859-60 CE (conditional)",
        event: "Companion of Dhu'l-Nun; transmits his sayings",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN", "NM-020-NASOYIM"],
      },
      {
        date: "undated",
        event: "Answers Abu 'Abd Allah al-Razi on poverty",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
      },
      {
        date: "320 AH / 932 CE (variant 326 / 937-38)",
        event: "Dies",
        status: "DISPUTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
      },
    ],
    teachings: [
      {
        title: "Poverty as an undivided mind",
        text: "Asked about poverty, he says the name of 'poor' belongs only to the one whose mind has never admitted anything but God, and that he will answer for this on the Day of Resurrection (Jami, Navoi). Ibn al-Mulaqqin's version: no one deserves the name until he is certain that no one will come to the Resurrection poorer before God than he.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN", "NM-020-NASOYIM"],
      },
      {
        title: "Remembrance that removes an attribute",
        text: "Transmitted from Dhu'l-Nun: whoever truly remembers God has an attribute of his own taken from him. Walid is the transmitter, not the author.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-NASOYIM"],
      },
      {
        title: "The Zanj report",
        text: "Dhu'l-Nun tells of a Black man of the Zanj whose face turned white whenever he said 'Allah'. The story uses colour as a sign of inner light, in a racialized idiom of its period. It is recorded as a source report and not repeated as theology or praise.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-020-JAMI", "NM-020-NASOYIM"],
      },
    ],
    relationships: [
      {
        name: "Dhu'l-Nun al-Misri",
        type: "companion",
        status: "TEXTUALLY_ATTESTED",
        note: "Chronologically stretched by the 320 death date.",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN", "NM-020-NASOYIM"],
      },
      {
        name: "Abu 'Abd Allah al-Razi",
        type: "companion",
        status: "TEXTUALLY_ATTESTED",
        note: "The questioner; identity not resolved among several men of this name.",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
      },
    ],
    works: [],
    worksNote:
      "Jami and Ibn al-Mulaqqin preserve two sayings and a short story, transmitted orally, and neither of them names any book of his.",
    burial: {
      status: "unknown",
      site: "UNKNOWN",
      place: "UNKNOWN",
      country: "UNKNOWN",
      pilgrimage: "BURIAL_UNKNOWN",
      notes: [],
      alternatives: [],
    },
    burialNote:
      "Jami and Ibn al-Mulaqqin give a death year but no place. Without a city, there is no grave tradition to examine.",
    afterlife: [
      "Walid is the hinge between Dhu'l-Nun's sayings and a later question on poverty. Jami's two death dates give him a chronology and at the same time expose the strain in a direct-companion reading.",
      "The Zanj report needs its own note in any public version: keeping a difficult source for study does not mean repeating its colour symbolism as praise.",
    ],
    claims: [
      {
        id: "NM-020-C1",
        statement:
          "Jami, Ibn al-Mulaqqin and Navoi identify Walid al-Saqqa, kunya Abu Ishaq, as a companion of Dhu'l-Nun.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN", "NM-020-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-020-C2",
        statement: "Jami dates his death to 320, 'and it is said 326'; Ibn al-Mulaqqin gives 320.",
        status: "DISPUTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
        limit: "",
      },
      {
        id: "NM-020-C3",
        statement:
          "A death in 320 is seventy-five years after Dhu'l-Nun's; direct companionship requires that he was very young.",
        status: "PROBABLE",
        refs: ["NM-020-JAMI"],
        limit: "Chronology flag.",
      },
      {
        id: "NM-020-C4",
        statement:
          "He answered Abu 'Abd Allah al-Razi on poverty; the wording differs between Jami and Ibn al-Mulaqqin.",
        status: "TEXTUALLY_ATTESTED",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
        limit: "",
      },
      {
        id: "NM-020-C5",
        statement:
          "The Zanj story is a racialized marvel transmitted from Dhu'l-Nun and is not endorsed.",
        status: "TRADITIONAL_ACCOUNT",
        refs: ["NM-020-JAMI", "NM-020-NASOYIM"],
        limit: "",
      },
      {
        id: "NM-020-C6",
        statement: "No work, death place or burial is recorded.",
        status: "UNKNOWN",
        refs: ["NM-020-JAMI", "NM-020-MULAQQIN"],
        limit: "",
      },
    ],
    sources: [
      {
        id: "NM-020-NASOYIM",
        kind: "nasoyim",
        author: "Alisher Navoi",
        title: "Nasoyim ul-muhabbat (1495-96)",
        locator: "page 16 of the modern Uzbek reading edition",
        url: "",
      },
      {
        id: "NM-020-JAMI",
        kind: "classical_parallel",
        author: "'Abd al-Rahman Jami (d. 898/1492)",
        title: "Nafahat al-uns min hadarat al-quds",
        locator: "p. 38 (OCR file 00000539)",
        url: "",
      },
      {
        id: "NM-020-MULAQQIN",
        kind: "classical_parallel",
        author: "Ibn al-Mulaqqin (d. 804/1401)",
        title: "Tabaqat al-awliya'",
        locator: "p. 226-227 (among the companions of Dhu'l-Nun, in his entry)",
        url: "https://raw.githubusercontent.com/OpenITI/0825AH/master/data/0804IbnMulaqqin/0804IbnMulaqqin.TabaqatAwliya/0804IbnMulaqqin.TabaqatAwliya.Shamela0001347-ara1.completed",
      },
    ],
    unresolved: [
      "Identity of Abu 'Abd Allah al-Razi",
      "Place of death",
      "Whether the 320/326 dates belong to this Walid or to a later namesake",
      "Ansari's notice (not in the Ganjoor text)",
    ],
  },
];
