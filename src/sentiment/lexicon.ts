/**
 * Arabic Sentiment Lexicon
 *
 * Curated Arabic-native word scores.
 * Scale: -5 (most negative) to +5 (most positive)
 *
 * Sources: Manual curation from Arabic social media corpora,
 * Gulf dialect expressions, and MSA sentiment literature.
 *
 * NOT a machine translation of AFINN — these are Arabic-first scores.
 */

// ── MSA (Modern Standard Arabic) ──────────────────────────────────

export const MSA_LEXICON: Record<string, number> = {
  // Strongly positive (+4 to +5)
  "ممتاز": 5,
  "رائع": 5,
  "مذهل": 5,
  "استثنائي": 5,
  "متميز": 4,
  "مبدع": 4,
  "عبقري": 4,
  "بارع": 4,
  "مثالي": 5,
  "فريد": 4,

  // Positive (+2 to +3)
  "جيد": 3,
  "حسن": 3,
  "جميل": 3,
  "سعيد": 3,
  "سعادة": 3,
  "فرح": 3,
  "نجاح": 3,
  "ناجح": 3,
  "مفيد": 2,
  "مهم": 2,
  "موافق": 2,
  "صحيح": 2,
  "ايجابي": 3,
  "محبوب": 3,
  "حب": 3,
  "أحب": 3,
  "شكر": 2,
  "شكراً": 2,
  "تقدير": 2,
  "احترام": 2,
  "تفوق": 3,
  "انجاز": 3,
  "تطور": 2,
  "نمو": 2,
  "ربح": 2,
  "فوز": 3,
  "تحسن": 2,
  "أمل": 2,
  "تفاؤل": 3,
  "سلام": 3,
  "أمان": 2,
  "ثقة": 2,
  "قوة": 2,
  "جودة": 2,
  "نظيف": 2,
  "سريع": 1,
  "ذكي": 2,
  "عدل": 3,

  // Mildly positive (+1)
  "عادي": 1,
  "مقبول": 1,
  "لا بأس": 1,
  "معقول": 1,
  "كافي": 1,

  // Mildly negative (-1 to -2)
  "صعب": -1,
  "بطيء": -1,
  "ضعيف": -2,
  "قليل": -1,
  "ناقص": -1,
  "مشكلة": -2,
  "مشاكل": -2,
  "خطأ": -2,
  "غلط": -2,
  "قلق": -2,
  "متأخر": -1,
  "تأخير": -2,
  "غالي": -1,
  "معقد": -1,
  "مزعج": -2,
  "ملل": -2,

  // Negative (-3)
  "سيء": -3,
  "سيئة": -3,
  "فشل": -3,
  "فاشل": -3,
  "خسارة": -3,
  "ضرر": -3,
  "ظلم": -3,
  "كذب": -3,
  "كاذب": -3,
  "سرقة": -3,
  "غش": -3,
  "خيانة": -3,
  "حزن": -3,
  "حزين": -3,
  "ألم": -3,
  "مريض": -2,
  "خوف": -3,
  "خائف": -3,
  "غضب": -3,
  "غاضب": -3,
  "كره": -3,
  "أكره": -3,
  "عنف": -3,
  "حرب": -3,
  "فقر": -3,
  "بؤس": -3,
  "يأس": -3,
  "إحباط": -3,

  // Strongly negative (-4 to -5)
  "كارثة": -5,
  "كارثي": -5,
  "فظيع": -5,
  "مروع": -5,
  "بشع": -4,
  "قبيح": -4,
  "مقرف": -4,
  "مقزز": -4,
  "تعيس": -4,
  "دمار": -5,
  "إرهاب": -5,
  "فساد": -4,
  "جريمة": -4,
  "قتل": -5,
  "موت": -4,
  "انهيار": -4,
};

// ── Gulf Dialect ───────────────────────────────────────────────────

export const GULF_LEXICON: Record<string, number> = {
  // Positive Gulf expressions
  "حلو": 3,
  "خوش": 3,       // good (Gulf/Iraqi)
  "زين": 2,       // good/fine
  "تمام": 3,      // perfect
  "يزاك الله خير": 4, // may God reward you
  "ماشاء الله": 4,
  "ما شاء الله": 4,
  "الحمد لله": 3,
  "الله يعطيك العافية": 3,
  "مبروك": 4,
  "عفيه": 3,      // well done (Gulf)
  "صاحي": 2,      // alert/awake (Gulf, positive connotation)
  "فله": 3,       // awesome/fun (Gulf slang)
  "طناخ": 4,      // amazing (Emirati slang)
  "خطير": 3,      // lit: dangerous, but Gulf = awesome
  "اسطوري": 4,    // legendary
  "حبيبي": 2,
  "فنان": 3,      // artist — "you're an artist" = great

  // Negative Gulf expressions
  "حرام": -2,
  "مب زين": -2,   // not good (Gulf)
  "ما يصير": -2,  // can't be / shouldn't happen
  "خايس": -3,     // rotten/bad (Gulf)
  "مب حلو": -2,   // not nice
  "زفت": -4,      // tar = very bad (Gulf slang)
  "خربان": -3,    // broken/messed up
  "طفش": -2,      // bored/annoyed (Gulf)
  "يقهر": -3,     // infuriating
  "قهر": -3,
  "حسافة": -2,    // what a pity
  "خسارة": -3,    // loss/what a waste
  "معفن": -4,     // rotten
  "تافه": -3,     // trivial/worthless
  "وضيع": -4,     // lowly/despicable
  "مخيس": -3,     // pathetic (Gulf)
};

// ── Negation words ─────────────────────────────────────────────────

export const NEGATION_WORDS = new Set([
  "لا",
  "لم",
  "لن",
  "ليس",
  "ليست",
  "ما",
  "مش",    // Egyptian/Levantine
  "مو",    // Gulf
  "مب",    // Gulf (Emirati)
  "غير",
  "بدون",
  "عدم",
]);

// ── Intensifiers ───────────────────────────────────────────────────

export const INTENSIFIERS: Record<string, number> = {
  "جداً": 1.5,
  "جدا": 1.5,
  "كثير": 1.3,
  "مرة": 1.5,     // Gulf: "مرة حلو" = very nice
  "وايد": 1.5,    // Gulf: "وايد زين" = very good
  "أوي": 1.4,     // Egyptian: very
  "مرره": 1.5,    // Gulf variant
  "فعلاً": 1.2,
  "حقاً": 1.2,
  "للغاية": 1.5,
  "بشكل": 1.1,
  "كلش": 1.5,     // Iraqi: very
  "هالقد": 1.3,   // Gulf: this much
};
