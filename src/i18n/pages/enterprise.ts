// Copy for /enterprise/. Every statement restates what the product does today
// (workspace roles, meeting visibility, the plan catalog on /pricing/) and
// nothing about SSO, on-premises setups, certifications or data location.
// Each entry has all four locales (uz, ru, en, ar).
import type { Locale } from "../locales";

export interface EnterpriseCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  benefitsTitle: string;
  benefits: { t: string; d: string }[];
  stepsTitle: string;
  steps: { t: string; d: string }[];
  usersTitle: string;
  usersBody: string;
  dataTitle: string;
  dataBody: string;
  dataLink: string;
  /** Shown on dicta.uz only. */
  itPark: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export const enterprisePage: Record<Locale, EnterpriseCopy> = {
  en: {
    metaTitle: "Dicta for enterprise: workspaces, roles and support",
    metaDescription:
      "Roll Dicta out across your organization: one workspace with owner, admin and member roles, no member cap on Business and Top plans, priority support.",
    h1: "Dicta for companies and government organizations",
    sub: "One workspace for every team: meetings, recordings, transcripts and AI summaries in Uzbek, Russian, English and Arabic, with roles you control.",
    ctaPrimary: "Contact sales",
    ctaSecondary: "How we protect data",
    benefitsTitle: "What an organization gets",
    benefits: [
      { t: "One workspace per organization", d: "Meetings, recordings and transcripts live in a workspace instead of personal accounts. When someone leaves, the meetings they recorded stay." },
      { t: "Roles you control", d: "Owner, admin and member roles. Owners and admins invite people by email and change roles, and only the owner can hand over or delete the workspace." },
      { t: "Visibility you control", d: "In the app a meeting is visible to its host, its participants and people invited by email. Owners and admins see every meeting in the workspace, and the host can open a meeting to everyone." },
      { t: "No cap on team size", d: "The Business and Top plans have no limit on team members. Meetings are free on every plan; you pay for minutes of recording and AI." },
      { t: "Priority support and invoicing", d: "Business and Top plans come with priority support. Invoicing and custom minutes are arranged with you by our sales team." },
      { t: "Four languages", d: "Transcripts and summaries in Uzbek, Russian, English and Arabic, including meetings where people switch between them." },
    ],
    stepsTitle: "How a rollout works",
    steps: [
      { t: "Tell us about your team", d: "In the contact form, give the team size, the kinds of meetings and the languages." },
      { t: "Try it on the free plan", d: "The free plan needs no card, so a few people can hold real meetings first." },
      { t: "Agree on a plan", d: "We suggest the products and the plan that match what you described, and the decision stays with you." },
      { t: "Invite your people", d: "Create the workspace, invite members by email and set their roles." },
    ],
    usersTitle: "Where organizations use Dicta",
    usersBody: "Teams start with the meetings that cost them the most time. These are the solutions organizations open first:",
    dataTitle: "Security and data",
    dataBody:
      "Meetings are visible to the people in them, link sharing can be switched off by the host, recordings are served through short-lived signed links, and every host can delete what they recorded. The security page lists what we can state today.",
    dataLink: "Read about security",
    itPark: "Dicta is provided by NORLAS IT SOLUTIONS LLC, a resident of IT Park of Uzbekistan.",
    faqTitle: "Questions from organizations",
    faq: [
      { q: "When should we choose Enterprise instead of signing up ourselves?", a: "One person can simply sign up. Write to us if several departments will use Dicta, if you need an invoice, or if your IT and legal people want answers first." },
      { q: "How many people can join a workspace?", a: "The Business and Top plans have no cap on team members. Free and Pro are for one person." },
      { q: "What can an admin do that a member cannot?", a: "An admin invites people by email, removes members and changes roles. A member records and reviews their own meetings. Only the owner can hand over or delete the workspace." },
      { q: "Can colleagues see each other's meetings?", a: "Not in the meeting list by default: a meeting is visible to its host, its participants and people invited by email, and owners and admins see all of them. The page of a shared meeting also opens for any signed-in person who has its link, until the host switches sharing off." },
      { q: "Do you issue invoices?", a: "Invoicing for organizations is arranged by our sales team. Write through the contact form and we will confirm the details." },
      { q: "Where can we read how data is handled?", a: "On the security page, in the Privacy Policy and on the page that explains how to delete an account. Your IT or legal team can also ask us directly." },
    ],
    ctaTitle: "Planning a rollout?",
    ctaBody: "Share the size of your team and the products you want, and a person from our team will get back to you.",
  },
  uz: {
    metaTitle: "Dicta yirik tashkilotlar uchun: ish maydoni va yordam",
    metaDescription:
      "Dictani tashkilot boʻylab joriy qiling: ega, administrator va aʼzo rollari bilan bitta ish maydoni, Business va Top tariflarida aʼzolar soni cheklanmagan.",
    h1: "Dicta kompaniyalar va davlat tashkilotlari uchun",
    sub: "Har bir jamoa uchun bitta ish maydoni: oʻzbek, rus, ingliz va arab tillarida uchrashuvlar, yozuvlar, transkriptlar va AI xulosalar, rollar esa sizning nazoratingizda.",
    ctaPrimary: "Savdo boʻlimiga yozish",
    ctaSecondary: "Maʼlumotlar qanday himoyalanadi",
    benefitsTitle: "Tashkilot nimaga ega boʻladi",
    benefits: [
      { t: "Tashkilot uchun bitta ish maydoni", d: "Uchrashuvlar, yozuvlar va transkriptlar shaxsiy hisoblarda emas, ish maydonida saqlanadi. Xodim ketsa, u yozgan uchrashuvlar qoladi." },
      { t: "Siz boshqaradigan rollar", d: "Ega, administrator va aʼzo rollari. Ega va administratorlar odamlarni email orqali taklif qiladi va rollarni oʻzgartiradi, ish maydonini esa faqat ega topshira yoki oʻchira oladi." },
      { t: "Koʻrinishni siz boshqarasiz", d: "Ilovada uchrashuvni mezbon, qatnashchilar va email orqali taklif qilinganlar koʻradi. Ega va administratorlar ish maydonidagi barcha uchrashuvlarni koʻra oladi, mezbon esa uchrashuvni hammaga ochishi mumkin." },
      { t: "Jamoa hajmi cheklanmagan", d: "Business va Top tariflarida jamoa aʼzolari soni cheklanmagan. Uchrashuvlar har bir tarifda bepul, siz yozuv va AI daqiqalari uchun toʻlaysiz." },
      { t: "Ustuvor yordam va hisob-faktura", d: "Business va Top tariflarida ustuvor yordam bor. Hisob-faktura va individual daqiqalar boʻyicha savdo jamoamiz siz bilan kelishadi." },
      { t: "Toʻrt til", d: "Oʻzbek, rus, ingliz va arab tillarida transkript va xulosa, ishtirokchilar tilni almashtirgan uchrashuvlarda ham." },
    ],
    stepsTitle: "Joriy qilish qanday oʻtadi",
    steps: [
      { t: "Jamoangiz haqida yozing", d: "Aloqa shaklida jamoa hajmi, uchrashuv turlari va tillarni koʻrsating." },
      { t: "Bepul tarifda sinab koʻring", d: "Bepul tarifga karta kerak emas, shuning uchun bir necha kishi avval haqiqiy uchrashuvlar oʻtkazib koʻradi." },
      { t: "Tarifni kelishing", d: "Tasvirlaganingizga mos mahsulot va tarifni taklif qilamiz, qaror esa sizniki." },
      { t: "Odamlarni taklif qiling", d: "Ish maydonini yarating, aʼzolarni email orqali taklif qiling va rollarini belgilang." },
    ],
    usersTitle: "Tashkilotlar Dictadan qayerda foydalanadi",
    usersBody: "Jamoalar odatda eng koʻp vaqt oladigan uchrashuvlardan boshlaydi. Tashkilotlar birinchi ochadigan yechimlar:",
    dataTitle: "Xavfsizlik va maʼlumotlar",
    dataBody:
      "Uchrashuvlarni faqat ularda ishtirok etganlar koʻradi, havola orqali ulashishni mezbon oʻchira oladi, yozuvlar qisqa muddatli imzolangan havolalar orqali beriladi, har bir mezbon oʻzi yozgan narsani oʻchira oladi. Xavfsizlik sahifasida bugun tasdiqlay oladigan narsalarimiz sanalgan.",
    dataLink: "Xavfsizlik haqida oʻqish",
    itPark: "Dictani «NORLAS IT SOLUTIONS» MChJ taqdim etadi, u Oʻzbekiston IT Park rezidenti.",
    faqTitle: "Tashkilotlardan keladigan savollar",
    faq: [
      { q: "Oʻzimiz roʻyxatdan oʻtish oʻrniga qachon Enterprise yoʻlini tanlash kerak?", a: "Bir kishi oʻzi roʻyxatdan oʻta oladi. Bir nechta boʻlim foydalansa, hisob-faktura kerak boʻlsa yoki IT va yuridik xodimlaringiz avval javob olishi kerak boʻlsa, bizga yozing." },
      { q: "Ish maydoniga necha kishi qoʻshila oladi?", a: "Business va Top tariflarida aʼzolar soni cheklanmagan. Free va Pro bir kishi uchun." },
      { q: "Administrator aʼzodan nimasi bilan farq qiladi?", a: "Administrator odamlarni email orqali taklif qiladi, aʼzolarni chiqaradi va rollarni oʻzgartiradi. Aʼzo oʻz uchrashuvlarini yozadi va koʻradi. Ish maydonini faqat ega topshira yoki oʻchira oladi." },
      { q: "Hamkasblar bir-birining uchrashuvlarini koʻra oladimi?", a: "Uchrashuvlar roʻyxatida odatda yoʻq: uchrashuvni mezbon, qatnashchilar va email orqali taklif qilinganlar koʻradi, ega va administratorlar esa hammasini koʻra oladi. Ulashilgan uchrashuv sahifasini havolasi bor har qanday tizimga kirgan odam ham ocha oladi, mezbon ulashuvni oʻchirmaguncha." },
      { q: "Hisob-faktura berasizlarmi?", a: "Tashkilotlar uchun hisob-faktura savdo jamoamiz bilan kelishiladi. Aloqa shakli orqali yozing, tafsilotlarni tasdiqlaymiz." },
      { q: "Maʼlumotlar qanday ishlanishi haqida qayerdan oʻqish mumkin?", a: "Xavfsizlik sahifasida, Maxfiylik siyosatida va hisobni oʻchirish tartibi yozilgan sahifada. IT yoki yuridik xodimlaringiz bizdan toʻgʻridan-toʻgʻri ham soʻray oladi." },
    ],
    ctaTitle: "Joriy qilishni rejalashtiryapsizmi?",
    ctaBody: "Jamoangiz hajmi va kerakli mahsulotlarni yozing, jamoamizdan bir kishi siz bilan bogʻlanadi.",
  },
  ru: {
    metaTitle: "Dicta для организаций: пространства, роли, поддержка",
    metaDescription:
      "Внедрите Dicta в организации: одно рабочее пространство с ролями владельца, администратора и участника, без лимита участников на тарифах Business и Top.",
    h1: "Dicta для компаний и государственных организаций",
    sub: "Одно рабочее пространство для каждой команды: встречи, записи, транскрипты и AI-резюме на узбекском, русском, английском и арабском, а роли настраиваете вы.",
    ctaPrimary: "Связаться с отделом продаж",
    ctaSecondary: "Как мы защищаем данные",
    benefitsTitle: "Что получает организация",
    benefits: [
      { t: "Одно пространство на организацию", d: "Встречи, записи и транскрипты хранятся в рабочем пространстве, а не в личных аккаунтах. Когда сотрудник уходит, записанные им встречи остаются." },
      { t: "Роли под вашим контролем", d: "Роли владельца, администратора и участника. Владельцы и администраторы приглашают людей по email и меняют роли, а передать или удалить пространство может только владелец." },
      { t: "Видимость под вашим контролем", d: "В приложении встречу видят организатор, участники и приглашённые по email. Владельцы и администраторы видят все встречи пространства, а организатор может открыть встречу всем." },
      { t: "Без лимита на размер команды", d: "На тарифах Business и Top число участников не ограничено. Встречи бесплатны на любом тарифе, вы платите за минуты записи и AI." },
      { t: "Приоритетная поддержка и счета", d: "На тарифах Business и Top действует приоритетная поддержка. Счета и индивидуальные минуты наш отдел продаж согласует с вами." },
      { t: "Четыре языка", d: "Транскрипт и резюме на узбекском, русском, английском и арабском, в том числе на встречах, где участники меняют язык." },
    ],
    stepsTitle: "Как проходит внедрение",
    steps: [
      { t: "Напишите о вашей команде", d: "В форме обратной связи укажите размер команды, типы встреч и языки." },
      { t: "Попробуйте на бесплатном тарифе", d: "Бесплатный тариф не требует карты, поэтому несколько человек сначала проведут настоящие встречи." },
      { t: "Согласуйте тариф", d: "Мы предложим продукты и тариф под ваше описание, а решение остаётся за вами." },
      { t: "Пригласите людей", d: "Создайте рабочее пространство, пригласите участников по email и назначьте роли." },
    ],
    usersTitle: "Где организации используют Dicta",
    usersBody: "Команды начинают со встреч, которые забирают больше всего времени. Эти решения организации открывают первыми:",
    dataTitle: "Безопасность и данные",
    dataBody:
      "Встречи видны только тем, кто в них участвует, общий доступ по ссылке организатор может отключить, записи отдаются по короткоживущим подписанным ссылкам, а каждый организатор может удалить то, что записал. На странице о безопасности перечислено то, что мы можем подтвердить сегодня.",
    dataLink: "Читать о безопасности",
    itPark: "Dicta предоставляет ООО «NORLAS IT SOLUTIONS», резидент IT Park Республики Узбекистан.",
    faqTitle: "Вопросы от организаций",
    faq: [
      { q: "Когда выбирать Enterprise вместо самостоятельной регистрации?", a: "Одному человеку достаточно зарегистрироваться самому. Пишите нам, если Dicta будут использовать несколько отделов, нужен счёт или вашим ИТ-специалистам и юристам сначала нужны ответы." },
      { q: "Сколько человек может войти в рабочее пространство?", a: "На тарифах Business и Top число участников не ограничено. Free и Pro рассчитаны на одного человека." },
      { q: "Чем администратор отличается от участника?", a: "Администратор приглашает людей по email, удаляет участников и меняет роли. Участник записывает и просматривает свои встречи. Передать или удалить пространство может только владелец." },
      { q: "Видят ли коллеги встречи друг друга?", a: "В списке встреч по умолчанию нет: встречу видят организатор, участники и приглашённые по email, а владельцы и администраторы видят все встречи. Страница общей встречи также открывается для любого вошедшего пользователя со ссылкой, пока организатор не отключит общий доступ." },
      { q: "Вы выставляете счета?", a: "Счета для организаций согласует наш отдел продаж. Напишите через форму, и мы подтвердим детали." },
      { q: "Где прочитать, как обрабатываются данные?", a: "На странице о безопасности, в политике конфиденциальности и на странице об удалении аккаунта. Ваши ИТ-специалисты и юристы также могут спросить нас напрямую." },
    ],
    ctaTitle: "Планируете внедрение?",
    ctaBody: "Напишите, сколько человек в команде и какие продукты нужны, и с вами свяжется сотрудник нашей команды.",
  },
  ar: {
    metaTitle: "Dicta للمؤسسات: مساحات العمل والأدوار والدعم",
    metaDescription:
      "اعتمد Dicta في مؤسستك: مساحة عمل واحدة بأدوار المالك والمسؤول والعضو، وبلا حد لعدد الأعضاء في خطتي Business وTop مع دعم ذي أولوية.",
    h1: "Dicta للشركات والجهات الحكومية",
    sub: "مساحة عمل واحدة لكل فريق: اجتماعات وتسجيلات ونصوص وملخصات بالذكاء الاصطناعي بالأوزبكية والروسية والإنجليزية والعربية، والأدوار بيدك.",
    ctaPrimary: "تواصل مع المبيعات",
    ctaSecondary: "كيف نحمي البيانات",
    benefitsTitle: "ما تحصل عليه المؤسسة",
    benefits: [
      { t: "مساحة عمل واحدة للمؤسسة", d: "تُحفظ الاجتماعات والتسجيلات والنصوص في مساحة العمل لا في الحسابات الشخصية. وعندما يغادر موظف تبقى الاجتماعات التي سجّلها." },
      { t: "أدوار تتحكم بها", d: "أدوار المالك والمسؤول والعضو. يدعو المالكون والمسؤولون الأشخاص بالبريد الإلكتروني ويغيّرون الأدوار، أما نقل مساحة العمل أو حذفها فللمالك وحده." },
      { t: "رؤية تتحكم بها", d: "يرى الاجتماع في التطبيق المضيف والمشاركون والمدعوون بالبريد الإلكتروني. ويرى المالكون والمسؤولون كل اجتماعات مساحة العمل، وللمضيف أن يفتح الاجتماع للجميع." },
      { t: "بلا حد لحجم الفريق", d: "لا يوجد سقف لعدد الأعضاء في خطتي Business وTop. الاجتماعات مجانية في كل خطة، وتدفع مقابل دقائق التسجيل والذكاء الاصطناعي." },
      { t: "دعم ذو أولوية وفواتير", d: "تتضمن خطتا Business وTop دعمًا ذا أولوية. أما الفواتير والدقائق المخصصة فيتفق عليها فريق المبيعات معك." },
      { t: "أربع لغات", d: "نصوص وملخصات بالأوزبكية والروسية والإنجليزية والعربية، حتى في الاجتماعات التي ينتقل فيها المشاركون بين اللغات." },
    ],
    stepsTitle: "كيف يتم الإطلاق",
    steps: [
      { t: "اكتب لنا عن فريقك", d: "في نموذج التواصل اذكر حجم الفريق وأنواع الاجتماعات واللغات." },
      { t: "جرّب الخطة المجانية", d: "الخطة المجانية لا تحتاج بطاقة، فيعقد بضعة أشخاص اجتماعات حقيقية أولًا." },
      { t: "اتفق على خطة", d: "نقترح المنتجات والخطة المناسبة لما وصفته، والقرار لك." },
      { t: "ادعُ فريقك", d: "أنشئ مساحة العمل وادعُ الأعضاء بالبريد الإلكتروني وحدّد أدوارهم." },
    ],
    usersTitle: "أين تستخدم المؤسسات Dicta",
    usersBody: "تبدأ الفرق بالاجتماعات الأكثر استهلاكًا للوقت. هذه الحلول هي أول ما تفتحه المؤسسات:",
    dataTitle: "الأمان والبيانات",
    dataBody:
      "الاجتماعات ظاهرة لمن شارك فيها، ويستطيع المضيف إيقاف مشاركة الرابط، وتُقدَّم التسجيلات عبر روابط موقّعة قصيرة العمر، ويستطيع كل مضيف حذف ما سجّله. تسرد صفحة الأمان ما نستطيع تأكيده اليوم.",
    dataLink: "اقرأ عن الأمان",
    itPark: "تقدّم Dicta شركة «NORLAS IT SOLUTIONS» ذات المسؤولية المحدودة، المقيمة في IT Park بأوزبكستان.",
    faqTitle: "أسئلة من المؤسسات",
    faq: [
      { q: "متى أختار حل المؤسسات بدلًا من التسجيل بنفسي؟", a: "يكفي لشخص واحد أن يسجّل بنفسه. اكتب لنا إذا كان عدة أقسام سيستخدمون Dicta، أو تحتاج فاتورة، أو يحتاج فريق تقنية المعلومات والشؤون القانونية إلى إجابات أولًا." },
      { q: "كم شخصًا يمكنه الانضمام إلى مساحة العمل؟", a: "لا يوجد سقف لعدد الأعضاء في خطتي Business وTop. أما Free وPro فلشخص واحد." },
      { q: "بماذا يختلف المسؤول عن العضو؟", a: "يدعو المسؤول الأشخاص بالبريد الإلكتروني ويزيل الأعضاء ويغيّر الأدوار. ويسجّل العضو اجتماعاته ويراجعها. أما نقل مساحة العمل أو حذفها فللمالك وحده." },
      { q: "هل يرى الزملاء اجتماعات بعضهم؟", a: "ليس في قائمة الاجتماعات افتراضيًا: يرى الاجتماع المضيف والمشاركون والمدعوون بالبريد الإلكتروني، ويرى المالكون والمسؤولون الجميع. وتُفتح صفحة الاجتماع المشارَك أيضًا لأي مسجّل دخول يملك رابطها، ما لم يوقف المضيف المشاركة." },
      { q: "هل تصدرون فواتير؟", a: "يتفق فريق المبيعات لدينا على الفواتير مع المؤسسات. اكتب عبر النموذج وسنؤكد التفاصيل." },
      { q: "أين أقرأ كيف تُعالَج البيانات؟", a: "في صفحة الأمان وسياسة الخصوصية وصفحة حذف الحساب. ويمكن لفريق تقنية المعلومات أو الشؤون القانونية لديك أن يسألنا مباشرة." },
    ],
    ctaTitle: "هل تخطط للإطلاق؟",
    ctaBody: "اكتب لنا حجم فريقك والمنتجات التي تريدها، وسيتواصل معك أحد أفراد فريقنا.",
  },
};
