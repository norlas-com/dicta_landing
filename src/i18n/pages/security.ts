// Copy for /security/. Only statements that the backend and web app prove
// today (see the task report for the file references) or that the Privacy
// Policy already says. Nothing about SSO, on-premises setups, certifications,
// encryption at rest, retention periods or where data is stored.
// Each entry has all four locales (uz, ru, en, ar).
import type { Locale } from "../locales";

export interface SecurityCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  benefitsTitle: string;
  benefits: { t: string; d: string }[];
  rolesTitle: string;
  rolesIntro: string;
  rolesCaption: string;
  rolesCols: { action: string; owner: string; admin: string; member: string };
  yes: string;
  no: string;
  /** Row labels, in the order of ROLE_ROWS in SecurityPage.astro. */
  roleRows: string[];
  deleteTitle: string;
  deleteSteps: { t: string; d: string }[];
  leavesTitle: string;
  leaves: string[];
  leavesLink: string;
  /** Shown on dicta.uz only. */
  itPark: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export const securityPage: Record<Locale, SecurityCopy> = {
  en: {
    metaTitle: "Security: how Dicta protects your data",
    metaDescription:
      "How Dicta protects meetings and data: HTTPS, private recordings behind signed links, workspace roles, sharing you control and deletion you do yourself.",
    h1: "How Dicta protects your meetings and data",
    sub: "What we can state today, in plain words: encrypted traffic, private recordings, access you control and deletion you can do yourself.",
    ctaPrimary: "Ask us a security question",
    ctaSecondary: "Read the Privacy Policy",
    benefitsTitle: "What protects your data",
    benefits: [
      { t: "Encrypted in transit", d: "The Dicta web app and its API are served over HTTPS, and the API tells browsers to keep using it." },
      { t: "Recordings behind signed links", d: "Recordings sit in a private object store and open only through short-lived signed links, so there is no public file address to guess." },
      { t: "Private meeting lists", d: "In the app a meeting is visible to its host, its participants and people invited by email, plus the owner and admins of the workspace. The host can open it to the whole workspace." },
      { t: "Sign-in under your control", d: "You can see the devices signed in to your account and sign any of them out." },
      { t: "Sharing you can switch off", d: "Sharing is on by default: a signed-in person who has the link to a meeting page can open it and play the recording. The host can switch sharing off and sees who has viewed it." },
      { t: "Deletion you do yourself", d: "Hosts and workspace owners delete a meeting, and its recordings and transcript are removed with it. You can delete your own account from the app, once any workspace you own has no other members." },
    ],
    rolesTitle: "Who can do what in a workspace",
    rolesIntro: "Every workspace has one owner and any number of admins and members. This is how the roles work today.",
    rolesCaption: "Workspace roles compared: owner, admin and member",
    rolesCols: { action: "Action", owner: "Owner", admin: "Admin", member: "Member" },
    yes: "Yes",
    no: "No",
    roleRows: [
      "Record their own meetings and open them",
      "See every meeting in the workspace, private ones included",
      "Invite people by email",
      "Remove members and change roles",
      "Delete any meeting in the workspace",
      "Delete meetings they host",
      "Hand over or delete the workspace",
    ],
    deleteTitle: "Deleting your data yourself",
    deleteSteps: [
      { t: "Open Data and privacy", d: "In the app settings, open Data and privacy and choose Delete account. If you own a workspace that still has other members, the app asks you to hand ownership to someone else or remove them first." },
      { t: "Confirm it is you", d: "Enter your password, or a one-time code we email you if you sign in with Google or Apple." },
      { t: "A 30-day grace period", d: "You are signed out everywhere and nothing is erased yet. Sign in again within 30 days and press Restore to cancel." },
      { t: "Permanent deletion", d: "After 30 days your meetings, recordings, transcripts, summaries, voice profiles and any workspace you own are deleted for good." },
    ],
    leavesTitle: "What leaves Dicta",
    leaves: [
      "To turn speech into text and write summaries, Dicta sends audio and transcripts to third-party AI processing providers. This happens only when you record, upload or transcribe a meeting.",
      "The Privacy Policy names every provider and what it receives. It states that we do not sell your data, show advertising or use your meetings to train AI models.",
    ],
    leavesLink: "Read the Privacy Policy",
    itPark: "The company behind Dicta is a resident of IT Park of Uzbekistan.",
    faqTitle: "Security questions",
    faq: [
      { q: "Is my data encrypted in transit?", a: "Yes. The web app and the API are served over HTTPS, and the API sends a header that tells browsers to keep using HTTPS." },
      { q: "Who can see my recordings?", a: "In the app: the host, the people who joined, anyone invited by email, and the workspace owner and admins. The shared meeting page is wider: while sharing is on, which is the default, any signed-in person with the link can play the recording, and downloading needs the host’s permission. The host can switch sharing off. Recordings load through short-lived signed links, and anyone holding a recap link the host sent can open the recap." },
      { q: "Can I delete a meeting and its recording?", a: "Yes. The host or the workspace owner can delete a meeting from the app. Its recordings and transcript are removed with it, and several meetings can be deleted at once." },
      { q: "What happens when I delete my account?", a: "Deletion is blocked while you own a workspace that still has other members: hand ownership over or remove them first. Then you are signed out everywhere and have 30 days to change your mind. After that the meetings you hosted with their recordings, transcripts and summaries, your voice profiles and the workspaces you own are deleted. In meetings hosted by others, your name, email and photo are replaced with a generic label." },
      { q: "Does Dicta use my meetings to train AI?", a: "The Privacy Policy states that we do not use your meetings to train AI models, and that the providers we work with may not train their own models on your data." },
      { q: "Who can I ask about data handling?", a: "Write through the contact form. Your IT or legal team can send questions before anyone signs up." },
    ],
    ctaTitle: "Questions from your IT or legal team?",
    ctaBody: "Send them through the contact form and a person from our team will reply.",
  },
  uz: {
    metaTitle: "Xavfsizlik: Dicta maʼlumotlaringizni qanday himoya qiladi",
    metaDescription:
      "Dicta uchrashuvlarni qanday himoya qiladi: HTTPS, imzolangan havolalar ortidagi yozuvlar, ish maydoni rollari va oʻzingiz bajaradigan oʻchirish.",
    h1: "Dicta uchrashuvlaringiz va maʼlumotlaringizni qanday himoya qiladi",
    sub: "Bugun ochiq ayta oladigan narsalarimiz: shifrlangan trafik, yopiq yozuvlar, siz boshqaradigan kirish va oʻzingiz bajaradigan oʻchirish.",
    ctaPrimary: "Xavfsizlik boʻyicha savol berish",
    ctaSecondary: "Maxfiylik siyosatini oʻqish",
    benefitsTitle: "Maʼlumotlaringizni nima himoya qiladi",
    benefits: [
      { t: "Uzatishda shifrlangan", d: "Dicta veb-ilovasi va uning API'si HTTPS orqali ishlaydi, API brauzerlarga ham shuni davom ettirishni buyuradi." },
      { t: "Imzolangan havolalar ortidagi yozuvlar", d: "Yozuvlar yopiq obyekt omborida turadi va faqat qisqa muddatli imzolangan havolalar orqali ochiladi, shuning uchun taxmin qilsa boʻladigan ochiq fayl manzili yoʻq." },
      { t: "Yopiq uchrashuvlar roʻyxati", d: "Ilovada uchrashuvni mezbon, qatnashchilar va email orqali taklif qilinganlar, shuningdek ish maydoni egasi va administratorlari koʻradi. Mezbon uni butun ish maydoniga ochishi mumkin." },
      { t: "Kirish sizning nazoratingizda", d: "Hisobingizga kirilgan qurilmalarni koʻrib, istalganidan chiqib ketishingiz mumkin." },
      { t: "Oʻchirib qoʻyish mumkin boʻlgan ulashuv", d: "Ulashuv odatda yoqilgan: uchrashuv sahifasi havolasi bor tizimga kirgan odam uni ochib, yozuvni oʻynata oladi. Mezbon ulashuvni oʻchirib qoʻyishi mumkin va uni kimlar koʻrganini koʻradi." },
      { t: "Oʻzingiz bajaradigan oʻchirish", d: "Mezbonlar va ish maydoni egalari uchrashuvni oʻchiradi, yozuvlar va transkript u bilan birga oʻchadi. Egasi boʻlgan ish maydonida boshqa aʼzo qolmagach, oʻz hisobingizni ilovadan oʻzingiz oʻchira olasiz." },
    ],
    rolesTitle: "Ish maydonida kim nima qila oladi",
    rolesIntro: "Har bir ish maydonida bitta ega, istalgancha administrator va aʼzo boʻladi. Rollar bugun shunday ishlaydi.",
    rolesCaption: "Ish maydoni rollari taqqosi: ega, administrator va aʼzo",
    rolesCols: { action: "Amal", owner: "Ega", admin: "Administrator", member: "Aʼzo" },
    yes: "Ha",
    no: "Yoʻq",
    roleRows: [
      "Oʻz uchrashuvlarini yozish va ochish",
      "Ish maydonidagi barcha uchrashuvlarni, yopiqlarini ham koʻrish",
      "Odamlarni email orqali taklif qilish",
      "Aʼzolarni chiqarish va rollarni oʻzgartirish",
      "Ish maydonidagi istalgan uchrashuvni oʻchirish",
      "Oʻzi mezbon boʻlgan uchrashuvlarni oʻchirish",
      "Ish maydonini topshirish yoki oʻchirish",
    ],
    deleteTitle: "Maʼlumotlaringizni oʻzingiz oʻchirasiz",
    deleteSteps: [
      { t: "«Maʼlumotlar va maxfiylik»ni oching", d: "Ilova sozlamalarida «Maʼlumotlar va maxfiylik» boʻlimini ochib, «Hisobni oʻchirish»ni tanlang. Aʼzolari bor ish maydoni egasi boʻlsangiz, ilova avval egalikni topshirishni yoki aʼzolarni chiqarishni soʻraydi." },
      { t: "Oʻzingiz ekanligingizni tasdiqlang", d: "Parolni kiriting yoki Google yoxud Apple orqali kirgan boʻlsangiz, emailga yuboriladigan bir martalik kodni kiriting." },
      { t: "30 kunlik kutish muddati", d: "Barcha qurilmalardan chiqarilasiz, lekin hozircha hech narsa oʻchmaydi. 30 kun ichida qayta kirib «Tiklash»ni bossangiz, oʻchirish bekor boʻladi." },
      { t: "Butunlay oʻchirish", d: "30 kundan keyin uchrashuvlaringiz, yozuvlar, transkriptlar, xulosalar, ovoz profillaringiz va oʻzingiz egasi boʻlgan ish maydonlari butunlay oʻchiriladi." },
    ],
    leavesTitle: "Dictadan tashqariga nima chiqadi",
    leaves: [
      "Nutqni matnga aylantirish va xulosa yozish uchun Dicta audio va transkriptlarni uchinchi tomon AI ishlov berish provayderlariga yuboradi. Bu faqat uchrashuvni yozib olganingizda, yuklaganingizda yoki transkripsiya qilganingizda sodir boʻladi.",
      "Maxfiylik siyosatida har bir provayder va u nima olishi sanalgan. Unda maʼlumotlaringizni sotmasligimiz, reklama koʻrsatmasligimiz va uchrashuvlaringiz asosida AI modellarni oʻqitmasligimiz aytilgan.",
    ],
    leavesLink: "Maxfiylik siyosatini oʻqish",
    itPark: "Dicta ortidagi kompaniya Oʻzbekiston IT Park rezidenti.",
    faqTitle: "Xavfsizlik boʻyicha savollar",
    faq: [
      { q: "Maʼlumotlar uzatishda shifrlanadimi?", a: "Ha. Veb-ilova va API HTTPS orqali ishlaydi, API esa brauzerlarga HTTPSdan foydalanishda davom etishni aytadigan sarlavha yuboradi." },
      { q: "Yozuvlarimni kimlar koʻra oladi?", a: "Ilovada: mezbon, qoʻshilgan odamlar, email orqali taklif qilinganlar hamda ish maydoni egasi va administratorlari. Ulashilgan uchrashuv sahifasi kengroq: ulashuv yoqilgan paytda, bu odatiy holat, havolasi bor har qanday tizimga kirgan odam yozuvni oʻynata oladi, yuklab olish uchun esa mezbon ruxsati kerak. Mezbon ulashuvni oʻchirishi mumkin. Yozuvlar qisqa muddatli imzolangan havolalar orqali yuklanadi, mezbon yuborgan xulosa havolasi bor har kim xulosani ocha oladi." },
      { q: "Uchrashuv va uning yozuvini oʻchirib tashlash mumkinmi?", a: "Ha. Mezbon yoki ish maydoni egasi uchrashuvni ilovadan oʻchira oladi. Yozuvlar va transkript u bilan birga oʻchadi, bir nechta uchrashuvni birdan oʻchirish ham mumkin." },
      { q: "Hisobni oʻchirsam nima boʻladi?", a: "Aʼzolari bor ish maydoni egasi boʻlsangiz, oʻchirish bloklanadi: avval egalikni topshiring yoki aʼzolarni chiqaring. Soʻng barcha qurilmalardan chiqarilasiz va fikringizni oʻzgartirish uchun 30 kuningiz bor. Shundan keyin siz mezbon boʻlgan uchrashuvlar yozuvlari, transkriptlari va xulosalari bilan, ovoz profillaringiz hamda egasi boʻlgan ish maydonlaringiz oʻchiriladi. Boshqalar mezbon boʻlgan uchrashuvlarda ismingiz, emailingiz va suratingiz neytral yorliq bilan almashtiriladi." },
      { q: "Dicta uchrashuvlarim asosida AI oʻqitadimi?", a: "Maxfiylik siyosatida uchrashuvlaringiz AI modellarni oʻqitish uchun ishlatilmasligi va hamkor provayderlar maʼlumotlaringiz asosida oʻz modellarini oʻqita olmasligi aytilgan." },
      { q: "Maʼlumotlar bilan ishlash haqida kimdan soʻrasam boʻladi?", a: "Aloqa shakli orqali yozing. IT yoki yuridik xodimlaringiz savollarni roʻyxatdan oʻtishdan oldin ham yuborishi mumkin." },
    ],
    ctaTitle: "IT yoki yuridik xodimlaringizda savol bormi?",
    ctaBody: "Savollarni aloqa shakli orqali yuboring, jamoamizdan bir kishi javob beradi.",
  },
  ru: {
    metaTitle: "Безопасность: как Dicta защищает ваши данные",
    metaDescription:
      "Как Dicta защищает встречи и данные: HTTPS, закрытые записи за подписанными ссылками, роли в рабочем пространстве и удаление, которое вы делаете сами.",
    h1: "Как Dicta защищает ваши встречи и данные",
    sub: "То, что мы можем сказать сегодня прямо: шифрованный трафик, закрытые записи, доступ под вашим контролем и удаление, которое вы выполняете сами.",
    ctaPrimary: "Задать вопрос по безопасности",
    ctaSecondary: "Читать политику конфиденциальности",
    benefitsTitle: "Что защищает ваши данные",
    benefits: [
      { t: "Шифрование при передаче", d: "Веб-приложение Dicta и его API работают по HTTPS, а API просит браузеры и дальше использовать только его." },
      { t: "Записи за подписанными ссылками", d: "Записи лежат в закрытом объектном хранилище и открываются только по короткоживущим подписанным ссылкам, поэтому публичного адреса файла, который можно угадать, нет." },
      { t: "Закрытый список встреч", d: "В приложении встречу видят организатор, участники и приглашённые по email, а также владелец и администраторы пространства. Организатор может открыть её всему пространству." },
      { t: "Вход под вашим контролем", d: "Вы видите устройства, на которых выполнен вход в ваш аккаунт, и можете завершить любой из этих сеансов." },
      { t: "Доступ, который можно закрыть", d: "Общий доступ по умолчанию включён: вошедший пользователь со ссылкой на страницу встречи может открыть её и воспроизвести запись. Организатор может отключить общий доступ и видит, кто просматривал встречу." },
      { t: "Удаление своими руками", d: "Организаторы и владельцы пространств удаляют встречу, и записи с транскриптом удаляются вместе с ней. Свой аккаунт можно удалить в приложении, когда в ваших рабочих пространствах не остаётся других участников." },
    ],
    rolesTitle: "Кто что может в рабочем пространстве",
    rolesIntro: "В каждом пространстве один владелец и любое число администраторов и участников. Так роли работают сегодня.",
    rolesCaption: "Сравнение ролей в рабочем пространстве: владелец, администратор и участник",
    rolesCols: { action: "Действие", owner: "Владелец", admin: "Администратор", member: "Участник" },
    yes: "Да",
    no: "Нет",
    roleRows: [
      "Записывать свои встречи и открывать их",
      "Видеть все встречи пространства, в том числе закрытые",
      "Приглашать людей по email",
      "Удалять участников и менять роли",
      "Удалять любую встречу пространства",
      "Удалять встречи, которые провёл сам",
      "Передавать или удалять пространство",
    ],
    deleteTitle: "Удаление данных своими руками",
    deleteSteps: [
      { t: "Откройте «Данные и конфиденциальность»", d: "В настройках приложения откройте раздел «Данные и конфиденциальность» и выберите «Удалить аккаунт». Если вы владеете пространством, где остались другие участники, приложение попросит сначала передать владение или удалить их." },
      { t: "Подтвердите, что это вы", d: "Введите пароль или, если вы входите через Google или Apple, одноразовый код из письма." },
      { t: "30 дней на раздумье", d: "Вы выходите из аккаунта на всех устройствах, но пока ничего не стирается. Войдите снова в течение 30 дней и нажмите «Восстановить», чтобы отменить удаление." },
      { t: "Окончательное удаление", d: "Через 30 дней встречи, записи, транскрипты, резюме, голосовые профили и рабочие пространства, которыми вы владеете, удаляются безвозвратно." },
    ],
    leavesTitle: "Что уходит за пределы Dicta",
    leaves: [
      "Чтобы превратить речь в текст и написать резюме, Dicta передаёт аудио и транскрипты сторонним AI-провайдерам обработки. Это происходит только когда вы записываете, загружаете или расшифровываете встречу.",
      "Политика конфиденциальности называет каждого провайдера и то, что он получает. В ней сказано, что мы не продаём ваши данные, не показываем рекламу и не обучаем AI-модели на ваших встречах.",
    ],
    leavesLink: "Читать политику конфиденциальности",
    itPark: "Компания, которая стоит за Dicta, является резидентом IT Park Республики Узбекистан.",
    faqTitle: "Вопросы о безопасности",
    faq: [
      { q: "Шифруются ли данные при передаче?", a: "Да. Веб-приложение и API работают по HTTPS, а API отправляет заголовок, по которому браузеры и дальше используют HTTPS." },
      { q: "Кто может видеть мои записи?", a: "В приложении: организатор, присоединившиеся, приглашённые по email, а также владелец и администраторы пространства. Страница общей встречи шире: пока общий доступ включён, а так по умолчанию, любой вошедший пользователь со ссылкой может воспроизвести запись, а для скачивания нужно разрешение организатора. Организатор может отключить общий доступ. Записи загружаются по короткоживущим подписанным ссылкам, а ссылку на резюме, которую отправил организатор, откроет любой, у кого она есть." },
      { q: "Можно ли удалить встречу вместе с записью?", a: "Да. Организатор или владелец пространства удаляет встречу в приложении. Записи и транскрипт удаляются вместе с ней, а несколько встреч можно удалить сразу." },
      { q: "Что происходит при удалении аккаунта?", a: "Удаление блокируется, пока вы владеете пространством, где остались другие участники: сначала передайте владение или удалите их. Затем вы выходите из аккаунта на всех устройствах, и у вас есть 30 дней, чтобы передумать. Затем удаляются проведённые вами встречи с записями, транскриптами и резюме, голосовые профили и ваши рабочие пространства. В чужих встречах ваше имя, email и фото заменяются нейтральной подписью." },
      { q: "Обучает ли Dicta AI на моих встречах?", a: "В политике конфиденциальности сказано, что мы не используем ваши встречи для обучения AI-моделей, а наши провайдеры не вправе обучать на ваших данных собственные модели." },
      { q: "К кому обратиться с вопросами об обработке данных?", a: "Напишите через форму обратной связи. Ваши ИТ-специалисты и юристы могут отправить вопросы ещё до регистрации." },
    ],
    ctaTitle: "Есть вопросы от ИТ или юристов?",
    ctaBody: "Отправьте их через форму обратной связи, и вам ответит сотрудник нашей команды.",
  },
  ar: {
    metaTitle: "الأمان: كيف يحمي Dicta بياناتك",
    metaDescription:
      "كيف يحمي Dicta الاجتماعات والبيانات: HTTPS وتسجيلات خاصة خلف روابط موقّعة وأدوار مساحة العمل وحذف تجريه بنفسك.",
    h1: "كيف يحمي Dicta اجتماعاتك وبياناتك",
    sub: "ما نستطيع قوله اليوم بوضوح: حركة مشفّرة وتسجيلات خاصة ووصول تتحكم به وحذف تقوم به بنفسك.",
    ctaPrimary: "اطرح سؤالًا عن الأمان",
    ctaSecondary: "اقرأ سياسة الخصوصية",
    benefitsTitle: "ما الذي يحمي بياناتك",
    benefits: [
      { t: "تشفير أثناء النقل", d: "يُقدَّم تطبيق الويب لـ Dicta وواجهته البرمجية عبر HTTPS، وتطلب الواجهة من المتصفحات مواصلة استخدامه." },
      { t: "تسجيلات خلف روابط موقّعة", d: "تُحفظ التسجيلات في مخزن كائنات خاص وتُفتح فقط عبر روابط موقّعة قصيرة العمر، فلا يوجد عنوان ملف عام يمكن تخمينه." },
      { t: "قائمة اجتماعات خاصة", d: "يرى الاجتماع في التطبيق المضيف والمشاركون والمدعوون بالبريد الإلكتروني، إضافة إلى مالك مساحة العمل والمسؤولين. وللمضيف أن يفتحه لمساحة العمل كلها." },
      { t: "تسجيل الدخول بيدك", d: "يمكنك رؤية الأجهزة المسجّلة الدخول إلى حسابك وإنهاء أي جلسة منها." },
      { t: "مشاركة يمكن إيقافها", d: "المشاركة مفعّلة افتراضيًا: يستطيع مسجّل الدخول الذي يملك رابط صفحة الاجتماع فتحها وتشغيل التسجيل. وللمضيف إيقاف المشاركة، ويرى من اطّلع على الاجتماع." },
      { t: "حذف تجريه بنفسك", d: "يحذف المضيفون ومالكو مساحات العمل الاجتماع وتُحذف معه التسجيلات والنص. ويمكنك حذف حسابك من التطبيق متى لم يبقَ أعضاء آخرون في مساحات العمل التي تملكها." },
    ],
    rolesTitle: "من يفعل ماذا في مساحة العمل",
    rolesIntro: "لكل مساحة عمل مالك واحد وأي عدد من المسؤولين والأعضاء. هكذا تعمل الأدوار اليوم.",
    rolesCaption: "مقارنة أدوار مساحة العمل: المالك والمسؤول والعضو",
    rolesCols: { action: "الإجراء", owner: "المالك", admin: "مسؤول", member: "عضو" },
    yes: "نعم",
    no: "لا",
    roleRows: [
      "تسجيل اجتماعاته وفتحها",
      "رؤية كل اجتماعات مساحة العمل، بما فيها الخاصة",
      "دعوة الأشخاص بالبريد الإلكتروني",
      "إزالة الأعضاء وتغيير الأدوار",
      "حذف أي اجتماع في مساحة العمل",
      "حذف الاجتماعات التي يستضيفها",
      "نقل مساحة العمل أو حذفها",
    ],
    deleteTitle: "حذف بياناتك بنفسك",
    deleteSteps: [
      { t: "افتح «البيانات والخصوصية»", d: "في إعدادات التطبيق افتح «البيانات والخصوصية» واختر «حذف الحساب». وإذا كنت تملك مساحة عمل فيها أعضاء آخرون فسيطلب التطبيق نقل الملكية أو إزالتهم أولًا." },
      { t: "أكّد أنك أنت", d: "أدخل كلمة المرور، أو رمزًا لمرة واحدة يصلك بالبريد إن كنت تسجّل الدخول عبر Google أو Apple." },
      { t: "مهلة 30 يومًا", d: "يُنهى تسجيل دخولك على كل الأجهزة ولا يُمحى شيء بعد. سجّل الدخول خلال 30 يومًا واضغط «استعادة» لإلغاء الحذف." },
      { t: "الحذف النهائي", d: "بعد 30 يومًا تُحذف اجتماعاتك وتسجيلاتك ونصوصك وملخصاتك وبصمات صوتك ومساحات العمل التي تملكها حذفًا نهائيًا." },
    ],
    leavesTitle: "ما الذي يغادر Dicta",
    leaves: [
      "لتحويل الكلام إلى نص وكتابة الملخصات، يرسل Dicta الصوت والنصوص إلى جهات خارجية لمعالجة الذكاء الاصطناعي. ويحدث هذا فقط عندما تسجّل اجتماعًا أو ترفعه أو تحوّله إلى نص.",
      "تسمّي سياسة الخصوصية كل جهة وما تتلقاه. وتنص على أننا لا نبيع بياناتك ولا نعرض إعلانات ولا ندرّب نماذج الذكاء الاصطناعي على اجتماعاتك.",
    ],
    leavesLink: "اقرأ سياسة الخصوصية",
    itPark: "الشركة التي تقف وراء Dicta مقيمة في IT Park بأوزبكستان.",
    faqTitle: "أسئلة عن الأمان",
    faq: [
      { q: "هل البيانات مشفّرة أثناء النقل؟", a: "نعم. يُقدَّم تطبيق الويب والواجهة البرمجية عبر HTTPS، وترسل الواجهة ترويسة تجعل المتصفحات تواصل استخدام HTTPS." },
      { q: "من يستطيع رؤية تسجيلاتي؟", a: "في التطبيق: المضيف والمنضمون والمدعوون بالبريد الإلكتروني، إضافة إلى مالك مساحة العمل والمسؤولين. وصفحة الاجتماع المشارَك أوسع: ما دامت المشاركة مفعّلة، وهذا الوضع الافتراضي، يستطيع أي مسجّل دخول يملك الرابط تشغيل التسجيل، أما التنزيل فيحتاج إذن المضيف. وللمضيف إيقاف المشاركة. وتُحمَّل التسجيلات عبر روابط موقّعة قصيرة العمر، ويستطيع كل من يملك رابط الملخص الذي أرسله المضيف فتحه." },
      { q: "هل يمكنني حذف اجتماع مع تسجيله؟", a: "نعم. يحذف المضيف أو مالك مساحة العمل الاجتماع من التطبيق، وتُحذف معه التسجيلات والنص، ويمكن حذف عدة اجتماعات دفعة واحدة." },
      { q: "ماذا يحدث عند حذف حسابي؟", a: "يُمنع الحذف ما دمت تملك مساحة عمل فيها أعضاء آخرون: انقل الملكية أو أزلهم أولًا. بعدها يُنهى تسجيل دخولك على كل الأجهزة ولديك 30 يومًا لتغيّر رأيك. بعدها تُحذف الاجتماعات التي استضفتها مع تسجيلاتها ونصوصها وملخصاتها، وبصمات صوتك، ومساحات العمل التي تملكها. وفي اجتماعات يستضيفها غيرك يُستبدل اسمك وبريدك وصورتك بتسمية محايدة." },
      { q: "هل يدرّب Dicta الذكاء الاصطناعي على اجتماعاتي؟", a: "تنص سياسة الخصوصية على أننا لا نستخدم اجتماعاتك لتدريب نماذج الذكاء الاصطناعي، وأن الجهات التي نتعامل معها لا يحق لها تدريب نماذجها الخاصة على بياناتك." },
      { q: "إلى من أوجّه أسئلتي عن معالجة البيانات؟", a: "اكتب عبر نموذج التواصل. ويمكن لفريق تقنية المعلومات أو الشؤون القانونية لديك إرسال أسئلته قبل أن يسجّل أي شخص." },
    ],
    ctaTitle: "هل لدى فريق التقنية أو الشؤون القانونية أسئلة؟",
    ctaBody: "أرسلها عبر نموذج التواصل وسيرد عليك أحد أفراد فريقنا.",
  },
};
