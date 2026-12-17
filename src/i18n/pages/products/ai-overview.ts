// Copy for /ai/ (Dicta AI overview). The three AI pages carry the detail; this
// page explains how they fit together and links to each. Facts as on the
// summaries, tasks and ask pages (see those modules), plus the plans (Ask and
// integrations belong to the paid plans, Free is 60 minutes a month, with a trial
// allowance for Ask) and the transcription languages (uz, ru, en, ar are
// detected).
import type { ProductCopyModule } from "./types";
import type { PageKey } from "../../../lib/products";

export interface AiCardsCopy {
  eyebrow: string;
  title: string;
  body: string;
  cards: { key: Extract<PageKey, "ai/summaries" | "ai/tasks" | "ai/ask">; text: string; cta: string }[];
}

export const aiOverview: ProductCopyModule = {
  uz: {
    name: "Dicta AI",
    menuLine: "Barcha uchrashuvlaringiz boʻyicha xulosa, vazifalar va javoblar.",
    card: "Uchrashuvdan xulosa, vazifalar va savollarga manbali javoblar.",
    metaTitle: "Dicta AI: uchrashuv xulosasi, vazifalar, savollar",
    metaDesc: "Dicta AI uchrashuvni transkripsiyalaydi, xulosa va vazifalar yozadi, oʻtgan uchrashuvlar haqidagi savolga manbasi bilan javob beradi.",
    h1: "Uchrashuvdan keyingi ishni AI bajaradi",
    sub: "Dicta uchrashuvni yozib, matnga aylantiradi, soʻng undan xulosa va vazifalar tayyorlaydi. Keyin esa butun tarixingiz haqida savol berishingiz mumkin.",
    heroShot: "recap",
    heroShotAlt: "Dicta xulosasi: qarorlar, vazifalar va mavzular",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Bitta matn, uchta natija",
        items: [
          { t: "Spikerlar bilan matn", d: "Hammasi kim nima deganini koʻrsatadigan transkripsiyadan boshlanadi." },
          { t: "Qisqa xulosa", d: "Qarorlar, mavzular va qisqa matn uchrashuv tugashi bilan tayyorlanadi." },
          { t: "Egasi bor vazifalar", d: "Kelishilgan ishlar kim va qachongacha qilishi bilan yoziladi." },
          { t: "Savollarga javob", d: "Eski uchrashuvlardagi gapni qayta eshitmasdan topasiz." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Har bir javob tekshiriladigan",
        body: "Dicta AI ishonchni yozuvdan oladi. Xulosadagi qaror, vazifa va chatdagi javob uchrashuvga, imkon boʻlsa aytilgan daqiqaga ulangan. Shubhangiz boʻlsa, transkripsiyani oching va oʻz quloqlaringiz bilan eshiting.",
        points: [
          "Qaror va vazifalardan aytilgan daqiqaga oʻtish",
          "Transkripsiya qidiriladi va yozuv bilan bogʻlangan",
          "Xulosani tahrirlash va tarjima qilish mumkin",
          "Javob faqat sizga ochiq uchrashuvlardan olinadi",
        ],
        shot: "transcript",
        shotAlt: "Dicta transkripsiyasi, tekshirish uchun",
      },
      {
        kind: "steps",
        title: "Qanday ishlaydi",
        steps: [
          { t: "Uchrashuvni yozing", d: "Onlayn, bot orqali, telefonda yoki fayl yuklab: yoʻl qaysi boʻlmasin, natija bir xil." },
          { t: "Dicta tayyorlaydi", d: "Transkripsiyadan xulosa, qarorlar va vazifalar ajratiladi." },
          { t: "Foydalaning", d: "Oʻqing, trekerga yuboring yoki oʻtgan uchrashuvlar haqida soʻrang." },
        ],
      },
    ],
    signature: {
      eyebrow: "Uch imkoniyat",
      title: "Uchrashuvdan keyin nima kerak boʻlsa, shu yerda.",
      body: "Har biri alohida sahifada batafsil tushuntirilgan. Bu yerda ular bir-biriga qanday ulanishini koʻrasiz.",
      cards: [
        { key: "ai/summaries", text: "Bir soatlik suhbat qarorlar, vazifalar va mavzular bilan bir sahifaga sigʻadi.", cta: "Xulosalarni koʻrish" },
        { key: "ai/tasks", text: "Vazifalar egasi va muddati bilan ajratiladi, soʻng Trello yoki Hisobotga yuboriladi.", cta: "Vazifalarni koʻrish" },
        { key: "ai/ask", text: "Oʻtgan uchrashuvlar haqida oddiy tilda soʻrang va manbali javob oling.", cta: "Soʻrash haqida" },
      ],
    } satisfies AiCardsCopy,
    faq: [
      { q: "Dicta AI nimalarni qiladi?", a: "Uchrashuvni transkripsiya qiladi, xulosa, qarorlar va vazifalarni yozadi, oʻtgan uchrashuvlar haqidagi savollarga javob beradi." },
      { q: "Qaysi tillar qoʻllab-quvvatlanadi?", a: "Transkripsiya oʻzbek, rus, ingliz va arab tillarida ishlaydi, til oʻzi aniqlanadi. Xulosani oʻzbek, rus yoki ingliz tiliga tarjima qilish mumkin." },
      { q: "AI xatoga yoʻl qoʻymaydimi?", a: "Qoʻyishi mumkin, shuning uchun hamma narsa yozuvga bogʻlangan. Xulosani tahrirlaysiz, javobdagi manbani esa transkripsiyadan tekshirasiz." },
      { q: "Bepul tarifda nimalar bor?", a: "Bepul tarifda oyiga 60 daqiqa va xulosa bilan vazifalar roʻyxati bor. Soʻrash uchun sinov savollari beriladi, trekerga yuborish pullik tariflarda." },
      { q: "Ma’lumotlarim boshqalarga koʻrinadimi?", a: "Yoʻq. Javoblar faqat ish maydoningizdagi va sizga ochiq uchrashuvlardan olinadi." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Uchrashuvdan keyingi ishni Dictaga topshiring.",
      body: "Bepul boshlang va birinchi uchrashuvingizdan xulosa oling.",
      secondary: { label: "Soʻrash qanday ishlaydi", to: "ai/ask" },
    },
  },
  ru: {
    name: "Dicta AI",
    menuLine: "Итоги, задачи и ответы по всем вашим встречам.",
    card: "Итоги встречи, задачи и ответы на вопросы с источником.",
    metaTitle: "Dicta AI: итоги встреч, задачи и вопросы",
    metaDesc: "Dicta AI расшифровывает встречу, пишет резюме и задачи и отвечает на вопросы о прошлых встречах, указывая источник.",
    h1: "Работу после встречи делает AI",
    sub: "Dicta записывает встречу, превращает её в текст и готовит резюме и задачи. А потом можно задавать вопросы по всей вашей истории.",
    heroShot: "recap",
    heroShotAlt: "Резюме в Dicta с решениями, задачами и темами",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Один текст, три результата",
        items: [
          { t: "Расшифровка со спикерами", d: "Всё начинается с текста, где видно, кто что сказал." },
          { t: "Короткое резюме", d: "Решения, темы и краткий текст готовы, как только встреча закончилась." },
          { t: "Задачи с исполнителями", d: "Договорённости записываются с указанием, кто и к какому сроку." },
          { t: "Ответы на вопросы", d: "Сказанное на старых встречах находится без повторного прослушивания." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Каждый ответ можно проверить",
        body: "Доверие в Dicta AI строится на записи. Решение или задача в резюме и ответ в чате связаны со встречей и, когда это возможно, с минутой, когда это прозвучало. Если есть сомнения, откройте расшифровку и послушайте сами.",
        points: [
          "Переход от решения и задачи к минуте записи",
          "Расшифровка с поиском, связанная с записью",
          "Резюме можно править и переводить",
          "Ответ берётся только из доступных вам встреч",
        ],
        shot: "transcript",
        shotAlt: "Расшифровка Dicta для проверки",
      },
      {
        kind: "steps",
        title: "Как это работает",
        steps: [
          { t: "Запишите встречу", d: "Онлайн, через бота, на телефоне или загрузкой файла: результат одинаков при любом пути." },
          { t: "Dicta готовит материалы", d: "Из расшифровки выделяются резюме, решения и задачи." },
          { t: "Пользуйтесь", d: "Читайте, отправляйте в трекер или спрашивайте о прошлых встречах." },
        ],
      },
    ],
    signature: {
      eyebrow: "Три возможности",
      title: "Всё, что нужно после встречи, собрано здесь.",
      body: "Каждая подробно описана на своей странице. Здесь видно, как они связаны между собой.",
      cards: [
        { key: "ai/summaries", text: "Часовой разговор с решениями, задачами и темами умещается на одной странице.", cta: "Смотреть итоги" },
        { key: "ai/tasks", text: "Задачи выделяются с исполнителем и сроком и уходят в Trello или Hisobot.", cta: "Смотреть задачи" },
        { key: "ai/ask", text: "Спрашивайте о прошлых встречах обычными словами и получайте ответ с источником.", cta: "О вопросах" },
      ],
    } satisfies AiCardsCopy,
    faq: [
      { q: "Что делает Dicta AI?", a: "Расшифровывает встречу, пишет резюме, решения и задачи и отвечает на вопросы о прошлых встречах." },
      { q: "Какие языки поддерживаются?", a: "Расшифровка работает на узбекском, русском, английском и арабском, язык определяется сам. Резюме можно перевести на узбекский, русский или английский." },
      { q: "Может ли AI ошибаться?", a: "Может, поэтому всё привязано к записи. Резюме вы правите, а источник ответа проверяете по расшифровке." },
      { q: "Что есть на бесплатном тарифе?", a: "На бесплатном тарифе 60 минут в месяц, резюме и список задач. Для вопросов даётся пробный набор, а отправка в трекер входит в платные тарифы." },
      { q: "Увидят ли другие мои данные?", a: "Нет. Ответы берутся только из встреч вашего рабочего пространства, доступных вам." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Доверьте Dicta работу после встречи.",
      body: "Начните бесплатно и получите резюме своей первой встречи.",
      secondary: { label: "Как работают вопросы", to: "ai/ask" },
    },
  },
  en: {
    name: "Dicta AI",
    menuLine: "Summaries, tasks and answers across all your meetings.",
    card: "Meeting summaries, tasks and answers to your questions, with sources.",
    metaTitle: "Dicta AI: meeting summaries, tasks and answers",
    metaDesc: "Dicta AI transcribes a meeting, writes the summary and tasks, and answers questions about your past meetings with the source attached.",
    h1: "Let AI do the work that follows a meeting",
    sub: "Dicta records the meeting, turns it into text, then prepares the summary and the tasks. After that you can ask questions across your whole history.",
    heroShot: "recap",
    heroShotAlt: "A Dicta summary with decisions, tasks and topics",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "One text, three results",
        items: [
          { t: "A transcript with speakers", d: "Everything starts from text that shows who said what." },
          { t: "A short summary", d: "Decisions, topics and a brief text are ready as the meeting ends." },
          { t: "Tasks with owners", d: "Agreed work is written down with who does it and by when." },
          { t: "Answers to questions", d: "What was said in old meetings is found without listening again." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Every answer can be checked",
        body: "Dicta AI earns trust from the recording. A decision or task in a summary and an answer in chat are tied to the meeting and, where possible, to the minute it was said. If you doubt something, open the transcript and listen for yourself.",
        points: [
          "Jump from a decision or task to the minute of the recording",
          "A searchable transcript tied to the recording",
          "Summaries you can edit and translate",
          "Answers drawn only from meetings you can open",
        ],
        shot: "transcript",
        shotAlt: "The Dicta transcript, used for checking",
      },
      {
        kind: "steps",
        title: "How it works",
        steps: [
          { t: "Capture the meeting", d: "Online, with the bot, on a phone or by uploading a file: the result is the same whichever way you go." },
          { t: "Dicta prepares the material", d: "A summary, decisions and tasks are drawn out of the transcript." },
          { t: "Put it to use", d: "Read it, send it to your tracker or ask about past meetings." },
        ],
      },
    ],
    signature: {
      eyebrow: "Three capabilities",
      title: "Everything you need after a meeting is here.",
      body: "Each one has its own page with the detail. This is how they fit together.",
      cards: [
        { key: "ai/summaries", text: "An hour of talk, with decisions, tasks and topics, fits on one page.", cta: "See summaries" },
        { key: "ai/tasks", text: "Tasks are pulled out with an owner and a date, then sent to Trello or Hisobot.", cta: "See tasks" },
        { key: "ai/ask", text: "Ask about past meetings in plain words and get an answer with its source.", cta: "About Ask" },
      ],
    } satisfies AiCardsCopy,
    faq: [
      { q: "What does Dicta AI do?", a: "It transcribes a meeting, writes the summary, decisions and tasks, and answers questions about your past meetings." },
      { q: "Which languages are supported?", a: "Transcription works in Uzbek, Russian, English and Arabic, and the language is detected for you. A summary can be translated into Uzbek, Russian or English." },
      { q: "Can the AI make mistakes?", a: "It can, which is why everything is tied to the recording. You edit the summary and you check the source of an answer in the transcript." },
      { q: "What does the Free plan include?", a: "The Free plan has 60 minutes a month, summaries and the task list. Ask comes with a trial allowance, and sending to a tracker is part of the paid plans." },
      { q: "Can other people see my data?", a: "No. Answers are drawn only from meetings in your own workspace that you can open." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Hand the work after your meetings to Dicta.",
      body: "Start free and get a summary of your first meeting.",
      secondary: { label: "How Ask works", to: "ai/ask" },
    },
  },
  ar: {
    name: "Dicta AI",
    menuLine: "ملخصات ومهام وإجابات عبر كل اجتماعاتك.",
    card: "ملخصات الاجتماعات والمهام وإجابات عن أسئلتك مع المصادر.",
    metaTitle: "Dicta AI: ملخصات الاجتماعات والمهام والإجابات",
    metaDesc: "يفرّغ Dicta AI الاجتماع نصًا ويكتب الملخص والمهام ويجيب عن أسئلة اجتماعاتك السابقة مع إرفاق المصدر.",
    h1: "دع الذكاء الاصطناعي يتولى ما بعد الاجتماع",
    sub: "يسجّل Dicta الاجتماع ويحوّله إلى نص ثم يعدّ الملخص والمهام. وبعدها يمكنك طرح أسئلة على تاريخك كله.",
    heroShot: "recap",
    heroShotAlt: "ملخص في Dicta مع القرارات والمهام والمواضيع",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "نص واحد وثلاث نتائج",
        items: [
          { t: "نص كامل مع المتحدثين", d: "كل شيء يبدأ من نص يظهر فيه من قال ماذا." },
          { t: "ملخص قصير", d: "القرارات والمواضيع ونص موجز جاهزة بمجرد انتهاء الاجتماع." },
          { t: "مهام لها أصحاب", d: "تُدوَّن الأعمال المتفق عليها مع من ينفذها ومتى." },
          { t: "إجابات عن الأسئلة", d: "تجد ما قيل في اجتماعات قديمة دون الاستماع إليها من جديد." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "كل إجابة قابلة للتحقق",
        body: "يستمد Dicta AI الثقة من التسجيل. فالقرار أو المهمة في الملخص والإجابة في الدردشة مرتبطان بالاجتماع، وبالدقيقة التي قيلا فيها متى أمكن. وإن شككت في شيء، افتح النص الكامل واستمع بنفسك.",
        points: [
          "الانتقال من قرار أو مهمة إلى دقيقة التسجيل",
          "نص قابل للبحث ومرتبط بالتسجيل",
          "ملخصات يمكن تعديلها وترجمتها",
          "إجابات مستمدة من الاجتماعات المتاحة لك فقط",
        ],
        shot: "transcript",
        shotAlt: "النص الكامل في Dicta للتحقق",
      },
      {
        kind: "steps",
        title: "كيف يعمل",
        steps: [
          { t: "سجّل الاجتماع", d: "عبر الإنترنت أو بالروبوت أو بالهاتف أو برفع ملف: النتيجة واحدة أيًا كان الطريق." },
          { t: "يعدّ Dicta المواد", d: "يُستخرج الملخص والقرارات والمهام من النص الكامل." },
          { t: "استفد منها", d: "اقرأها أو أرسلها إلى أداتك أو اسأل عن اجتماعاتك السابقة." },
        ],
      },
    ],
    signature: {
      eyebrow: "ثلاث إمكانات",
      title: "كل ما تحتاجه بعد الاجتماع موجود هنا.",
      body: "لكل منها صفحتها المفصلة. وهنا ترى كيف تتكامل معًا.",
      cards: [
        { key: "ai/summaries", text: "ساعة من الحديث بقراراتها ومهامها ومواضيعها تتسع لها صفحة واحدة.", cta: "اطلع على الملخصات" },
        { key: "ai/tasks", text: "تُستخرج المهام مع صاحبها وموعدها ثم تُرسل إلى Trello أو Hisobot.", cta: "اطلع على المهام" },
        { key: "ai/ask", text: "اسأل عن اجتماعاتك السابقة بكلمات عادية واحصل على إجابة مع مصدرها.", cta: "عن خاصية السؤال" },
      ],
    } satisfies AiCardsCopy,
    faq: [
      { q: "ماذا يفعل Dicta AI؟", a: "يفرّغ الاجتماع نصًا ويكتب الملخص والقرارات والمهام، ويجيب عن الأسئلة حول اجتماعاتك السابقة." },
      { q: "ما اللغات المدعومة؟", a: "يعمل التفريغ بالأوزبكية والروسية والإنجليزية والعربية، وتُكتشف اللغة تلقائيًا. ويمكن ترجمة الملخص إلى الأوزبكية أو الروسية أو الإنجليزية." },
      { q: "هل قد يخطئ الذكاء الاصطناعي؟", a: "قد يخطئ، ولهذا يرتبط كل شيء بالتسجيل. تعدّل أنت الملخص، وتتحقق من مصدر الإجابة في النص الكامل." },
      { q: "ماذا تتضمن الخطة المجانية؟", a: "في الخطة المجانية 60 دقيقة شهريًا مع الملخصات وقائمة المهام. وتأتي خاصية السؤال بعدد تجريبي من الأسئلة، أما الإرسال إلى أداة خارجية فضمن الخطط المدفوعة." },
      { q: "هل يستطيع الآخرون رؤية بياناتي؟", a: "لا. تُستمد الإجابات فقط من اجتماعات مساحة عملك التي يمكنك فتحها." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "أوكل إلى Dicta ما بعد اجتماعاتك.",
      body: "ابدأ مجانًا واحصل على ملخص أول اجتماع لك.",
      secondary: { label: "كيف تعمل خاصية السؤال", to: "ai/ask" },
    },
  },
};
