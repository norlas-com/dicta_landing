// Copy added for the /solutions pages on top of use-cases.ts (which keeps the
// per-solution texts and slugs): the index extras, the products behind each
// solution and the questions that bring every FAQ to five.
// Each entry has all four locales (uz, ru, en, ar).
import type { Locale } from "../locales";
import type { PageKey } from "../../lib/products";
import type { UseCaseSlug } from "./use-cases";

export interface SolutionsCopy {
  benefitsTitle: string;
  benefits: { t: string; d: string }[];
  whoTitle: string;
  startTitle: string;
  helpTitle: string;
  helpBody: string;
  helpCta: string;
  productsTitle: string;
  /** "Choose your starting point" section on the solutions index. */
  pickTitle: string;
  pick: { t: string; d: string }[];
}

export const SOLUTIONS: Record<Locale, SolutionsCopy> = {
  en: {
    benefitsTitle: "Included in every solution",
    benefits: [
      { t: "Four languages", d: "The transcript and the summary recognise Uzbek, Russian, English and Arabic, also when speakers change language." },
      { t: "Speakers told apart", d: "The transcript shows who said what, with timestamps you can search." },
      { t: "Summary, decisions and tasks", d: "A short summary, the decisions taken and action items with owners, ready after the meeting." },
      { t: "Ask past meetings", d: "Put a question to Dicta and get an answer drawn from what was actually said." },
      { t: "Every device", d: "Web, iPhone, iPad, Android, macOS and Windows, with one account on all of them." },
      { t: "Deletion in your hands", d: "Hosts delete meetings and recordings, and you can delete your own account from the app unless you still own a workspace with other members in it." },
    ],
    whoTitle: "Where it fits",
    startTitle: "How to start",
    helpTitle: "Not sure which one fits?",
    helpBody: "Describe your team and your meetings, and our team will point you to the right setup. For one person, the free plan is the quickest way to try it.",
    helpCta: "Contact sales",
    productsTitle: "Dicta products used in this solution",
    pickTitle: "Choose your starting point",
    pick: [
      { t: "Many voices in one room", d: "For a council, a board or a round table, record from the phones in the room. Each speaker is labelled, and the minutes list the decisions and the tasks with whoever owns them." },
      { t: "Meetings held online", d: "Use a Dicta meeting, or send the Notetaker to a Zoom, Google Meet or Teams link. Either way the transcript and the summary arrive without anyone taking notes." },
      { t: "Calls with customers and candidates", d: "Sales calls and interviews become searchable text. Recordings are visible to the host, the participants, the invitees and the workspace owner and admins, and the host can switch link sharing off." },
      { t: "Lectures and study groups", d: "Record a lecture, or upload a file you already have. The transcript becomes text that students can search and review, and the summary lists the main points of the session." },
      { t: "Speech that mixes languages", d: "Dicta transcribes Uzbek, Russian, English and Arabic and keeps up when a speaker changes language mid-sentence, so a bilingual team reads a single transcript." },
    ],
  },
  uz: {
    benefitsTitle: "Har bir yechimda mavjud",
    benefits: [
      { t: "Toʻrt til", d: "Transkript va xulosa oʻzbek, rus, ingliz va arab tillarini taniydi, soʻzlovchilar tilni almashtirganda ham." },
      { t: "Soʻzlovchilar ajratiladi", d: "Transkriptda kim nima degani va qidirish mumkin boʻlgan vaqt belgilari koʻrinadi." },
      { t: "Xulosa, qarorlar va vazifalar", d: "Uchrashuvdan keyin qisqa xulosa, qabul qilingan qarorlar va masʼul biriktirilgan vazifalar tayyor boʻladi." },
      { t: "Oʻtgan uchrashuvlardan soʻrang", d: "Dictaga savol bering va haqiqatda aytilgan gaplar asosida javob oling." },
      { t: "Har qanday qurilma", d: "Veb, iPhone, iPad, Android, macOS va Windows: hammasida bitta hisob." },
      { t: "Oʻchirish ixtiyoringizda", d: "Mezbonlar uchrashuv va yozuvlarni oʻchiradi. Oʻz hisobingizni ilovadan oʻchira olasiz, faqat egasi boʻlgan ish maydoningizda boshqa aʼzolar qolmagan boʻlishi kerak." },
    ],
    whoTitle: "Qayerda mos keladi",
    startTitle: "Qanday boshlash kerak",
    helpTitle: "Qaysi biri mos kelishiga ishonchingiz komilmi?",
    helpBody: "Jamoangiz va uchrashuvlaringizni tasvirlab bering, jamoamiz mos yechimni aytadi. Bir kishi uchun bepul tarif sinab koʻrishning eng tez yoʻli.",
    helpCta: "Savdo boʻlimiga yozish",
    productsTitle: "Bu yechimda ishlatiladigan Dicta mahsulotlari",
    pickTitle: "Boshlanish nuqtasini tanlang",
    pick: [
      { t: "Bir xonada koʻp ovoz", d: "Kengash, boshqaruv yigʻilishi yoki davra suhbati uchun xonadagi telefonlardan yozib oling. Har bir soʻzlovchi ajratiladi, bayonnomada qarorlar va vazifalar masʼul bilan keltiriladi." },
      { t: "Onlayn oʻtadigan uchrashuvlar", d: "Dicta uchrashuvidan foydalaning yoki Notetakerni Zoom, Google Meet yoki Teams havolasiga yuboring. Har ikki holatda ham hech kim qayd yuritmasa ham transkript va xulosa tayyor boʻladi." },
      { t: "Mijoz va nomzodlar bilan suhbat", d: "Savdo qoʻngʻiroqlari va intervyular qidirish mumkin boʻlgan matnga aylanadi. Yozuvni mezbon, ishtirokchilar, taklif qilinganlar hamda ish maydoni egasi va administratorlari koʻra oladi, havola orqali ulashishni esa mezbon oʻchirib qoʻyishi mumkin." },
      { t: "Maʼruza va oʻquv guruhlari", d: "Maʼruzani yozib oling yoki tayyor faylni yuklang. Transkript talabalar qidirib, qayta koʻrib chiqa oladigan matnga aylanadi, xulosada esa mashgʻulotning asosiy fikrlari sanab oʻtiladi." },
      { t: "Tillar aralashgan nutq", d: "Dicta oʻzbek, rus, ingliz va arab tillarini matnga aylantiradi va soʻzlovchi gap ichida tilni almashtirganda ham ulgurib boradi, shuning uchun ikki tilli jamoa bitta transkriptni oʻqiydi." },
    ],
  },
  ru: {
    benefitsTitle: "Входит в каждое решение",
    benefits: [
      { t: "Четыре языка", d: "Транскрипт и резюме распознают узбекский, русский, английский и арабский, даже когда спикеры меняют язык." },
      { t: "Спикеры разделены", d: "В транскрипте видно, кто что сказал, а метки времени работают с поиском." },
      { t: "Резюме, решения и задачи", d: "После встречи готовы краткое резюме, принятые решения и задачи с ответственными." },
      { t: "Вопросы по прошлым встречам", d: "Задайте вопрос Dicta и получите ответ на основе того, что действительно прозвучало." },
      { t: "Любое устройство", d: "Веб, iPhone, iPad, Android, macOS и Windows: везде один аккаунт." },
      { t: "Удаление в ваших руках", d: "Организаторы удаляют встречи и записи, а свой аккаунт вы удалите сами в приложении, если не владеете рабочим пространством, где есть другие участники." },
    ],
    whoTitle: "Где это подходит",
    startTitle: "С чего начать",
    helpTitle: "Не уверены, что подходит?",
    helpBody: "Расскажите о команде и встречах, и мы подскажем подходящую конфигурацию. Для одного человека быстрее всего попробовать бесплатный тариф.",
    helpCta: "Связаться с отделом продаж",
    productsTitle: "Продукты Dicta, которые работают в этом решении",
    pickTitle: "Выберите, с чего начать",
    pick: [
      { t: "Много голосов в одной комнате", d: "Для совета, правления или круглого стола записывайте с телефонов, которые лежат в комнате. Каждый говорящий подписан, а в протоколе перечислены решения и задачи с ответственными." },
      { t: "Встречи проходят онлайн", d: "Проводите встречу в Dicta или отправьте Нотетейкер по ссылке Zoom, Google Meet или Teams. В обоих случаях расшифровка и резюме появятся, даже если никто не вёл записей." },
      { t: "Звонки с клиентами и кандидатами", d: "Звонки с клиентами и собеседования превращаются в текст, по которому можно искать. Запись видят организатор, участники, приглашённые, а также владелец и администраторы рабочего пространства, и организатор может отключить доступ по ссылке." },
      { t: "Лекции и учебные группы", d: "Запишите лекцию или загрузите готовый файл. Расшифровка становится текстом, который студенты могут искать и перечитывать, а в резюме перечислены главные мысли занятия." },
      { t: "Речь с несколькими языками", d: "Dicta расшифровывает узбекский, русский, английский и арабский и справляется, когда говорящий переходит на другой язык посреди фразы, так что двуязычная команда читает один текст." },
    ],
  },
  ar: {
    benefitsTitle: "متضمَّن في كل حل",
    benefits: [
      { t: "أربع لغات", d: "يميّز النص والملخص الأوزبكية والروسية والإنجليزية والعربية، حتى عندما يغيّر المتحدثون اللغة." },
      { t: "تمييز المتحدثين", d: "يُظهر النص من قال ماذا، مع علامات زمنية يمكن البحث فيها." },
      { t: "ملخص وقرارات ومهام", d: "بعد الاجتماع يكون جاهزًا ملخص قصير والقرارات المتخذة ومهام لكل منها مسؤول." },
      { t: "اسأل عن الاجتماعات السابقة", d: "اطرح سؤالًا على Dicta واحصل على إجابة مبنية على ما قيل فعلًا." },
      { t: "على كل جهاز", d: "الويب وiPhone وiPad وAndroid وmacOS وWindows بحساب واحد على جميعها." },
      { t: "الحذف بيدك", d: "يحذف المضيفون الاجتماعات والتسجيلات، ويمكنك حذف حسابك من التطبيق بنفسك ما لم تكن تملك مساحة عمل فيها أعضاء آخرون." },
    ],
    whoTitle: "أين يناسب",
    startTitle: "كيف تبدأ",
    helpTitle: "لست متأكدًا أي حل يناسبك؟",
    helpBody: "صف لنا فريقك واجتماعاتك وسيقترح فريقنا الإعداد المناسب. لشخص واحد، الخطة المجانية أسرع طريقة للتجربة.",
    helpCta: "تواصل مع المبيعات",
    productsTitle: "منتجات Dicta المستخدمة في هذا الحل",
    pickTitle: "اختر نقطة البداية",
    pick: [
      { t: "أصوات كثيرة في غرفة واحدة", d: "في المجالس ومجالس الإدارة والطاولات المستديرة سجّل من الهواتف الموجودة في الغرفة. يُميَّز كل متحدث، ويسرد المحضر القرارات والمهام مع المسؤول عن كل منها." },
      { t: "اجتماعات تُعقد عبر الإنترنت", d: "استخدم اجتماع Dicta، أو أرسل المدوّن إلى رابط Zoom أو Google Meet أو Teams. وفي الحالتين يصل النص والملخص دون أن يدوّن أحد شيئًا." },
      { t: "مكالمات مع العملاء والمرشحين", d: "تتحول مكالمات المبيعات والمقابلات إلى نص قابل للبحث. يرى التسجيل المضيف والمشاركون والمدعوون ومالك مساحة العمل ومشرفوها، ويستطيع المضيف إيقاف مشاركة الرابط." },
      { t: "محاضرات ومجموعات دراسة", d: "سجّل محاضرة أو ارفع ملفًا جاهزًا. يصبح النص مادة يبحث فيها الطلاب ويراجعونها، ويعدّد الملخص النقاط الرئيسية للجلسة." },
      { t: "كلام تتداخل فيه اللغات", d: "يفرّغ Dicta الأوزبكية والروسية والإنجليزية والعربية، ويواكب المتحدث حين يبدّل لغته في منتصف الجملة، فيقرأ الفريق ثنائي اللغة نصًا واحدًا." },
    ],
  },
};

/** Three product pages that back each solution (RelatedProducts takes three). */
export const SOLUTION_PRODUCTS: Record<UseCaseSlug, PageKey[]> = {
  "offline-meetings": ["recorder", "ai/summaries", "ai/tasks"],
  "round-table": ["recorder", "apps", "ai/summaries"],
  "online-meetings": ["meetings", "webinars", "live-translation"],
  "meeting-bot": ["notetaker", "apps", "ai/summaries"],
  "sales-calls": ["notetaker", "ai/ask", "ai/tasks"],
  "hr-interviews": ["recorder", "transcribe", "ai/ask"],
  education: ["transcribe", "recorder", "ai/summaries"],
  government: ["recorder", "ai/summaries", "ai/tasks"],
};

type Qa = { q: string; a: string };

/** Questions appended to the ones in use-cases.ts, so each FAQ has five. */
export const EXTRA_FAQ: Record<UseCaseSlug, Record<Locale, Qa[]>> = {
  "offline-meetings": {
    en: [{ q: "Can I share the finished minutes with colleagues?", a: "Yes. The host decides who can open a finished meeting and can change that at any time." }],
    uz: [{ q: "Tayyor protokolni hamkasblarga ulashish mumkinmi?", a: "Ha. Tugagan uchrashuvni kimlar ochishi mumkinligini mezbon belgilaydi va buni istalgan payt oʻzgartira oladi." }],
    ru: [{ q: "Можно ли поделиться готовым протоколом с коллегами?", a: "Да. Организатор сам решает, кто может открыть завершённую встречу, и может изменить это в любой момент." }],
    ar: [{ q: "هل يمكنني مشاركة المحضر الجاهز مع الزملاء؟", a: "نعم. المضيف هو من يقرر من يمكنه فتح الاجتماع المنتهي، وله تغيير ذلك في أي وقت." }],
  },
  "round-table": {
    en: [
      { q: "What do we have at the end of a round table?", a: "One meeting: a single transcript with the speakers told apart, an AI summary and a list of tasks." },
      { q: "Can I remove the recordings once the minutes are done?", a: "Yes. The host or the workspace owner can delete the meeting from the app, and its recordings and transcript go with it, so nothing is left to clean up by hand." },
    ],
    uz: [
      { q: "Davra suhbati oxirida qoʻlimizda nima boʻladi?", a: "Bitta uchrashuv: soʻzlovchilari ajratilgan yagona transkript, AI xulosa va masʼul biriktirilgan vazifalar roʻyxati, hammasi bir joyda." },
      { q: "Protokol tayyor boʻlgach yozuvlarni oʻchirib tashlash mumkinmi?", a: "Ha. Mezbon yoki ish maydoni egasi uchrashuvni oʻchira oladi, yozuvlar va transkript ham u bilan birga oʻchadi." },
    ],
    ru: [
      { q: "Что у нас остаётся после круглого стола?", a: "Одна встреча: единый транскрипт с разделёнными спикерами, AI-резюме и список задач." },
      { q: "Можно ли удалить записи, когда протокол готов?", a: "Да. Организатор или владелец рабочего пространства удаляет встречу, и записи с транскриптом удаляются вместе с ней." },
    ],
    ar: [
      { q: "ماذا يكون بين أيدينا في نهاية الطاولة المستديرة؟", a: "اجتماع واحد: نص واحد مع تمييز المتحدثين، وملخص بالذكاء الاصطناعي وقائمة مهام." },
      { q: "هل يمكن حذف التسجيلات بعد جاهزية المحضر؟", a: "نعم. يستطيع المضيف أو مالك مساحة العمل حذف الاجتماع، وتُحذف معه التسجيلات والنص." },
    ],
  },
  "online-meetings": {
    en: [{ q: "Can the whole team keep its meetings in one place?", a: "Yes. A workspace gathers the team's meetings. Its owner and admins invite people by email and manage their roles." }],
    uz: [{ q: "Butun jamoa uchrashuvlarini bir joyda saqlay oladimi?", a: "Ha. Ish maydoni jamoa uchrashuvlarini bir joyga yigʻadi. Uning egasi va administratorlari odamlarni email orqali taklif qiladi va rollarini boshqaradi." }],
    ru: [{ q: "Может ли вся команда хранить встречи в одном месте?", a: "Да. Рабочее пространство собирает встречи команды. Владелец и администраторы приглашают людей по email и управляют их ролями." }],
    ar: [{ q: "هل يمكن للفريق كله الاحتفاظ باجتماعاته في مكان واحد؟", a: "نعم. تجمع مساحة العمل اجتماعات الفريق. يدعو المالك والمسؤولون الأشخاص بالبريد الإلكتروني ويديرون أدوارهم." }],
  },
  "meeting-bot": {
    en: [{ q: "Can the bot attend a call I cannot join myself?", a: "Yes. Give Dicta the call link and the bot joins in your place. Afterwards you read the transcript and the notes, and you can search them for the part that concerns you." }],
    uz: [{ q: "Bot men qatnasha olmaydigan qoʻngʻiroqqa qoʻshila oladimi?", a: "Ha. Dictaga qoʻngʻiroq havolasini bering, bot sizning oʻrningizga kiradi. Keyin transkript va yozuvlarni oʻqiysiz." }],
    ru: [{ q: "Может ли бот попасть на звонок, где меня не будет?", a: "Да. Передайте Dicta ссылку на звонок, и бот подключится вместо вас. Потом вы читаете транскрипт и заметки." }],
    ar: [{ q: "هل يحضر البوت مكالمة لا أستطيع الانضمام إليها؟", a: "نعم. أعطِ Dicta رابط المكالمة وسينضم البوت بدلًا منك. وبعدها تقرأ النص والملاحظات." }],
  },
  "sales-calls": {
    en: [
      { q: "Can the whole sales team work in one workspace?", a: "Yes. Owners and admins invite reps by email. If a rep leaves, the meetings they recorded stay in the workspace." },
      { q: "Where do the next steps from a call end up?", a: "Dicta lists action items with owners, and you can export them to tools such as Trello." },
    ],
    uz: [
      { q: "Butun savdo jamoasi bitta ish maydonida ishlay oladimi?", a: "Ha. Ega va administratorlar menejerlarni email orqali taklif qiladi. Menejer ketsa, u yozgan uchrashuvlar ish maydonida qoladi." },
      { q: "Qoʻngʻiroqdagi keyingi qadamlar qayerga tushadi?", a: "Dicta masʼul biriktirilgan vazifalar roʻyxatini tuzadi, siz ularni Trello kabi vositalarga eksport qilishingiz mumkin." },
    ],
    ru: [
      { q: "Может ли весь отдел продаж работать в одном рабочем пространстве?", a: "Да. Владельцы и администраторы приглашают менеджеров по email. Если менеджер уходит, записанные им встречи остаются в пространстве." },
      { q: "Куда попадают следующие шаги после звонка?", a: "Dicta собирает задачи с ответственными, и их можно экспортировать в такие инструменты, как Trello." },
    ],
    ar: [
      { q: "هل يمكن لفريق المبيعات كله العمل في مساحة عمل واحدة؟", a: "نعم. يدعو المالكون والمسؤولون المندوبين بالبريد الإلكتروني. وإذا غادر مندوب تبقى الاجتماعات التي سجّلها في مساحة العمل." },
      { q: "أين تذهب الخطوات التالية بعد المكالمة؟", a: "يُعدّ Dicta قائمة مهام لكل منها مسؤول، ويمكنك تصديرها إلى أدوات مثل Trello." },
    ],
  },
  "hr-interviews": {
    en: [
      { q: "Who can open an interview recording?", a: "In the app: by default the host, the people who joined, anyone invited by email, and the workspace owner and admins. A shared meeting page also opens for other signed-in people who have its link, unless the host switches sharing off." },
      { q: "Can I look for an answer across many interviews?", a: "Yes. Search finds any word and jumps to that moment in the recording, and AI chat answers questions about past meetings." },
    ],
    uz: [
      { q: "Intervyu yozuvini kimlar ocha oladi?", a: "Ilovada odatda mezbon, qoʻshilgan odamlar, email orqali taklif qilinganlar hamda ish maydoni egasi va administratorlari. Ulashilgan uchrashuv sahifasini havolasi bor boshqa tizimga kirgan odamlar ham ocha oladi, mezbon ulashuvni oʻchirmasa." },
      { q: "Koʻp intervyu orasidan javobni qidirsa boʻladimi?", a: "Ha. Qidiruv istalgan soʻzni topib, yozuvning aynan shu joyiga oʻtadi, AI chat esa oʻtgan uchrashuvlar haqidagi savollarga javob beradi." },
    ],
    ru: [
      { q: "Кто может открыть запись интервью?", a: "В приложении по умолчанию организатор, присоединившиеся, приглашённые по email, а также владелец и администраторы пространства. Страница общей встречи открывается и для других вошедших пользователей, у которых есть ссылка, пока организатор не отключит общий доступ." },
      { q: "Можно ли искать ответ сразу по многим интервью?", a: "Да. Поиск находит любое слово и переходит к этому месту записи, а AI-чат отвечает на вопросы о прошлых встречах." },
    ],
    ar: [
      { q: "من يستطيع فتح تسجيل المقابلة؟", a: "في التطبيق افتراضيًا المضيف والمنضمون والمدعوون بالبريد الإلكتروني، إضافة إلى مالك مساحة العمل والمسؤولين. وتُفتح صفحة الاجتماع المشارَك أيضًا لغيرهم من المسجّلين الدخول ممن لديهم الرابط، ما لم يوقف المضيف المشاركة." },
      { q: "هل يمكنني البحث عن إجابة عبر مقابلات كثيرة؟", a: "نعم. يعثر البحث على أي كلمة وينتقل إلى تلك اللحظة في التسجيل، ويجيب الدردشة بالذكاء الاصطناعي عن الأسئلة حول الاجتماعات السابقة." },
    ],
  },
  education: {
    en: [{ q: "Which devices can I record on?", a: "Dicta has iOS and Android apps for recording on a phone, a web version, and a desktop app for macOS and Windows. Everything you record shows up under the same account on every device." }],
    uz: [{ q: "Qaysi qurilmalarda yozib olsa boʻladi?", a: "Dictaning telefonda yozib olish uchun iOS va Android ilovalari, veb-versiyasi hamda macOS va Windows uchun kompyuter ilovasi bor." }],
    ru: [{ q: "На каких устройствах можно записывать?", a: "У Dicta есть приложения для iOS и Android для записи на телефон, веб-версия и приложение для macOS и Windows." }],
    ar: [{ q: "على أي أجهزة يمكنني التسجيل؟", a: "لدى Dicta تطبيقات iOS وAndroid للتسجيل بالهاتف، ونسخة ويب، وتطبيق مكتبي لنظامي macOS وWindows." }],
  },
  government: {
    en: [
      { q: "Can a department keep its meetings in a shared workspace?", a: "Yes. A workspace has an owner, admins and members, and in the app a meeting is visible by default only to the people involved in it, plus the owner and admins." },
      { q: "Can the finished summary reach people outside the app?", a: "Dicta can send the finished summary to Telegram once you link your account." },
    ],
    uz: [
      { q: "Boʻlim uchrashuvlarini umumiy ish maydonida saqlay oladimi?", a: "Ha. Ish maydonida ega, administratorlar va aʼzolar boʻladi, ilovada uchrashuv odatda faqat unda qatnashganlarga, shuningdek ega va administratorlarga koʻrinadi." },
      { q: "Tayyor xulosa ilovadan tashqaridagi odamlarga yetib boradimi?", a: "Telegram hisobingizni ulasangiz, Dicta tayyor xulosani Telegramga yuboradi." },
    ],
    ru: [
      { q: "Может ли отдел вести встречи в общем рабочем пространстве?", a: "Да. В пространстве есть владелец, администраторы и участники, а в приложении встреча по умолчанию видна только её участникам, владельцу и администраторам." },
      { q: "Может ли готовое резюме дойти до людей вне приложения?", a: "После привязки аккаунта Telegram Dicta отправляет готовое резюме туда." },
    ],
    ar: [
      { q: "هل يمكن لإدارة أن تحتفظ باجتماعاتها في مساحة عمل مشتركة؟", a: "نعم. تضم مساحة العمل مالكًا ومسؤولين وأعضاء، ولا يظهر الاجتماع في التطبيق افتراضيًا إلا لمن شارك فيه إضافة إلى المالك والمسؤولين." },
      { q: "هل يصل الملخص الجاهز إلى أشخاص خارج التطبيق؟", a: "يستطيع Dicta إرسال الملخص الجاهز إلى Telegram بعد ربط حسابك." },
    ],
  },
};
