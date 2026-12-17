// Copy for /products/integrations/. Facts verified against the product: the five
// connected services (Hisobot, Trello, Jira, ClickUp, Asana), auto-export at most
// once per meeting and provider (every provider can be set to auto-export),
// integrations as a paid-plan feature, the MCP tools (create_meeting,
// list_meetings, get_meeting, get_transcript, ask, get_recap, generate_document),
// Telegram recaps and the web Integrations tab. No endpoint or curl sample: the
// existing /developers/ copy deliberately has none (public repository), so the
// panel only carries its three API points and links there.
import type { ProductCopyModule } from "./types";

export interface IntegrationListCopy {
  eyebrow: string;
  title: string;
  body: string;
  autoLabel: string;
  rows: { name: string; kind: string; note: string; auto?: boolean }[];
  api: { label: string; title: string; body: string; points: string[]; cta: string };
}

export const integrations: ProductCopyModule = {
  uz: {
    name: "Integratsiyalar",
    menuLine: "Vazifalarni Trello, Jira va boshqalarga yuboring.",
    card: "Trello, Hisobot, Jira, ClickUp va Asana’ga eksport, Telegram xulosalari va MCP.",
    metaTitle: "Integratsiya: vazifalar Trello’ga, xulosa Telegramga",
    metaDesc: "Uchrashuv vazifalarini Trello, Hisobot, Jira, ClickUp yoki Asana’ga yuboring, xulosani Telegramda oling, AI yordamchilarni MCP orqali ulang.",
    h1: "Uchrashuv vazifalari jamoangiz ishlaydigan joyga yetib borsin",
    sub: "Vazifalar trekerini bir marta ulang, soʻng istalgan uchrashuvning vazifalarini kartochka yoki topshiriq sifatida eksport qiling. Xulosalar Telegramga keladi, AI yordamchilar esa uchrashuvlaringizni oʻqiy oladi.",
    heroShot: "integrations",
    heroShotAlt: "Dicta ish maydoni sozlamalaridagi Integratsiyalar boʻlimi",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Bugun nimalar ulanadi",
        items: [
          { t: "Vazifalar treklari", d: "Hisobot, Trello, Jira, ClickUp va Asana. Uchrashuv vazifalari ularda masʼul shaxs bilan yaratiladi." },
          { t: "Telegram xulosalari", d: "Telegram akkauntingizni ulang va har bir uchrashuvning xulosasini shu yerda oling." },
          { t: "AI yordamchilar uchun MCP", d: "Claude yoki Cursor kabi yordamchilar uchrashuvlaringiz bilan ishlay oladi." },
          { t: "API soʻrov boʻyicha", d: "Oʻz tizimingizdan yozuv yuborib, transkripsiya va xulosani qaytarib olish uchun ruxsat sozlab beramiz." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Nima yuborilishini oʻzingiz tanlaysiz",
        body: "Eksportdan oldin qayerga yuborishni tanlaysiz, aksariyat xizmatlarda esa masʼul shaxsni, muddatni va asosiy qarorlar vazifalar bilan birga ketishini ham belgilaysiz.",
        points: [
          "Har bir aʼzo oʻz akkauntini ulaydi, ulanish bitta ish maydoniga tegishli",
          "Yaratilgan har bir element qayd etiladi, shuning uchun qayta urinish ikkinchi kartochka yaratmaydi",
          "Har bir ulangan xizmatga eksportni xulosa tayyor boʻlganda avtomatik ishga tushirish mumkin",
        ],
        shot: "tasks",
        shotAlt: "Dicta’dagi uchrashuv vazifalari roʻyxati",
      },
      {
        kind: "steps",
        title: "Uchrashuvdan kartochkagacha",
        steps: [
          { t: "Xizmatni ulang", d: "Ish maydoni sozlamalarida Integratsiyalarni oching va ulaning. Aksariyat xizmatlarda oʻsha xizmatning oʻz sahifasida kirasiz va toʻgʻri Dicta’ga qaytasiz." },
          { t: "Vazifalarni eksport qiling", d: "Xulosani oching, vazifalar va qayerga yuborilishini tanlang. Yoki avtomatik eksportni yoqing." },
          { t: "Trekerdan toping", d: "Har bir element, xizmat qoʻllasa, masʼul shaxs va muddat bilan yaratiladi, Dicta esa uni yaratilgan deb belgilaydi." },
        ],
      },
    ],
    signature: {
      eyebrow: "Ulanishlar",
      title: "Natijalar jamoangiz kuniga qaraydigan joyga ketadi.",
      body: "Roʻyxat Dicta veb-ilovasidagi Integratsiyalar boʻlimiga mos. Vazifalar eksporti ish maydonining pullik tariflarida mavjud.",
      autoLabel: "Avtomatik eksport",
      rows: [
        { name: "Hisobot", kind: "Vazifalar", note: "Uchrashuv vazifalarini Hisobot loyihalaringizga topshiriq sifatida yuboring.", auto: true },
        { name: "Trello", kind: "Vazifalar", note: "Vazifa va qarorlar doskangizga kartochka boʻlib tushadi.", auto: true },
        { name: "Jira", kind: "Vazifalar", note: "Vazifa va qarorlar Jira loyihasida topshiriq boʻlib yaratiladi.", auto: true },
        { name: "ClickUp", kind: "Vazifalar", note: "Vazifa va qarorlar ClickUp roʻyxatida topshiriq boʻladi.", auto: true },
        { name: "Asana", kind: "Vazifalar", note: "Vazifa va qarorlar Asana loyihasida topshiriq boʻladi.", auto: true },
        { name: "Telegram", kind: "Xulosa", note: "Har bir uchrashuvning asosiy qarorlari, mavzulari va vazifalari Telegramga keladi." },
        { name: "MCP", kind: "AI yordamchilar", note: "Yordamchi uchrashuvlarni koʻradi, transkripsiya va xulosani oʻqiydi, savol beradi." },
      ],
      api: {
        label: "API",
        title: "API ruxsati soʻrov boʻyicha",
        body: "Hozircha mustaqil ulanadigan ochiq API yoʻq. Ruxsatni sizning ehtiyojingizga qarab sozlab beramiz.",
        points: [
          "Yozuvingizni yuboring, javobda gapiruvchilar boʻyicha transkripsiya va xulosa keladi",
          "Natijani oʻzingiz soʻrab olasiz yoki tizimingizga xabarnoma keladi",
          "Oʻzbek, rus va ingliz tilidagi yozuvlar",
        ],
        cta: "Dasturchilar sahifasi",
      },
    } satisfies IntegrationListCopy,
    faq: [
      { q: "Qaysi vazifa vositalarini ulash mumkin?", a: "Hisobot, Trello, Jira, ClickUp va Asana. Ularni ish maydoni sozlamalaridagi Integratsiyalar boʻlimidan ulaysiz." },
      { q: "Integratsiyalar qaysi tariflarda bor?", a: "Integratsiyalar va eksport pullik tariflarga kiradi. Bepul tarifda yoʻq, har bir tarifda nimalar borligi narxlar sahifasida koʻrsatilgan." },
      { q: "Vazifalar avtomatik yaratilishi mumkinmi?", a: "Ha, beshalasida: Hisobot, Trello, Jira, ClickUp va Asana. Xizmat uchun avtomatik eksportni yoqing, shunda har bir yangi xulosa vazifalarini oʻsha yerga bir marta joʻnatadi. Xulosa qayta tuzilsa, ikkinchi nusxa paydo boʻlmaydi." },
      { q: "Hammasi yuboriladimi yoki tanlasam boʻladimi?", a: "Oʻzingiz tanlaysiz. Doska yoki loyihani va eksport qilinadigan vazifalarni belgilaysiz, xohlasangiz qarorlarni ham qoʻshasiz." },
      { q: "MCP nima?", a: "MCP Claude yoki Cursor kabi yordamchilarga uchrashuvlaringiz bilan ishlash imkonini beradi. Ulanish yaratganingizdan soʻng yordamchi uchrashuvlar roʻyxatini koʻradi, transkripsiya va xulosani oʻqiydi, savollarga javob beradi, uchrashuv yaratadi va hujjat tayyorlaydi." },
      { q: "Ochiq API bormi?", a: "Mustaqil ulanadigan mahsulot sifatida yoʻq. Yozuv yuborib, transkripsiya, gapiruvchilar va xulosani qaytarib olish uchun API ruxsatini soʻrov boʻyicha sozlaymiz. Dasturchilar sahifasiga qarang yoki biz bilan bogʻlaning." },
    ],
    solutions: ["sales-calls", "hr-interviews", "online-meetings"],
    final: {
      title: "Vazifalarni qoʻlda koʻchirishni toʻxtating.",
      body: "Trekerni ulang va keyingi uchrashuvdagi vazifalarni eksport qiling.",
    },
  },
  ru: {
    name: "Интеграции",
    menuLine: "Задачи в Trello, Jira и другие сервисы.",
    card: "Экспорт в Trello, Hisobot, Jira, ClickUp и Asana, резюме в Telegram и MCP.",
    metaTitle: "Интеграции Dicta: задачи в Trello, итоги в Telegram",
    metaDesc: "Отправляйте задачи со встреч в Trello, Hisobot, Jira, ClickUp или Asana, получайте резюме в Telegram и подключайте ИИ-ассистентов через MCP.",
    h1: "Задачи со встреч там, где работает ваша команда",
    sub: "Подключите трекер один раз, а затем экспортируйте задачи любой встречи карточками или тикетами. Резюме приходят в Telegram, а ИИ-ассистенты могут читать ваши встречи.",
    heroShot: "integrations",
    heroShotAlt: "Раздел «Интеграции» в настройках рабочего пространства Dicta",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Что подключается сегодня",
        items: [
          { t: "Трекеры задач", d: "Hisobot, Trello, Jira, ClickUp и Asana. Задачи со встреч создаются в них с ответственным." },
          { t: "Резюме в Telegram", d: "Привяжите аккаунт Telegram и получайте итоги каждой встречи прямо там." },
          { t: "MCP для ИИ-ассистентов", d: "Ассистенты вроде Claude или Cursor могут работать с вашими встречами." },
          { t: "API по запросу", d: "Чтобы отправлять записи из своей системы и получать расшифровку с резюме, мы настроим доступ под вашу задачу." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Вы сами выбираете, что отправлять",
        body: "Перед экспортом вы выбираете, куда отправить, а в большинстве сервисов ещё и ответственного, срок и то, пойдут ли ключевые решения вместе с задачами.",
        points: [
          "Каждый участник подключает собственный аккаунт, подключение относится к одному рабочему пространству",
          "Каждый созданный элемент фиксируется, поэтому повтор не создаст вторую карточку",
          "Для любого подключённого сервиса экспорт может запускаться сам, когда резюме готово",
        ],
        shot: "tasks",
        shotAlt: "Список задач встречи в Dicta",
      },
      {
        kind: "steps",
        title: "От встречи до карточки",
        steps: [
          { t: "Подключите сервис", d: "Откройте «Интеграции» в настройках рабочего пространства и подключите сервис. В большинстве случаев вы входите на странице самого сервиса и сразу возвращаетесь в Dicta." },
          { t: "Экспортируйте задачи", d: "Откройте резюме, выберите задачи и место назначения. Либо включите автоматический экспорт." },
          { t: "Найдите их в трекере", d: "Каждый элемент создаётся с ответственным и сроком, если сервис это поддерживает, а Dicta помечает его как созданный." },
        ],
      },
    ],
    signature: {
      eyebrow: "Подключения",
      title: "Итоги встреч уходят туда, куда смотрит ваша команда.",
      body: "Список соответствует разделу «Интеграции» в веб-приложении Dicta. Экспорт задач доступен на платных тарифах рабочего пространства.",
      autoLabel: "Автоэкспорт",
      rows: [
        { name: "Hisobot", kind: "Задачи", note: "Отправляйте задачи встреч в проекты Hisobot как поручения.", auto: true },
        { name: "Trello", kind: "Задачи", note: "Задачи и решения ложатся карточками на вашу доску.", auto: true },
        { name: "Jira", kind: "Задачи", note: "Задачи и решения создаются тикетами в проекте Jira.", auto: true },
        { name: "ClickUp", kind: "Задачи", note: "Задачи и решения создаются задачами в списке ClickUp.", auto: true },
        { name: "Asana", kind: "Задачи", note: "Задачи и решения создаются задачами в проекте Asana.", auto: true },
        { name: "Telegram", kind: "Резюме", note: "Главные решения, темы и задачи каждой встречи приходят в Telegram." },
        { name: "MCP", kind: "ИИ-ассистенты", note: "Ассистент видит встречи, читает расшифровки и резюме и задаёт вопросы." },
      ],
      api: {
        label: "API",
        title: "Доступ к API по запросу",
        body: "Публичного API с самостоятельным подключением пока нет. Доступ мы настроим под вашу задачу.",
        points: [
          "Передайте запись, а в ответ придут расшифровка по спикерам и резюме",
          "Результат можно запросить самому или получить уведомлением в вашу систему",
          "Записи на узбекском, русском и английском",
        ],
        cta: "Страница для разработчиков",
      },
    } satisfies IntegrationListCopy,
    faq: [
      { q: "Какие трекеры задач можно подключить?", a: "Hisobot, Trello, Jira, ClickUp и Asana. Их подключают в разделе «Интеграции» настроек рабочего пространства." },
      { q: "На каких тарифах есть интеграции?", a: "Интеграции и экспорт входят в платные тарифы. В бесплатном тарифе их нет, а что именно в каждом тарифе, показано на странице цен." },
      { q: "Можно ли создавать задачи автоматически?", a: "Да, во всех пяти: Hisobot, Trello, Jira, ClickUp и Asana. Включите автоэкспорт для сервиса, и каждое новое резюме один раз отправит туда свои задачи. Если резюме пересоздать, второй копии не появится." },
      { q: "Отправляется всё или можно выбрать?", a: "Выбираете вы. Указываете доску или проект и задачи для экспорта, а при желании добавляете решения." },
      { q: "Что такое MCP?", a: "MCP позволяет ассистентам вроде Claude или Cursor работать с вашими встречами. После создания подключения ассистент видит список встреч, читает расшифровки и резюме, отвечает на вопросы, создаёт встречу и готовит документ." },
      { q: "Есть ли публичный API?", a: "Не как продукт с самостоятельным подключением. Доступ к API для отправки записей и получения расшифровки, спикеров и резюме мы настраиваем по запросу. Загляните на страницу для разработчиков или свяжитесь с нами." },
    ],
    solutions: ["sales-calls", "hr-interviews", "online-meetings"],
    final: {
      title: "Хватит переносить задачи вручную.",
      body: "Подключите трекер и экспортируйте задачи со следующей встречи.",
    },
  },
  en: {
    name: "Integrations",
    menuLine: "Send tasks to Trello, Jira and more.",
    card: "Export to Trello, Hisobot, Jira, ClickUp and Asana, Telegram recaps and MCP.",
    metaTitle: "Dicta integrations: action items to Trello, Telegram recaps",
    metaDesc: "Send meeting action items to Trello, Hisobot, Jira, ClickUp or Asana, get recaps in Telegram, and connect AI assistants through MCP.",
    h1: "Integrations: send meeting tasks where your team already works",
    sub: "Connect a task tracker once, then export the action items from any meeting as cards or issues. Recaps reach Telegram, and AI assistants can read your meetings.",
    heroShot: "integrations",
    heroShotAlt: "The Integrations tab in Dicta workspace settings",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "What connects today",
        items: [
          { t: "Task trackers", d: "Hisobot, Trello, Jira, ClickUp and Asana. Meeting tasks are created in them with an owner." },
          { t: "Telegram recaps", d: "Link your Telegram account and get the recap of each meeting there." },
          { t: "MCP for AI assistants", d: "Assistants such as Claude or Cursor can work with your meetings." },
          { t: "API on request", d: "To send recordings from your own system and get the transcript and summary back, we set up access for you." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "You choose what gets sent",
        body: "Before an export you pick the destination, and for most services also the assignee, a due date and whether the key decisions travel with the tasks.",
        points: [
          "Each member connects their own account, and a connection applies to one workspace",
          "Every created item is recorded, so a retry never makes a second card",
          "Any connected service can run its export on its own once the recap is ready",
        ],
        shot: "tasks",
        shotAlt: "The list of a meeting's tasks in Dicta",
      },
      {
        kind: "steps",
        title: "From meeting to card",
        steps: [
          { t: "Connect a service", d: "Open Integrations in the workspace settings and connect. For most services you sign in on the service's own page and come straight back to Dicta." },
          { t: "Export the tasks", d: "Open a recap, pick the action items and the destination, and export. Or switch on automatic export." },
          { t: "Find them in your tracker", d: "Each item is created with its owner and due date where the service supports them, and Dicta marks it as created." },
        ],
      },
    ],
    signature: {
      eyebrow: "Connections",
      title: "Results go where your team already looks.",
      body: "The list matches the Integrations tab of the Dicta web app. Task export is part of the paid workspace plans.",
      autoLabel: "Auto-export",
      rows: [
        { name: "Hisobot", kind: "Tasks", note: "Send meeting tasks to your Hisobot projects as assignments.", auto: true },
        { name: "Trello", kind: "Tasks", note: "Tasks and decisions land on your board as cards.", auto: true },
        { name: "Jira", kind: "Tasks", note: "Tasks and decisions are created as issues in a Jira project.", auto: true },
        { name: "ClickUp", kind: "Tasks", note: "Tasks and decisions are created as tasks in a ClickUp list.", auto: true },
        { name: "Asana", kind: "Tasks", note: "Tasks and decisions are created as tasks in an Asana project.", auto: true },
        { name: "Telegram", kind: "Recap", note: "Key decisions, topics and action items of each meeting arrive in Telegram." },
        { name: "MCP", kind: "AI assistants", note: "An assistant lists meetings, reads transcripts and recaps, and asks questions." },
      ],
      api: {
        label: "API",
        title: "API access on request",
        body: "There is no self-serve public API yet. We set up access around what you are building.",
        points: [
          "Hand over a recording and get back a speaker-labeled transcript and a summary",
          "Fetch the result yourself, or have your system notified when it is ready",
          "Uzbek, Russian and English recordings",
        ],
        cta: "Developers page",
      },
    } satisfies IntegrationListCopy,
    faq: [
      { q: "Which task tools can I connect?", a: "Hisobot, Trello, Jira, ClickUp and Asana. You connect them from the Integrations tab in your workspace settings." },
      { q: "Which plans include integrations?", a: "Integrations and export are part of the paid plans. The Free plan does not include them, and the pricing page lists what each plan has." },
      { q: "Can tasks be created automatically?", a: "Yes, in all five: Hisobot, Trello, Jira, ClickUp and Asana. Turn on automatic export for a service and each new recap sends its tasks there once. Regenerating a recap does not create a second copy." },
      { q: "Do I send everything, or can I choose?", a: "You choose. Pick the board or project and the items to export, and add the decisions if you want them." },
      { q: "What is MCP?", a: "MCP lets assistants such as Claude or Cursor work with your meetings. Once you create a connection, the assistant can list meetings, read transcripts and recaps, answer questions, create a meeting and prepare a document." },
      { q: "Is there a public API?", a: "Not as a self-serve product. We set up API access on request for sending recordings and receiving the transcript, speakers and summary. See the developers page or contact us." },
    ],
    solutions: ["sales-calls", "hr-interviews", "online-meetings"],
    final: {
      title: "Stop copying action items by hand.",
      body: "Connect a tracker and export the tasks from your next meeting.",
    },
  },
  ar: {
    name: "التكاملات",
    menuLine: "أرسل المهام إلى Trello وJira وغيرهما.",
    card: "تصدير إلى Trello وHisobot وJira وClickUp وAsana، وملخصات Telegram وMCP.",
    metaTitle: "تكاملات Dicta: المهام إلى Trello والملخصات في Telegram",
    metaDesc: "أرسل مهام اجتماعاتك إلى Trello أو Hisobot أو Jira أو ClickUp أو Asana، واستلم الملخصات في Telegram، وصِل مساعدي الذكاء الاصطناعي عبر MCP.",
    h1: "تكاملات Dicta: أرسل مهام الاجتماعات إلى حيث يعمل فريقك",
    sub: "اربط أداة المهام مرة واحدة، ثم صدّر مهام أي اجتماع على شكل بطاقات أو تذاكر. تصل الملخصات إلى Telegram، ويستطيع مساعدو الذكاء الاصطناعي قراءة اجتماعاتك.",
    heroShot: "integrations",
    heroShotAlt: "تبويب التكاملات في إعدادات مساحة عمل Dicta",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "ما الذي يمكن ربطه اليوم",
        items: [
          { t: "أدوات المهام", d: "Hisobot وTrello وJira وClickUp وAsana. تُنشأ فيها مهام الاجتماع مع تحديد المسؤول." },
          { t: "ملخصات Telegram", d: "اربط حسابك على Telegram واستلم هناك ملخص كل اجتماع." },
          { t: "MCP لمساعدي الذكاء الاصطناعي", d: "يستطيع مساعدون مثل Claude أو Cursor العمل مع اجتماعاتك." },
          { t: "واجهة API عند الطلب", d: "لإرسال التسجيلات من نظامك واستلام النص والملخص نهيّئ لك الوصول." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "أنت تختار ما يُرسل",
        body: "قبل التصدير تختار الوجهة، وفي معظم الخدمات تختار أيضًا المسؤول والموعد وهل تُرسل القرارات الرئيسية مع المهام.",
        points: [
          "يربط كل عضو حسابه الخاص، والربط يخص مساحة عمل واحدة",
          "يُسجَّل كل عنصر يُنشأ، فلا تنتج إعادة المحاولة بطاقة ثانية",
          "يمكن لأي خدمة متصلة أن تبدأ التصدير وحدها عندما يجهز الملخص",
        ],
        shot: "tasks",
        shotAlt: "قائمة مهام اجتماع في Dicta",
      },
      {
        kind: "steps",
        title: "من الاجتماع إلى البطاقة",
        steps: [
          { t: "اربط خدمة", d: "افتح التكاملات في إعدادات مساحة العمل واربط الخدمة. في معظم الخدمات تسجّل الدخول في صفحة الخدمة نفسها ثم تعود مباشرة إلى Dicta." },
          { t: "صدّر المهام", d: "افتح الملخص واختر المهام والوجهة ثم صدّر. أو فعّل التصدير التلقائي." },
          { t: "اعثر عليها في أداتك", d: "يُنشأ كل عنصر مع المسؤول والموعد إن كانت الخدمة تدعمهما، وتضع Dicta عليه علامة أنه أُنشئ." },
        ],
      },
    ],
    signature: {
      eyebrow: "الروابط",
      title: "تذهب النتائج إلى حيث ينظر فريقك كل يوم.",
      body: "القائمة تطابق تبويب التكاملات في تطبيق Dicta على الويب. وتصدير المهام ضمن باقات مساحة العمل المدفوعة.",
      autoLabel: "تصدير تلقائي",
      rows: [
        { name: "Hisobot", kind: "مهام", note: "أرسل مهام الاجتماعات إلى مشاريع Hisobot على شكل تكليفات.", auto: true },
        { name: "Trello", kind: "مهام", note: "تصل المهام والقرارات إلى لوحتك على شكل بطاقات.", auto: true },
        { name: "Jira", kind: "مهام", note: "تُنشأ المهام والقرارات كتذاكر في مشروع Jira.", auto: true },
        { name: "ClickUp", kind: "مهام", note: "تُنشأ المهام والقرارات كمهام في قائمة ClickUp.", auto: true },
        { name: "Asana", kind: "مهام", note: "تُنشأ المهام والقرارات كمهام في مشروع Asana.", auto: true },
        { name: "Telegram", kind: "ملخص", note: "تصل القرارات والمواضيع والمهام الرئيسية لكل اجتماع إلى Telegram." },
        { name: "MCP", kind: "مساعدو الذكاء الاصطناعي", note: "يعرض المساعد الاجتماعات ويقرأ النصوص والملخصات ويطرح الأسئلة." },
      ],
      api: {
        label: "API",
        title: "الوصول إلى API عند الطلب",
        body: "لا توجد حاليًا واجهة API عامة للاشتراك الذاتي. نهيّئ الوصول بحسب ما تبنيه.",
        points: [
          "سلّم التسجيل واحصل في المقابل على نص بحسب المتحدثين وملخص",
          "اجلب النتيجة بنفسك، أو يصلك إشعار في نظامك عند جاهزيتها",
          "تسجيلات بالأوزبكية والروسية والإنجليزية",
        ],
        cta: "صفحة المطورين",
      },
    } satisfies IntegrationListCopy,
    faq: [
      { q: "ما أدوات المهام التي يمكن ربطها؟", a: "Hisobot وTrello وJira وClickUp وAsana. تربطها من تبويب التكاملات في إعدادات مساحة العمل." },
      { q: "ما الباقات التي تشمل التكاملات؟", a: "التكاملات والتصدير ضمن الباقات المدفوعة. لا تشملها الباقة المجانية، وتعرض صفحة الأسعار ما في كل باقة." },
      { q: "هل تُنشأ المهام تلقائيًا؟", a: "نعم، في الخمس كلها: Hisobot وTrello وJira وClickUp وAsana. فعّل التصدير التلقائي لخدمة ما، فيرسل كل ملخص جديد مهامه إليها مرة واحدة. وإذا أُعيد إنشاء الملخص فلن تظهر نسخة ثانية." },
      { q: "هل يُرسل كل شيء أم أختار؟", a: "أنت تختار. حدد اللوحة أو المشروع والعناصر المراد تصديرها، وأضف القرارات إن شئت." },
      { q: "ما هو MCP؟", a: "يتيح MCP لمساعدين مثل Claude أو Cursor العمل مع اجتماعاتك. بعد إنشاء الاتصال يستطيع المساعد عرض الاجتماعات وقراءة النصوص والملخصات والإجابة عن الأسئلة وإنشاء اجتماع وإعداد مستند." },
      { q: "هل توجد واجهة API عامة؟", a: "ليست منتجًا للاشتراك الذاتي. نهيّئ الوصول إلى API عند الطلب لإرسال التسجيلات واستلام النص والمتحدثين والملخص. راجع صفحة المطورين أو تواصل معنا." },
    ],
    solutions: ["sales-calls", "hr-interviews", "online-meetings"],
    final: {
      title: "كفى نسخًا يدويًا للمهام.",
      body: "اربط أداة المهام وصدّر مهام اجتماعك القادم.",
    },
  },
};
