// Copy for /products/apps/. Facts verified against the apps: iOS 17 and watchOS 11
// (the watch app is embedded in the iPhone app), Android 12 or newer, the desktop
// app (macOS installer for Apple silicon and Intel, Windows installer, local
// capture with no bot, detection of Zoom and Teams), the download page strings in
// src/i18n/ui.ts (macOS 13+, Windows 10/11 64-bit, round table works in the app
// only) and the old desktop-app feature copy (the deleted features-*.ts). One
// account everywhere: the desktop app signs in through the web app and becomes a
// device session.
import type { ProductCopyModule } from "./types";

export interface AppsHeroCopy {
  platformsLabel: string;
  platforms: string[];
}

interface Req {
  name: string;
  req: string;
}

export interface DeviceLineupCopy {
  eyebrow: string;
  title: string;
  body: string;
  browser: { title: string; name: string; req: string; line: string; cta: string };
  computer: { title: string; mac: Req; windows: Req; line: string };
  phone: { title: string; ios: Req; android: Req; watch: Req & { link: string }; line?: string };
  all: string;
}

export interface AppsSignatureCopy {
  hero: AppsHeroCopy;
  lineup: DeviceLineupCopy;
}

export const apps: ProductCopyModule = {
  uz: {
    name: "Ilovalar",
    menuLine: "Veb, iPhone, Android, Mac, Windows va Apple Watch.",
    card: "Dicta siz foydalanadigan har bir ekranda. Bitta akkaunt, barcha uchrashuvlar.",
    metaTitle: "Dicta ilovalari: veb, iPhone, Android, Mac, Windows",
    metaDesc: "Dicta brauzerda, iPhone, Android va Apple Watch’da. Mac va Windows’da esa uchrashuvni kompyuterning oʻzida botsiz yozib oladi. Bitta akkaunt hammasi uchun.",
    h1: "Dicta ilovalari siz foydalanadigan har bir ekranda",
    sub: "Dicta’ni brauzerda oching, telefon yoki kompyuterga oʻrnating, yozuvni esa bilagingizdan boshlang. Bitta akkaunt hamma joyda bir xil uchrashuvlarni koʻrsatadi.",
    heroShot: "meetings-list",
    heroShotAlt: "Brauzerdagi Dicta uchrashuvlar roʻyxati",
    heroPhoneShot: "m-recording",
    heroPhoneAlt: "Telefondagi Dicta ilovasi uchrashuvni yozib olmoqda",
    heroCta: { label: "Ilovalarni yuklab olish", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Bitta akkaunt, har bir qurilma",
        items: [
          { t: "Hamma joyda bir xil uchrashuvlar", d: "Bir marta kiring. Yozuvlar, transkripsiyalar va xulosalar brauzerda ham, har bir ilovada ham paydo boʻladi." },
          { t: "Uchrashuv qanday oʻtsa, shunday yozing", d: "Onlayn qoʻngʻiroqni kompyuterdan, xonadagi suhbatni telefondan, tezkor qaydni bilakdan yozib oling." },
          { t: "Kompyuter ilovasi bilan qoʻngʻiroqda bot yoʻq", d: "Kompyuter ilovasi qoʻngʻiroqni kompyuterning oʻzida yozadi, shuning uchun uchrashuvga hech kim qoʻshilmaydi." },
          { t: "Telefonlarda davra suhbati", d: "Xonadagi har bir telefon yozadigan davra suhbati rejimi iOS va Android ilovalarida ishlaydi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Brauzerda hech narsa oʻrnatish shart emas",
        body: "Uchrashuv oching, kod bilan qoʻshiling, fayl yuklang va har bir xulosani istalgan brauzerdan oʻqing.",
        points: [
          "Zudlik bilan uchrashuv boshlang yoki rejalashtiring",
          "Transkripsiya uchun audio yoki video fayl yuklang",
          "Uchrashuv boʻyicha savol bering va vazifalarni boshqaring",
        ],
        shot: "meetings-list",
        shotAlt: "Brauzerdagi Dicta uchrashuvlar roʻyxati",
      },
      {
        kind: "featureRow",
        title: "Telefonda, xonaning ichida",
        body: "iPhone va Android ilovalari jonli uchrashuvlarni yozib oladi va xulosalarni yoʻlda oʻqishga imkon beradi.",
        points: [
          "Maʼruza, intervyu yoki yigʻilishni stol ustidan yozing",
          "Davra suhbati rejimi bir nechta telefonni bitta uchrashuvga birlashtiradi",
          "Xulosalarni oʻqing va savollarni yoʻlda bering",
          "Dicta Voice klaviaturasi bilan istalgan ilovada diktovka qiling",
        ],
        shot: "m-recording",
        shotAlt: "Dicta ilovasi telefonda uchrashuvni yozib olmoqda",
        flip: true,
      },
      {
        kind: "steps",
        title: "Uch qadamda boshlang",
        steps: [
          { t: "Qurilmangizni tanlang", d: "Doʻkondan oʻrnating, kompyuter uchun oʻrnatuvchini yuklab oling yoki brauzerni oching." },
          { t: "Kiring", d: "Har bir qurilmada bitta Dicta akkauntidan foydalaning." },
          { t: "Yozing yoki qoʻshiling", d: "Uchrashuvlar, transkripsiyalar va xulosalar kirgan har bir qurilmangizda paydo boʻladi." },
        ],
      },
    ],
    signature: {
      hero: {
        platformsLabel: "Platformalar",
        platforms: ["Veb", "iPhone", "Android", "macOS", "Windows", "Apple Watch"],
      },
      lineup: {
        eyebrow: "Qurilmalar",
        title: "Oltita platforma, bitta Dicta.",
        body: "Brauzerdan boshlang yoki kerakli ilovani oʻrnating. Har bir qurilma talabi va yuklab olish havolasi shu yerda.",
        browser: {
          title: "Brauzer",
          name: "Veb-ilova",
          req: "Oʻrnatish shart emas.",
          line: "Uchrashuv oching, fayl yuklang va xulosalarni oʻqing.",
          cta: "Veb-ilovani ochish",
        },
        computer: {
          title: "Kompyuter",
          mac: { name: "macOS", req: "macOS 13 va undan yangi, Apple Silicon va Intel." },
          windows: { name: "Windows", req: "Windows 10 yoki 11, 64-bit." },
          line: "Ilova Zoom va Teams qoʻngʻiroqlarini sezadi va yozishdan oldin soʻraydi.",
        },
        phone: {
          title: "Telefon va bilak",
          ios: { name: "iPhone", req: "iOS 17 va undan yangi." },
          android: { name: "Android", req: "Android 12 va undan yangi." },
          watch: { name: "Apple Watch", req: "watchOS 11. Soat ilovasi iPhone ilovasi bilan birga keladi.", link: "Apple Watch haqida" },
        },
        all: "Barcha yuklab olish havolalari",
      },
    } satisfies AppsSignatureCopy,
    faq: [
      { q: "Dicta qaysi qurilmalarda ishlaydi?", a: "Brauzerda, iPhone va Android’da, macOS va Windows’da hamda Apple Watch’da. Hammasi bitta akkaunt bilan ishlaydi." },
      { q: "Bot ishlatsam ham kompyuter ilovasi kerakmi?", a: "Yoʻq. Bot havola orqali qoʻngʻiroqqa qoʻshiladi, kompyuter ilovasi esa qoʻngʻiroqni kompyuterning oʻzida yozadi. Qaysi biri qulay boʻlsa, oʻshani tanlang." },
      { q: "Akkauntlar qurilmalar orasida sinxronlanadimi?", a: "Ha. Qaysi qurilmada yozgan boʻlsangiz ham, transkripsiya va xulosa brauzerda hamda kirgan har bir ilovada koʻrinadi." },
      { q: "Mac va Windows’ning qaysi versiyalari qoʻllab-quvvatlanadi?", a: "macOS 13 va undan yangi (Apple Silicon va Intel), Windows 10 yoki 11 (64-bit)." },
      { q: "Apple Watch qanday ishlaydi?", a: "iPhone ilovasini oʻrnating, soat ilovasi u bilan birga keladi. Yozuvni bilagingizdan boshlaysiz, audio esa qayta ishlash uchun iPhone’ga ketadi." },
      { q: "Veb-ilovaning oʻzi yetarlimi?", a: "Uchrashuvlar, fayl yuklash, xulosalar va vazifalar uchun ha. Xonada yozish va davra suhbati telefon ilovasini, botsiz qoʻngʻiroq yozish esa kompyuter ilovasini talab qiladi." },
    ],
    solutions: ["online-meetings", "offline-meetings", "round-table"],
    final: {
      title: "Dicta’ni qurilmangizga oʻrnating.",
      body: "Brauzerdan boshlang yoki ilovani tanlang. Bepul tarif, karta shart emas.",
      secondary: { label: "Telefonda gapirib yozmoqchimisiz? Klaviaturani koʻring", to: "dictation-keyboard" },
    },
  },
  ru: {
    name: "Приложения",
    menuLine: "Веб, iPhone, Android, Mac, Windows и Apple Watch.",
    card: "Dicta на каждом вашем экране. Один аккаунт, все встречи.",
    metaTitle: "Приложения Dicta: веб, iPhone, Android, Mac, Windows",
    metaDesc: "Dicta в браузере, на iPhone, Android и Apple Watch, а на Mac и Windows записывает встречи прямо на компьютере, без бота. Один аккаунт для всего.",
    h1: "Приложения Dicta на каждом вашем экране",
    sub: "Откройте Dicta в браузере, установите на телефон или компьютер, а запись начните с запястья. Один аккаунт показывает везде одни и те же встречи.",
    heroShot: "meetings-list",
    heroShotAlt: "Список встреч Dicta в браузере",
    heroPhoneShot: "m-recording",
    heroPhoneAlt: "Приложение Dicta записывает встречу на телефон",
    heroCta: { label: "Скачать приложения", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Один аккаунт, любое устройство",
        items: [
          { t: "Везде одни и те же встречи", d: "Войдите один раз. Записи, расшифровки и резюме появятся и в браузере, и в каждом приложении." },
          { t: "Записывайте так, как проходит встреча", d: "Онлайн-звонок с компьютера, разговор в комнате с телефона, быструю заметку с запястья." },
          { t: "С приложением для компьютера бот не нужен", d: "Приложение для компьютера записывает звонок прямо на нём, поэтому во встречу никто не заходит." },
          { t: "Круглый стол на телефонах", d: "Режим, где пишет каждый телефон в комнате, работает в приложениях для iOS и Android." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "В браузере ничего ставить не нужно",
        body: "Создавайте встречи, входите по коду, загружайте файлы и читайте любое резюме из любого браузера.",
        points: [
          "Запускайте мгновенную встречу или планируйте её",
          "Загружайте аудио- или видеофайл ради расшифровки",
          "Задавайте вопросы по встрече и ведите задачи",
        ],
        shot: "meetings-list",
        shotAlt: "Список встреч Dicta в браузере",
      },
      {
        kind: "featureRow",
        title: "На телефоне, прямо в комнате",
        body: "Приложения для iPhone и Android записывают живые встречи и позволяют читать резюме на ходу.",
        points: [
          "Записывайте лекцию, интервью или совещание со стола",
          "Режим круглого стола объединяет несколько телефонов в одну встречу",
          "Читайте резюме и задавайте вопросы на ходу",
          "Диктуйте в любом приложении с клавиатурой Dicta Voice",
        ],
        shot: "m-recording",
        shotAlt: "Приложение Dicta записывает встречу на телефон",
        flip: true,
      },
      {
        kind: "steps",
        title: "Начните за три шага",
        steps: [
          { t: "Выберите устройство", d: "Установите из магазина, скачайте установщик для компьютера или откройте браузер." },
          { t: "Войдите", d: "На каждом устройстве используйте один и тот же аккаунт Dicta." },
          { t: "Записывайте или подключайтесь", d: "Встречи, расшифровки и резюме появятся на каждом устройстве, где вы вошли." },
        ],
      },
    ],
    signature: {
      hero: {
        platformsLabel: "Платформы",
        platforms: ["Веб", "iPhone", "Android", "macOS", "Windows", "Apple Watch"],
      },
      lineup: {
        eyebrow: "Устройства",
        title: "Шесть платформ, одна Dicta.",
        body: "Начните с браузера или поставьте нужное приложение. Требования и ссылки для скачивания собраны здесь.",
        browser: {
          title: "Браузер",
          name: "Веб-приложение",
          req: "Устанавливать ничего не нужно.",
          line: "Создавайте встречи, загружайте файлы и читайте резюме.",
          cta: "Открыть веб-приложение",
        },
        computer: {
          title: "Компьютер",
          mac: { name: "macOS", req: "macOS 13 и новее, Apple Silicon и Intel." },
          windows: { name: "Windows", req: "Windows 10 или 11, 64-бит." },
          line: "Приложение замечает звонки в Zoom и Teams и спрашивает, прежде чем записывать.",
        },
        phone: {
          title: "Телефон и запястье",
          ios: { name: "iPhone", req: "iOS 17 и новее." },
          android: { name: "Android", req: "Android 12 и новее." },
          watch: { name: "Apple Watch", req: "watchOS 11. Приложение для часов идёт вместе с приложением для iPhone.", link: "Об Apple Watch" },
        },
        all: "Все ссылки для скачивания",
      },
    } satisfies AppsSignatureCopy,
    faq: [
      { q: "На каких устройствах работает Dicta?", a: "В браузере, на iPhone и Android, на macOS и Windows, а также на Apple Watch. Везде один и тот же аккаунт." },
      { q: "Нужно ли приложение для компьютера, если я пользуюсь ботом?", a: "Нет. Бот заходит в звонок по ссылке, а приложение для компьютера записывает звонок на самом компьютере. Выбирайте то, что удобнее." },
      { q: "Синхронизируются ли данные между устройствами?", a: "Да. Где бы вы ни записали, расшифровка и резюме видны в браузере и в каждом приложении, куда вы вошли." },
      { q: "Какие версии Mac и Windows поддерживаются?", a: "macOS 13 и новее (Apple Silicon и Intel), Windows 10 или 11 (64-бит)." },
      { q: "Как работает Apple Watch?", a: "Установите приложение для iPhone, и приложение для часов придёт вместе с ним. Запись вы начинаете с запястья, а аудио уходит на iPhone для обработки." },
      { q: "Достаточно ли одного веб-приложения?", a: "Для встреч, загрузки файлов, резюме и задач да. Для записи в комнате и круглого стола нужно приложение для телефона, а для записи звонков без бота приложение для компьютера." },
    ],
    solutions: ["online-meetings", "offline-meetings", "round-table"],
    final: {
      title: "Поставьте Dicta на своё устройство.",
      body: "Начните с браузера или выберите приложение. Бесплатный тариф, карта не нужна.",
      secondary: { label: "Хотите диктовать на телефоне? Смотрите клавиатуру", to: "dictation-keyboard" },
    },
  },
  en: {
    name: "Apps",
    menuLine: "Web, iPhone, Android, Mac, Windows and Apple Watch.",
    card: "Dicta on every screen you use. One account, all your meetings.",
    metaTitle: "Dicta apps for web, iPhone, Android, Mac and Windows",
    metaDesc: "Use Dicta in the browser, on iPhone, Android and Apple Watch, and record meetings on your Mac or Windows computer with no bot. One account for all of it.",
    h1: "Dicta apps on every screen you use",
    sub: "Open Dicta in the browser, install it on your phone or computer, or start a recording from your wrist. One account shows the same meetings everywhere.",
    heroShot: "meetings-list",
    heroShotAlt: "The Dicta meetings list in a browser",
    heroPhoneShot: "m-recording",
    heroPhoneAlt: "The Dicta app recording a meeting on a phone",
    heroCta: { label: "Get the apps", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "One account, every device",
        items: [
          { t: "The same meetings everywhere", d: "Sign in once. Recordings, transcripts and summaries appear in the browser and in every app." },
          { t: "Record the way the meeting happens", d: "An online call from your computer, a conversation in a room from your phone, a quick note from your wrist." },
          { t: "No bot on the call with the desktop app", d: "The desktop app captures the call on your computer, so nobody has to join the meeting." },
          { t: "Round table on phones", d: "The mode where every phone in the room records works in the iOS and Android apps." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Nothing to install in the browser",
        body: "Create meetings, join by code, upload files and read every summary from any browser.",
        points: [
          "Start an instant meeting or schedule one",
          "Upload an audio or video file for a transcript",
          "Ask questions about a meeting and manage tasks",
        ],
        shot: "meetings-list",
        shotAlt: "The Dicta meetings list in a browser",
      },
      {
        kind: "featureRow",
        title: "On your phone, inside the room",
        body: "The iPhone and Android apps record live meetings and let you read summaries on the move.",
        points: [
          "Record a lecture, an interview or a meeting from the table",
          "Round table mode merges several phones into one meeting",
          "Read summaries and ask questions on the go",
          "Dictate into any app with the Dicta Voice keyboard",
        ],
        shot: "m-recording",
        shotAlt: "The Dicta app recording a meeting on a phone",
        flip: true,
      },
      {
        kind: "steps",
        title: "Get started in three steps",
        steps: [
          { t: "Pick your device", d: "Install from the store, download the desktop installer, or open the browser." },
          { t: "Sign in", d: "Use the same Dicta account on every device." },
          { t: "Record or join", d: "Meetings, transcripts and summaries appear on every device you have signed in on." },
        ],
      },
    ],
    signature: {
      hero: {
        platformsLabel: "Platforms",
        platforms: ["Web", "iPhone", "Android", "macOS", "Windows", "Apple Watch"],
      },
      lineup: {
        eyebrow: "The line-up",
        title: "Six platforms, one Dicta.",
        body: "Start in the browser or install the app you need. Each device's requirements and download links are gathered here.",
        browser: {
          title: "Browser",
          name: "Web app",
          req: "Nothing to install.",
          line: "Create meetings, upload files and read summaries.",
          cta: "Open the web app",
        },
        computer: {
          title: "Computer",
          mac: { name: "macOS", req: "macOS 13 or later, Apple Silicon and Intel." },
          windows: { name: "Windows", req: "Windows 10 or 11, 64-bit." },
          line: "The app notices Zoom and Teams calls and asks before it records.",
        },
        phone: {
          title: "Phone and wrist",
          ios: { name: "iPhone", req: "iOS 17 or later." },
          android: { name: "Android", req: "Android 12 or later." },
          watch: { name: "Apple Watch", req: "watchOS 11. The watch app comes with the iPhone app.", link: "About Apple Watch" },
        },
        all: "All download links",
      },
    } satisfies AppsSignatureCopy,
    faq: [
      { q: "Which devices does Dicta run on?", a: "The browser, iPhone and Android, macOS and Windows, and Apple Watch. All of them use the same account." },
      { q: "Do I need the desktop app if I use the bot?", a: "No. The bot joins a call from a link, while the desktop app records the call on the computer itself. Use whichever suits you." },
      { q: "Do my devices stay in sync?", a: "Yes. Wherever you record, the transcript and summary show up in the browser and in every app you are signed in on." },
      { q: "Which Mac and Windows versions are supported?", a: "macOS 13 or later (Apple Silicon and Intel) and Windows 10 or 11 (64-bit)." },
      { q: "How does Apple Watch work?", a: "Install the iPhone app and the watch app comes along. You start a recording from your wrist, and the audio goes to the iPhone for processing." },
      { q: "Is the web app enough on its own?", a: "For meetings, uploads, summaries and tasks, yes. Recording in a room and round table need the phone app, and recording calls without a bot needs the desktop app." },
    ],
    solutions: ["online-meetings", "offline-meetings", "round-table"],
    final: {
      title: "Put Dicta on your own device.",
      body: "Start in the browser or pick an app. Free plan, no card needed.",
      secondary: { label: "Want to dictate on your phone? See the keyboard", to: "dictation-keyboard" },
    },
  },
  ar: {
    name: "التطبيقات",
    menuLine: "الويب وiPhone وAndroid وMac وWindows وApple Watch.",
    card: "Dicta على كل شاشة تستخدمها. حساب واحد وكل اجتماعاتك.",
    metaTitle: "تطبيقات Dicta للويب وiPhone وAndroid وMac وWindows",
    metaDesc: "استخدم Dicta في المتصفح وعلى iPhone وAndroid وApple Watch، وسجّل الاجتماعات على حاسوبك بنظام Mac أو Windows دون بوت. حساب واحد لكل ذلك.",
    h1: "تطبيقات Dicta على كل شاشة تستخدمها",
    sub: "افتح Dicta في المتصفح أو ثبّته على هاتفك أو حاسوبك، أو ابدأ التسجيل من معصمك. حساب واحد يعرض الاجتماعات نفسها في كل مكان.",
    heroShot: "meetings-list",
    heroShotAlt: "قائمة اجتماعات Dicta في المتصفح",
    heroPhoneShot: "m-recording",
    heroPhoneAlt: "تطبيق Dicta يسجّل اجتماعًا على الهاتف",
    heroCta: { label: "حمّل التطبيقات", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "حساب واحد وكل جهاز",
        items: [
          { t: "الاجتماعات نفسها في كل مكان", d: "سجّل الدخول مرة واحدة. تظهر التسجيلات والنصوص والملخصات في المتصفح وفي كل تطبيق." },
          { t: "سجّل كما يجري الاجتماع", d: "مكالمة عبر الإنترنت من حاسوبك، وحديث داخل غرفة من هاتفك، وملاحظة سريعة من معصمك." },
          { t: "بلا روبوت في المكالمة مع تطبيق الحاسوب", d: "يلتقط تطبيق الحاسوب المكالمة على حاسوبك نفسه، فلا يحتاج أحد إلى الانضمام إلى الاجتماع." },
          { t: "الطاولة المستديرة على الهواتف", d: "الوضع الذي يسجّل فيه كل هاتف في الغرفة يعمل في تطبيقي iOS وAndroid." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "لا شيء لتثبّته في المتصفح",
        body: "أنشئ اجتماعات وانضم برمز وارفع ملفات واقرأ أي ملخص من أي متصفح.",
        points: [
          "ابدأ اجتماعًا فوريًا أو جدولْه",
          "ارفع ملف صوت أو فيديو للحصول على نص",
          "اسأل عن اجتماع وأدِر المهام",
        ],
        shot: "meetings-list",
        shotAlt: "قائمة اجتماعات Dicta في المتصفح",
      },
      {
        kind: "featureRow",
        title: "على هاتفك وداخل الغرفة",
        body: "يسجّل تطبيقا iPhone وAndroid الاجتماعات الحية ويتيحان لك قراءة الملخصات أثناء تنقلك.",
        points: [
          "سجّل محاضرة أو مقابلة أو اجتماعًا من على الطاولة",
          "وضع الطاولة المستديرة يدمج عدة هواتف في اجتماع واحد",
          "اقرأ الملخصات واطرح الأسئلة وأنت في طريقك",
          "أملِ في أي تطبيق بلوحة مفاتيح Dicta Voice",
        ],
        shot: "m-recording",
        shotAlt: "تطبيق Dicta يسجّل اجتماعًا على الهاتف",
        flip: true,
      },
      {
        kind: "steps",
        title: "ابدأ في ثلاث خطوات",
        steps: [
          { t: "اختر جهازك", d: "ثبّت من المتجر، أو نزّل مثبّت الحاسوب، أو افتح المتصفح." },
          { t: "سجّل الدخول", d: "استخدم حساب Dicta نفسه على كل جهاز." },
          { t: "سجّل أو انضم", d: "تظهر الاجتماعات والنصوص والملخصات على كل جهاز سجّلت الدخول منه." },
        ],
      },
    ],
    signature: {
      hero: {
        platformsLabel: "المنصات",
        platforms: ["الويب", "iPhone", "Android", "macOS", "Windows", "Apple Watch"],
      },
      lineup: {
        eyebrow: "الأجهزة",
        title: "ست منصات وDicta واحدة.",
        body: "ابدأ من المتصفح أو ثبّت التطبيق الذي تحتاجه. تجد هنا متطلبات كل جهاز وروابط التنزيل.",
        browser: {
          title: "المتصفح",
          name: "تطبيق الويب",
          req: "لا حاجة إلى تثبيت أي شيء.",
          line: "أنشئ اجتماعات وارفع ملفات واقرأ الملخصات.",
          cta: "افتح تطبيق الويب",
        },
        computer: {
          title: "الحاسوب",
          mac: { name: "macOS", req: "macOS 13 أو أحدث، Apple Silicon وIntel." },
          windows: { name: "Windows", req: "Windows 10 أو 11، 64 بت." },
          line: "يلاحظ التطبيق مكالمات Zoom وTeams ويسألك قبل أن يسجّل.",
        },
        phone: {
          title: "الهاتف والمعصم",
          ios: { name: "iPhone", req: "iOS 17 أو أحدث." },
          android: { name: "Android", req: "Android 12 أو أحدث." },
          watch: { name: "Apple Watch", req: "watchOS 11. يأتي تطبيق الساعة مع تطبيق iPhone.", link: "عن Apple Watch" },
        },
        all: "كل روابط التنزيل",
      },
    } satisfies AppsSignatureCopy,
    faq: [
      { q: "على أي الأجهزة يعمل Dicta؟", a: "في المتصفح، وعلى iPhone وAndroid، وعلى macOS وWindows، وعلى Apple Watch. وكلها تستخدم الحساب نفسه." },
      { q: "هل أحتاج إلى تطبيق الحاسوب إن كنت أستخدم الروبوت؟", a: "لا. ينضم الروبوت إلى المكالمة من رابط، بينما يسجّل تطبيق الحاسوب المكالمة على الحاسوب نفسه. استخدم ما يناسبك." },
      { q: "هل تبقى أجهزتي متزامنة؟", a: "نعم. أينما سجّلت، يظهر النص والملخص في المتصفح وفي كل تطبيق سجّلت الدخول منه." },
      { q: "ما إصدارات Mac وWindows المدعومة؟", a: "macOS 13 أو أحدث (Apple Silicon وIntel) وWindows 10 أو 11 (64 بت)." },
      { q: "كيف تعمل Apple Watch؟", a: "ثبّت تطبيق iPhone فيأتي تطبيق الساعة معه. تبدأ التسجيل من معصمك، ويذهب الصوت إلى iPhone لمعالجته." },
      { q: "هل يكفي تطبيق الويب وحده؟", a: "للاجتماعات والرفع والملخصات والمهام نعم. أما التسجيل داخل غرفة والطاولة المستديرة فيحتاجان إلى تطبيق الهاتف، وتسجيل المكالمات بلا روبوت يحتاج إلى تطبيق الحاسوب." },
    ],
    solutions: ["online-meetings", "offline-meetings", "round-table"],
    final: {
      title: "ثبّت Dicta على جهازك.",
      body: "ابدأ من المتصفح أو اختر تطبيقًا. خطة مجانية وبلا بطاقة.",
      secondary: { label: "تريد الإملاء على هاتفك؟ شاهد لوحة المفاتيح", to: "dictation-keyboard" },
    },
  },
};
