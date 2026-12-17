// Copy for the /products/ index (the page title, intro and meta). Card names
// and one-line descriptions come from nav.ts, group names from nav.groups.
import type { Locale } from "../../locales";

export interface ProductsIndexCopy {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  sub: string;
  /** "Which product do you need?" section under the product groups. */
  guideTitle: string;
  guide: { t: string; d: string }[];
}

export const productsIndex: Record<Locale, ProductsIndexCopy> = {
  uz: {
    metaTitle: "Dicta mahsulotlari: uchrashuv, yozuv, AI",
    metaDesc: "Dicta mahsulotlari: video uchrashuvlar, vebinarlar, bot, diktofon, transkripsiya, AI xulosa va vazifalar, ilovalar va integratsiyalar.",
    h1: "Uchrashuvning har bir bosqichi uchun Dicta",
    sub: "Uchrashuv oʻtkazing, yozib oling, matnga aylantiring va natijani ishga soling. Kerakli mahsulotni tanlang.",
    guideTitle: "Sizga Dictaning qaysi mahsuloti kerak?",
    guide: [
      { t: "Video qoʻngʻiroqda uchrashasiz", d: "Uchrashuvlardan boshlang. Xonaga 30 kishigacha sigʻadi, mehmonlar brauzerdan kiradi, qoʻngʻiroq tugashi bilan yozuv va transkript tayyor boʻladi. Roʻyxatdan oʻtgan auditoriya uchun Vebinarlarni, xonada turli tillarda gaplashilsa Jonli tarjimani qoʻshing. Shu uchrashuvlarning oʻzi keyin ham ochiladi: yozuvni qayta tinglash va matn boʻyicha qidirish mumkin." },
      { t: "Boshqa joyda uchrashasiz", d: "Qoʻngʻiroq Zoom, Google Meet yoki Teamsda boʻlsa, Notetaker botni havolaga yuboring. Hamma bitta xonada boʻlsa, Diktofon uni telefonda yozib oladi, davra suhbati rejimi esa bir necha telefonni bitta uchrashuvga birlashtiradi. Transkripsiya tayyor fayllar bilan ishlaydi, diktovka klaviaturasi aytganingizni istalgan ilovaga yozadi." },
      { t: "Yozuv emas, natija kerak", d: "Uchrashuv qanday yozib olingan boʻlmasin, u bir xil jarayondan oʻtadi. Dicta AI qarorlar bilan xulosa yozadi, vazifalarni masʼul bilan sanab beradi va uchrashuvlaringiz boʻyicha savollarga javob beradi, har bir javobda u qaysi lahzadan olingani havolasi bor. Savol-javob pulli tariflarga kiradi, Bepul tarifda esa kichik sinov bor. Xulosani tahrirlash va jamoadoshlar bilan ulashish ham mumkin." },
      { t: "Bir necha qurilmada ishlaysiz", d: "Dicta brauzerda, macOS va Windows ilovasi sifatida, iPhone va Androidda hamda Apple Watchda ishlaydi. Hisob bitta, shuning uchun telefonda yozilgan uchrashuv veb-roʻyxatda koʻrinadi. Integratsiyalar vazifalarni Hisobot, Trello, Jira, ClickUp yoki Asanaga yuboradi, yaʼni ishlar siz ishlatadigan joyda davom etadi." },
      { t: "Qayerdan boshlashni bilmaysiz", d: "Bepul hisob oching, bitta haqiqiy uchrashuv oʻtkazing va xulosani oʻqing. Onlayn uchrashuvlar bepul, tarifga esa oyiga 60 daqiqa yozuv, transkripsiya va AI xulosa kiradi. Jamoangiz koʻproq narsa xohlasa, u ishlatadigan mahsulotlarni qoʻshing yoki butun kompaniya uchun savdo boʻlimiga yozing. Qaysi mahsulot mosligiga ishonchingiz komil boʻlmasa, shu sahifadagi kartalarni birma-bir oching: har birida nima qilishi va qanday boshlash kerakligi yozilgan." },
    ],
  },
  ru: {
    metaTitle: "Продукты Dicta: встречи, запись, AI",
    metaDesc: "Продукты Dicta: видеовстречи, вебинары, бот, диктофон, транскрибация, AI-итоги и задачи, приложения и интеграции.",
    h1: "Dicta для каждого этапа встречи",
    sub: "Проведите встречу, запишите её, превратите в текст и используйте результат. Выберите нужный продукт.",
    guideTitle: "Какой продукт Dicta вам нужен?",
    guide: [
      { t: "Вы встречаетесь в видеозвонке", d: "Начните со встреч. В комнате до 30 человек, гости заходят из браузера, а запись и расшифровка готовы, когда звонок закончился. Добавьте вебинары для зарегистрированной аудитории и синхронный перевод, если в комнате говорят на разных языках." },
      { t: "Вы встречаетесь в другом месте", d: "Если звонок идёт в Zoom, Google Meet или Teams, отправьте Нотетейкер по ссылке. Если все сидят в одной комнате, диктофон запишет встречу на телефон, а режим круглого стола соберёт несколько телефонов в одну встречу. Расшифровка работает с готовыми файлами, а клавиатура для диктовки печатает сказанное в любом приложении." },
      { t: "Вам нужен результат, а не запись", d: "Как бы ни записали встречу, она проходит один и тот же путь. Dicta AI пишет резюме с решениями, перечисляет задачи с ответственными и отвечает на вопросы по всем вашим встречам со ссылкой на момент, откуда взят ответ. Вопросы входят в платные тарифы, а на Free есть небольшой пробный лимит." },
      { t: "Вы работаете с нескольких устройств", d: "Dicta работает в браузере, как приложение для macOS и Windows, на iPhone и Android и на Apple Watch. Аккаунт один, поэтому встреча, записанная на телефон, появляется в веб-списке. Интеграции отправляют задачи в Hisobot, Trello, Jira, ClickUp или Asana." },
      { t: "Вы не знаете, с чего начать", d: "Создайте аккаунт на Free, проведите одну настоящую встречу и прочитайте итоги. Онлайн-встречи бесплатны, а в тариф входит 60 минут в месяц записи, расшифровки и AI-резюме. Когда команде понадобится больше, добавьте нужные ей продукты или напишите в отдел продаж о внедрении во всей компании." },
    ],
  },
  en: {
    metaTitle: "Dicta products: meetings, capture, AI",
    metaDesc: "Dicta products: video meetings, webinars, notetaker bot, recorder, transcription, AI summaries and tasks, apps and integrations.",
    h1: "Dicta for every stage of a meeting",
    sub: "Hold the meeting, capture it, turn it into text and put the result to work. Pick the product you need.",
    guideTitle: "Which Dicta product do you need?",
    guide: [
      { t: "You meet on a video call", d: "Start with Meetings. A room holds up to 30 people, guests join from the browser, and the recording and transcript are ready when the call ends. Add Webinars for a registered audience and Live translation when the room speaks different languages." },
      { t: "You meet somewhere else", d: "If the call runs on Zoom, Google Meet or Teams, send the Notetaker to the link. If everyone sits in one room, the Recorder captures it on a phone, and round table mode merges several phones into one meeting. Transcribe handles files you already have, and the dictation keyboard types what you say into any app." },
      { t: "You want the result, not the recording", d: "However a meeting was captured, it goes through the same pipeline. Dicta AI writes the summary with the decisions, lists the tasks with an owner, and answers questions across your meetings with a link to the moment each answer came from. Ask is part of the paid plans, with a small trial on Free." },
      { t: "You work on several devices", d: "Dicta runs in the browser, as an app for macOS and Windows, on iPhone and Android, and on Apple Watch. It is one account, so a meeting recorded on a phone appears in the web list. Integrations send tasks on to Hisobot, Trello, Jira, ClickUp or Asana." },
      { t: "You are not sure where to begin", d: "Open a Free account, hold one real meeting and read the recap. Online meetings are free, and the plan includes 60 minutes a month of recording, transcription and AI summaries. When your team is ready for more, add the products it uses, or talk to sales about a company-wide rollout." },
    ],
  },
  ar: {
    metaTitle: "منتجات Dicta: اجتماعات وتسجيل وذكاء اصطناعي",
    metaDesc: "منتجات Dicta: اجتماعات فيديو وندوات وروبوت تدوين ومسجل وتفريغ نصي وملخصات ومهام ذكية وتطبيقات وتكاملات.",
    h1: "منتجات Dicta لكل مرحلة من مراحل الاجتماع",
    sub: "اعقد الاجتماع وسجّله وحوّله إلى نص ثم استفد من النتيجة. اختر المنتج الذي تحتاجه.",
    guideTitle: "أي منتج من Dicta تحتاج؟",
    guide: [
      { t: "تلتقي عبر مكالمة فيديو", d: "ابدأ بالاجتماعات. تتسع الغرفة لما يصل إلى 30 شخصًا، ويدخل الضيوف من المتصفح، ويكون التسجيل والنص جاهزين عند انتهاء المكالمة. أضف الندوات لجمهور مسجّل، والترجمة الفورية حين تتعدد اللغات في الغرفة." },
      { t: "تلتقي في مكان آخر", d: "إذا جرت المكالمة على Zoom أو Google Meet أو Teams فأرسل المدوّن إلى الرابط. وإذا جلس الجميع في غرفة واحدة فالمسجّل يلتقطها على الهاتف، ويدمج وضع الطاولة المستديرة عدة هواتف في اجتماع واحد. يتولى التفريغ الملفات الجاهزة، وتكتب لوحة الإملاء ما تقوله في أي تطبيق." },
      { t: "تريد النتيجة لا التسجيل", d: "مهما كانت طريقة تسجيل الاجتماع فهو يمر في المسار نفسه. يكتب Dicta AI الملخص مع القرارات، ويسرد المهام مع المسؤول عن كل منها، ويجيب عن أسئلتك عبر اجتماعاتك مع رابط إلى اللحظة التي جاءت منها الإجابة. السؤال ضمن الخطط المدفوعة، وفي Free فترة تجريبية صغيرة." },
      { t: "تعمل على عدة أجهزة", d: "يعمل Dicta في المتصفح وكتطبيق لـ macOS وWindows وعلى iPhone وAndroid وعلى Apple Watch. الحساب واحد، فيظهر الاجتماع المسجَّل على الهاتف في قائمة الويب. وترسل التكاملات المهام إلى Hisobot أو Trello أو Jira أو ClickUp أو Asana." },
      { t: "لا تعرف من أين تبدأ", d: "افتح حسابًا مجانيًا، وأجرِ اجتماعًا حقيقيًا واحدًا، ثم اقرأ الملخص. الاجتماعات عبر الإنترنت مجانية، وتشمل الخطة 60 دقيقة شهريًا من التسجيل والتفريغ والملخصات. وحين يحتاج فريقك إلى المزيد أضف المنتجات التي يستخدمها، أو اكتب إلى فريق المبيعات لتعميمها في شركتك كلها." },
    ],
  },
};
