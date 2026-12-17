// Copy for /products/webinars/. Ranking text (H1 idea, "how is it different
// from a meeting" FAQ) carries over from the old webinars feature page. The old
// page said "about 600" attendees; the app sells 50, 100, 200, 300, 400 and 500
// seats and keeps 1000 as a contact-sales tier, so this page says 500. Other facts
// verified against the product: moderated Q&A, polls (2 to 10 options), raise
// hand, chat with slow mode up to 300 s, reactions, email verification on
// registration, reminders 24 h / 1 h / at start, replay visibility registered /
// public / workspace, recording with AI; host, panelist and attendee roles and
// promoting an attendee to speak; the setup wizard (length 60 to 240 minutes in
// 30-minute steps, price fixed at checkout, cancelling more than 24 hours ahead
// returns Webinar Credit). Webinars are paid.
import type { Locale } from "../../locales";
import type { ProductCopyModule } from "./types";

/**
 * Webinar launch campaign shown as a banner in the /products/webinars/ hero.
 * Keep equal to the backend's WEBINAR_LAUNCH_DISCOUNT_PERCENT; 0 hides it.
 */
export const WEBINAR_LAUNCH_DISCOUNT_PERCENT = 10;

export const WEBINAR_OFFER: Record<Locale, { offer: (n: number) => string; cta: string }> = {
  uz: {
    offer: (n: number) => `Ishga tushirish aksiyasi: hozir yaratilgan har bir vebinarga ${n}% chegirma. Toʻlovda avtomatik qoʻllanadi.`,
    cta: "Vebinar yaratish",
  },
  ru: {
    offer: (n: number) => `Акция к запуску: скидка ${n}% на каждый вебинар, созданный сейчас. Применится автоматически при оплате.`,
    cta: "Создать вебинар",
  },
  en: {
    offer: (n: number) => `Launch offer: ${n}% off every webinar you create now. Applied automatically at checkout.`,
    cta: "Create a webinar",
  },
  ar: {
    offer: (n: number) => `عرض الإطلاق: خصم ${n}% على كل ندوة عبر الإنترنت تنشئها الآن. يُطبَّق تلقائيًا عند الدفع.`,
    cta: "أنشئ ندوة",
  },
};

export interface StageQaCopy {
  eyebrow: string;
  title: string;
  body: string;
  live: string;
  stageTitle: string;
  speakers: { name: string; role: string }[];
  attendeesLabel: string;
  attendeesValue: string;
  qaTitle: string;
  questions: { who: string; text: string; answer?: string }[];
  answeredLabel: string;
  pollTitle: string;
  pollQuestion: string;
  options: { t: string; pct: number }[];
  handTitle: string;
  handNote: string;
  sample: string;
}

export interface WebinarsSignatureCopy {
  hero: { note: string };
  stage: StageQaCopy;
}

export const webinars: ProductCopyModule = {
  uz: {
    name: "Vebinarlar",
    menuLine: "Savol-javob va soʻrovnomali katta onlayn tadbirlar.",
    card: "50 dan 500 tagacha ishtirokchili vebinar, yozuv va AI xulosa bilan.",
    metaTitle: "500 kishigacha vebinar: savol-javob va soʻrovnoma",
    metaDesc: "Dicta’da 50 dan 500 tagacha ishtirokchili pullik vebinar oʻtkazing: roʻyxatdan oʻtish, savol-javob, soʻrovnomalar, yozuv va AI xulosa.",
    h1: "Katta auditoriya uchun vebinarlar",
    sub: "Roʻyxatdan oʻtgan ishtirokchilar sahnangizni brauzerdan koʻradi, savol beradi va ovoz beradi. Tugagach yozuv, transkripsiya va xulosa sizniki.",
    heroShot: "webinar",
    heroShotAlt: "Dicta’da vebinar yaratish: sarlavha, vaqt, ishtirokchilar soni va narx",
    heroCta: { label: "Vebinar yaratish", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Tadbir uchun kerakli hamma narsa",
        items: [
          { t: "50 dan 500 tagacha oʻrin", d: "Ishtirokchilar sonini oʻzingiz tanlaysiz: 50, 100, 200, 300, 400 yoki 500. Undan katta tadbir uchun biz bilan bogʻlaning." },
          { t: "Roʻyxatdan oʻtish va eslatmalar", d: "Ishtirokchilar elektron pochtasini tasdiqlab roʻyxatdan oʻtadi. Dicta ularga tadbirdan 24 soat va 1 soat oldin hamda boshlanganda eslatma yuboradi." },
          { t: "Sahna va tomoshabinlar", d: "Rahbar, spikerlar va tomoshabinlar rollari boʻlib, tomoshabinni kerak boʻlsa sahnaga chiqarish mumkin." },
          { t: "Yozuv, transkripsiya, xulosa", d: "Tadbir tugagach yozuv, matn va AI xulosa tayyor. Yozuvni kimlar koʻrishini oʻzingiz tanlaysiz." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Narxni toʻlashdan oldin koʻrasiz",
        body: "Sarlavha, vaqt, ishtirokchilar soni va davomiylikni kiriting. Davomiylik 60 daqiqadan 240 daqiqagacha, 30 daqiqalik qadam bilan. Narx toʻlov paytida qotiriladi, tadbirdan 24 soatdan oldin bekor qilsangiz, summa Vebinar krediti sifatida qaytadi.",
        points: ["Besh qadamli yaratish oynasi", "Buyurtma xulosasida narx va vaqt", "Vebinar faqat pullik tariflarda ishlaydi"],
        shot: "webinar",
        shotAlt: "Vebinar yaratish oynasi va buyurtma xulosasi",
      },
      {
        kind: "featureRow",
        title: "Tadbirdan keyin ham foydali",
        body: "Yozuv, transkripsiya va xulosa uchrashuvlaringiz bilan bir roʻyxatda turadi. Matndan qidiring, savol bering va xulosani ishtirokchilarga yuboring.",
        points: ["Yozuvni roʻyxatdan oʻtganlar, hamma yoki jamoangiz koʻra oladi", "Qarorlar va vazifalar ajratiladi", "Matn boʻyicha AI chatda savol berish mumkin"],
        shot: "recap",
        shotAlt: "Vebinar xulosasi Dicta’da",
        flip: true,
      },
      {
        kind: "steps",
        title: "Vebinar qanday oʻtadi",
        steps: [
          { t: "Vebinarni sozlang", d: "Sarlavha, vaqt, ishtirokchilar soni va davomiylikni tanlab, toʻlang." },
          { t: "Havolani ulashing", d: "Ishtirokchilar roʻyxatdan oʻtadi va eslatmalarni pochtaga oladi." },
          { t: "Sahnani boshqaring", d: "Savollarni moderatsiya qiling, soʻrovnoma oʻtkazing va koʻtarilgan qoʻllarga javob bering." },
          { t: "Natijani ulashing", d: "Yozuv, transkripsiya va xulosadan keyingi xat uchun foydalaning." },
        ],
      },
    ],
    signature: {
      hero: { note: "Vebinar pullik: narx ishtirokchilar soni va davomiylikka bogʻliq." },
      stage: {
        eyebrow: "Sahna va savol-javob",
        title: "Sahna oldingizda, tomoshabinlarning savollari yoningizda.",
        body: "Vebinar davomida sahna, savollar va soʻrovnoma bitta ekranda boʻladi. Tomoshabin savol yozadi yoki qoʻl koʻtaradi, siz esa moderatsiya qilib, kerakli savolga javob berasiz.",
        live: "Jonli",
        stageTitle: "Hamkorlar bilan ishlash vebinari",
        speakers: [{ name: "Aziza", role: "Rahbar" }, { name: "Bobur", role: "Spiker" }],
        attendeesLabel: "Hozir tomosha qilmoqda",
        attendeesValue: "312",
        qaTitle: "Savol-javob",
        questions: [
          { who: "Malika", text: "Yozuv tadbirdan keyin ham koʻrinadimi?", answer: "Ha, roʻyxatdan oʻtganlarga havola yuboramiz." },
          { who: "Sardor", text: "Taqdimotni olsa boʻladimi?" },
        ],
        answeredLabel: "Javob berildi",
        pollTitle: "Soʻrovnoma",
        pollQuestion: "Keyingi vebinar qaysi mavzuda boʻlsin?",
        options: [{ t: "Yetkazib berish", pct: 52 }, { t: "Narxlar", pct: 31 }, { t: "Hujjatlar", pct: 17 }],
        handTitle: "Qoʻl koʻtarish",
        handNote: "Tomoshabin gapni boʻlmasdan gapirishni soʻraydi, rahbar esa uni sahnaga chiqaradi.",
        sample: "Namunaviy seans, haqiqiy ishtirokchilar emas.",
      },
    } satisfies WebinarsSignatureCopy,
    faq: [
      { q: "Vebinarda nechta odam qatnashishi mumkin?", a: "Dicta’da 50, 100, 200, 300, 400 yoki 500 oʻrinli vebinar sotib olinadi. 1000 kishilik tadbir uchun biz bilan bogʻlaning." },
      { q: "Vebinar pullikmi?", a: "Ha. Narx ishtirokchilar soni va davomiylikka bogʻliq, buyurtma xulosasida toʻlashdan oldin koʻrinadi va toʻlov paytida qotiriladi." },
      { q: "Tomoshabinlar roʻyxatdan oʻtishi kerakmi?", a: "Ha, roʻyxatdan oʻtish yoqilgan boʻladi va elektron pochta tasdiqlanadi. Dicta ularga oldindan eslatma yuboradi." },
      { q: "Transkripsiya va xulosa boʻladimi?", a: "Ha, yozuv, transkripsiya va AI xulosa tadbir tugagach tayyor boʻladi. Yozuvni kimlar koʻrishini oʻzingiz tanlaysiz." },
      { q: "Vebinarni bekor qilsam, pul qaytadimi?", a: "Tadbirdan 24 soatdan koʻproq oldin bekor qilsangiz, summa toʻliq Vebinar krediti sifatida qaytadi." },
      { q: "Oddiy uchrashuvdan farqi nima?", a: "Vebinar katta auditoriya, roʻyxatdan oʻtish va moderatsiyali savol-javob uchun. 30 kishigacha boʻlgan jamoa qoʻngʻiroqlari uchun uchrashuvlar bor." },
    ],
    solutions: ["education", "government", "sales-calls"],
    final: {
      title: "Keyingi tadbiringizni vebinar sifatida oʻtkazing.",
      body: "Sozlang, havolani ulashing, yozuv va xulosani oling.",
      secondary: { label: "Kichik jamoa uchun uchrashuvlarni koʻring", to: "meetings" },
    },
  },
  ru: {
    name: "Вебинары",
    menuLine: "Большие онлайн-события с вопросами и опросами.",
    card: "Вебинары на 50-500 участников, с записью и ИИ-резюме.",
    metaTitle: "Вебинары до 500 человек: вопросы и опросы",
    metaDesc: "Проводите платные вебинары в Dicta на 50-500 участников: регистрация, вопросы, опросы, запись и ИИ-резюме.",
    h1: "Вебинары для больших аудиторий",
    sub: "Зарегистрированные участники смотрят вашу сцену в браузере, задают вопросы и голосуют. После эфира у вас запись, расшифровка и резюме.",
    heroShot: "webinar",
    heroShotAlt: "Создание вебинара в Dicta: название, время, число участников и цена",
    heroCta: { label: "Создать вебинар", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Всё, что нужно для события",
        items: [
          { t: "От 50 до 500 мест", d: "Размер аудитории выбираете вы: 50, 100, 200, 300, 400 или 500. Для события крупнее свяжитесь с нами." },
          { t: "Регистрация и напоминания", d: "Участники регистрируются с подтверждением почты. Dicta напомнит им за 24 часа, за час и в момент начала." },
          { t: "Сцена и зрители", d: "Есть роли ведущего, спикера и зрителя, а зрителя при необходимости можно позвать на сцену." },
          { t: "Запись, расшифровка, резюме", d: "После эфира готовы запись, текст и ИИ-резюме. Кто увидит запись, решаете вы." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Цену видно до оплаты",
        body: "Укажите название, время, число участников и длительность. Длительность от 60 до 240 минут с шагом 30. Цена фиксируется при оплате, а при отмене раньше чем за 24 часа сумма возвращается Кредитом вебинара.",
        points: ["Создание в пять шагов", "Цена и время в сводке заказа", "Вебинары работают только на платных тарифах"],
        shot: "webinar",
        shotAlt: "Окно создания вебинара и сводка заказа",
      },
      {
        kind: "featureRow",
        title: "Польза остаётся и после эфира",
        body: "Запись, расшифровка и резюме лежат в одном списке с вашими встречами. Ищите по тексту, задавайте вопросы и отправляйте итоги участникам.",
        points: ["Запись видят зарегистрированные, все или ваша команда", "Решения и задачи выделяются", "По тексту можно спрашивать в ИИ-чате"],
        shot: "recap",
        shotAlt: "Итоги вебинара в Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "Как проходит вебинар",
        steps: [
          { t: "Настройте вебинар", d: "Выберите название, время, число участников и длительность, затем оплатите." },
          { t: "Поделитесь ссылкой", d: "Участники регистрируются и получают напоминания на почту." },
          { t: "Ведите сцену", d: "Модерируйте вопросы, запускайте опросы и отвечайте на поднятые руки." },
          { t: "Используйте итоги", d: "Запись, расшифровка и резюме пригодятся для рассылки после эфира." },
        ],
      },
    ],
    signature: {
      hero: { note: "Вебинар платный: цена зависит от числа участников и длительности." },
      stage: {
        eyebrow: "Сцена и вопросы",
        title: "Сцена перед вами, вопросы зрителей рядом.",
        body: "Во время вебинара сцена, вопросы и опрос собраны на одном экране. Зритель пишет вопрос или поднимает руку, а вы модерируете и отвечаете на нужный.",
        live: "В эфире",
        stageTitle: "Вебинар по работе с партнёрами",
        speakers: [{ name: "Азиза", role: "Ведущая" }, { name: "Бобур", role: "Спикер" }],
        attendeesLabel: "Сейчас смотрят",
        attendeesValue: "312",
        qaTitle: "Вопросы и ответы",
        questions: [
          { who: "Малика", text: "Запись будет доступна после эфира?", answer: "Да, отправим ссылку зарегистрированным." },
          { who: "Сардор", text: "Можно получить презентацию?" },
        ],
        answeredLabel: "Есть ответ",
        pollTitle: "Опрос",
        pollQuestion: "О чём провести следующий вебинар?",
        options: [{ t: "Доставка", pct: 52 }, { t: "Цены", pct: 31 }, { t: "Документы", pct: 17 }],
        handTitle: "Поднятая рука",
        handNote: "Зритель просит слово, не перебивая, а ведущий приглашает его на сцену.",
        sample: "Пример сеанса, не реальные участники.",
      },
    } satisfies WebinarsSignatureCopy,
    faq: [
      { q: "Сколько человек может быть на вебинаре?", a: "В Dicta покупается вебинар на 50, 100, 200, 300, 400 или 500 мест. Для события на 1000 человек свяжитесь с нами." },
      { q: "Вебинар платный?", a: "Да. Цена зависит от числа участников и длительности, видна в сводке заказа до оплаты и фиксируется при оплате." },
      { q: "Нужно ли зрителям регистрироваться?", a: "Да, регистрация включена, и почта подтверждается. Dicta заранее пришлёт им напоминания." },
      { q: "Будут ли расшифровка и резюме?", a: "Да, запись, расшифровка и ИИ-резюме готовы после эфира. Кто увидит запись, решаете вы." },
      { q: "Вернут ли деньги, если отменить вебинар?", a: "При отмене раньше чем за 24 часа вся сумма возвращается Кредитом вебинара." },
      { q: "Чем это отличается от обычной встречи?", a: "Вебинар нужен для большой аудитории, регистрации и модерируемых вопросов. Для командных звонков до 30 человек есть встречи." },
    ],
    solutions: ["education", "government", "sales-calls"],
    final: {
      title: "Проведите следующее событие как вебинар.",
      body: "Настройте, поделитесь ссылкой и получите запись с резюме.",
      secondary: { label: "Для небольшой команды смотрите встречи", to: "meetings" },
    },
  },
  en: {
    name: "Webinars",
    menuLine: "Large online events with Q&A and polls.",
    card: "Webinars for 50 to 500 attendees, with a recording and an AI summary.",
    metaTitle: "Webinars for up to 500 attendees with Q&A and polls",
    metaDesc: "Host paid webinars for 50 to 500 attendees in Dicta: registration, moderated Q&A, polls, a recording and an AI summary of every session.",
    h1: "Webinars for large audiences",
    sub: "Registered attendees watch your stage in the browser, ask questions and vote in polls. Afterwards you keep the recording, the transcript and the summary.",
    heroShot: "webinar",
    heroShotAlt: "Creating a webinar in Dicta: title, time, attendee count and price",
    heroCta: { label: "Create a webinar", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Everything an event needs",
        items: [
          { t: "50 to 500 seats", d: "You pick the audience size: 50, 100, 200, 300, 400 or 500. For something bigger, contact us." },
          { t: "Registration and reminders", d: "Attendees register and confirm their email. Dicta reminds them 24 hours ahead, one hour ahead and at the start." },
          { t: "A stage and an audience", d: "There are roles for host, panelist and attendee, and an attendee can be invited onto the stage when needed." },
          { t: "Recording, transcript, summary", d: "When the event ends, the recording, the text and the AI summary are ready. You decide who can watch the replay." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "See the price before you pay",
        body: "Enter the title, the time, the attendee count and the length. Length runs from 60 to 240 minutes in 30-minute steps. The price is fixed at checkout, and cancelling more than 24 hours ahead returns the amount as Webinar Credit.",
        points: ["A five-step creation flow", "Price and time in the order summary", "Webinars are available on paid plans only"],
        shot: "webinar",
        shotAlt: "The webinar creation screen with the order summary",
      },
      {
        kind: "featureRow",
        title: "The value stays after the event",
        body: "The recording, transcript and summary sit in the same list as your meetings. Search the text, ask questions about it and send the recap to your attendees.",
        points: ["Registered people, everyone or your team can watch the replay", "Decisions and tasks are pulled out", "Ask questions about the text in AI chat"],
        shot: "recap",
        shotAlt: "A webinar recap in Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "How a webinar runs",
        steps: [
          { t: "Set up the webinar", d: "Choose the title, time, attendee count and length, then pay." },
          { t: "Share the link", d: "Attendees register and receive reminders by email." },
          { t: "Run the stage", d: "Moderate questions, launch polls and respond to raised hands." },
          { t: "Use the results", d: "The recording, transcript and summary feed your follow-up message." },
        ],
      },
    ],
    signature: {
      hero: { note: "Webinars are paid: the price depends on attendee count and length." },
      stage: {
        eyebrow: "The stage and the Q&A",
        title: "The stage in front of you, the audience questions beside it.",
        body: "During a webinar the stage, the questions and the poll share one screen. An attendee types a question or raises a hand, and you moderate and answer the ones that matter.",
        live: "Live",
        stageTitle: "Partner onboarding webinar",
        speakers: [{ name: "Aziza", role: "Host" }, { name: "Bobur", role: "Panelist" }],
        attendeesLabel: "Watching now",
        attendeesValue: "312",
        qaTitle: "Q&A",
        questions: [
          { who: "Malika", text: "Will the recording be available afterwards?", answer: "Yes, registered attendees get a link." },
          { who: "Sardor", text: "Can we get the slides?" },
        ],
        answeredLabel: "Answered",
        pollTitle: "Poll",
        pollQuestion: "What should the next webinar cover?",
        options: [{ t: "Delivery", pct: 52 }, { t: "Pricing", pct: 31 }, { t: "Paperwork", pct: 17 }],
        handTitle: "Raise hand",
        handNote: "An attendee asks to speak without interrupting, and the host invites them onto the stage.",
        sample: "A sample session, not real attendees.",
      },
    } satisfies WebinarsSignatureCopy,
    faq: [
      { q: "How many people can join a webinar?", a: "You can buy a webinar for 50, 100, 200, 300, 400 or 500 seats. For an event of 1000 people, contact us." },
      { q: "Are webinars paid?", a: "Yes. The price depends on attendee count and length, shows in the order summary before you pay, and is fixed at checkout." },
      { q: "Do attendees have to register?", a: "Yes, registration is on and the email address is confirmed. Dicta sends reminders ahead of the event." },
      { q: "Do I get a transcript and a summary?", a: "Yes, the recording, transcript and AI summary are ready after the event. You choose who can watch the replay." },
      { q: "Do I get my money back if I cancel?", a: "If you cancel more than 24 hours ahead, the whole amount comes back as Webinar Credit." },
      { q: "How is this different from a normal meeting?", a: "A webinar is for a big audience, registration and moderated questions. For team calls of up to 30 people, use meetings." },
    ],
    solutions: ["education", "government", "sales-calls"],
    final: {
      title: "Run your next event as a webinar.",
      body: "Set it up, share the link and collect the recording with its summary.",
      secondary: { label: "Small team? See meetings", to: "meetings" },
    },
  },
  ar: {
    name: "الندوات عبر الإنترنت",
    menuLine: "فعاليات أونلاين كبيرة مع أسئلة واستطلاعات.",
    card: "ندوات لـ 50 إلى 500 مشارك مع تسجيل وملخص ذكي.",
    metaTitle: "ندوات عبر الإنترنت حتى 500 مشارك مع أسئلة واستطلاعات",
    metaDesc: "نظّم ندوات مدفوعة في Dicta لـ 50 إلى 500 مشارك: تسجيل وأسئلة مُدارة واستطلاعات وتسجيل وملخص ذكي لكل جلسة.",
    h1: "ندوات للجماهير الكبيرة",
    sub: "يشاهد المسجَّلون منصتك في المتصفح ويطرحون الأسئلة ويصوّتون. وبعد الجلسة يبقى لك التسجيل والنص والملخص.",
    heroShot: "webinar",
    heroShotAlt: "إنشاء ندوة في Dicta: العنوان والوقت وعدد الحضور والسعر",
    heroCta: { label: "أنشئ ندوة", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "كل ما تحتاجه الفعالية",
        items: [
          { t: "من 50 إلى 500 مقعد", d: "أنت تختار حجم الجمهور: 50 أو 100 أو 200 أو 300 أو 400 أو 500. ولما هو أكبر تواصل معنا." },
          { t: "تسجيل وتذكيرات", d: "يسجّل الحضور ويؤكدون بريدهم. وتذكّرهم Dicta قبل 24 ساعة وقبل ساعة وعند البدء." },
          { t: "منصة وجمهور", d: "هناك أدوار للمضيف والمتحدث والحاضر، ويمكن دعوة أي حاضر إلى المنصة عند الحاجة." },
          { t: "تسجيل ونص وملخص", d: "عند انتهاء الفعالية يكون التسجيل والنص والملخص الذكي جاهزة. وأنت تحدد من يشاهد التسجيل." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "ترى السعر قبل أن تدفع",
        body: "أدخل العنوان والوقت وعدد الحضور والمدة. تتراوح المدة بين 60 و240 دقيقة بخطوات من 30 دقيقة. يُثبَّت السعر عند الدفع، وإذا ألغيت قبل أكثر من 24 ساعة يعود المبلغ رصيدًا للندوات.",
        points: ["إنشاء في خمس خطوات", "السعر والوقت في ملخص الطلب", "الندوات متاحة في الخطط المدفوعة فقط"],
        shot: "webinar",
        shotAlt: "شاشة إنشاء الندوة مع ملخص الطلب",
      },
      {
        kind: "featureRow",
        title: "تبقى الفائدة بعد الفعالية",
        body: "يقيم التسجيل والنص والملخص في القائمة نفسها مع اجتماعاتك. ابحث في النص واسأل عنه وأرسل الملخص إلى الحضور.",
        points: ["يشاهد التسجيل المسجَّلون أو الجميع أو فريقك", "تُستخرج القرارات والمهام", "اسأل عن النص في الدردشة الذكية"],
        shot: "recap",
        shotAlt: "ملخص ندوة في Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "كيف تجري الندوة",
        steps: [
          { t: "أعدّ الندوة", d: "اختر العنوان والوقت وعدد الحضور والمدة، ثم ادفع." },
          { t: "شارك الرابط", d: "يسجّل الحضور ويصلهم التذكير بالبريد." },
          { t: "أدر المنصة", d: "راجع الأسئلة وأطلق الاستطلاعات واستجب لرفع الأيدي." },
          { t: "استفد من النتائج", d: "يخدم التسجيل والنص والملخص رسالتك التالية للحضور." },
        ],
      },
    ],
    signature: {
      hero: { note: "الندوات مدفوعة: يعتمد السعر على عدد الحضور والمدة." },
      stage: {
        eyebrow: "المنصة والأسئلة",
        title: "المنصة أمامك وأسئلة الجمهور بجانبها.",
        body: "أثناء الندوة تجتمع المنصة والأسئلة والاستطلاع في شاشة واحدة. يكتب الحاضر سؤالًا أو يرفع يده، وأنت تراجع الأسئلة وتجيب عمّا يهم.",
        live: "مباشر",
        stageTitle: "ندوة العمل مع الشركاء",
        speakers: [{ name: "عزيزة", role: "المضيفة" }, { name: "بوبور", role: "متحدث" }],
        attendeesLabel: "يشاهدون الآن",
        attendeesValue: "312",
        qaTitle: "الأسئلة والأجوبة",
        questions: [
          { who: "مليكة", text: "هل سيتوفر التسجيل بعد الجلسة؟", answer: "نعم، سنرسل رابطًا للمسجَّلين." },
          { who: "سردور", text: "هل يمكن الحصول على العرض التقديمي؟" },
        ],
        answeredLabel: "تمت الإجابة",
        pollTitle: "استطلاع",
        pollQuestion: "ما موضوع الندوة القادمة؟",
        options: [{ t: "التوصيل", pct: 52 }, { t: "الأسعار", pct: 31 }, { t: "المستندات", pct: 17 }],
        handTitle: "رفع اليد",
        handNote: "يطلب الحاضر الكلام دون مقاطعة، ويدعوه المضيف إلى المنصة.",
        sample: "جلسة تجريبية وليس حضورًا حقيقيين.",
      },
    } satisfies WebinarsSignatureCopy,
    faq: [
      { q: "كم شخصًا يمكنه حضور ندوة؟", a: "يمكنك شراء ندوة بـ 50 أو 100 أو 200 أو 300 أو 400 أو 500 مقعد. وللفعاليات بحجم 1000 شخص تواصل معنا." },
      { q: "هل الندوات مدفوعة؟", a: "نعم. يعتمد السعر على عدد الحضور والمدة، ويظهر في ملخص الطلب قبل الدفع ويُثبَّت عند الدفع." },
      { q: "هل يجب على الحضور التسجيل؟", a: "نعم، التسجيل مفعّل ويُؤكَّد البريد الإلكتروني. وترسل Dicta تذكيرات قبل الفعالية." },
      { q: "هل أحصل على نص وملخص؟", a: "نعم، يكون التسجيل والنص والملخص الذكي جاهزة بعد الفعالية. وأنت تختار من يشاهد التسجيل." },
      { q: "هل أسترد المبلغ إذا ألغيت؟", a: "إذا ألغيت قبل أكثر من 24 ساعة يعود المبلغ كاملًا رصيدًا للندوات." },
      { q: "ما الفرق عن الاجتماع العادي؟", a: "الندوة للجمهور الكبير والتسجيل والأسئلة المُدارة. أما مكالمات الفرق حتى 30 شخصًا فللاجتماعات." },
    ],
    solutions: ["education", "government", "sales-calls"],
    final: {
      title: "نظّم فعاليتك القادمة كندوة.",
      body: "أعدّها وشارك الرابط واحصل على التسجيل مع ملخصه.",
      secondary: { label: "فريق صغير؟ شاهد الاجتماعات", to: "meetings" },
    },
  },
};
