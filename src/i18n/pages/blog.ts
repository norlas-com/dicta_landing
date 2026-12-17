import type { Locale } from "../locales";
import type { Topic } from "../../lib/blog-topics";

export interface BlogCopy {
  navLabel: string;
  indexTitle: string;
  indexDescription: string;
  h1: string;
  sub: string;
  empty: string;
  home: string;
  readMin: (n: number) => string;
  readMore: string;
  alsoIn: string;
  related: string;
  updated: string;
  ctaTitle: string;
  ctaSub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  latest: string;
  allPosts: string;
  startCardTitle: string;
  startCardBody: string;
  seeProduct: (name: string) => string;
  langName: Record<Locale, string>;
  rssTitle: string;
  /** Post byline label ("Written by") and the table-of-contents heading. */
  writtenBy: string;
  inThisPost: string;
  /** Chip that clears the topic filter. */
  allTopics: string;
  topicsLabel: string;
  topics: Record<Topic, string>;
  /** <title> (50-60 chars, with search keywords) and meta description of /blog/topic/<topic>. */
  topicMeta: Record<Topic, { title: string; description: string }>;
}

export const blogCopy: Record<Locale, BlogCopy> = {
  uz: {
    navLabel: "Blog",
    indexTitle: "Blog: majlis xulosasi, transkripsiya va AI yordamchi — Dicta",
    indexDescription:
      "Uchrashuvlarni yozib olish, ovozni matnga aylantirish va majlis xulosasini avtomatlashtirish bo'yicha amaliy qo'llanmalar.",
    h1: "Dicta blogi",
    sub: "Uchrashuvlarni yozib olish, ovozni matnga aylantirish va majlis xulosalarini avtomatlashtirish bo'yicha amaliy maqolalar.",
    empty: "Hozircha bu tilda maqolalar yo'q. Tez orada qo'shamiz.",
    home: "Bosh sahifa",
    readMin: (n) => `${n} daqiqa o'qish`,
    readMore: "O'qish",
    alsoIn: "Bu maqola boshqa tillarda",
    related: "O'xshash maqolalar",
    updated: "Yangilangan",
    ctaTitle: "Dicta'ni o'zingiz sinab ko'ring",
    ctaSub: "Yozib oling, transkripsiya va AI xulosani oling: kim nima dedi va kim nimani qilishi kerak. Ro'yxatdan o'tish bepul.",
    ctaPrimary: "Bepul boshlash",
    ctaSecondary: "Ilovani yuklab olish",
    latest: "Eng yangi",
    allPosts: "Barcha maqolalar",
    startCardTitle: "Keyingi uchrashuvda Dicta’ni sinang",
    startCardBody: "Bepul hisob oching va keyingi uchrashuvingizni yozib oling.",
    seeProduct: (n) => `Batafsil: ${n}`,
    langName: { uz: "O'zbekcha", ru: "Русский", en: "English", ar: "العربية" },
    rssTitle: "Dicta blogi",
    writtenBy: "Muallif",
    inThisPost: "Maqolada",
    allTopics: "Barchasi",
    topicsLabel: "Mavzular",
    topics: { comparisons: "Taqqoslashlar", guides: "Qo'llanmalar", education: "Ta'lim" },
    topicMeta: {
      comparisons: {
        title: "Taqqoslash: Zoom analogi va AI transkripsiya — Dicta",
        description: "Dicta va boshqa vositalarni taqqoslash: Zoom analogi, Aisha AI, Evernote, Copy AI. Oʻzbek tilida uchrashuvni yozib olish va transkripsiya.",
      },
      guides: {
        title: "Qo'llanmalar: uchrashuvni yozib olish va xulosa — Dicta",
        description: "Amaliy qoʻllanmalar: Zoom va Meet uchrashuvini yozib olish, ovozni matnga aylantirish, majlis xulosasini avtomatik yozish va AI yordamchi.",
      },
      education: {
        title: "Ma'ruzani yozib olish va konspekt: ta'lim maqolalari — Dicta",
        description: "Talabalar uchun: ma'ruzani yozib olish, ovozni matnga aylantirish va AI yordamida konspekt tuzish boʻyicha maqolalar.",
      },
    },
  },
  ru: {
    navLabel: "Блог",
    indexTitle: "Блог: протокол совещания, расшифровка и ИИ-ассистент — Dicta",
    indexDescription:
      "Практические материалы о записи встреч, расшифровке аудио в текст и автоматическом протоколе совещания.",
    h1: "Блог Dicta",
    sub: "Практические статьи о записи встреч, расшифровке аудио и автоматических протоколах совещаний.",
    empty: "На этом языке статей пока нет. Скоро добавим.",
    home: "Главная",
    readMin: (n) => `${n} мин чтения`,
    readMore: "Читать",
    alsoIn: "Эта статья на других языках",
    related: "Похожие статьи",
    updated: "Обновлено",
    ctaTitle: "Попробуйте Dicta сами",
    ctaSub: "Запись, расшифровка и ИИ-резюме: кто что сказал и кто что должен сделать. Регистрация бесплатная.",
    ctaPrimary: "Начать бесплатно",
    ctaSecondary: "Скачать приложение",
    latest: "Новое",
    allPosts: "Все статьи",
    startCardTitle: "Попробуйте Dicta на следующей встрече",
    startCardBody: "Создайте бесплатный аккаунт и запишите свою следующую встречу.",
    seeProduct: (n) => `Подробнее: ${n}`,
    langName: { uz: "O'zbekcha", ru: "Русский", en: "English", ar: "العربية" },
    rssTitle: "Блог Dicta",
    writtenBy: "Автор",
    inThisPost: "В статье",
    allTopics: "Все",
    topicsLabel: "Темы",
    topics: { comparisons: "Сравнения", guides: "Руководства", education: "Обучение" },
    topicMeta: {
      comparisons: {
        title: "Сравнения: аналоги Zoom и ИИ-расшифровка встреч — Dicta",
        description: "Сравнение Dicta с Zoom, Aisha AI, Evernote и Copy AI: запись встреч и расшифровка аудио в текст, в том числе на узбекском.",
      },
      guides: {
        title: "Руководства: запись встреч и протокол совещания — Dicta",
        description: "Практические руководства: запись Zoom и Google Meet, расшифровка аудио в текст, автоматический протокол совещания и ИИ-ассистент.",
      },
      education: {
        title: "Обучение: запись лекций и конспект из аудио — Dicta",
        description: "Статьи для студентов: как записать лекцию, расшифровать аудио в текст и составить конспект с помощью ИИ.",
      },
    },
  },
  en: {
    navLabel: "Blog",
    indexTitle: "Blog: AI meeting notes, transcription and minutes — Dicta",
    indexDescription:
      "Practical guides on recording meetings, transcribing audio to text and automating meeting minutes, including in Uzbek.",
    h1: "The Dicta blog",
    sub: "Practical guides on recording meetings, transcribing audio and automating meeting minutes.",
    empty: "There are no articles in this language yet. Check back soon.",
    home: "Home",
    readMin: (n) => `${n} min read`,
    readMore: "Read",
    alsoIn: "This article in other languages",
    related: "Related articles",
    updated: "Updated",
    ctaTitle: "Try Dicta yourself",
    ctaSub: "Record, transcribe and get an AI summary: who said what and who owes what. Signing up is free.",
    ctaPrimary: "Start free",
    ctaSecondary: "Download the app",
    latest: "Latest",
    allPosts: "All posts",
    startCardTitle: "Try Dicta on your next call",
    startCardBody: "Create a free account and record your next meeting.",
    seeProduct: (n) => `See ${n}`,
    langName: { uz: "O'zbekcha", ru: "Русский", en: "English", ar: "العربية" },
    rssTitle: "The Dicta blog",
    writtenBy: "Written by",
    inThisPost: "In this post",
    allTopics: "All",
    topicsLabel: "Topics",
    topics: { comparisons: "Comparisons", guides: "Guides", education: "Education" },
    topicMeta: {
      comparisons: {
        title: "Zoom alternative and AI transcription comparisons — Dicta",
        description: "Dicta compared with Zoom, Aisha AI, Evernote and Copy AI: meeting recording, speech-to-text and AI meeting notes, including in Uzbek.",
      },
      guides: {
        title: "Guides: record meetings and write AI meeting notes — Dicta",
        description: "Practical guides: record Zoom and Google Meet calls, convert audio to text, write meeting minutes automatically and use an AI notetaker.",
      },
      education: {
        title: "Education: record lectures, turn them into notes — Dicta",
        description: "For students: how to record a lecture, transcribe the audio to text and build study notes with AI.",
      },
    },
  },
  ar: {
    navLabel: "المدونة",
    indexTitle: "المدونة: ملاحظات الاجتماعات بالذكاء الاصطناعي والتفريغ النصي — Dicta",
    indexDescription:
      "أدلة عملية حول تسجيل الاجتماعات وتحويل الصوت إلى نص وأتمتة محاضر الاجتماعات.",
    h1: "مدونة Dicta",
    sub: "أدلة عملية حول تسجيل الاجتماعات وتحويل الصوت إلى نص وأتمتة محاضر الاجتماعات.",
    empty: "لا توجد مقالات بهذه اللغة بعد. سنضيفها قريبًا.",
    home: "الرئيسية",
    readMin: (n) => `القراءة: ${n} د`,
    readMore: "اقرأ",
    alsoIn: "هذا المقال بلغات أخرى",
    related: "مقالات ذات صلة",
    updated: "تم التحديث",
    ctaTitle: "جرّب Dicta بنفسك",
    ctaSub: "سجّل واحصل على تفريغ نصي وملخص بالذكاء الاصطناعي: من قال ماذا ومن عليه ماذا. التسجيل مجاني.",
    ctaPrimary: "ابدأ مجانًا",
    ctaSecondary: "حمّل التطبيق",
    latest: "الأحدث",
    allPosts: "كل المقالات",
    startCardTitle: "جرّب Dicta في اجتماعك القادم",
    startCardBody: "أنشئ حسابًا مجانيًا وسجّل اجتماعك القادم.",
    seeProduct: (n) => `اطّلع على ${n}`,
    langName: { uz: "O'zbekcha", ru: "Русский", en: "English", ar: "العربية" },
    rssTitle: "مدونة Dicta",
    writtenBy: "بقلم",
    inThisPost: "في هذا المقال",
    allTopics: "الكل",
    topicsLabel: "المواضيع",
    topics: { comparisons: "مقارنات", guides: "أدلة", education: "التعليم" },
    topicMeta: {
      comparisons: {
        title: "مقارنات: بدائل Zoom وأدوات التفريغ النصي بالذكاء الاصطناعي — Dicta",
        description: "مقارنة Dicta مع Zoom وAisha AI وEvernote وCopy AI: تسجيل الاجتماعات وتحويل الصوت إلى نص وملاحظات الاجتماعات بالذكاء الاصطناعي.",
      },
      guides: {
        title: "أدلة: تسجيل الاجتماعات ومحضر الاجتماع بالذكاء الاصطناعي — Dicta",
        description: "أدلة عملية: تسجيل اجتماعات Zoom وGoogle Meet وتحويل الصوت إلى نص وكتابة محضر الاجتماع تلقائيًا.",
      },
      education: {
        title: "التعليم: تسجيل المحاضرات وتحويلها إلى ملاحظات دراسية — Dicta",
        description: "للطلاب: كيف تسجّل محاضرة وتحوّل الصوت إلى نص وتعدّ ملاحظات دراسية بمساعدة الذكاء الاصطناعي.",
      },
    },
  },
};
