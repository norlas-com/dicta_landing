// Copy for /pricing. Plan numbers (price, minutes, storage, history, members,
// features) come from the live billing catalog at build time; nothing about a
// plan is written here, so the page cannot disagree with the product.
import type { Locale } from "../locales";

export type PricingFeature = "ask_ai" | "live_translation" | "follow_ups" | "integrations" | "webinars" | "same_room";

export interface PricingPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  currencyLabel: string;
  currencyUzs: string;
  currencyUsd: string;
  uzsUnit: string;
  perMonth: string;
  minutesLine: string;
  mostPopular: string;
  ctaFree: string;
  ctaPaid: string;
  bullets: {
    meetings: string;
    storage: string;
    historyDays: string;
    historyForever: string;
    membersUnlimited: string;
    features: string;
  };
  support: { community: string; standard: string; priority: string };
  enterprise: { name: string; body: string; cta: string };
  reassurance: string;
  compare: {
    title: string;
    caption: string;
    feature: string;
    price: string;
    minutes: string;
    meetings: string;
    meetingsValue: string;
    storage: string;
    history: string;
    historyForever: string;
    historyDays: string;
    members: string;
    membersUnlimited: string;
    support: string;
    featuresGroup: string;
    included: string;
    notIncluded: string;
    /** Ask AI on Free: a small trial allowance, not "not included". */
    trial: string;
    note: string;
    noCatalog: string;
  };
  featureNames: Record<PricingFeature, string>;
  packs: { title: string; sub: string; minutes: string };
  faq: { title: string; items: { q: string; a: string }[] };
  links: { help: string; developers: string };
  /** Closing block at the bottom of the page: sign up, or talk to sales. */
  closing: { title: string; body: string };
}

export const pricingPage: Record<Locale, PricingPageCopy> = {
  en: {
    metaTitle: "Dicta pricing: Free, Pro, Business and Top plans",
    metaDescription:
      "Meetings are free on every plan. Pick a plan by monthly minutes of recording and AI, storage and history. Pay in so'm or US dollars. Start free, no card.",
    h1: "Dicta pricing: meetings are free, you pay only for minutes",
    sub: "Every plan includes unlimited meetings. Plans differ in the minutes of recording, transcription and AI you get each month, plus storage and history.",
    currencyLabel: "Currency",
    currencyUzs: "So'm",
    currencyUsd: "USD",
    uzsUnit: "so'm",
    perMonth: "/ month",
    minutesLine: "{n} min of recording and AI / month",
    mostPopular: "Most popular",
    ctaFree: "Start free",
    ctaPaid: "Get {name}",
    bullets: {
      meetings: "Meetings: free, unlimited",
      storage: "{gb} GB storage",
      historyDays: "{days}-day history",
      historyForever: "History kept forever",
      membersUnlimited: "Unlimited team members",
      features: "Ask AI, live translation, webinars and more",
    },
    support: { community: "Community support", standard: "Standard support", priority: "Priority support" },
    enterprise: {
      name: "Enterprise",
      body: "Custom minutes, unlimited team members, dedicated support and invoicing for your organisation.",
      cta: "Contact sales",
    },
    reassurance: "Every plan starts free, no card required. Prices are VAT-exempt: the seller is an IT Park resident.",
    compare: {
      title: "Compare plans",
      caption: "Dicta plans compared: price, monthly minutes, storage, history, team members, support and premium features",
      feature: "Plan",
      price: "Price per month",
      minutes: "Recording and AI minutes per month",
      meetings: "Meetings",
      meetingsValue: "Unlimited",
      storage: "Storage",
      history: "History",
      historyForever: "Forever",
      historyDays: "{days} days",
      members: "Team members",
      membersUnlimited: "Unlimited",
      support: "Support",
      featuresGroup: "Premium features",
      included: "Included",
      notIncluded: "Not included",
      trial: "Trial",
      note: "Minutes are counted per month across online meetings, the meeting bot, offline recordings and uploaded files. Storage is the total size of the recordings you keep. A dash means the feature is not part of that plan.",
      noCatalog: "Live prices are temporarily unavailable. Please check back shortly or contact us.",
    },
    featureNames: {
      ask_ai: "Ask AI",
      live_translation: "Live translation",
      follow_ups: "Follow-ups",
      integrations: "Integrations and export",
      webinars: "Webinars",
      same_room: "Same room",
    },
    packs: {
      title: "Need more minutes?",
      sub: "One-time packs on top of any plan. They never expire.",
      minutes: "{n} minutes",
    },
    faq: {
      title: "Pricing questions",
      items: [
        {
          q: "Do I need a card to start?",
          a: "No. Every account starts on the Free plan, which needs no card. You pay only when you choose a paid plan.",
        },
        {
          q: "What uses my minutes?",
          a: "Recording, transcription and AI summaries. Holding a meeting in Dicta costs nothing and has no time limit. Minutes are counted per month across online meetings, the meeting bot, offline recordings and uploaded files.",
        },
        {
          q: "What happens when I run out of minutes?",
          a: "Meetings stay free. New recordings, uploads and bot sessions wait until your minutes renew, or until you add a one-time minute pack or move to a bigger plan.",
        },
        {
          q: "Do minute packs expire?",
          a: "No. A pack adds minutes that stay on your workspace until you use them. Your monthly plan minutes are spent first, then the pack minutes.",
        },
        {
          q: "Can I pay in dollars?",
          a: "Yes. Prices are shown in so'm and in US dollars. In Uzbekistan you pay in so'm by card or e-wallet. Elsewhere you subscribe in the iOS or Android app, and the store bills you in dollars.",
        },
        {
          q: "Are the prices with VAT?",
          a: "Prices are shown without VAT: the seller is a resident of IT Park of Uzbekistan and no VAT is added at checkout.",
        },
      ],
    },
    links: { help: "More answers in Help", developers: "Integrations and API" },
    closing: {
      title: "Start on the free plan today",
      body: "Hold meetings for free with no time limit, and try recording, transcripts and AI summaries before you pay.",
    },
  },
  uz: {
    metaTitle: "Dicta narxlari: Free, Pro, Business va Top rejalar",
    metaDescription:
      "Uchrashuvlar har bir rejada bepul. Rejani oylik yozuv va AI daqiqalari, xotira va tarixga qarab tanlang. Soʻm yoki dollarda toʻlang. Karta shart emas.",
    h1: "Dicta narxlari: uchrashuvlar bepul, faqat daqiqalar uchun toʻlaysiz",
    sub: "Har bir rejada uchrashuvlar cheksiz. Rejalar oyiga beriladigan yozuv, transkripsiya va AI daqiqalari, shuningdek xotira va tarix bilan farq qiladi.",
    currencyLabel: "Valyuta",
    currencyUzs: "Soʻm",
    currencyUsd: "USD",
    uzsUnit: "soʻm",
    perMonth: "/ oy",
    minutesLine: "Oyiga {n} daqiqa yozuv va AI",
    mostPopular: "Eng mashhur",
    ctaFree: "Bepul boshlash",
    ctaPaid: "{name} olish",
    bullets: {
      meetings: "Uchrashuvlar: bepul, cheksiz",
      storage: "{gb} GB xotira",
      historyDays: "{days} kunlik tarix",
      historyForever: "Tarix doim saqlanadi",
      membersUnlimited: "Cheksiz jamoa aʼzolari",
      features: "AIʼdan soʻrash, jonli tarjima, vebinarlar va boshqalar",
    },
    support: { community: "Hamjamiyat yordami", standard: "Oddiy yordam", priority: "Ustuvor yordam" },
    enterprise: {
      name: "Enterprise",
      body: "Tashkilotingiz uchun individual daqiqalar, cheksiz jamoa aʼzolari, alohida yordam va hisob-faktura.",
      cta: "Savdo boʻlimiga yozish",
    },
    reassurance: "Har bir reja bepul boshlanadi, karta shart emas. Narxlar QQSsiz: sotuvchi IT Park rezidenti.",
    compare: {
      title: "Rejalarni solishtirish",
      caption: "Dicta rejalari taqqosi: narx, oylik daqiqalar, xotira, tarix, jamoa aʼzolari, yordam va premium funksiyalar",
      feature: "Reja",
      price: "Oylik narx",
      minutes: "Oyiga yozuv va AI daqiqalari",
      meetings: "Uchrashuvlar",
      meetingsValue: "Cheksiz",
      storage: "Xotira",
      history: "Tarix",
      historyForever: "Doimiy",
      historyDays: "{days} kun",
      members: "Jamoa aʼzolari",
      membersUnlimited: "Cheksiz",
      support: "Yordam",
      featuresGroup: "Premium funksiyalar",
      included: "Kiradi",
      notIncluded: "Kirmaydi",
      trial: "Sinov",
      note: "Daqiqalar oy davomida onlayn uchrashuvlar, uchrashuv boti, oflayn yozuvlar va yuklangan fayllar boʻyicha hisoblanadi. Xotira: saqlayotgan yozuvlaringizning umumiy hajmi. Chiziq funksiya bu rejaga kirmasligini bildiradi.",
      noCatalog: "Joriy narxlar vaqtincha mavjud emas. Birozdan keyin qayta tekshiring yoki biz bilan bogʻlaning.",
    },
    featureNames: {
      ask_ai: "AIʼdan soʻrash",
      live_translation: "Jonli tarjima",
      follow_ups: "Ochiq masalalar",
      integrations: "Integratsiyalar va eksport",
      webinars: "Vebinarlar",
      same_room: "Bir xonada",
    },
    packs: {
      title: "Koʻproq daqiqa kerakmi?",
      sub: "Istalgan rejaga bir martalik paketlar. Ular hech qachon tugamaydi.",
      minutes: "{n} daqiqa",
    },
    faq: {
      title: "Narxlar haqida savollar",
      items: [
        {
          q: "Boshlash uchun karta kerakmi?",
          a: "Yoʻq. Har bir akkaunt kartasiz Free rejada boshlanadi. Pul faqat pullik rejani tanlaganingizda toʻlanadi.",
        },
        {
          q: "Daqiqalar nimaga sarflanadi?",
          a: "Yozib olish, transkripsiya va AI xulosalariga. Dictada uchrashuv oʻtkazish bepul va vaqt chegarasiz. Daqiqalar oy davomida onlayn uchrashuvlar, bot, oflayn yozuvlar va yuklangan fayllar boʻyicha hisoblanadi.",
        },
        {
          q: "Daqiqalarim tugasa nima boʻladi?",
          a: "Uchrashuvlar bepul qoladi. Yangi yozuvlar, yuklashlar va bot sessiyalari daqiqalaringiz yangilanguncha, yoki bir martalik paket qoʻshguncha, yoki kattaroq rejaga oʻtguncha kutadi.",
        },
        {
          q: "Daqiqa paketlari muddati tugaydimi?",
          a: "Yoʻq. Paket qoʻshgan daqiqalar ishlatmaguningizcha workspaceʼingizda turadi. Avval oylik reja daqiqalari, keyin paket daqiqalari sarflanadi.",
        },
        {
          q: "Dollarda toʻlasa boʻladimi?",
          a: "Ha. Narxlar soʻmda ham, AQSh dollarida ham koʻrsatilgan. Oʻzbekistonda karta yoki elektron hamyon orqali soʻmda toʻlaysiz. Boshqa joylarda iOS yoki Android ilovasida obuna boʻlasiz va doʻkon dollarda hisoblaydi.",
        },
        {
          q: "Narxlar QQS bilanmi?",
          a: "Narxlar QQSsiz koʻrsatilgan: sotuvchi Oʻzbekiston IT Park rezidenti, toʻlovda QQS qoʻshilmaydi.",
        },
      ],
    },
    links: { help: "Yordamda koʻproq javoblar", developers: "Integratsiyalar va API" },
    closing: {
      title: "Bugun bepul rejadan boshlang",
      body: "Uchrashuvlarni vaqt chegarasisiz bepul oʻtkazing, yozuv, transkripsiya va AI xulosani esa pul toʻlashdan oldin sinab koʻring.",
    },
  },
  ru: {
    metaTitle: "Цены Dicta: тарифы Free, Pro, Business и Top",
    metaDescription:
      "Встречи бесплатны на любом тарифе. Выберите тариф по минутам записи и ИИ в месяц, хранилищу и истории. Оплата в сумах или долларах. Карта не нужна.",
    h1: "Тарифы Dicta: встречи бесплатны, платите только за минуты",
    sub: "Во всех тарифах встречи без ограничений. Тарифы различаются минутами записи, расшифровки и ИИ в месяц, а также хранилищем и историей.",
    currencyLabel: "Валюта",
    currencyUzs: "Сум",
    currencyUsd: "USD",
    uzsUnit: "сум",
    perMonth: "/ мес.",
    minutesLine: "{n} мин записи и ИИ в месяц",
    mostPopular: "Самый популярный",
    ctaFree: "Начать бесплатно",
    ctaPaid: "Выбрать {name}",
    bullets: {
      meetings: "Встречи: бесплатно, без ограничений",
      storage: "{gb} ГБ хранилища",
      historyDays: "История за {days} дней",
      historyForever: "История хранится всегда",
      membersUnlimited: "Любое число участников команды",
      features: "Спросить ИИ, живой перевод, вебинары и другое",
    },
    support: { community: "Поддержка сообщества", standard: "Стандартная поддержка", priority: "Приоритетная поддержка" },
    enterprise: {
      name: "Enterprise",
      body: "Индивидуальные минуты, неограниченное число участников, выделенная поддержка и счета для вашей организации.",
      cta: "Связаться с отделом продаж",
    },
    reassurance: "Любой тариф начинается бесплатно, карта не нужна. Цены без НДС: продавец является резидентом IT Park.",
    compare: {
      title: "Сравнение тарифов",
      caption: "Сравнение тарифов Dicta: цена, минуты в месяц, хранилище, история, участники команды, поддержка и премиум-функции",
      feature: "Тариф",
      price: "Цена в месяц",
      minutes: "Минуты записи и ИИ в месяц",
      meetings: "Встречи",
      meetingsValue: "Без ограничений",
      storage: "Хранилище",
      history: "История",
      historyForever: "Всегда",
      historyDays: "{days} дней",
      members: "Участники команды",
      membersUnlimited: "Без ограничений",
      support: "Поддержка",
      featuresGroup: "Премиум-функции",
      included: "Входит",
      notIncluded: "Не входит",
      trial: "Пробный",
      note: "Минуты считаются за месяц по онлайн-встречам, боту на встречах, офлайн-записям и загруженным файлам. Хранилище: общий размер сохранённых записей. Прочерк означает, что функции нет в этом тарифе.",
      noCatalog: "Актуальные цены временно недоступны. Загляните позже или свяжитесь с нами.",
    },
    featureNames: {
      ask_ai: "Спросить ИИ",
      live_translation: "Живой перевод",
      follow_ups: "Открытые вопросы",
      integrations: "Интеграции и экспорт",
      webinars: "Вебинары",
      same_room: "В одной комнате",
    },
    packs: {
      title: "Нужно больше минут?",
      sub: "Разовые пакеты к любому тарифу. Они не сгорают.",
      minutes: "{n} минут",
    },
    faq: {
      title: "Вопросы о ценах",
      items: [
        {
          q: "Нужна ли карта, чтобы начать?",
          a: "Нет. Каждый аккаунт начинается с тарифа Free, для которого карта не нужна. Вы платите, только когда выбираете платный тариф.",
        },
        {
          q: "На что тратятся минуты?",
          a: "На запись, расшифровку и ИИ-итоги. Проводить встречи в Dicta бесплатно и без ограничений по времени. Минуты считаются за месяц по онлайн-встречам, боту, офлайн-записям и загруженным файлам.",
        },
        {
          q: "Что будет, когда минуты закончатся?",
          a: "Встречи остаются бесплатными. Новые записи, загрузки и сессии бота ждут, пока минуты обновятся, пока вы не добавите разовый пакет или не перейдёте на больший тариф.",
        },
        {
          q: "Пакеты минут сгорают?",
          a: "Нет. Пакет добавляет минуты, которые остаются в вашем рабочем пространстве, пока вы их не потратите. Сначала расходуются минуты тарифа за месяц, потом минуты пакета.",
        },
        {
          q: "Можно ли платить в долларах?",
          a: "Да. Цены указаны в сумах и в долларах США. В Узбекистане вы платите в сумах картой или электронным кошельком. В других странах оформите подписку в приложении для iOS или Android, и магазин спишет оплату в долларах.",
        },
        {
          q: "Цены указаны с НДС?",
          a: "Цены указаны без НДС: продавец является резидентом IT Park Узбекистана, и НДС при оплате не добавляется.",
        },
      ],
    },
    links: { help: "Больше ответов в разделе помощи", developers: "Интеграции и API" },
    closing: {
      title: "Начните с бесплатного тарифа уже сегодня",
      body: "Проводите встречи бесплатно и без ограничения по времени, а запись, расшифровку и ИИ-резюме попробуйте до оплаты.",
    },
  },
  ar: {
    metaTitle: "أسعار Dicta: باقات Free وPro وBusiness وTop",
    metaDescription:
      "الاجتماعات مجانية في كل باقة. اختر باقتك حسب دقائق التسجيل والذكاء الاصطناعي الشهرية والتخزين والسجل. ادفع بالسوم أو بالدولار. ابدأ مجانًا دون بطاقة.",
    h1: "أسعار Dicta: الاجتماعات مجانية وتدفع مقابل الدقائق فقط",
    sub: "كل باقة تتضمن اجتماعات غير محدودة. تختلف الباقات في دقائق التسجيل والتفريغ والذكاء الاصطناعي كل شهر، وفي التخزين والسجل.",
    currencyLabel: "العملة",
    currencyUzs: "السوم",
    currencyUsd: "USD",
    uzsUnit: "سوم",
    perMonth: "/ شهريًا",
    minutesLine: "{n} دقيقة تسجيل وذكاء اصطناعي شهريًا",
    mostPopular: "الأكثر شيوعًا",
    ctaFree: "ابدأ مجانًا",
    ctaPaid: "احصل على {name}",
    bullets: {
      meetings: "الاجتماعات: مجانية وغير محدودة",
      storage: "تخزين {gb} غيغابايت",
      historyDays: "سجل لمدة {days} يومًا",
      historyForever: "السجل محفوظ دائمًا",
      membersUnlimited: "أعضاء فريق بلا حد",
      features: "اسأل الذكاء الاصطناعي، الترجمة الفورية، الندوات والمزيد",
    },
    support: { community: "دعم المجتمع", standard: "دعم عادي", priority: "دعم ذو أولوية" },
    enterprise: {
      name: "Enterprise",
      body: "دقائق مخصصة، وأعضاء فريق بلا حد، ودعم مخصص، وفواتير لمؤسستك.",
      cta: "تواصل مع المبيعات",
    },
    reassurance: "كل باقة تبدأ مجانًا دون بطاقة. الأسعار معفاة من ضريبة القيمة المضافة: فالبائع مقيم في IT Park.",
    compare: {
      title: "مقارنة الباقات",
      caption: "مقارنة باقات Dicta: السعر والدقائق الشهرية والتخزين والسجل وأعضاء الفريق والدعم والميزات المتقدمة",
      feature: "الباقة",
      price: "السعر شهريًا",
      minutes: "دقائق التسجيل والذكاء الاصطناعي شهريًا",
      meetings: "الاجتماعات",
      meetingsValue: "غير محدودة",
      storage: "التخزين",
      history: "السجل",
      historyForever: "دائم",
      historyDays: "{days} يومًا",
      members: "أعضاء الفريق",
      membersUnlimited: "غير محدود",
      support: "الدعم",
      featuresGroup: "الميزات المتقدمة",
      included: "مشمولة",
      notIncluded: "غير مشمولة",
      trial: "تجريبي",
      note: "تُحتسب الدقائق شهريًا عبر الاجتماعات عبر الإنترنت وروبوت الاجتماعات والتسجيلات دون اتصال والملفات المرفوعة. التخزين هو الحجم الإجمالي للتسجيلات التي تحتفظ بها. الشرطة تعني أن الميزة ليست ضمن هذه الباقة.",
      noCatalog: "الأسعار الحالية غير متاحة مؤقتًا. حاول لاحقًا أو تواصل معنا.",
    },
    featureNames: {
      ask_ai: "اسأل الذكاء الاصطناعي",
      live_translation: "الترجمة الفورية",
      follow_ups: "المتابعات",
      integrations: "التكاملات والتصدير",
      webinars: "الندوات عبر الإنترنت",
      same_room: "في نفس الغرفة",
    },
    packs: {
      title: "هل تحتاج دقائق أكثر؟",
      sub: "حزم لمرة واحدة فوق أي باقة. لا تنتهي صلاحيتها أبدًا.",
      minutes: "{n} دقيقة",
    },
    faq: {
      title: "أسئلة عن الأسعار",
      items: [
        {
          q: "هل أحتاج إلى بطاقة للبدء؟",
          a: "لا. يبدأ كل حساب بالباقة المجانية التي لا تحتاج إلى بطاقة. تدفع فقط عندما تختار باقة مدفوعة.",
        },
        {
          q: "ما الذي يستهلك دقائقي؟",
          a: "التسجيل والتفريغ والملخصات بالذكاء الاصطناعي. عقد الاجتماع في Dicta مجاني وبلا حد زمني. تُحتسب الدقائق شهريًا عبر الاجتماعات عبر الإنترنت والروبوت والتسجيلات دون اتصال والملفات المرفوعة.",
        },
        {
          q: "ماذا يحدث عندما تنتهي دقائقي؟",
          a: "تبقى الاجتماعات مجانية. تنتظر التسجيلات الجديدة وعمليات الرفع وجلسات الروبوت حتى تتجدد دقائقك، أو حتى تضيف حزمة دقائق لمرة واحدة أو تنتقل إلى باقة أكبر.",
        },
        {
          q: "هل تنتهي صلاحية حزم الدقائق؟",
          a: "لا. تضيف الحزمة دقائق تبقى في مساحة عملك حتى تستخدمها. تُستهلك دقائق باقتك الشهرية أولًا ثم دقائق الحزمة.",
        },
        {
          q: "هل يمكنني الدفع بالدولار؟",
          a: "نعم. الأسعار معروضة بالسوم وبالدولار الأمريكي. في أوزبكستان تدفع بالسوم ببطاقة أو محفظة إلكترونية. وفي أماكن أخرى تشترك من تطبيق iOS أو Android ويحاسبك المتجر بالدولار.",
        },
        {
          q: "هل الأسعار شاملة ضريبة القيمة المضافة؟",
          a: "الأسعار معروضة دون ضريبة القيمة المضافة: فالبائع مقيم في IT Park بأوزبكستان ولا تُضاف الضريبة عند الدفع.",
        },
      ],
    },
    links: { help: "مزيد من الإجابات في المساعدة", developers: "التكاملات وواجهة API" },
    closing: {
      title: "ابدأ بالباقة المجانية اليوم",
      body: "أجرِ الاجتماعات مجانًا ودون حد زمني، وجرّب التسجيل والتفريغ النصي والملخصات الذكية قبل أن تدفع.",
    },
  },
};
