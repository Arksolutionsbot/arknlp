/**
 * Arabic stop words list
 *
 * Comprehensive set of MSA + Gulf dialect stop words.
 * Sources: NLTK Arabic corpus, manual Gulf dialect additions
 */

export const STOP_WORDS = new Set([
  // Particles and prepositions
  "في",
  "من",
  "إلى",
  "على",
  "عن",
  "مع",
  "بين",
  "حتى",
  "منذ",
  "خلال",
  "عند",
  "لدى",
  "ضد",
  "نحو",
  "حول",
  "دون",
  "فوق",
  "تحت",
  "أمام",
  "وراء",
  "قبل",
  "بعد",

  // Pronouns
  "أنا",
  "أنت",
  "أنتِ",
  "هو",
  "هي",
  "نحن",
  "أنتم",
  "هم",
  "هن",
  "هذا",
  "هذه",
  "ذلك",
  "تلك",
  "هؤلاء",
  "أولئك",

  // Conjunctions
  "و",
  "أو",
  "ثم",
  "لكن",
  "بل",
  "لا",
  "ما",
  "لم",
  "لن",
  "إن",
  "أن",
  "كي",
  "حين",
  "إذا",
  "إذ",
  "لو",

  // Verbs / auxiliaries
  "كان",
  "كانت",
  "يكون",
  "تكون",
  "ليس",
  "ليست",
  "كانوا",
  "يكونون",

  // Common words
  "الذي",
  "التي",
  "الذين",
  "اللذين",
  "اللتين",
  "اللواتي",
  "كل",
  "بعض",
  "غير",
  "أي",
  "كيف",
  "أين",
  "متى",
  "لماذا",
  "ماذا",

  // Definite article and attached particles
  "ال",
  "لل",
  "بال",
  "وال",
  "فال",
  "كال",

  // Numbers as words
  "واحد",
  "اثنان",
  "ثلاثة",
  "أربعة",
  "خمسة",

  // Common filler
  "يا",
  "قد",
  "سوف",
  "سـ",
  "فقط",
  "أيضاً",
  "جداً",
  "هنا",
  "هناك",
  "الآن",

  // Gulf dialect additions
  "شو",   // what (Gulf)
  "ليش",  // why (Gulf)
  "وين",  // where (Gulf)
  "هالـ",  // this (Gulf)
  "يالله", // come on
  "عاد",  // so/then
  "يعني", // I mean
  "خلاص", // enough/done
  "إنشاء الله", // inshallah
  "ان شاء الله",
  "الله",
  "بس",   // but/just (Gulf)
  "أهم",  // most important
  "مال",  // of/belonging to (Gulf)
  "حق",   // for (Gulf)
  "زين",  // good/ok (Gulf)
  "اوكي",  // ok
]);
