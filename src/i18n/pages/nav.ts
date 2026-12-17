// Copy for the site shell: header, mega menus, mobile menu and footer.
// Product names and one-line promises live here too, keyed by the registry's
// PageKey (src/lib/products.ts), so the menu and the footer never disagree.
import type { Locale } from "../locales";
import type { PageKey, ProductGroup } from "../../lib/products";
import type { UseCaseSlug } from "./use-cases";

/** Footer social links. A link renders only when its URL is set. */
export const SOCIAL_LINKS: Record<"telegram" | "instagram" | "facebook" | "youtube", string> = {
  telegram: "",
  instagram: "",
  facebook: "",
  youtube: "",
};
export type SocialKey = keyof typeof SOCIAL_LINKS;

export type ResourceKey = "blog" | "help" | "developers" | "security" | "whatsNew" | "compare";
export type SizeKey = "individuals" | "teams" | "enterprise";

export interface NavItemCopy {
  name: string;
  line: string;
}

export interface NavCopy {
  /** Top-level menu labels. */
  products: string;
  ai: string;
  solutions: string;
  pricing: string;
  resources: string;
  /** Product groups (registry order: meet, capture, ai, platform). */
  groups: Record<ProductGroup, string>;
  items: Record<PageKey, NavItemCopy>;
  /** First entry of the AI menu, linking to /ai/. */
  aiOverview: string;
  /** Products menu footer row. */
  downloadApps: string;
  comparePlans: string;
  orgLead: string;
  contactSales: string;
  signIn: string;
  byTeam: string;
  bySize: string;
  allSolutions: string;
  solutionNames: Record<UseCaseSlug, string>;
  sizes: Record<SizeKey, string>;
  resourceItems: Record<ResourceKey, NavItemCopy>;
  menu: string;
  closeMenu: string;
  mainNav: string;
  /** Footer. */
  company: string;
  about: string;
  followUs: string;
  /** "Dicta on {name}" for the social icon links. */
  socialOn: string;
  theme: string;
  footerNav: string;
}

export const NAV: Record<Locale, NavCopy> = {
  uz: {
    products: "Mahsulotlar",
    ai: "AI",
    solutions: "Yechimlar",
    pricing: "Narxlar",
    resources: "Resurslar",
    groups: { meet: "Uchrashuvlar", capture: "Yozib olish", ai: "AI", platform: "Platforma" },
    items: {
      meetings: { name: "Dicta uchrashuvlari", line: "Brauzer yoki ilovada videouchrashuvlar, qaydlar bilan birga." },
      webinars: { name: "Vebinarlar", line: "Katta auditoriya: roʻyxatdan oʻtish, savol-javob va soʻrovnomalar." },
      "live-translation": { name: "Jonli tarjima", line: "Har bir tinglovchining tilida subtitr va ovoz." },
      notetaker: { name: "Uchrashuv boti", line: "Zoom, Google Meet va Teams qoʻngʻiroqlariga qoʻshiladi." },
      recorder: { name: "Diktofon", line: "Stol ustidagi telefon bilan jonli uchrashuvlarni yozib oladi." },
      transcribe: { name: "Transkripsiya", line: "Audio yoki video yuklang, matn va xulosa oling." },
      "dictation-keyboard": { name: "Ovozli klaviatura", line: "Istalgan ilovada yozish oʻrniga gapiring." },
      ai: { name: "Dicta AI", line: "Barcha uchrashuvlaringiz boʻyicha xulosa, vazifalar va javoblar." },
      "ai/summaries": { name: "Xulosalar", line: "Bir soatlik suhbat natijasi bir sahifada." },
      "ai/tasks": { name: "Qarorlar va vazifalar", line: "Kim, nima va qachongacha qiladi, trekeringizga yuboriladi." },
      "ai/ask": { name: "Dictadan soʻrang", line: "Istalgan oʻtgan uchrashuv haqida soʻrang, manbasi bilan javob oling." },
      apps: { name: "Ilovalar", line: "Veb, iPhone, iPad, Android, macOS, Windows." },
      "apple-watch": { name: "Apple Watch", line: "Yozuvni bilagingizdan boshlang va toʻxtating." },
      integrations: { name: "Integratsiyalar va API", line: "Trello, Hisobot va dasturchilar uchun API." },
    },
    aiOverview: "Umumiy koʻrinish",
    downloadApps: "Ilovalarni yuklab olish",
    comparePlans: "Tariflarni solishtirish",
    orgLead: "Dictani butun tashkilotga joriy qilmoqchimisiz?",
    contactSales: "Savdo boʻlimi",
    signIn: "Kirish",
    byTeam: "Jamoa boʻyicha",
    bySize: "Hajm boʻyicha",
    allSolutions: "Barcha yechimlar",
    solutionNames: {
      "offline-meetings": "Oflayn yigʻilishlar",
      "round-table": "Davra suhbati",
      "online-meetings": "Onlayn uchrashuvlar",
      "meeting-bot": "Zoom, Meet, Teams qoʻngʻiroqlari",
      "sales-calls": "Savdo",
      "hr-interviews": "HR va ishga qabul",
      education: "Taʼlim",
      government: "Davlat tashkilotlari",
    },
    sizes: { individuals: "Shaxsiy foydalanish", teams: "Jamoalar", enterprise: "Yirik tashkilotlar" },
    resourceItems: {
      blog: { name: "Blog", line: "Dicta jamoasidan qoʻllanmalar va yangiliklar." },
      help: { name: "Yordam", line: "Koʻp beriladigan savollarga javoblar." },
      developers: { name: "Dasturchilar uchun", line: "Oʻz tizimlaringiz uchun API." },
      security: { name: "Xavfsizlik", line: "Dicta maʼlumotlaringizni qanday saqlaydi va himoya qiladi." },
      whatsNew: { name: "Yangiliklar", line: "Soʻnggi relizlar va yaxshilanishlar." },
      compare: { name: "Taqqoslash", line: "Dicta boshqa vositalardan nimasi bilan farq qiladi." },
    },
    menu: "Menyu",
    closeMenu: "Menyuni yopish",
    mainNav: "Asosiy menyu",
    company: "Kompaniya",
    about: "Biz haqimizda",
    followUs: "Mahsulot yangiliklari va maslahatlar uchun Dictani kuzating",
    socialOn: "{name}dagi Dicta",
    theme: "Mavzuni almashtirish",
    footerNav: "Sayt xaritasi",
  },
  ru: {
    products: "Продукты",
    ai: "ИИ",
    solutions: "Решения",
    pricing: "Цены",
    resources: "Ресурсы",
    groups: { meet: "Встречи", capture: "Запись", ai: "ИИ", platform: "Платформа" },
    items: {
      meetings: { name: "Встречи Dicta", line: "Видеовстречи в браузере или приложении, с заметками внутри." },
      webinars: { name: "Вебинары", line: "Большая аудитория: регистрация, вопросы и опросы." },
      "live-translation": { name: "Синхронный перевод", line: "Субтитры и голос на языке каждого слушателя." },
      notetaker: { name: "Бот для встреч", line: "Подключается к звонкам в Zoom, Google Meet и Teams." },
      recorder: { name: "Диктофон", line: "Очные встречи с телефона на столе." },
      transcribe: { name: "Расшифровка", line: "Загрузите аудио или видео, получите текст и итоги." },
      "dictation-keyboard": { name: "Голосовая клавиатура", line: "Говорите вместо набора текста в любом приложении." },
      ai: { name: "Dicta AI", line: "Итоги, задачи и ответы по всем вашим встречам." },
      "ai/summaries": { name: "Итоги встреч", line: "Результат часового разговора на одной странице." },
      "ai/tasks": { name: "Решения и задачи", line: "Кто, что и к какому сроку, прямо в ваш трекер." },
      "ai/ask": { name: "Спросить Dicta", line: "Спросите о любой прошлой встрече и получите источник." },
      apps: { name: "Приложения", line: "Веб, iPhone, iPad, Android, macOS, Windows." },
      "apple-watch": { name: "Apple Watch", line: "Запуск и остановка записи с запястья." },
      integrations: { name: "Интеграции и API", line: "Trello, Hisobot и API для разработчиков." },
    },
    aiOverview: "Обзор",
    downloadApps: "Скачать приложения",
    comparePlans: "Сравнить тарифы",
    orgLead: "Внедряете Dicta во всей организации?",
    contactSales: "Отдел продаж",
    signIn: "Войти",
    byTeam: "По командам",
    bySize: "По размеру",
    allSolutions: "Все решения",
    solutionNames: {
      "offline-meetings": "Офлайн-встречи",
      "round-table": "Круглый стол",
      "online-meetings": "Онлайн-встречи",
      "meeting-bot": "Звонки в Zoom, Meet, Teams",
      "sales-calls": "Продажи",
      "hr-interviews": "HR и найм",
      education: "Образование",
      government: "Госсектор",
    },
    sizes: { individuals: "Для себя", teams: "Для команд", enterprise: "Для крупных компаний" },
    resourceItems: {
      blog: { name: "Блог", line: "Руководства и новости команды Dicta." },
      help: { name: "Помощь", line: "Ответы на частые вопросы." },
      developers: { name: "Разработчикам", line: "API для ваших систем." },
      security: { name: "Безопасность", line: "Как Dicta хранит и защищает данные." },
      whatsNew: { name: "Что нового", line: "Последние обновления и улучшения." },
      compare: { name: "Сравнение", line: "Чем Dicta отличается от других сервисов." },
    },
    menu: "Меню",
    closeMenu: "Закрыть меню",
    mainNav: "Главное меню",
    company: "Компания",
    about: "О компании",
    followUs: "Следите за новостями и советами Dicta",
    socialOn: "Dicta в {name}",
    theme: "Сменить тему",
    footerNav: "Карта сайта",
  },
  en: {
    products: "Products",
    ai: "AI",
    solutions: "Solutions",
    pricing: "Pricing",
    resources: "Resources",
    groups: { meet: "Meet", capture: "Capture", ai: "AI", platform: "Platform" },
    items: {
      meetings: { name: "Dicta Meetings", line: "Video meetings in the browser or the app, with notes built in." },
      webinars: { name: "Webinars", line: "Large audiences with registration, Q&A and polls." },
      "live-translation": { name: "Live translation", line: "Subtitles and voice in each listener’s language." },
      notetaker: { name: "Notetaker", line: "Joins your Zoom, Google Meet and Teams calls." },
      recorder: { name: "Recorder", line: "In-person meetings from a phone on the table." },
      transcribe: { name: "Transcribe", line: "Upload audio or video, get text and a summary." },
      "dictation-keyboard": { name: "Dictation keyboard", line: "Speak instead of typing, in any app." },
      ai: { name: "Dicta AI", line: "Summaries, tasks and answers across all your meetings." },
      "ai/summaries": { name: "Summaries", line: "The outcome of an hour of talk, on one page." },
      "ai/tasks": { name: "Decisions and tasks", line: "Who does what by when, sent to your tracker." },
      "ai/ask": { name: "Ask Dicta", line: "Ask about any past meeting, get the source." },
      apps: { name: "Apps", line: "Web, iPhone, iPad, Android, macOS, Windows." },
      "apple-watch": { name: "Apple Watch", line: "Start and stop a recording from your wrist." },
      integrations: { name: "Integrations and API", line: "Trello, Hisobot and the developer API." },
    },
    aiOverview: "Overview",
    downloadApps: "Download the apps",
    comparePlans: "Compare plans",
    orgLead: "Rolling Dicta out to a whole organization?",
    contactSales: "Contact sales",
    signIn: "Sign in",
    byTeam: "By team",
    bySize: "By size",
    allSolutions: "All solutions",
    solutionNames: {
      "offline-meetings": "In-person meetings",
      "round-table": "Round table",
      "online-meetings": "Online meetings",
      "meeting-bot": "Zoom, Meet and Teams calls",
      "sales-calls": "Sales",
      "hr-interviews": "HR and hiring",
      education: "Education",
      government: "Government",
    },
    sizes: { individuals: "Individuals", teams: "Teams", enterprise: "Enterprise" },
    resourceItems: {
      blog: { name: "Blog", line: "Guides and news from the Dicta team." },
      help: { name: "Help", line: "Answers to common questions." },
      developers: { name: "Developers", line: "The API for your own tools." },
      security: { name: "Security", line: "How Dicta stores and protects your data." },
      whatsNew: { name: "What’s new", line: "Recent releases and improvements." },
      compare: { name: "Compare", line: "How Dicta differs from other tools." },
    },
    menu: "Menu",
    closeMenu: "Close menu",
    mainNav: "Main",
    company: "Company",
    about: "About",
    followUs: "Follow Dicta for product news and tips",
    socialOn: "Dicta on {name}",
    theme: "Switch theme",
    footerNav: "Site map",
  },
  ar: {
    products: "المنتجات",
    ai: "الذكاء الاصطناعي",
    solutions: "الحلول",
    pricing: "الأسعار",
    resources: "الموارد",
    groups: { meet: "الاجتماعات", capture: "التسجيل", ai: "الذكاء الاصطناعي", platform: "المنصة" },
    items: {
      meetings: { name: "اجتماعات Dicta", line: "اجتماعات فيديو في المتصفح أو التطبيق، مع ملاحظات مدمجة." },
      webinars: { name: "الندوات عبر الإنترنت", line: "جمهور كبير مع التسجيل والأسئلة والاستطلاعات." },
      "live-translation": { name: "الترجمة الفورية", line: "ترجمة نصية وصوتية بلغة كل مستمع." },
      notetaker: { name: "روبوت الاجتماعات", line: "ينضم إلى مكالماتك على Zoom وGoogle Meet وTeams." },
      recorder: { name: "المسجّل", line: "الاجتماعات الحضورية من هاتف على الطاولة." },
      transcribe: { name: "التفريغ النصي", line: "ارفع ملفًا صوتيًا أو مرئيًا واحصل على النص والملخص." },
      "dictation-keyboard": { name: "لوحة المفاتيح الصوتية", line: "تحدّث بدلًا من الكتابة في أي تطبيق." },
      ai: { name: "Dicta AI", line: "ملخصات ومهام وإجابات عبر كل اجتماعاتك." },
      "ai/summaries": { name: "الملخصات", line: "خلاصة ساعة من النقاش في صفحة واحدة." },
      "ai/tasks": { name: "القرارات والمهام", line: "من يفعل ماذا ومتى، مرسلة إلى أداة المهام لديك." },
      "ai/ask": { name: "اسأل Dicta", line: "اسأل عن أي اجتماع سابق واحصل على المصدر." },
      apps: { name: "التطبيقات", line: "الويب وiPhone وiPad وAndroid وmacOS وWindows." },
      "apple-watch": { name: "Apple Watch", line: "ابدأ التسجيل وأوقفه من معصمك." },
      integrations: { name: "التكاملات وواجهة API", line: "Trello وHisobot وواجهة API للمطورين." },
    },
    aiOverview: "نظرة عامة",
    downloadApps: "حمّل التطبيقات",
    comparePlans: "قارن الخطط",
    orgLead: "هل تعتمد Dicta في مؤسسة كاملة؟",
    contactSales: "تواصل مع المبيعات",
    signIn: "تسجيل الدخول",
    byTeam: "حسب الفريق",
    bySize: "حسب الحجم",
    allSolutions: "كل الحلول",
    solutionNames: {
      "offline-meetings": "الاجتماعات الحضورية",
      "round-table": "الطاولة المستديرة",
      "online-meetings": "الاجتماعات عبر الإنترنت",
      "meeting-bot": "مكالمات Zoom وMeet وTeams",
      "sales-calls": "المبيعات",
      "hr-interviews": "الموارد البشرية والتوظيف",
      education: "التعليم",
      government: "الجهات الحكومية",
    },
    sizes: { individuals: "للأفراد", teams: "للفرق", enterprise: "للمؤسسات" },
    resourceItems: {
      blog: { name: "المدونة", line: "أدلة وأخبار من فريق Dicta." },
      help: { name: "المساعدة", line: "إجابات عن الأسئلة الشائعة." },
      developers: { name: "للمطورين", line: "واجهة API لأدواتك الخاصة." },
      security: { name: "الأمان", line: "كيف يخزّن Dicta بياناتك ويحميها." },
      whatsNew: { name: "ما الجديد", line: "أحدث الإصدارات والتحسينات." },
      compare: { name: "المقارنة", line: "كيف يختلف Dicta عن الأدوات الأخرى." },
    },
    menu: "القائمة",
    closeMenu: "إغلاق القائمة",
    mainNav: "القائمة الرئيسية",
    company: "الشركة",
    about: "من نحن",
    followUs: "تابع Dicta لأخبار المنتج والنصائح",
    socialOn: "Dicta على {name}",
    theme: "تبديل المظهر",
    footerNav: "خريطة الموقع",
  },
};
