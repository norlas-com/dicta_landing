// Copy for /whats-new/. Release notes of the public mobile releases only, from
// the store "What's new" texts. Dates are month-precise on purpose. No internal
// or operations detail: this repository is public.
import type { Locale } from "../locales";

export interface Release {
  version: string;
  /** Machine-readable date for <time>. */
  iso: string;
  dateLabel: string;
  platforms: string;
  title: string;
  items: string[];
}
export interface WhatsNewCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  versionLabel: string;
  releases: Release[];
  whereTitle: string;
  whereBody: string;
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; body: string; label: string };
}

export const whatsNewPage: Record<Locale, WhatsNewCopy> = {
  en: {
    metaTitle: "What's new in Dicta: release notes",
    metaDescription:
      "Release notes for the Dicta mobile apps, newest first with dates: calendar view, steadier calls, scheduled meetings and more.",
    h1: "What's new in Dicta",
    sub: "Release notes for the Dicta mobile apps, newest first. Each entry lists what changed for you, in plain words.",
    versionLabel: "Version",
    releases: [
      {
        version: "1.4.8",
        iso: "2026-11",
        dateLabel: "November 2026",
        platforms: "iOS and Android",
        title: "Calendar, steadier calls and scheduled meetings",
        items: [
          "Calendar view: see past, live and upcoming meetings by day, week or month, recurring series included.",
          "Steadier calls: on a weak connection the app reconnects quietly instead of dropping you out of the meeting.",
          "Rate a summary with a thumbs up or down to help us improve them.",
          "Scheduled meetings: create one from the plus menu, cancel as host, and open a whole series from the list.",
          "Connect an app in follow-ups now opens your integrations.",
          "A new Data and privacy section in your account settings.",
          "Fixes: processing progress no longer stalls at 95%, the Ask AI button is neater, and notices are clearer when your free minutes run out.",
        ],
      },
    ],
    whereTitle: "Where updates reach you",
    whereBody:
      "The mobile apps update through the App Store and Google Play. For the desktop apps for macOS and Windows, get the latest build from the Download page. The web app is always on the latest version.",
    faq: {
      title: "About updates",
      items: [
        { q: "How do I get the latest version?", a: "Update Dicta in the App Store or Google Play. On a computer, download the current desktop app from the Download page. The web app needs no update." },
        { q: "Does this page cover desktop and web too?", a: "This page lists public mobile releases. The web app updates on its own, and the desktop apps are on the Download page." },
        { q: "Are all changes listed here?", a: "This page lists what shipped in each public mobile release, in plain words. Small behind-the-scenes fixes are not listed." },
        { q: "Why are the dates only a month?", a: "Stores roll a release out over several days, so we name the month of the release instead of a day that differs by store and country." },
        { q: "How do I report a problem or suggest a feature?", a: "Write to info@dicta.uz and describe what happened or what you would like to see." },
      ],
    },
    cta: {
      title: "Get the latest Dicta",
      body: "Install the apps on your phone and computer, or open Dicta in the browser.",
      label: "Download the apps",
    },
  },
  uz: {
    metaTitle: "Dictada yangiliklar: relizlar",
    metaDescription:
      "Dicta mobil ilovalarining relizlari, yangilari tepada: kalendar, barqarorroq qoʻngʻiroqlar, rejalashtirilgan uchrashuvlar va boshqalar.",
    h1: "Dictada yangiliklar",
    sub: "Dicta mobil ilovalarining relizlari, yangilari tepada. Har bir yozuvda siz uchun nima oʻzgargani oddiy soʻzlar bilan aytilgan.",
    versionLabel: "Versiya",
    releases: [
      {
        version: "1.4.8",
        iso: "2026-11",
        dateLabel: "2026-yil noyabr",
        platforms: "iOS va Android",
        title: "Kalendar, barqarorroq qoʻngʻiroqlar va rejalashtirilgan uchrashuvlar",
        items: [
          "Kalendar: oʻtgan, davom etayotgan va rejalashtirilgan uchrashuvlar kun, hafta yoki oy boʻyicha, takrorlanuvchilari bilan.",
          "Barqarorroq qoʻngʻiroqlar: internet zaif boʻlsa, ilova sizni uchrashuvdan chiqarib yubormasdan jimgina qayta ulanadi.",
          "Uchrashuv xulosasini 👍 yoki 👎 bilan baholang, shu orqali ularni yaxshilaymiz.",
          "Rejalashtirilgan uchrashuvlar: “+” menyusidan yaratish, tashkilotchi tomonidan bekor qilish, butun seriyani roʻyxatdan ochish.",
          "Vazifalardagi “Ilovani ulash” endi integratsiyalarni ochadi.",
          "Akkaunt sozlamalarida “Maʼlumotlar va maxfiylik” boʻlimi paydo boʻldi.",
          "Tuzatishlar: qayta ishlash 95% da toʻxtab qolmaydi, “AIʼdan soʻrash” tugmasi tartibga keltirildi, bepul daqiqalar tugaganda aniq bildirishnoma.",
        ],
      },
    ],
    whereTitle: "Yangilanishlar sizga qanday yetib boradi",
    whereBody:
      "Mobil ilovalar App Store va Google Play orqali yangilanadi. macOS va Windows uchun desktop ilovalarning oxirgi versiyasini Yuklab olish sahifasidan oling. Veb-ilova doim eng yangi versiyada.",
    faq: {
      title: "Yangilanishlar haqida",
      items: [
        { q: "Eng yangi versiyani qanday olaman?", a: "Dictani App Store yoki Google Play orqali yangilang. Kompyuterda joriy desktop ilovani Yuklab olish sahifasidan yuklang. Veb-ilovani yangilash shart emas." },
        { q: "Bu sahifada desktop va veb ham bormi?", a: "Bu sahifada ommaviy mobil relizlar yoziladi. Veb-ilova oʻzi yangilanadi, desktop ilovalar esa Yuklab olish sahifasida." },
        { q: "Hamma oʻzgarishlar shu yerda koʻrsatilganmi?", a: "Bu sahifada har bir ommaviy mobil relizda nima chiqqani oddiy soʻzlar bilan yozilgan. Kichik ichki tuzatishlar yozilmaydi." },
        { q: "Nega sanalar faqat oy bilan?", a: "Doʻkonlar relizni bir necha kun davomida tarqatadi, shuning uchun doʻkon va mamlakatga qarab farq qiladigan kun oʻrniga reliz oyini koʻrsatamiz." },
        { q: "Muammo haqida qanday xabar beraman yoki funksiya taklif qilaman?", a: "info@dicta.uz manziliga yozing va nima boʻlganini yoki nimani koʻrishni xohlayotganingizni tasvirlang." },
      ],
    },
    cta: {
      title: "Dictaning eng yangisini oling",
      body: "Ilovalarni telefon va kompyuteringizga oʻrnating yoki Dictani brauzerda oching.",
      label: "Ilovalarni yuklab olish",
    },
  },
  ru: {
    metaTitle: "Что нового в Dicta: релизы",
    metaDescription:
      "Заметки о релизах мобильных приложений Dicta, новые сверху и с датами: календарь, стабильные звонки, запланированные встречи и другое.",
    h1: "Что нового в Dicta",
    sub: "Заметки о релизах мобильных приложений Dicta, новые сверху. В каждой записи простыми словами описано, что изменилось для вас.",
    versionLabel: "Версия",
    releases: [
      {
        version: "1.4.8",
        iso: "2026-11",
        dateLabel: "Ноябрь 2026",
        platforms: "iOS и Android",
        title: "Календарь, стабильные звонки и запланированные встречи",
        items: [
          "Календарь: прошедшие, текущие и запланированные встречи по дням, неделям или месяцам, включая повторяющиеся.",
          "Стабильнее звонки: при слабом интернете приложение тихо переподключается, а не выкидывает вас из встречи.",
          "Оценивайте итоги встречи 👍 или 👎, так мы делаем их лучше.",
          "Запланированные встречи: создание из меню «+», отмена организатором, вся серия открывается из списка.",
          "«Подключить приложение» в задачах теперь открывает интеграции.",
          "В настройках аккаунта появился раздел «Данные и конфиденциальность».",
          "Исправления: прогресс обработки больше не застревает на 95%, аккуратная кнопка «Спросить ИИ», понятное уведомление, когда бесплатные минуты закончились.",
        ],
      },
    ],
    whereTitle: "Как обновления доходят до вас",
    whereBody:
      "Мобильные приложения обновляются через App Store и Google Play. Свежую сборку десктопных приложений для macOS и Windows берите на странице загрузки. Веб-версия всегда последней версии.",
    faq: {
      title: "Об обновлениях",
      items: [
        { q: "Как получить последнюю версию?", a: "Обновите Dicta в App Store или Google Play. На компьютере скачайте актуальное десктопное приложение на странице загрузки. Веб-версию обновлять не нужно." },
        { q: "Здесь есть изменения десктопа и веба?", a: "На странице перечислены публичные мобильные релизы. Веб-версия обновляется сама, а десктопные приложения лежат на странице загрузки." },
        { q: "Все ли изменения здесь перечислены?", a: "На этой странице перечислено, что вышло в каждом публичном мобильном релизе, простыми словами. Мелкие внутренние исправления не указываются." },
        { q: "Почему даты только с точностью до месяца?", a: "Магазины раскатывают релиз несколько дней, поэтому мы называем месяц релиза, а не день, который различается по магазинам и странам." },
        { q: "Как сообщить о проблеме или предложить функцию?", a: "Напишите на info@dicta.uz и опишите, что случилось или что вы хотели бы увидеть." },
      ],
    },
    cta: {
      title: "Получите свежий Dicta",
      body: "Установите приложения на телефон и компьютер или откройте Dicta в браузере.",
      label: "Скачать приложения",
    },
  },
  ar: {
    metaTitle: "ما الجديد في Dicta: ملاحظات الإصدارات",
    metaDescription:
      "ملاحظات إصدارات تطبيقات Dicta للجوال، الأحدث أولًا مع التواريخ: عرض التقويم ومكالمات أكثر ثباتًا واجتماعات مجدولة وغيرها.",
    h1: "ما الجديد في Dicta",
    sub: "ملاحظات إصدارات تطبيقات Dicta للجوال، الأحدث أولًا. يذكر كل إدراج ما تغيّر بالنسبة لك بكلمات واضحة.",
    versionLabel: "الإصدار",
    releases: [
      {
        version: "1.4.8",
        iso: "2026-11",
        dateLabel: "نوفمبر 2026",
        platforms: "iOS وAndroid",
        title: "التقويم ومكالمات أكثر ثباتًا واجتماعات مجدولة",
        items: [
          "عرض التقويم: اجتماعاتك السابقة والجارية والقادمة حسب اليوم أو الأسبوع أو الشهر، بما فيها المتكررة.",
          "مكالمات أكثر ثباتًا: عند ضعف الاتصال يعيد التطبيق الاتصال بهدوء بدل إخراجك من الاجتماع.",
          "قيّم ملخص الاجتماع بإعجاب أو عدم إعجاب لنحسّنه.",
          "الاجتماعات المجدولة: إنشاء من قائمة +، وإلغاء من المضيف، وفتح السلسلة كاملة من القائمة.",
          "زر ربط تطبيق في المتابعات يفتح الآن التكاملات.",
          "قسم جديد البيانات والخصوصية في إعدادات الحساب.",
          "إصلاحات: لم يعد تقدّم المعالجة يتوقف عند 95%، وزر اسأل الذكاء الاصطناعي أكثر ترتيبًا، وإشعار أوضح عند نفاد دقائقك المجانية.",
        ],
      },
    ],
    whereTitle: "كيف تصلك التحديثات",
    whereBody:
      "تتحدّث تطبيقات الجوال عبر App Store وGoogle Play. أما تطبيقات سطح المكتب لنظامي macOS وWindows فاحصل على أحدث إصدار من صفحة التنزيل. ونسخة الويب دائمًا على أحدث إصدار.",
    faq: {
      title: "عن التحديثات",
      items: [
        { q: "كيف أحصل على أحدث إصدار؟", a: "حدّث Dicta من App Store أو Google Play. وعلى الحاسوب نزّل تطبيق سطح المكتب الحالي من صفحة التنزيل. ونسخة الويب لا تحتاج إلى تحديث." },
        { q: "هل تشمل الصفحة سطح المكتب والويب؟", a: "تذكر الصفحة إصدارات الجوال العامة. نسخة الويب تتحدث تلقائيًا، وتطبيقات سطح المكتب في صفحة التنزيل." },
        { q: "هل كل التغييرات مذكورة هنا؟", a: "تذكر هذه الصفحة ما صدر في كل إصدار عام للجوال بكلمات واضحة. أما الإصلاحات الصغيرة خلف الكواليس فلا تُذكر." },
        { q: "لماذا التواريخ بالشهر فقط؟", a: "تطرح المتاجر الإصدار على مدى عدة أيام، لذا نذكر شهر الإصدار بدل يوم يختلف بحسب المتجر والبلد." },
        { q: "كيف أبلّغ عن مشكلة أو أقترح ميزة؟", a: "راسل info@dicta.uz واشرح ما حدث أو ما تودّ أن تراه." },
      ],
    },
    cta: {
      title: "احصل على أحدث Dicta",
      body: "ثبّت التطبيقات على هاتفك وحاسوبك أو افتح Dicta في المتصفح.",
      label: "تنزيل التطبيقات",
    },
  },
};
