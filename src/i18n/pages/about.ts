// Copy for /about/. Company facts come only from copy already on the site:
// Norlas as the developer (footer), the seller's name and IT Park residency
// (public offer, shown on dicta.uz only) and the principles of the Privacy
// Policy. No history, team size or numbers.
// Each entry has all four locales (uz, ru, en, ar).
import type { Locale } from "../locales";

export interface AboutCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  whatTitle: string;
  what: string[];
  principlesTitle: string;
  principles: { t: string; d: string }[];
  whoTitle: string;
  who: string;
  /** Replaces `who` on dicta.uz, where the Uzbek legal entity is named. */
  whoUz: string;
  productsTitle: string;
  contactTitle: string;
  contactBody: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export const aboutPage: Record<Locale, AboutCopy> = {
  en: {
    metaTitle: "About Dicta: who makes it and what it does",
    metaDescription:
      "Dicta is a meeting platform built in Uzbekistan: rooms, recording, transcripts in four languages and AI summaries. See who makes it and how to reach us.",
    h1: "About Dicta",
    sub: "Dicta is a meeting platform built in Uzbekistan: rooms, webinars, recording, transcripts in four languages and AI summaries in one product.",
    whatTitle: "What Dicta does",
    what: [
      "Dicta runs meetings in the browser and in apps. Guests join by link with no account, and a webinar can host up to 500 participants.",
      "It also captures conversations that happen elsewhere: a bot joins Zoom, Google Meet and Microsoft Teams calls, a phone records in-person meetings, and you can upload an audio or video file.",
      "Everything ends in the same place: a transcript with the speakers told apart, a short summary, decisions, tasks with owners and answers about past meetings. Dicta works in Uzbek, Russian, English and Arabic, including when people switch between them.",
      "Meetings are free on every plan, and the apps cover the web, iPhone, iPad, Android, macOS and Windows. A team keeps its meetings in a shared workspace with roles for owners, admins and members.",
    ],
    principlesTitle: "How we treat your data",
    principles: [
      { t: "We do not sell your data", d: "Your meetings and account details are not sold to anyone." },
      { t: "No advertising", d: "Dicta shows no ads and does not use your data for advertising." },
      { t: "No AI training on your meetings", d: "Your meetings are not used to train AI models." },
      { t: "Deletion is yours", d: "You can delete meetings and recordings yourself, and your whole account from the app once any workspace you own has no other members." },
    ],
    whoTitle: "Who is behind Dicta",
    who: "Dicta is developed by Norlas. New releases and improvements are listed on the What’s new page.",
    whoUz:
      "Dicta is run by NORLAS IT SOLUTIONS LLC, a resident of the Technological Park of Software Products and Information Technologies (IT Park) of Uzbekistan. Releases and improvements are listed on the What’s new page.",
    productsTitle: "The products",
    contactTitle: "Contact",
    contactBody: "Write to the address below, or use the sales form if you plan to use Dicta across an organization.",
    faqTitle: "About the company and the product",
    faq: [
      { q: "Who makes Dicta?", a: "Dicta is developed by Norlas. A link to the Norlas website sits at the bottom of every page." },
      { q: "Which languages does Dicta support?", a: "Transcripts and summaries work in Uzbek, Russian, English and Arabic. The website itself is available in Uzbek, Russian and English on dicta.uz, and in English, Arabic and Russian on dicta.live." },
      { q: "Is Dicta free?", a: "Meetings are free and unlimited on every plan. Plans differ in the monthly minutes of recording, transcription and AI, and in storage and history." },
      { q: "Where can I use Dicta?", a: "In the browser, on iPhone, iPad and Android, and on macOS and Windows. Apple Watch starts and stops a recording." },
      { q: "How do I contact the team?", a: "Write to the address on this page. If you plan a rollout for a team or an event, use the sales form." },
      { q: "Do I need to install anything to join a meeting?", a: "No. Guests join a Dicta meeting from a link in the browser, with no account and no installation. Apps are for people who host or record regularly." },
    ],
    ctaTitle: "Try Dicta on a real meeting",
    ctaBody: "The free plan needs no card.",
  },
  uz: {
    metaTitle: "Dicta haqida: kim yaratgan va nima qiladi",
    metaDescription:
      "Dicta Oʻzbekistonda yaratilgan uchrashuvlar platformasi: xonalar, yozib olish, toʻrt tilda transkript va AI xulosa. Uni kim yaratgani va biz bilan aloqa.",
    h1: "Dicta haqida",
    sub: "Dicta Oʻzbekistonda yaratilgan uchrashuvlar platformasi: xonalar, vebinarlar, yozib olish, toʻrt tilda transkript va AI xulosa bitta mahsulotda.",
    whatTitle: "Dicta nima qiladi",
    what: [
      "Dicta uchrashuvlarni brauzer va ilovalarda oʻtkazadi. Mehmonlar hisobsiz havola orqali kiradi, vebinarga 500 nafargacha ishtirokchi sigʻadi.",
      "U boshqa joyda boʻlgan suhbatlarni ham yozib oladi: bot Zoom, Google Meet va Microsoft Teams qoʻngʻiroqlariga qoʻshiladi, telefon yuzma-yuz uchrashuvlarni yozadi, audio yoki video faylni yuklash ham mumkin.",
      "Hammasi bir joyda tugaydi: soʻzlovchilari ajratilgan transkript, qisqa xulosa, qarorlar, masʼul biriktirilgan vazifalar va oʻtgan uchrashuvlar haqidagi savollarga javoblar. Dicta oʻzbek, rus, ingliz va arab tillarida ishlaydi, odamlar tilni almashtirganda ham. Shu tufayli bir tilli emas, aralash tilda oʻtadigan haqiqiy uchrashuvlar ham oʻqiladigan matn boʻladi.",
      "Uchrashuvlar har bir tarifda bepul, ilovalar esa veb, iPhone, iPad, Android, macOS va Windowsni qamrab oladi. Jamoa uchrashuvlarini umumiy ish maydonida saqlaydi, unda ega, administrator va aʼzo rollari bor.",
    ],
    principlesTitle: "Maʼlumotlaringizga munosabatimiz",
    principles: [
      { t: "Maʼlumotlaringizni sotmaymiz", d: "Uchrashuvlaringiz va hisob maʼlumotlaringiz hech kimga sotilmaydi." },
      { t: "Reklama yoʻq", d: "Dicta reklama koʻrsatmaydi va maʼlumotlaringizni reklama uchun ishlatmaydi." },
      { t: "Uchrashuvlaringizda AI oʻqitilmaydi", d: "Uchrashuvlaringiz AI modellarni oʻqitish uchun ishlatilmaydi." },
      { t: "Oʻchirish sizda", d: "Uchrashuv va yozuvlarni oʻzingiz oʻchirasiz, butun hisobni esa egasi boʻlgan ish maydonlarida boshqa aʼzo qolmagach ilovadan oʻchira olasiz." },
    ],
    whoTitle: "Dicta ortida kim turadi",
    who: "Dictani Norlas ishlab chiqadi. Yangi relizlar va yaxshilanishlar «Yangiliklar» sahifasida keltirilgan.",
    whoUz:
      "Dictani «NORLAS IT SOLUTIONS» MChJ yuritadi, u Oʻzbekiston Dasturiy mahsulotlar va axborot texnologiyalari texnoparki (IT Park) rezidenti. Relizlar va yaxshilanishlar «Yangiliklar» sahifasida keltirilgan.",
    productsTitle: "Mahsulotlar",
    contactTitle: "Aloqa",
    contactBody: "Quyidagi manzilga yozing yoki Dictani butun tashkilotda qoʻllashni rejalashtirsangiz, savdo boʻlimi shaklidan foydalaning.",
    faqTitle: "Kompaniya va mahsulot haqida",
    faq: [
      { q: "Dictani kim yaratadi?", a: "Dictani Norlas ishlab chiqadi. Norlas saytiga havola har bir sahifaning pastki qismida." },
      { q: "Dicta qaysi tillarni qoʻllab-quvvatlaydi?", a: "Transkript va xulosa oʻzbek, rus, ingliz va arab tillarida ishlaydi. Saytning oʻzi dicta.uz'da oʻzbek, rus va ingliz, dicta.live'da ingliz, arab va rus tillarida mavjud." },
      { q: "Dicta bepulmi?", a: "Uchrashuvlar har bir tarifda bepul va cheksiz. Tariflar oylik yozuv, transkripsiya va AI daqiqalari, shuningdek xotira va tarix hajmi bilan farq qiladi." },
      { q: "Dictadan qayerda foydalansa boʻladi?", a: "Brauzerda, iPhone, iPad va Android'da, shuningdek macOS va Windows'da. Apple Watch yozuvni boshlaydi va toʻxtatadi." },
      { q: "Jamoa bilan qanday bogʻlansam boʻladi?", a: "Shu sahifadagi manzilga yozing. Jamoa yoki tadbir uchun joriy qilishni rejalashtirsangiz, savdo boʻlimi shaklidan foydalaning." },
      { q: "Uchrashuvga qoʻshilish uchun biror narsa oʻrnatish kerakmi?", a: "Yoʻq. Mehmonlar Dicta uchrashuviga brauzerdagi havola orqali kiradi, hisob ham, oʻrnatish ham shart emas. Ilovalar muntazam mezbonlik qiladigan yoki yozib oladigan odamlar uchun, ular telefonda, kompyuterda va planshetda ishlaydi." },
    ],
    ctaTitle: "Dictani haqiqiy uchrashuvda sinab koʻring",
    ctaBody: "Bepul tarifga karta kerak emas.",
  },
  ru: {
    metaTitle: "О Dicta: кто делает продукт и чем он занимается",
    metaDescription:
      "Dicta создана в Узбекистане: комнаты для встреч, запись, транскрипты на четырёх языках и AI-резюме. Кто делает продукт и как с нами связаться.",
    h1: "О Dicta",
    sub: "Dicta создана в Узбекистане: комнаты для встреч, вебинары, запись, транскрипты на четырёх языках и AI-резюме в одном продукте.",
    whatTitle: "Чем занимается Dicta",
    what: [
      "Dicta проводит встречи в браузере и в приложениях. Гости заходят по ссылке без аккаунта, а в вебинаре могут участвовать до 500 человек.",
      "Она записывает и разговоры вне Dicta: бот подключается к звонкам в Zoom, Google Meet и Microsoft Teams, телефон записывает очные встречи, а аудио или видеофайл можно загрузить.",
      "Всё заканчивается в одном месте: транскрипт с разделёнными спикерами, краткое резюме, решения, задачи с ответственными и ответы на вопросы о прошлых встречах. Dicta работает на узбекском, русском, английском и арабском, в том числе когда люди меняют язык.",
      "Встречи бесплатны на любом тарифе, а приложения охватывают веб, iPhone, iPad, Android, macOS и Windows. Команда хранит встречи в общем рабочем пространстве с ролями владельца, администратора и участника.",
    ],
    principlesTitle: "Как мы относимся к вашим данным",
    principles: [
      { t: "Мы не продаём данные", d: "Ваши встречи и данные аккаунта никому не продаются." },
      { t: "Без рекламы", d: "Dicta не показывает рекламу и не использует ваши данные для рекламы." },
      { t: "Без обучения AI на ваших встречах", d: "Ваши встречи не используются для обучения AI-моделей." },
      { t: "Удаление за вами", d: "Встречи и записи вы удаляете сами, а весь аккаунт можно удалить в приложении, когда в ваших рабочих пространствах не остаётся других участников." },
    ],
    whoTitle: "Кто стоит за Dicta",
    who: "Dicta разрабатывает Norlas. Новые релизы и улучшения собраны на странице «Что нового».",
    whoUz:
      "Dicta предоставляет ООО «NORLAS IT SOLUTIONS», резидент Технологического парка программных продуктов и информационных технологий (IT Park) Республики Узбекистан. Релизы и улучшения собраны на странице «Что нового».",
    productsTitle: "Продукты",
    contactTitle: "Связь",
    contactBody: "Пишите на адрес ниже или воспользуйтесь формой отдела продаж, если планируете внедрять Dicta в организации.",
    faqTitle: "О компании и продукте",
    faq: [
      { q: "Кто делает Dicta?", a: "Dicta разрабатывает Norlas. Ссылка на сайт Norlas есть внизу каждой страницы." },
      { q: "Какие языки поддерживает Dicta?", a: "Транскрипты и резюме работают на узбекском, русском, английском и арабском. Сам сайт доступен на узбекском, русском и английском на dicta.uz и на английском, арабском и русском на dicta.live." },
      { q: "Dicta бесплатна?", a: "Встречи бесплатны и без ограничений на любом тарифе. Тарифы различаются месячными минутами записи, транскрибации и AI, а также объёмом хранилища и истории." },
      { q: "Где можно пользоваться Dicta?", a: "В браузере, на iPhone, iPad и Android, а также на macOS и Windows. Apple Watch запускает и останавливает запись." },
      { q: "Как связаться с командой?", a: "Напишите на адрес на этой странице. Если планируете внедрение для команды или мероприятия, используйте форму отдела продаж." },
      { q: "Нужно ли что-то устанавливать, чтобы присоединиться к встрече?", a: "Нет. Гости заходят на встречу Dicta по ссылке в браузере, без аккаунта и установки. Приложения нужны тем, кто регулярно проводит или записывает встречи." },
    ],
    ctaTitle: "Попробуйте Dicta на настоящей встрече",
    ctaBody: "Бесплатный тариф не требует карты.",
  },
  ar: {
    metaTitle: "عن Dicta: من يصنعه وماذا يفعل",
    metaDescription:
      "صُنعت Dicta في أوزبكستان: غرف اجتماعات وتسجيل ونصوص بأربع لغات وملخصات بالذكاء الاصطناعي. تعرّف على من يصنعها وكيف تتواصل معنا.",
    h1: "عن Dicta",
    sub: "صُنعت Dicta في أوزبكستان: غرف اجتماعات وندوات عبر الإنترنت وتسجيل ونصوص بأربع لغات وملخصات بالذكاء الاصطناعي في منتج واحد.",
    whatTitle: "ماذا تفعل Dicta",
    what: [
      "تدير Dicta الاجتماعات في المتصفح وفي التطبيقات. ينضم الضيوف برابط دون حساب، وتتسع الندوة لما يصل إلى 500 مشارك.",
      "كما تلتقط المحادثات التي تجري في أماكن أخرى: ينضم بوت إلى مكالمات Zoom وGoogle Meet وMicrosoft Teams، ويسجّل الهاتف الاجتماعات الحضورية، ويمكن رفع ملف صوتي أو مرئي.",
      "ينتهي كل شيء في مكان واحد: نص مع تمييز المتحدثين، وملخص قصير، وقرارات، ومهام لكل منها مسؤول، وإجابات عن الاجتماعات السابقة. تعمل Dicta بالأوزبكية والروسية والإنجليزية والعربية، حتى عندما ينتقل الناس بينها.",
      "الاجتماعات مجانية في كل خطة، وتغطي التطبيقات الويب وiPhone وiPad وAndroid وmacOS وWindows. ويحتفظ الفريق باجتماعاته في مساحة عمل مشتركة بأدوار المالك والمسؤول والعضو.",
    ],
    principlesTitle: "كيف نتعامل مع بياناتك",
    principles: [
      { t: "لا نبيع بياناتك", d: "لا تُباع اجتماعاتك ولا بيانات حسابك لأي جهة." },
      { t: "بلا إعلانات", d: "لا تعرض Dicta إعلانات ولا تستخدم بياناتك في الإعلان." },
      { t: "لا تدريب للذكاء الاصطناعي على اجتماعاتك", d: "لا تُستخدم اجتماعاتك لتدريب نماذج الذكاء الاصطناعي." },
      { t: "الحذف بيدك", d: "تحذف الاجتماعات والتسجيلات بنفسك، ويمكنك حذف حسابك كاملًا من التطبيق متى لم يبقَ أعضاء آخرون في مساحات العمل التي تملكها." },
    ],
    whoTitle: "من يقف وراء Dicta",
    who: "تطوّر Dicta شركة Norlas. تجد الإصدارات الجديدة والتحسينات في صفحة «ما الجديد».",
    whoUz:
      "تقدّم Dicta شركة «NORLAS IT SOLUTIONS» ذات المسؤولية المحدودة، المقيمة في IT Park بأوزبكستان. تجد الإصدارات والتحسينات في صفحة «ما الجديد».",
    productsTitle: "المنتجات",
    contactTitle: "التواصل",
    contactBody: "اكتب إلى العنوان أدناه، أو استخدم نموذج المبيعات إذا كنت تخطط لاعتماد Dicta في مؤسسة.",
    faqTitle: "عن الشركة والمنتج",
    faq: [
      { q: "من يصنع Dicta؟", a: "تطوّر Dicta شركة Norlas. وتجد رابط موقعها في أسفل كل صفحة." },
      { q: "ما اللغات التي تدعمها Dicta؟", a: "تعمل النصوص والملخصات بالأوزبكية والروسية والإنجليزية والعربية. والموقع نفسه متاح بالأوزبكية والروسية والإنجليزية على dicta.uz، وبالإنجليزية والعربية والروسية على dicta.live." },
      { q: "هل Dicta مجانية؟", a: "الاجتماعات مجانية وغير محدودة في كل خطة. تختلف الخطط في دقائق التسجيل والنسخ والذكاء الاصطناعي الشهرية، وفي حجم التخزين والسجل." },
      { q: "أين يمكنني استخدام Dicta؟", a: "في المتصفح، وعلى iPhone وiPad وAndroid، وعلى macOS وWindows. وتبدأ Apple Watch التسجيل وتوقفه." },
      { q: "كيف أتواصل مع الفريق؟", a: "اكتب إلى العنوان في هذه الصفحة. وإذا كنت تخطط لاعتماد Dicta لفريق أو لفعالية فاستخدم نموذج المبيعات." },
      { q: "هل أحتاج إلى تثبيت شيء للانضمام إلى اجتماع؟", a: "لا. ينضم الضيوف إلى اجتماع Dicta من رابط في المتصفح، بلا حساب وبلا تثبيت. أما التطبيقات فلمن يستضيف أو يسجّل بانتظام." },
    ],
    ctaTitle: "جرّب Dicta في اجتماع حقيقي",
    ctaBody: "الخطة المجانية لا تحتاج بطاقة.",
  },
};
