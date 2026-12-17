// Copy and data for the product-led home page (src/components/pages/HomePage.astro).
// Product names and one-liners for the rail come from nav.ts, so the menu, the
// footer and the rail never disagree. Type-only imports: node tests import this
// file directly.
import type { Locale } from "../locales";

export type SiteId = "uz" | "global";
export type TabSlug = "sales-calls" | "hr-interviews" | "education" | "government";
export const TAB_SLUGS: readonly TabSlug[] = ["sales-calls", "hr-interviews", "education", "government"];

/** Customer logos we have permission to show. `file` names
 *  src/assets/customers/<file>.png; shown monochrome, all at one height. */
export interface CustomerLogo {
  name: string;
  file: string;
}
export const CUSTOMER_LOGOS: readonly CustomerLogo[] = [{ name: "Premier", file: "premier" }];

/** Real client quotes only, sent by Bekhruz with name and photo. The section
 *  renders nothing while this is empty. `avatar` names
 *  src/assets/testimonials/<avatar>.(jpg|png). */
export interface Testimonial {
  name: string;
  company: string;
  role: Record<Locale, string>;
  quote: Record<Locale, string>;
  avatar?: string;
}
export const TESTIMONIALS: readonly Testimonial[] = [];

/** Bump when the announcement changes, so a new one shows to people who
 *  dismissed the last. */
export const ANNOUNCEMENT_ID = "live-translation-2026-12";

export interface LangRow {
  code: string;
  who: string;
  text: string;
}

export interface HomeCopy {
  announce: { badge: string; text: string; link: string; dismiss: string };
  hero: { h1: string; sub: string; note: string };
  rail: { title: string; all: string; prev: string; next: string };
  logos: { label: string };
  ai: {
    kicker: string;
    title: string;
    titleAccent: string;
    body: string;
    points: { t: string; d: string }[];
    link: string;
    shotAlt: string;
  };
  tabs: {
    title: string;
    label: string;
    items: Record<TabSlug, { title: string; points: string[]; link: string; shotAlt: string }>;
  };
  languages: Record<SiteId, { title: string; titleAccent: string; body: string }> & { shotAlt: string };
  testimonials: { kicker: string; title: string };
  security: { title: string; body: string; link: string; facts: { t: string; d: string }[] };
  apps: { title: string; body: string; platforms: string[]; download: string };
  final: { title: string };
  /** Text inside the small UI crops drawn for rail cards that have no
   *  screenshot yet (live translation, dictation keyboard, Apple Watch). */
  crops: {
    liveSpeaking: string;
    liveLine: string;
    liveSubs: string;
    liveVoice: string;
    keyboardText: string;
    watchRecording: string;
    watchStop: string;
  };
}

/** The language section's sample lines: what Dicta hears, in the languages the
 *  site serves. Not translated on purpose. */
export const LANG_ROWS: Record<SiteId, LangRow[]> = {
  uz: [
    { code: "UZ", who: "Dilnoza", text: "Assalomu alaykum, boshladik." },
    { code: "RU", who: "Rustam", text: "Давайте начнём с бюджета." },
    { code: "EN", who: "Aziz", text: "Let's go over the numbers." },
  ],
  global: [
    { code: "EN", who: "Sarah", text: "Let's go over the numbers." },
    { code: "AR", who: "Layla", text: "لنبدأ بمراجعة الخطة." },
    { code: "RU", who: "Rustam", text: "Давайте начнём с бюджета." },
  ],
};

const uz: HomeCopy = {
  announce: {
    badge: "Yangi",
    text: "Dicta uchrashuvlarida jonli tarjima: subtitr va ovoz oʻz tilingizda.",
    link: "Jonli tarjima haqida",
    dismiss: "Eʼlonni yopish",
  },
  hero: {
    h1: "Har bir uchrashuv matnda qoladi.",
    sub: "Dicta onlayn va jonli uchrashuvlarni yozib oladi, kim nima deganini matnga aylantiradi va har bir suhbatdan xulosa, qarorlar va vazifalar tayyorlaydi.",
    note: "Bepul tarif, karta kerak emas. Veb, iOS, Android, macOS, Windows va Apple Watch.",
  },
  rail: { title: "Dicta mahsulotlari", all: "Barcha mahsulotlar", prev: "Oldingi mahsulotlar", next: "Keyingi mahsulotlar" },
  logos: { label: "Dictadan foydalanadigan jamoalar" },
  ai: {
    kicker: "Dicta AI",
    title: "Uchrashuv tugadi.",
    titleAccent: "Xulosa va transkripsiya tayyor.",
    body: "Bir soatlik gap bitta sahifaga sigʻadi: natija, qarorlar va kim nimani qachongacha qilishi.",
    points: [
      { t: "Xulosa va qarorlar", d: "Asosiy mavzular va nima kelishilgani, qisqa va aniq roʻyxatda." },
      { t: "Masʼuli bor vazifalar", d: "Trello yoki Hisobotga bir bosishda yuboriladi." },
      { t: "Uchrashuvlardan soʻrang", d: "Istalgan oʻtgan uchrashuv haqida soʻrang, javob manbasi bilan keladi." },
    ],
    link: "Dicta AI bilan tanishing",
    shotAlt: "Dictadagi uchrashuv xulosasi: masʼullari belgilangan vazifalar",
  },
  tabs: {
    title: "Uchrashadigan har bir jamoa uchun bitta platforma.",
    label: "Jamoalar",
    items: {
      "sales-calls": {
        title: "Har bir mijoz qoʻngʻirogʻi, keyingi qadami bilan",
        points: [
          "Uchrashuv boti Zoom, Meet va Teams qoʻngʻiroqlariga siz uchun kiradi",
          "Eʼtirozlar, narxlar va vaʼdalarni keyin qidirib topasiz",
          "Masʼuli bor keyingi vazifalar trekeringizga tushadi",
          "Mijoz narx haqida nima deganini oylar oʻtib ham soʻrang",
        ],
        link: "Savdo jamoalari uchun Dicta",
        shotAlt: "Dicta uchrashuv boti qoʻngʻiroqqa ulanish holati",
      },
      "hr-interviews": {
        title: "Suhbatlarni eslab emas, solishtirib baholang",
        points: [
          "Toʻliq transkripsiya, har bir soʻzlovchi alohida",
          "Har bir nomzod uchun bir xil tuzilgan xulosa",
          "Barcha suhbatlar boʻyicha koʻnikma yoki mavzu boʻyicha qidiruv",
          "Yozuvni kim ochishini tashkilotchi hal qiladi, havola orqali ulashishni oʻchirib qoʻyishi mumkin",
        ],
        link: "HR jamoalari uchun Dicta",
        shotAlt: "Dictadagi suhbat transkripsiyasi, soʻzlovchilar ajratilgan",
      },
      education: {
        title: "Maʼruzalar talabalar oʻqiydigan konspektga aylanadi",
        points: [
          "Maʼruzani stol ustidagi telefondan yozib oling",
          "Til almashadigan maʼruzalar ham aytilganidek yoziladi",
          "Har bir darsdan keyin xulosa va asosiy fikrlar",
          "Oʻtgan maʼruzalar boʻyicha savol bering",
        ],
        link: "Taʼlim uchun Dicta",
        shotAlt: "Dictada oʻtgan uchrashuvlar boʻyicha savol va javob",
      },
      government: {
        title: "Har bir majlisdan rasmiy xulosa loyihasi",
        points: [
          "Davra suhbati: har bir ishtirokchi oʻz telefonidan yozadi",
          "Barcha yozuvlardan qarorlari bilan bitta xulosa",
          "Topshiriqlar masʼul va muddat bilan",
          "Xulosani jamoaga Telegram orqali ham yuborish mumkin",
        ],
        link: "Davlat tashkilotlari uchun Dicta",
        shotAlt: "Dictadagi topshiriqlar roʻyxati, masʼullar bilan",
      },
    },
  },
  languages: {
    uz: {
      title: "Oʻzbekcha, ruscha, inglizcha transkripsiya.",
      titleAccent: "Aralash boʻlsa ham.",
      body: "Odamlar gap orasida tilni almashtiradi. Dicta ulgurib yozadi, har bir soʻzlovchini ajratadi va xulosani siz oʻqiydigan tilda beradi.",
    },
    global: {
      title: "Inglizcha, arabcha, ruscha transkripsiya.",
      titleAccent: "Aralash boʻlsa ham.",
      body: "Odamlar gap orasida tilni almashtiradi. Dicta ulgurib yozadi, har bir soʻzlovchini ajratadi va xulosani siz oʻqiydigan tilda beradi.",
    },
    shotAlt: "Dicta ilovasida soʻzlovchilar boʻyicha transkripsiya",
  },
  testimonials: { kicker: "Mijozlar tajribasi", title: "Mijozlarimiz nima deydi" },
  security: {
    title: "Uchrashuvlaringiz sizniki boʻlib qoladi.",
    body: "Uchrashuvni kim koʻrishini jiddiy qabul qiladigan kompaniya va davlat jamoalari uchun.",
    link: "Dictada xavfsizlik",
    facts: [
      { t: "Shifrlangan aloqa", d: "Qurilmangiz va Dicta orasidagi har bir soʻrov HTTPS orqali oʻtadi." },
      { t: "Kerakli odamlarga koʻrinadi", d: "Uchrashuv tashkilotchi, ishtirokchilar, taklif qilinganlar hamda ish maydoni egasi va adminlari roʻyxatida chiqadi. Havola orqali ulashishni tashkilotchi oʻchira oladi." },
      { t: "Yozuvlar ochiq manzilsiz", d: "Yozuv fayli faqat qisqa muddatli imzolangan havola orqali ochiladi." },
      { t: "Oʻzingiz oʻchirasiz", d: "Uchrashuvni ilovaning oʻzidan oʻchirib tashlang. Butun akkauntni ham, agar ish maydoningizda boshqa aʼzolar qolmagan boʻlsa." },
    ],
  },
  apps: {
    title: "Qaysi qurilmadan uchrashsangiz ham",
    body: "Bitta akkaunt, hamma joyda bir xil uchrashuvlar roʻyxati.",
    platforms: ["Veb", "iPhone va iPad", "Android", "macOS", "Windows", "Apple Watch"],
    download: "Ilovalarni yuklab olish",
  },
  final: { title: "Keyingi uchrashuvingiz oʻzi yoziladi." },
  crops: {
    liveSpeaking: "Gapiryapti: ruscha",
    liveLine: "Keling, byudjetdan boshlaymiz.",
    liveSubs: "Subtitr: oʻzbekcha",
    liveVoice: "Ovoz yoqilgan",
    keyboardText: "Ertaga soat 10 da uchrashamiz, hisobotni olib keling",
    watchRecording: "Yozilmoqda",
    watchStop: "Toʻxtatish",
  },
};

const ru: HomeCopy = {
  announce: {
    badge: "Новое",
    text: "Синхронный перевод во встречах Dicta: субтитры и голос на вашем языке.",
    link: "Подробнее о синхронном переводе",
    dismiss: "Закрыть объявление",
  },
  hero: {
    h1: "Каждая встреча остаётся в тексте.",
    sub: "Dicta записывает онлайн- и очные встречи, превращает сказанное в текст по спикерам и делает из каждого разговора итоги, решения и задачи.",
    note: "Бесплатный тариф, без карты. Веб, iOS, Android, macOS, Windows и Apple Watch.",
  },
  rail: { title: "Продукты Dicta", all: "Все продукты", prev: "Предыдущие продукты", next: "Следующие продукты" },
  logos: { label: "Нас выбирают команды" },
  ai: {
    kicker: "Dicta AI",
    title: "Встреча закончилась.",
    titleAccent: "Протокол готов.",
    body: "Час разговора помещается на одну страницу: результат, решения и кто что делает и к какому сроку.",
    points: [
      { t: "Итоги и решения", d: "Главные темы и договорённости коротким и точным списком." },
      { t: "Задачи с ответственными", d: "Уходят в Trello или Hisobot одним нажатием." },
      { t: "Спросите свои встречи", d: "Задайте вопрос о любой прошлой встрече и получите ответ с источником." },
    ],
    link: "Подробнее о Dicta AI",
    shotAlt: "Итоги встречи в Dicta с задачами и ответственными",
  },
  tabs: {
    title: "Одна платформа для каждой команды, которая встречается.",
    label: "Команды",
    items: {
      "sales-calls": {
        title: "Каждый звонок клиенту, со следующим шагом",
        points: [
          "Бот сам подключается к звонкам в Zoom, Meet и Teams",
          "Возражения, цены и обещания можно найти поиском",
          "Задачи с ответственными уходят в ваш трекер",
          "Спросите, что клиент говорил о цене, даже спустя месяцы",
        ],
        link: "Dicta для отдела продаж",
        shotAlt: "Статус бота Dicta при подключении к звонку",
      },
      "hr-interviews": {
        title: "Собеседования, которые можно сравнить, а не вспоминать",
        points: [
          "Полная расшифровка с разделением по спикерам",
          "Итоги одного формата по каждому кандидату",
          "Поиск по всем собеседованиям по навыку или теме",
          "Организатор решает, кто откроет запись, и может отключить доступ по ссылке",
        ],
        link: "Dicta для HR",
        shotAlt: "Расшифровка собеседования в Dicta по спикерам",
      },
      education: {
        title: "Лекции превращаются в конспект для студентов",
        points: [
          "Запишите лекцию с телефона на столе",
          "Лекции со сменой языка записываются так, как прозвучали",
          "Итоги и главные мысли после каждого занятия",
          "Задавайте вопросы по прошлым лекциям",
        ],
        link: "Dicta для образования",
        shotAlt: "Вопрос и ответ по прошлым встречам в Dicta",
      },
      government: {
        title: "Проект протокола после каждого заседания",
        points: [
          "Круглый стол: каждый участник пишет со своего телефона",
          "Один протокол с решениями из всех записей",
          "Поручения с ответственными и сроками",
          "Итоги можно разослать команде и через Telegram",
        ],
        link: "Dicta для госорганов",
        shotAlt: "Список поручений в Dicta с ответственными",
      },
    },
  },
  languages: {
    uz: {
      title: "Расшифровка: узбекский, русский, английский.",
      titleAccent: "Даже вперемешку.",
      body: "Люди переходят на другой язык посреди фразы. Dicta успевает за ними, различает каждого спикера и выдаёт итоги на языке, на котором вы читаете.",
    },
    global: {
      title: "Расшифровка: английский, арабский, русский.",
      titleAccent: "Даже вперемешку.",
      body: "Люди переходят на другой язык посреди фразы. Dicta успевает за ними, различает каждого спикера и выдаёт итоги на языке, на котором вы читаете.",
    },
    shotAlt: "Расшифровка по спикерам в приложении Dicta",
  },
  testimonials: { kicker: "Истории клиентов", title: "Что говорят наши клиенты" },
  security: {
    title: "Ваши встречи остаются вашими.",
    body: "Для компаний и государственных команд, для которых важно, кто видит встречу.",
    link: "Безопасность в Dicta",
    facts: [
      { t: "Шифрование при передаче", d: "Каждый запрос между вашим устройством и Dicta идёт по HTTPS." },
      { t: "Видят нужные люди", d: "Встреча есть в списке у организатора, участников, приглашённых, а также владельца и админов пространства. Доступ по ссылке организатор может отключить." },
      { t: "Записи без публичного адреса", d: "Файл записи открывается только по короткоживущей подписанной ссылке." },
      { t: "Удаляете сами", d: "Удалите встречу прямо в приложении. Весь аккаунт тоже, если в вашем рабочем пространстве не осталось других участников." },
    ],
  },
  apps: {
    title: "На любом устройстве, с которого вы встречаетесь",
    body: "Один аккаунт и один список встреч везде.",
    platforms: ["Веб", "iPhone и iPad", "Android", "macOS", "Windows", "Apple Watch"],
    download: "Скачать приложения",
  },
  final: { title: "Следующая встреча запишется сама." },
  crops: {
    liveSpeaking: "Говорит: узбекский",
    liveLine: "Давайте начнём с бюджета.",
    liveSubs: "Субтитры: русский",
    liveVoice: "Голос включён",
    keyboardText: "Встречаемся завтра в 10, захватите отчёт",
    watchRecording: "Идёт запись",
    watchStop: "Остановить",
  },
};

const en: HomeCopy = {
  announce: {
    badge: "New",
    text: "Live translation in Dicta meetings: subtitles and voice in your language.",
    link: "See live translation",
    dismiss: "Dismiss announcement",
  },
  hero: {
    h1: "Every meeting, written down.",
    sub: "Dicta records online and in-person meetings, writes down who said what, and turns every conversation into a summary, decisions and tasks.",
    note: "Free plan, no card. Web, iOS, Android, macOS, Windows and Apple Watch.",
  },
  rail: { title: "Explore Dicta products", all: "All products", prev: "Previous products", next: "Next products" },
  logos: { label: "Used by teams at" },
  ai: {
    kicker: "Dicta AI",
    title: "The meeting is over.",
    titleAccent: "The minutes are ready.",
    body: "An hour of talk becomes one page: the outcome, the decisions, and who does what by when.",
    points: [
      { t: "Summary and decisions", d: "The main topics and what was agreed, as a short, exact list." },
      { t: "Tasks with owners", d: "Sent to Trello or Hisobot in one click." },
      { t: "Ask your meetings", d: "Ask about any past meeting and get the answer with its source." },
    ],
    link: "Explore Dicta AI",
    shotAlt: "A Dicta meeting summary with tasks assigned to people",
  },
  tabs: {
    title: "One platform for every team that meets.",
    label: "Teams",
    items: {
      "sales-calls": {
        title: "Every client call, with the next step written down",
        points: [
          "The notetaker joins Zoom, Meet and Teams calls for you",
          "Objections, prices and promises, searchable later",
          "Follow-up tasks with owners, sent to your tracker",
          "Ask what a client said about price, months later",
        ],
        link: "Dicta for sales",
        shotAlt: "The Dicta notetaker joining a call",
      },
      "hr-interviews": {
        title: "Interviews you can compare, not just remember",
        points: [
          "A full transcript with every speaker told apart",
          "A summary in the same shape for every candidate",
          "Search across all interviews by skill or topic",
          "The host decides who can open the recording, and can switch link sharing off",
        ],
        link: "Dicta for HR",
        shotAlt: "An interview transcript in Dicta, split by speaker",
      },
      education: {
        title: "Lectures turned into notes students can study",
        points: [
          "Record a lecture from a phone on the desk",
          "Lectures that switch languages, written down as spoken",
          "A summary and key points after every class",
          "Ask questions about past lectures",
        ],
        link: "Dicta for education",
        shotAlt: "Asking Dicta a question about past meetings",
      },
      government: {
        title: "Draft minutes from every session",
        points: [
          "Round table: every participant records from their own phone",
          "One set of minutes with decisions, merged from every recording",
          "Assignments with owners and deadlines",
          "Send the summary to the team, over Telegram too",
        ],
        link: "Dicta for government",
        shotAlt: "A list of assignments with owners in Dicta",
      },
    },
  },
  languages: {
    uz: {
      title: "Uzbek, Russian, English transcription.",
      titleAccent: "Even mixed together.",
      body: "People switch languages mid-sentence. Dicta keeps up, tells every speaker apart, and gives you the summary in the language you read.",
    },
    global: {
      title: "English, Arabic, Russian transcription.",
      titleAccent: "Even mixed together.",
      body: "People switch languages mid-sentence. Dicta keeps up, tells every speaker apart, and gives you the summary in the language you read.",
    },
    shotAlt: "A transcript split by speaker in the Dicta app",
  },
  testimonials: { kicker: "Customer stories", title: "What our clients say" },
  security: {
    title: "Your meetings stay yours.",
    body: "Built for companies and government teams that take who sees a meeting seriously.",
    link: "Security at Dicta",
    facts: [
      { t: "Encrypted in transit", d: "Every request between your device and Dicta travels over HTTPS." },
      { t: "Seen by the right people", d: "A meeting is listed for its host, participants and invited guests, plus the workspace owner and admins. The host can switch link sharing off." },
      { t: "No public file address", d: "A recording opens only through a short-lived signed link." },
      { t: "Delete it yourself", d: "Remove a meeting from inside the app, or your whole account once no workspace you own has other members." },
    ],
  },
  apps: {
    title: "On every device you meet from",
    body: "One account, and the same list of meetings everywhere.",
    platforms: ["Web", "iPhone and iPad", "Android", "macOS", "Windows", "Apple Watch"],
    download: "Download the apps",
  },
  final: { title: "Your next meeting writes itself." },
  crops: {
    liveSpeaking: "Speaking: Uzbek",
    liveLine: "Let's start with the budget.",
    liveSubs: "Subtitles: English",
    liveVoice: "Voice on",
    keyboardText: "See you tomorrow at 10, bring the report",
    watchRecording: "Recording",
    watchStop: "Stop",
  },
};

const ar: HomeCopy = {
  announce: {
    badge: "جديد",
    text: "الترجمة الفورية في اجتماعات Dicta: ترجمة مكتوبة وصوت بلغتك.",
    link: "تعرّف على الترجمة الفورية",
    dismiss: "إغلاق الإعلان",
  },
  hero: {
    h1: "كل اجتماع، مدوَّنًا.",
    sub: "تسجّل Dicta الاجتماعات عبر الإنترنت والحضورية، وتدوّن من قال ماذا، وتحوّل كل محادثة إلى ملخص وقرارات ومهام.",
    note: "خطة مجانية دون بطاقة. على الويب وiOS وAndroid وmacOS وWindows وApple Watch.",
  },
  rail: { title: "استكشف منتجات Dicta", all: "كل المنتجات", prev: "المنتجات السابقة", next: "المنتجات التالية" },
  logos: { label: "تستخدم Dicta فرق في" },
  ai: {
    kicker: "Dicta AI",
    title: "انتهى الاجتماع.",
    titleAccent: "والمحضر جاهز.",
    body: "ساعة من الحديث في صفحة واحدة: النتيجة والقرارات ومن يفعل ماذا ومتى.",
    points: [
      { t: "الملخص والقرارات", d: "أهم المواضيع وما تم الاتفاق عليه في قائمة قصيرة ودقيقة." },
      { t: "مهام لها مسؤولون", d: "تُرسل إلى Trello أو Hisobot بنقرة واحدة." },
      { t: "اسأل اجتماعاتك", d: "اسأل عن أي اجتماع سابق واحصل على الإجابة مع مصدرها." },
    ],
    link: "تعرّف على Dicta AI",
    shotAlt: "ملخص اجتماع في Dicta مع مهام موزعة على الأشخاص",
  },
  tabs: {
    title: "منصة واحدة لكل فريق يجتمع.",
    label: "الفرق",
    items: {
      "sales-calls": {
        title: "كل مكالمة مع عميل، والخطوة التالية مكتوبة",
        points: [
          "ينضم البوت إلى مكالمات Zoom وMeet وTeams نيابة عنك",
          "الاعتراضات والأسعار والوعود قابلة للبحث لاحقًا",
          "مهام المتابعة ومسؤولوها تصل إلى أداة المهام لديك",
          "اسأل عمّا قاله العميل عن السعر ولو بعد أشهر",
        ],
        link: "Dicta لفرق المبيعات",
        shotAlt: "حالة بوت Dicta أثناء الانضمام إلى مكالمة",
      },
      "hr-interviews": {
        title: "مقابلات تقارن بينها بدل أن تعتمد على الذاكرة",
        points: [
          "نص كامل مع تمييز كل متحدث",
          "ملخص بالشكل نفسه لكل مرشح",
          "بحث في كل المقابلات حسب المهارة أو الموضوع",
          "يقرر المنظم من يمكنه فتح التسجيل، ويمكنه إيقاف المشاركة عبر الرابط",
        ],
        link: "Dicta للموارد البشرية",
        shotAlt: "نص مقابلة في Dicta مقسّم حسب المتحدثين",
      },
      education: {
        title: "محاضرات تتحول إلى ملاحظات يذاكرها الطلاب",
        points: [
          "سجّل المحاضرة من هاتف على المكتب",
          "المحاضرات التي تنتقل بين اللغات تُدوَّن كما قيلت",
          "ملخص وأفكار رئيسية بعد كل درس",
          "اطرح أسئلة عن المحاضرات السابقة",
        ],
        link: "Dicta للتعليم",
        shotAlt: "سؤال وجواب عن اجتماعات سابقة في Dicta",
      },
      government: {
        title: "مسودة محضر بعد كل جلسة",
        points: [
          "الطاولة المستديرة: يسجّل كل مشارك من هاتفه",
          "محضر واحد بالقرارات يجمع كل التسجيلات",
          "تكليفات بمسؤولين ومواعيد نهائية",
          "أرسل الملخص إلى الفريق، وعبر Telegram أيضًا",
        ],
        link: "Dicta للجهات الحكومية",
        shotAlt: "قائمة تكليفات في Dicta مع المسؤولين",
      },
    },
  },
  languages: {
    uz: {
      title: "تفريغ نصي بالأوزبكية والروسية والإنجليزية.",
      titleAccent: "حتى لو اختلطت.",
      body: "ينتقل الناس من لغة إلى أخرى في منتصف الجملة. تواكبهم Dicta، وتميّز كل متحدث، وتعطيك الملخص باللغة التي تقرأ بها.",
    },
    global: {
      title: "العربية والإنجليزية والروسية.",
      titleAccent: "حتى لو اختلطت.",
      body: "ينتقل الناس من لغة إلى أخرى في منتصف الجملة. تواكبهم Dicta، وتميّز كل متحدث، وتعطيك الملخص باللغة التي تقرأ بها.",
    },
    shotAlt: "نص مقسّم حسب المتحدثين في تطبيق Dicta",
  },
  testimonials: { kicker: "قصص العملاء", title: "ماذا يقول عملاؤنا" },
  security: {
    title: "اجتماعاتك تبقى لك.",
    body: "مصمَّمة للشركات والجهات الحكومية التي يهمها من يرى الاجتماع.",
    link: "الأمان في Dicta",
    facts: [
      { t: "تشفير أثناء النقل", d: "كل طلب بين جهازك وDicta يمر عبر HTTPS." },
      { t: "يراه الأشخاص المعنيون", d: "يظهر الاجتماع في قوائم منظمه والمشاركين فيه والمدعوين، إضافة إلى مالك مساحة العمل ومشرفيها. ويستطيع المنظم إيقاف المشاركة عبر الرابط." },
      { t: "لا عنوان عامًا للملفات", d: "لا يُفتح التسجيل إلا عبر رابط موقَّع قصير الصلاحية." },
      { t: "تحذف بنفسك", d: "احذف اجتماعًا من داخل التطبيق، أو حسابك كله إذا لم يبقَ أعضاء آخرون في مساحة العمل التي تملكها." },
    ],
  },
  apps: {
    title: "على كل جهاز تجتمع منه",
    body: "حساب واحد وقائمة الاجتماعات نفسها في كل مكان.",
    platforms: ["الويب", "iPhone وiPad", "Android", "macOS", "Windows", "Apple Watch"],
    download: "حمّل التطبيقات",
  },
  final: { title: "اجتماعك القادم يُدوَّن تلقائيًا." },
  crops: {
    liveSpeaking: "يتحدث: الإنجليزية",
    liveLine: "لنبدأ بالميزانية.",
    liveSubs: "الترجمة: العربية",
    liveVoice: "الصوت مفعّل",
    keyboardText: "نلتقي غدًا الساعة 10، أحضر التقرير",
    watchRecording: "جارٍ التسجيل",
    watchStop: "إيقاف",
  },
};

export const HOME: Record<Locale, HomeCopy> = { uz, ru, en, ar };
