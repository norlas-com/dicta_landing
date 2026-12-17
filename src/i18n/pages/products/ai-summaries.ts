// Copy for /ai/summaries/. Ranking text carries over from the old ai-summary
// feature page (the deleted features-*.ts). Facts verified against the product: a
// summary has text, key decisions, action items with an assignee and topics;
// mentions link a decision or task to the moment it was said; edits replace the
// generated text; translation targets are uz, ru and en; the public recap link can
// be switched on or off; the Free plan has 60 minutes a month and AI summaries are
// counted in those minutes per the pricing FAQ.
import type { ProductCopyModule } from "./types";

export interface HourToPageCopy {
  eyebrow: string;
  title: string;
  body: string;
  hourLabel: string;
  transcriptLabel: string;
  lines: string[];
  arrow: string;
  page: {
    label: string;
    title: string;
    summary: string;
    decisionsLabel: string;
    decisions: string[];
    tasksLabel: string;
    tasks: { text: string; who: string }[];
    topicsLabel: string;
    topics: string[];
  };
  sample: string;
}

export interface SummariesSignatureCopy {
  hourToPage: HourToPageCopy;
}

export const aiSummaries: ProductCopyModule = {
  uz: {
    name: "Xulosalar",
    menuLine: "Bir soatlik suhbat natijasi bir sahifada.",
    card: "Har bir uchrashuvdan qisqa yozma natija: qarorlar, vazifalar, mavzular.",
    metaTitle: "Uchrashuv AI xulosasi: qarorlar, vazifalar, mavzular",
    metaDesc: "Dicta har bir uchrashuvni qisqa xulosaga aylantiradi: asosiy qarorlar, egasi bor vazifalar va mavzular. Tahrirlang, tarjima qiling, havola yuboring.",
    h1: "Har bir uchrashuvning AI xulosasi bir sahifada",
    sub: "Uchrashuv tugagach, Dicta natijani sizga yozib beradi: nima qaror qilindi, kim nima qilishi kerak va nimalar muhokama qilindi.",
    heroShot: "recap",
    heroShotAlt: "Dicta xulosasi: qarorlar va vazifalar bilan",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Sahifada nimalar bor",
        items: [
          { t: "Asosiy qarorlar", d: "Nima kelishilganini butun transkripsiyani qayta oʻqimasdan koʻrasiz." },
          { t: "Egasi bor vazifalar", d: "Muhokamadan vazifalar ajratib olinadi va har biriga mas’ul odam yoziladi." },
          { t: "Mavzular roʻyxati", d: "Uchrashuvda nimalar gaplashilgani bir qarashda ma’lum boʻladi." },
          { t: "Aytilgan joyga havola", d: "Yozuv boʻlsa, qaror yoki vazifadan u aytilgan daqiqaga oʻtish mumkin." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Xulosa sizniki: tahrirlang va yuboring",
        body: "Xulosa tayyor qoralama, oxirgi soʻz sizda. Qatorni toʻgʻrilang, ortiqcha vazifani olib tashlang yoki qaror qoʻshing: tahrirlangan nusxa yaratilgan matn oʻrnini egallaydi. Tayyor boʻlgach, uchrashuvda boʻlmaganlarga havola yuboring yoki xulosani boshqa tilga tarjima qiling.",
        points: [
          "Matn, qarorlar va vazifalarni joyida tahrirlash",
          "Oʻzbek, rus yoki ingliz tiliga tarjima, soʻrov boʻyicha",
          "Ulashish havolasini har bir uchrashuv uchun oʻchirib qoʻyish mumkin",
          "Transkripsiyani yoningizda ochib, har bir qatorni tekshirish",
        ],
        shot: "transcript",
        shotAlt: "Dicta transkripsiyasi: xulosadagi gap shu yerdan tekshiriladi",
        flip: true,
      },
      {
        kind: "steps",
        title: "Yozuvdan xulosagacha",
        steps: [
          { t: "Uchrashuvni tugating", d: "Onlayn, bot orqali, telefonda yoki fayl yuklab: yozuv qayta ishlangach, xulosa avtomatik boshlanadi." },
          { t: "AI transkripsiyani oʻqiydi", d: "U mavzularni, qarorlarni va vazifalarni aytilgan gaplardan ajratib oladi." },
          { t: "Tekshiring va ulashing", d: "Xulosani oching, kerak boʻlsa tahrirlang va jamoaga yuboring." },
        ],
      },
    ],
    signature: {
      hourToPage: {
        eyebrow: "Soatdan sahifagacha",
        title: "Bir soatlik suhbat bir sahifaga sigʻadi.",
        body: "Chapda uchrashuvning transkripsiyasi, oʻngda Dicta undan yozgan sahifa. Siz faqat natijani oʻqiysiz.",
        hourLabel: "Transkripsiya, 1 soat 04 daqiqa",
        transcriptLabel: "Spikerlar bilan toʻliq matn",
        lines: [
          "Dilshod: Yangi yil aksiyasini 20 dekabrdan boshlaymiz.",
          "Malika: Chegirma barcha mahsulotlarga 15 foiz boʻlsin.",
          "Jasur: Logistika hamkori bilan shartnomani koʻrib chiqishim kerak.",
          "Dilshod: Yetkazib berish narxini yana bir bor tasdiqlaymiz.",
          "Malika: Mijozlarga xabarni hafta oxirigacha yuboraman.",
          "Jasur: Qolgan masalalarni keyingi uchrashuvga qoldiramiz.",
        ],
        arrow: "AI xulosa",
        page: {
          label: "Xulosa",
          title: "Haftalik savdo uchrashuvi",
          summary: "Jamoa Yangi yil aksiyasini 20 dekabrda 15 foiz chegirma bilan boshlashga kelishdi. Logistika hamkori shartnomasi koʻrib chiqiladi.",
          decisionsLabel: "Qarorlar",
          decisions: ["Aksiya 20 dekabrdan boshlanadi", "Chegirma barcha mahsulotlarga 15 foiz"],
          tasksLabel: "Vazifalar",
          tasks: [
            { text: "Hamkor shartnomasini 25 dekabrgacha koʻrib chiqish", who: "Jasur" },
            { text: "Mijozlarga aksiya haqida xabar yuborish", who: "Malika" },
          ],
          topicsLabel: "Mavzular",
          topics: ["Yangi yil aksiyasi", "Yetkazib berish", "Hamkor shartnomasi"],
        },
        sample: "Namuna sifatida keltirilgan uchrashuv.",
      },
    } satisfies SummariesSignatureCopy,
    faq: [
      { q: "Xulosada nimalar boʻladi?", a: "Qisqa matn, asosiy qarorlar, egasi koʻrsatilgan vazifalar va mavzular roʻyxati." },
      { q: "Xulosa qancha vaqtda tayyor boʻladi?", a: "Yozuv qayta ishlangach, Dicta xulosani oʻzi boshlaydi. Vaqt uchrashuv uzunligiga bogʻliq, jarayonni ilovada kuzatasiz." },
      { q: "Xulosani oʻzgartirsam boʻladimi?", a: "Ha. Matnni, qarorlar va vazifalarni tahrirlash mumkin, saqlangan nusxa yaratilgan matn oʻrnini egallaydi." },
      { q: "Xulosani boshqa tilga tarjima qilsa boʻladimi?", a: "Ha, soʻrov boʻyicha oʻzbek, rus yoki ingliz tiliga. Tayyor tarjima xulosa yonida saqlanadi." },
      { q: "Xulosa daqiqalarni sarflaydimi?", a: "Xulosa yozuvni qayta ishlash tarkibiga kiradi, qayta ishlash esa oylik daqiqalaringizdan ayriladi. Bepul tarifda oyiga 60 daqiqa bor." },
      { q: "Xulosadagi gapni qanday tekshiraman?", a: "Transkripsiyani oching: u qidiriladi va yozuvdagi aniq daqiqaga olib boradi. Yozuv boʻlsa, qaror va vazifalardan ham shu daqiqaga oʻtiladi." },
    ],
    solutions: ["online-meetings", "sales-calls", "education"],
    final: {
      title: "Keyingi uchrashuvdan keyin xulosani kutib oling.",
      body: "Bepul boshlang va birinchi uchrashuvingiz natijasini bir sahifada oʻqing.",
      secondary: { label: "Vazifalar qayerga ketadi?", to: "ai/tasks" },
    },
  },
  ru: {
    name: "Итоги встреч",
    menuLine: "Результат часового разговора на одной странице.",
    card: "Короткий письменный итог каждой встречи: решения, задачи, темы.",
    metaTitle: "AI-итоги встречи: решения, задачи, темы",
    metaDesc: "Dicta превращает каждую встречу в короткое резюме: ключевые решения, задачи с исполнителями и темы. Правьте, переводите, отправляйте ссылку.",
    h1: "AI-резюме каждой встречи на одной странице",
    sub: "Когда встреча закончилась, Dicta пишет итог за вас: что решили, кто что должен сделать и о чём говорили.",
    heroShot: "recap",
    heroShotAlt: "Итоги встречи в Dicta с решениями и задачами",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Что на странице",
        items: [
          { t: "Ключевые решения", d: "Видно, о чём договорились, и не нужно перечитывать всю расшифровку." },
          { t: "Задачи с исполнителями", d: "Задачи выделяются из обсуждения, и у каждой указан ответственный." },
          { t: "Список тем", d: "С первого взгляда понятно, что обсуждали на встрече." },
          { t: "Ссылка на момент в записи", d: "Если есть запись, от решения или задачи можно перейти к минуте, когда это прозвучало." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Итог ваш: правьте и отправляйте",
        body: "Резюме это готовый черновик, последнее слово за вами. Поправьте строку, уберите лишнюю задачу или добавьте решение: сохранённая версия заменит сгенерированный текст. Когда всё верно, отправьте ссылку тем, кого не было на встрече, или переведите итог на другой язык.",
        points: [
          "Правка текста, решений и задач на месте",
          "Перевод на узбекский, русский или английский по запросу",
          "Ссылку для просмотра можно отключить для каждой встречи",
          "Расшифровка рядом, чтобы проверить любую строку",
        ],
        shot: "transcript",
        shotAlt: "Расшифровка Dicta: так проверяется строка из резюме",
        flip: true,
      },
      {
        kind: "steps",
        title: "От записи до итога",
        steps: [
          { t: "Завершите встречу", d: "Онлайн, через бота, на телефоне или загрузкой файла: когда запись обработана, резюме начинается само." },
          { t: "AI читает расшифровку", d: "Он выбирает темы, решения и задачи из сказанного." },
          { t: "Проверьте и поделитесь", d: "Откройте резюме, при необходимости поправьте и отправьте команде." },
        ],
      },
    ],
    signature: {
      hourToPage: {
        eyebrow: "От часа к странице",
        title: "Часовой разговор помещается на одну страницу.",
        body: "Слева расшифровка встречи, справа страница, которую Dicta из неё написала. Вам остаётся прочитать результат.",
        hourLabel: "Расшифровка, 1 ч 04 мин",
        transcriptLabel: "Полный текст со спикерами",
        lines: [
          "Дильшод: Новогоднюю акцию начинаем с 20 декабря.",
          "Малика: Скидка 15 процентов на все товары.",
          "Жасур: Мне нужно пересмотреть договор с логистическим партнёром.",
          "Дильшод: Ещё раз подтвердим стоимость доставки.",
          "Малика: Сообщение клиентам отправлю до конца недели.",
          "Жасур: Остальные вопросы оставим на следующую встречу.",
        ],
        arrow: "AI-резюме",
        page: {
          label: "Резюме",
          title: "Еженедельная встреча по продажам",
          summary: "Команда договорилась запустить новогоднюю акцию 20 декабря со скидкой 15 процентов. Договор с логистическим партнёром будет пересмотрен.",
          decisionsLabel: "Решения",
          decisions: ["Акция стартует 20 декабря", "Скидка 15 процентов на все товары"],
          tasksLabel: "Задачи",
          tasks: [
            { text: "Пересмотреть договор с партнёром до 25 декабря", who: "Жасур" },
            { text: "Отправить клиентам сообщение об акции", who: "Малика" },
          ],
          topicsLabel: "Темы",
          topics: ["Новогодняя акция", "Доставка", "Договор с партнёром"],
        },
        sample: "Встреча показана как пример.",
      },
    } satisfies SummariesSignatureCopy,
    faq: [
      { q: "Что входит в резюме?", a: "Короткий текст, ключевые решения, задачи с указанным исполнителем и список тем." },
      { q: "Как быстро готово резюме?", a: "Когда запись обработана, Dicta сама начинает писать резюме. Время зависит от длины встречи, ход виден в приложении." },
      { q: "Можно ли изменить резюме?", a: "Да. Можно править текст, решения и задачи, сохранённая версия заменяет сгенерированную." },
      { q: "Можно ли перевести резюме на другой язык?", a: "Да, по запросу на узбекский, русский или английский. Готовый перевод хранится рядом с резюме." },
      { q: "Резюме тратит минуты?", a: "Резюме входит в обработку записи, а обработка списывается с ваших минут в месяц. На бесплатном тарифе их 60 в месяц." },
      { q: "Как проверить фразу из резюме?", a: "Откройте расшифровку: в ней есть поиск, и она ведёт к точной минуте записи. Если запись есть, к этой минуте можно перейти и от решений и задач." },
    ],
    solutions: ["online-meetings", "sales-calls", "education"],
    final: {
      title: "После следующей встречи итог уже будет ждать вас.",
      body: "Начните бесплатно и прочитайте результат первой встречи на одной странице.",
      secondary: { label: "Куда уходят задачи", to: "ai/tasks" },
    },
  },
  en: {
    name: "Summaries",
    menuLine: "The outcome of an hour of talk, on one page.",
    card: "A short written outcome of every meeting: decisions, tasks, topics.",
    metaTitle: "AI meeting summaries: decisions, tasks, topics",
    metaDesc: "Dicta turns every meeting into a short summary with key decisions, action items with owners and topics. Edit it, translate it, share a link.",
    h1: "An AI summary of every meeting, on one page",
    sub: "When a meeting ends, Dicta writes the outcome for you: what was decided, who owes what, and what was discussed.",
    heroShot: "recap",
    heroShotAlt: "A meeting summary in Dicta with decisions and tasks",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "What lands on the page",
        items: [
          { t: "Key decisions", d: "See what was agreed without rereading the whole transcript." },
          { t: "Tasks with owners", d: "Tasks are pulled out of the discussion and each one names the person responsible." },
          { t: "A list of topics", d: "You know at a glance what the meeting covered." },
          { t: "A link to the moment", d: "When there is a recording, a decision or task leads to the minute it was said." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Yours to edit and send",
        body: "The summary is a finished draft, and the last word is yours. Fix a line, remove a task that does not belong or add a decision: your saved version replaces the generated text. When it is right, send a link to people who were not in the room, or translate it into another language.",
        points: [
          "Edit the text, decisions and tasks in place",
          "Translate into Uzbek, Russian or English on request",
          "Switch the share link off for any single meeting",
          "Open the transcript beside it and check any line",
        ],
        shot: "transcript",
        shotAlt: "The Dicta transcript, where a line from the summary can be checked",
        flip: true,
      },
      {
        kind: "steps",
        title: "From recording to summary",
        steps: [
          { t: "Finish the meeting", d: "Online, with the bot, on a phone or by uploading a file: once the recording is processed, the summary starts by itself." },
          { t: "AI reads the transcript", d: "It picks out topics, decisions and tasks from what was said." },
          { t: "Review and share", d: "Open the summary, edit it if needed and send it to the team." },
        ],
      },
    ],
    signature: {
      hourToPage: {
        eyebrow: "From an hour to a page",
        title: "An hour of talk fits on one page.",
        body: "On the left, the transcript of a meeting. On the right, the page Dicta wrote from it. All you do is read the result.",
        hourLabel: "Transcript, 1 h 04 min",
        transcriptLabel: "Full text with speakers",
        lines: [
          "Dilshod: Let us start the New Year promotion on December 20.",
          "Malika: Make it 15 percent off every product.",
          "Jasur: I need to review the contract with the logistics partner.",
          "Dilshod: We should confirm the delivery price once more.",
          "Malika: I will message the customers before the weekend.",
          "Jasur: Everything else can wait for the next meeting.",
        ],
        arrow: "AI summary",
        page: {
          label: "Summary",
          title: "Weekly sales meeting",
          summary: "The team agreed to launch the New Year promotion on December 20 with 15 percent off. The logistics partner contract will be reviewed.",
          decisionsLabel: "Decisions",
          decisions: ["The promotion starts on December 20", "15 percent off every product"],
          tasksLabel: "Tasks",
          tasks: [
            { text: "Review the partner contract by December 25", who: "Jasur" },
            { text: "Message customers about the promotion", who: "Malika" },
          ],
          topicsLabel: "Topics",
          topics: ["New Year promotion", "Delivery", "Partner contract"],
        },
        sample: "Meeting shown as an example.",
      },
    } satisfies SummariesSignatureCopy,
    faq: [
      { q: "What does the summary include?", a: "A short text, the key decisions, tasks with the owner named, and a list of topics." },
      { q: "How soon is the summary ready?", a: "Once the recording is processed, Dicta starts the summary on its own. The time depends on the length of the meeting, and you can follow progress in the app." },
      { q: "Can I change the summary?", a: "Yes. You can edit the text, the decisions and the tasks, and your saved version replaces the generated one." },
      { q: "Can I translate a summary?", a: "Yes, on request, into Uzbek, Russian or English. A finished translation is kept next to the original." },
      { q: "Does a summary use my minutes?", a: "The summary is part of processing a recording, and processing counts against your monthly minutes. The Free plan has 60 minutes a month." },
      { q: "How do I check a line in the summary?", a: "Open the transcript: it is searchable and leads to the exact minute of the recording. When a recording exists, decisions and tasks open that minute too." },
    ],
    solutions: ["online-meetings", "sales-calls", "education"],
    final: {
      title: "Let the next meeting end with a summary waiting.",
      body: "Start free and read the outcome of your first meeting on one page.",
      secondary: { label: "See where tasks go", to: "ai/tasks" },
    },
  },
  ar: {
    name: "الملخصات",
    menuLine: "خلاصة ساعة من النقاش في صفحة واحدة.",
    card: "نتيجة مكتوبة قصيرة لكل اجتماع: قرارات ومهام ومواضيع.",
    metaTitle: "ملخصات الاجتماعات بالذكاء الاصطناعي: قرارات ومهام",
    metaDesc: "يحوّل Dicta كل اجتماع إلى ملخص قصير يضم القرارات الرئيسية ومهامًا لها أصحابها والمواضيع. عدّله وترجمه وشارك رابطه.",
    h1: "ملخص بالذكاء الاصطناعي لكل اجتماع في صفحة واحدة",
    sub: "عندما ينتهي الاجتماع يكتب لك Dicta النتيجة: ما تقرر، ومن عليه ماذا، وما جرى الحديث عنه.",
    heroShot: "recap",
    heroShotAlt: "ملخص اجتماع في Dicta مع القرارات والمهام",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "ما الذي تجده في الصفحة",
        items: [
          { t: "القرارات الرئيسية", d: "ترى ما تم الاتفاق عليه دون إعادة قراءة النص الكامل." },
          { t: "مهام لها أصحاب", d: "تُستخرج المهام من النقاش ويُذكر لكل مهمة الشخص المسؤول عنها." },
          { t: "قائمة المواضيع", d: "تعرف بنظرة واحدة ما تناوله الاجتماع." },
          { t: "رابط إلى اللحظة", d: "إذا وُجد تسجيل، يقودك القرار أو المهمة إلى الدقيقة التي قيل فيها." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "الملخص ملكك: عدّله وأرسله",
        body: "الملخص مسودة جاهزة والكلمة الأخيرة لك. صحّح سطرًا، أو احذف مهمة في غير مكانها، أو أضف قرارًا: تحل نسختك المحفوظة محل النص المولَّد. وحين يصبح صحيحًا، أرسل رابطًا لمن لم يحضروا أو ترجم الملخص إلى لغة أخرى.",
        points: [
          "تعديل النص والقرارات والمهام في مكانها",
          "ترجمة إلى الأوزبكية أو الروسية أو الإنجليزية عند الطلب",
          "إيقاف رابط المشاركة لأي اجتماع على حدة",
          "فتح النص الكامل بجانبه للتحقق من أي سطر",
        ],
        shot: "transcript",
        shotAlt: "النص الكامل في Dicta حيث يمكن التحقق من سطر في الملخص",
        flip: true,
      },
      {
        kind: "steps",
        title: "من التسجيل إلى الملخص",
        steps: [
          { t: "أنهِ الاجتماع", d: "عبر الإنترنت أو بالروبوت أو بالهاتف أو برفع ملف: بعد معالجة التسجيل يبدأ الملخص تلقائيًا." },
          { t: "يقرأ الذكاء الاصطناعي النص", d: "يستخرج المواضيع والقرارات والمهام مما قيل." },
          { t: "راجع وشارك", d: "افتح الملخص وعدّله إن لزم ثم أرسله إلى الفريق." },
        ],
      },
    ],
    signature: {
      hourToPage: {
        eyebrow: "من ساعة إلى صفحة",
        title: "ساعة من الحديث تتسع لها صفحة واحدة.",
        body: "على اليسار نص الاجتماع الكامل، وعلى اليمين الصفحة التي كتبها Dicta منه. ما عليك سوى قراءة النتيجة.",
        hourLabel: "النص الكامل، ساعة و04 دقائق",
        transcriptLabel: "نص كامل مع المتحدثين",
        lines: [
          "دلشود: لنبدأ عرض رأس السنة في 20 ديسمبر.",
          "ماليكا: لتكن الخصومة 15 بالمئة على كل المنتجات.",
          "جاسور: عليّ مراجعة العقد مع شريك اللوجستيات.",
          "دلشود: لنؤكد سعر التوصيل مرة أخرى.",
          "ماليكا: سأراسل العملاء قبل نهاية الأسبوع.",
          "جاسور: يمكن تأجيل بقية المسائل إلى الاجتماع القادم.",
        ],
        arrow: "ملخص ذكي",
        page: {
          label: "الملخص",
          title: "اجتماع المبيعات الأسبوعي",
          summary: "اتفق الفريق على إطلاق عرض رأس السنة في 20 ديسمبر بخصم 15 بالمئة. كما سيُراجَع عقد شريك اللوجستيات.",
          decisionsLabel: "القرارات",
          decisions: ["يبدأ العرض في 20 ديسمبر", "خصم 15 بالمئة على كل المنتجات"],
          tasksLabel: "المهام",
          tasks: [
            { text: "مراجعة عقد الشريك قبل 25 ديسمبر", who: "جاسور" },
            { text: "مراسلة العملاء بشأن العرض", who: "ماليكا" },
          ],
          topicsLabel: "المواضيع",
          topics: ["عرض رأس السنة", "التوصيل", "عقد الشريك"],
        },
        sample: "الاجتماع معروض كمثال.",
      },
    } satisfies SummariesSignatureCopy,
    faq: [
      { q: "ماذا يتضمن الملخص؟", a: "نص قصير والقرارات الرئيسية ومهام مع ذكر المسؤول عنها وقائمة بالمواضيع." },
      { q: "متى يصبح الملخص جاهزًا؟", a: "بعد معالجة التسجيل يبدأ Dicta كتابة الملخص من تلقاء نفسه. يعتمد الوقت على طول الاجتماع ويمكنك متابعة التقدم في التطبيق." },
      { q: "هل يمكنني تعديل الملخص؟", a: "نعم. يمكنك تعديل النص والقرارات والمهام، وتحل نسختك المحفوظة محل النسخة المولَّدة." },
      { q: "هل يمكن ترجمة الملخص؟", a: "نعم، عند الطلب إلى الأوزبكية أو الروسية أو الإنجليزية. وتُحفظ الترجمة الجاهزة بجانب الأصل." },
      { q: "هل يستهلك الملخص دقائقي؟", a: "الملخص جزء من معالجة التسجيل، والمعالجة تُحتسب من دقائقك الشهرية. الخطة المجانية فيها 60 دقيقة شهريًا." },
      { q: "كيف أتحقق من سطر في الملخص؟", a: "افتح النص الكامل: فهو قابل للبحث ويقودك إلى الدقيقة المحددة من التسجيل. وإذا وُجد تسجيل فإن القرارات والمهام تفتح تلك الدقيقة أيضًا." },
    ],
    solutions: ["online-meetings", "sales-calls", "education"],
    final: {
      title: "ليكن الملخص جاهزًا عند نهاية اجتماعك القادم.",
      body: "ابدأ مجانًا واقرأ نتيجة أول اجتماع لك في صفحة واحدة.",
      secondary: { label: "إلى أين تذهب المهام", to: "ai/tasks" },
    },
  },
};
