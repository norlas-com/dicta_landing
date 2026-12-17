// Copy for /ai/ask/. Ranking text carries over from the old ai-chat feature page
// (the deleted features-*.ts). Facts verified against the product: an answer comes
// with citations (claim, meeting title, date and mentions that deep-link to the
// moment); retrieval runs over the decisions and action items derived from each
// meeting; a member never sees a private meeting they did not attend; a question
// can be scoped to one meeting; date cues such as "today" narrow a workspace-wide
// question; starter questions come from recent meetings; Ask AI belongs to the
// paid plans, and Free workspaces get a small trial allowance of questions.
import type { ProductCopyModule } from "./types";

export interface CitedAnswerCopy {
  eyebrow: string;
  title: string;
  body: string;
  question: string;
  answer: string;
  sourcesLabel: string;
  source: { claim: string; meeting: string; date: string; open: string; at: string };
  placeholder: string;
  footnote: string;
  sample: string;
}

export interface AskSignatureCopy {
  citedAnswer: CitedAnswerCopy;
}

export const aiAsk: ProductCopyModule = {
  uz: {
    name: "Dictadan soʻrang",
    menuLine: "Istalgan oʻtgan uchrashuv haqida soʻrang, manbasi bilan javob oling.",
    card: "Oʻtgan uchrashuvlaringiz haqida savol bering, manba bilan javob oling.",
    metaTitle: "Uchrashuvlar haqida AI chat: manbali javoblar",
    metaDesc: "Oʻtgan uchrashuvlaringiz haqida oddiy tilda soʻrang. Dicta javobni transkripsiyalaringizdan beradi va aytilgan daqiqaga havola qoʻyadi.",
    h1: "Uchrashuvlaringizdan soʻrang",
    sub: "Nima qaror qilingan edi, kim nimaga va’da bergan, oʻtgan oy nima muhokama qilindi: Dicta javobni sizning uchrashuvlaringizdan topadi.",
    heroShot: "ask",
    heroShotAlt: "Dictaning “Soʻrang” sahifasi: javob va manba bilan",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Qidirish oʻrniga savol bering",
        items: [
          { t: "Barcha uchrashuvlar boʻylab", d: "Faqat oxirgi qoʻngʻiroq emas, bir necha uchrashuvdagi gapni birlashtirib javob beradi." },
          { t: "Oddiy tilda savol", d: "Hamkasbingizdan soʻragandek yozasiz, kalit soʻz tanlash shart emas." },
          { t: "Har bir javobda manba", d: "Javob qaysi uchrashuvdan, qaysi sanadan va qaysi daqiqadan olingani koʻrsatiladi." },
          { t: "Faqat sizga ochiq uchrashuvlar", d: "Siz qatnashmagan yopiq uchrashuv javobga kirmaydi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Bitta uchrashuv yoki butun tarix",
        body: "Savolni butun ish maydoni boʻyicha bering yoki uchrashuv sahifasidagi soʻrash qatoridan faqat shu uchrashuv haqida soʻrang. Savolda “bugun” kabi sana ishorasi boʻlsa, Dicta qidiruvni shu davr bilan toraytiradi. Nima soʻrashni bilmasangiz, oxirgi uchrashuvlaringizdan tayyorlangan savollar taklif qilinadi.",
        points: [
          "Butun ish maydoni yoki bitta uchrashuv boʻyicha savol",
          "Sana ishorasi bilan qidiruvni toraytirish",
          "Oxirgi uchrashuvlardan tayyorlangan boshlangʻich savollar",
          "Telefon ilovasida ham, veb-ilovada ham mavjud",
        ],
        shot: "ask",
        shotAlt: "Dictada savol, javob va “Daqiqani ochish” havolasi",
        flip: true,
      },
      {
        kind: "steps",
        title: "Savoldan javobgacha",
        steps: [
          { t: "Uchrashuvlarni odatdagidek yozing", d: "Har bir qayta ishlangan uchrashuv Dicta qidira oladigan bilimga qoʻshiladi." },
          { t: "Savolingizni yozing", d: "“Soʻrang” sahifasini oching va oʻz soʻzlaringiz bilan yozing." },
          { t: "Manbani tekshiring", d: "Javob ostidagi kartochkadan uchrashuvga va yozuvdagi aniq daqiqaga oʻting." },
        ],
      },
    ],
    signature: {
      citedAnswer: {
        eyebrow: "Savol, javob, manba",
        title: "Javob oʻz manbasi bilan keladi.",
        body: "Dicta oʻz fikridan gapirmaydi. Javob ostida u tayanadigan gap, uchrashuv nomi, sanasi va aytilgan daqiqa turadi.",
        question: "Yangi yil aksiyasi haqida nima qaror qilgandik?",
        answer: "Yangi yil aksiyasi 20 dekabrdan boshlanadi, barcha mahsulotlarga 15 foiz chegirma bilan. Dilshod buni haftalik savdo uchrashuvi oxirida tasdiqladi va hamkor shartnomasini 25 dekabrgacha koʻrib chiqishga va’da berdi.",
        sourcesLabel: "Manbalar",
        source: {
          claim: "Yangi yil aksiyasi 20 dekabrdan boshlanadi, barcha mahsulotlarga 15 foiz chegirma.",
          meeting: "Haftalik savdo uchrashuvi",
          date: "18.12.2026",
          open: "Daqiqani ochish",
          at: "00:41:12",
        },
        placeholder: "Nima qaror qilgandik...?",
        footnote: "Uchrashuvlaringiz asosida yaratilgan. Tekshirish uchun manbaga oʻting.",
        sample: "Savol va javob namuna sifatida keltirilgan.",
      },
    } satisfies AskSignatureCopy,
    faq: [
      { q: "Nimalarni soʻrash mumkin?", a: "Yozib olingan uchrashuvlaringiz haqida istalgan narsani: qarorlar, mas’ullar, mavzular, kim nimaga va’da bergani." },
      { q: "Dicta javobni qayerdan oladi?", a: "Faqat sizning ish maydoningizdagi uchrashuvlardan, aniqrogʻi har bir uchrashuvdan ajratilgan qarorlar va vazifalardan. Javob ostida manbalar koʻrsatiladi." },
      { q: "Javobni qanday tekshiraman?", a: "Javob ostidagi manba kartochkasida uchrashuv nomi va sanasi bor, “Daqiqani ochish” esa yozuvdagi aytilgan joyga olib boradi." },
      { q: "Yopiq uchrashuvlarim boshqalarga koʻrinib qoladimi?", a: "Yoʻq. Har kim faqat oʻziga ochiq uchrashuvlar boʻyicha javob oladi, qatnashmagan yopiq uchrashuv javobga kirmaydi." },
      { q: "Qaysi tariflarda “Soʻrang” bor?", a: "Pullik tariflarda. Bepul ish maydonlariga dastlabki savollar uchun sinov imkoniyati beriladi, undan keyin tarifni almashtirish kerak." },
      { q: "Faqat bitta uchrashuv haqida soʻrasam boʻladimi?", a: "Ha. Uchrashuv sahifasidagi soʻrash qatori savolni faqat shu uchrashuv bilan cheklaydi." },
    ],
    solutions: ["online-meetings", "sales-calls", "government"],
    final: {
      title: "Uchrashuvlaringiz xotirasi endi bitta savol uzoqlikda.",
      body: "Bepul boshlang, bir nechta uchrashuvni yozing va ulardan soʻrab koʻring.",
      secondary: { label: "Xulosalarni koʻrish", to: "ai/summaries" },
    },
  },
  ru: {
    name: "Спросить Dicta",
    menuLine: "Спросите о любой прошлой встрече и получите источник.",
    card: "Задайте вопрос о прошлых встречах и получите ответ с источником.",
    metaTitle: "AI-чат по встречам: ответы с источником",
    metaDesc: "Спрашивайте о прошлых встречах обычными словами. Dicta отвечает по вашим расшифровкам и ставит ссылку на минуту, когда это прозвучало.",
    h1: "Задайте вопрос своим встречам",
    sub: "Что решили, кто что пообещал, о чём говорили в прошлом месяце: Dicta ищет ответ в ваших собственных встречах.",
    heroShot: "ask",
    heroShotAlt: "Страница «Спросить» в Dicta с ответом и источником",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Не искать, а спрашивать",
        items: [
          { t: "По всем встречам", d: "Не только по последнему звонку: ответ собирается из нескольких встреч." },
          { t: "Вопрос обычными словами", d: "Пишете, как спросили бы коллегу, подбирать ключевые слова не нужно." },
          { t: "У каждого ответа есть источник", d: "Видно, из какой встречи, с какой даты и с какой минуты взят ответ." },
          { t: "Только доступные вам встречи", d: "Закрытая встреча, где вы не были, в ответ не попадёт." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Одна встреча или вся история",
        body: "Задайте вопрос по всему рабочему пространству или спросите только об одной встрече из строки на её странице. Если в вопросе есть указание на дату, например «сегодня», Dicta сужает поиск до этого периода. А если не знаете, о чём спросить, он предложит вопросы по вашим последним встречам.",
        points: [
          "Вопрос по всему пространству или по одной встрече",
          "Сужение поиска по дате в самом вопросе",
          "Стартовые вопросы по последним встречам",
          "Работает и в мобильном приложении, и в веб-версии",
        ],
        shot: "ask",
        shotAlt: "Вопрос, ответ и ссылка «Открыть момент» в Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "От вопроса до ответа",
        steps: [
          { t: "Записывайте встречи как обычно", d: "Каждая обработанная встреча пополняет знания, по которым Dicta может искать." },
          { t: "Напишите вопрос", d: "Откройте страницу «Спросить» и задайте его своими словами." },
          { t: "Проверьте источник", d: "С карточки под ответом перейдите к встрече и к точной минуте записи." },
        ],
      },
    ],
    signature: {
      citedAnswer: {
        eyebrow: "Вопрос, ответ, источник",
        title: "Ответ приходит вместе с источником.",
        body: "Dicta не рассуждает от себя. Под ответом лежат фраза, на которую он опирается, название встречи, дата и минута, когда это сказали.",
        question: "Что мы решили по новогодней акции?",
        answer: "Новогодняя акция стартует 20 декабря со скидкой 15 процентов на все товары. Дильшод подтвердил это в конце еженедельной встречи по продажам и пообещал пересмотреть договор с партнёром до 25 декабря.",
        sourcesLabel: "Источники",
        source: {
          claim: "Новогодняя акция стартует 20 декабря со скидкой 15 процентов на все товары.",
          meeting: "Еженедельная встреча по продажам",
          date: "18.12.2026",
          open: "Открыть момент",
          at: "00:41:12",
        },
        placeholder: "Что мы решили по...?",
        footnote: "Создано по вашим встречам. Переходите к источнику, чтобы проверить.",
        sample: "Вопрос и ответ показаны как пример.",
      },
    } satisfies AskSignatureCopy,
    faq: [
      { q: "О чём можно спрашивать?", a: "Обо всём, что есть в записанных встречах: решения, ответственные, темы, кто что пообещал." },
      { q: "Откуда Dicta берёт ответ?", a: "Только из встреч вашего рабочего пространства, точнее из решений и задач, выделенных из каждой встречи. Под ответом показаны источники." },
      { q: "Как проверить ответ?", a: "В карточке источника под ответом указаны название и дата встречи, а «Открыть момент» ведёт к месту в записи, где это сказали." },
      { q: "Увидят ли другие мои закрытые встречи?", a: "Нет. Каждый получает ответы только по доступным ему встречам, закрытая встреча без вашего участия в ответ не попадёт." },
      { q: "На каких тарифах есть «Спросить»?", a: "На платных. Бесплатным пространствам даётся пробный набор вопросов, после чего нужно перейти на платный тариф." },
      { q: "Можно ли спросить только об одной встрече?", a: "Да. Строка вопроса на странице встречи ограничивает его только этой встречей." },
    ],
    solutions: ["online-meetings", "sales-calls", "government"],
    final: {
      title: "Память ваших встреч теперь в одном вопросе от вас.",
      body: "Начните бесплатно, запишите несколько встреч и задайте им вопрос.",
      secondary: { label: "Смотреть итоги встреч", to: "ai/summaries" },
    },
  },
  en: {
    name: "Ask Dicta",
    menuLine: "Ask about any past meeting, get the source.",
    card: "Ask about your past meetings and get an answer with its source.",
    metaTitle: "AI chat across your meetings, with sources",
    metaDesc: "Ask about your past meetings in plain language. Dicta answers from your own transcripts and links to the minute where it was said.",
    h1: "Ask your meetings a question",
    sub: "What was decided, who promised what, what came up last month: Dicta looks for the answer in your own meetings.",
    heroShot: "ask",
    heroShotAlt: "The Ask page in Dicta with an answer and its source",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Ask instead of searching",
        items: [
          { t: "Across all your meetings", d: "Not only the last call: an answer can pull together what was said in several meetings." },
          { t: "Plain-language questions", d: "Write the way you would ask a colleague, with no keywords to choose." },
          { t: "A source on every answer", d: "You see which meeting, which date and which minute the answer came from." },
          { t: "Only meetings you can open", d: "A private meeting you were not part of never ends up in an answer." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "One meeting or the whole history",
        body: "Ask across the whole workspace, or use the ask bar on a meeting page to talk about that meeting alone. When a question carries a date cue such as today, Dicta narrows the search to that period. And if you are not sure what to ask, it suggests questions based on your latest meetings.",
        points: [
          "A question for the whole workspace or for a single meeting",
          "Narrow the search with a date cue in the question",
          "Starter questions drawn from your recent meetings",
          "Available in the phone app and in the web app",
        ],
        shot: "ask",
        shotAlt: "A question, an answer and the Open moment link in Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "From question to answer",
        steps: [
          { t: "Record meetings as usual", d: "Every processed meeting adds to what Dicta can search." },
          { t: "Type your question", d: "Open the Ask page and write it in your own words." },
          { t: "Check the source", d: "From the card under the answer, go to the meeting and to the exact minute of the recording." },
        ],
      },
    ],
    signature: {
      citedAnswer: {
        eyebrow: "Question, answer, source",
        title: "An answer arrives with its source.",
        body: "Dicta does not speak from its own opinion. Under each answer sit the line it relies on, the meeting name, the date and the minute it was said.",
        question: "What did we decide about the New Year promotion?",
        answer: "The New Year promotion starts on December 20 with 15% off all products. Dilshod confirmed it at the end of the weekly sales meeting and promised to review the partner contract by December 25.",
        sourcesLabel: "Sources",
        source: {
          claim: "The New Year promotion starts on December 20 with 15% off all products.",
          meeting: "Weekly sales meeting",
          date: "18.12.2026",
          open: "Open moment",
          at: "00:41:12",
        },
        placeholder: "What did we decide about...?",
        footnote: "Generated from your meetings. Follow the sources to verify.",
        sample: "Question and answer shown as an example.",
      },
    } satisfies AskSignatureCopy,
    faq: [
      { q: "What can I ask?", a: "Anything about your recorded meetings: decisions, owners, topics and who promised what." },
      { q: "Where does Dicta get the answer?", a: "Only from the meetings in your workspace, and more precisely from the decisions and tasks drawn out of each one. The sources are shown under the answer." },
      { q: "How do I check an answer?", a: "The source card under the answer names the meeting and its date, and Open moment takes you to the place in the recording where it was said." },
      { q: "Can others see my private meetings through Ask?", a: "No. Everyone gets answers only from meetings they can open, so a private meeting you did not attend stays out." },
      { q: "Which plans include Ask?", a: "The paid plans. Free workspaces get a small trial allowance of questions, and after that you need a paid plan." },
      { q: "Can I ask about just one meeting?", a: "Yes. The ask bar on a meeting page limits the question to that meeting alone." },
    ],
    solutions: ["online-meetings", "sales-calls", "government"],
    final: {
      title: "The memory of your meetings is now one question away.",
      body: "Start free, record a few meetings and ask them something.",
      secondary: { label: "See the summaries", to: "ai/summaries" },
    },
  },
  ar: {
    name: "اسأل Dicta",
    menuLine: "اسأل عن أي اجتماع سابق واحصل على المصدر.",
    card: "اسأل عن اجتماعاتك السابقة واحصل على إجابة مع مصدرها.",
    metaTitle: "دردشة ذكية عبر اجتماعاتك مع المصادر",
    metaDesc: "اسأل عن اجتماعاتك السابقة بلغتك العادية. يجيب Dicta من نصوصك ويضع رابطًا إلى الدقيقة التي قيل فيها الكلام.",
    h1: "اطرح سؤالك على اجتماعاتك",
    sub: "ما الذي تقرر، ومن وعد بماذا، وما الذي طُرح الشهر الماضي: يبحث Dicta عن الجواب في اجتماعاتك أنت.",
    heroShot: "ask",
    heroShotAlt: "صفحة «اسأل» في Dicta مع إجابة ومصدرها",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "اسأل بدل أن تبحث",
        items: [
          { t: "عبر كل اجتماعاتك", d: "ليس آخر مكالمة فقط: قد تجمع الإجابة ما قيل في عدة اجتماعات." },
          { t: "أسئلة بلغة عادية", d: "اكتب كما تسأل زميلًا، دون حاجة لاختيار كلمات مفتاحية." },
          { t: "مصدر لكل إجابة", d: "ترى من أي اجتماع ومن أي تاريخ ومن أي دقيقة جاءت الإجابة." },
          { t: "اجتماعاتك المتاحة لك فقط", d: "الاجتماع الخاص الذي لم تكن طرفًا فيه لا يدخل في أي إجابة." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "اجتماع واحد أو التاريخ كله",
        body: "اسأل عبر مساحة العمل كلها، أو استخدم شريط السؤال في صفحة الاجتماع لتسأل عنه وحده. وإذا حمل السؤال إشارة إلى تاريخ مثل «اليوم» فإن Dicta يحصر البحث في تلك الفترة. وإن لم تعرف ماذا تسأل، يقترح عليك أسئلة من اجتماعاتك الأخيرة.",
        points: [
          "سؤال عن مساحة العمل كلها أو عن اجتماع واحد",
          "حصر البحث بإشارة تاريخ داخل السؤال",
          "أسئلة بداية مستمدة من اجتماعاتك الأخيرة",
          "متاح في تطبيق الهاتف وفي تطبيق الويب",
        ],
        shot: "ask",
        shotAlt: "سؤال وإجابة ورابط «فتح اللحظة» في Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "من السؤال إلى الإجابة",
        steps: [
          { t: "سجّل اجتماعاتك كالمعتاد", d: "كل اجتماع تمت معالجته يُضاف إلى ما يستطيع Dicta البحث فيه." },
          { t: "اكتب سؤالك", d: "افتح صفحة «اسأل» واكتب بكلماتك أنت." },
          { t: "تحقق من المصدر", d: "من البطاقة أسفل الإجابة انتقل إلى الاجتماع وإلى الدقيقة المحددة من التسجيل." },
        ],
      },
    ],
    signature: {
      citedAnswer: {
        eyebrow: "سؤال وإجابة ومصدر",
        title: "تصل الإجابة ومعها مصدرها.",
        body: "لا يتكلم Dicta من رأيه. تحت كل إجابة الجملة التي استند إليها، واسم الاجتماع وتاريخه والدقيقة التي قيلت فيها.",
        question: "ماذا قررنا بشأن عرض رأس السنة؟",
        answer: "يبدأ عرض رأس السنة في 20 ديسمبر بخصم 15 بالمئة على كل المنتجات. أكّد دلشود ذلك في نهاية اجتماع المبيعات الأسبوعي ووعد بمراجعة عقد الشريك قبل 25 ديسمبر.",
        sourcesLabel: "المصادر",
        source: {
          claim: "يبدأ عرض رأس السنة في 20 ديسمبر بخصم 15 بالمئة على كل المنتجات.",
          meeting: "اجتماع المبيعات الأسبوعي",
          date: "18.12.2026",
          open: "فتح اللحظة",
          at: "00:41:12",
        },
        placeholder: "ماذا قررنا بشأن...؟",
        footnote: "مُنشأ من اجتماعاتك. تابع المصادر للتحقق.",
        sample: "السؤال والإجابة معروضان كمثال.",
      },
    } satisfies AskSignatureCopy,
    faq: [
      { q: "ماذا يمكنني أن أسأل؟", a: "أي شيء عن اجتماعاتك المسجلة: القرارات والمسؤولون والمواضيع ومن وعد بماذا." },
      { q: "من أين يأتي Dicta بالإجابة؟", a: "من اجتماعات مساحة عملك فقط، وبدقة أكبر من القرارات والمهام المستخرجة من كل اجتماع. وتظهر المصادر أسفل الإجابة." },
      { q: "كيف أتحقق من إجابة؟", a: "تذكر بطاقة المصدر أسفل الإجابة اسم الاجتماع وتاريخه، ويقودك «فتح اللحظة» إلى موضع الكلام في التسجيل." },
      { q: "هل يرى الآخرون اجتماعاتي الخاصة عبر السؤال؟", a: "لا. يحصل كل شخص على إجابات من الاجتماعات المتاحة له فقط، فلا يدخل اجتماع خاص لم يحضره." },
      { q: "أي الخطط تتضمن «اسأل»؟", a: "الخطط المدفوعة. وتحصل مساحات العمل المجانية على عدد صغير من الأسئلة التجريبية، ثم تحتاج إلى خطة مدفوعة." },
      { q: "هل يمكنني السؤال عن اجتماع واحد فقط؟", a: "نعم. شريط السؤال في صفحة الاجتماع يحصر السؤال في ذلك الاجتماع وحده." },
    ],
    solutions: ["online-meetings", "sales-calls", "government"],
    final: {
      title: "ذاكرة اجتماعاتك الآن على بعد سؤال واحد.",
      body: "ابدأ مجانًا وسجّل بضعة اجتماعات ثم اسألها شيئًا.",
      secondary: { label: "اطلع على الملخصات", to: "ai/summaries" },
    },
  },
};
