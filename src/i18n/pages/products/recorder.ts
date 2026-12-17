// Copy for /products/recorder/. Ranking text (H1, round table, diarization FAQ)
// carries over from the old offline-recording feature page. Facts verified against
// the product: round table (a shared code, every phone records, the tracks are
// merged and the best microphone per speaker is picked), offline recording in
// 30-second chunks, the iOS and Android recording flows, and the Apple Watch (it
// records with its own microphone and hands the audio to the iPhone).
import type { ProductCopyModule } from "./types";

export interface RecorderHeroCopy {
  transcript: string;
  speakers: string;
  lines: { who: string; time: string; text: string }[];
  summary: string;
  items: { t: string; owner?: string }[];
  sample: string;
  note: string;
}

export interface RoundTableCopy {
  eyebrow: string;
  title: string;
  body: string;
  phones: { name: string; time: string }[];
  mergedLabel: string;
  mergedTitle: string;
  decisionsLabel: string;
  decisions: string[];
  tasksLabel: string;
  tasks: string[];
  sample: string;
}

export interface RecorderSignatureCopy {
  hero: RecorderHeroCopy;
  roundTable: RoundTableCopy;
}

const times = ["52:10", "51:58", "52:03"];
const stamps = ["00:04", "00:11", "00:18"];

export const recorder: ProductCopyModule = {
  uz: {
    name: "Diktofon",
    menuLine: "Stol ustidagi telefon bilan jonli uchrashuvlarni yozib oladi.",
    card: "Spikerlarni ajratadigan telefon yozuvi. Davra suhbati rejimi.",
    metaTitle: "Uchrashuvni telefonda yozib olish va transkripsiya",
    metaDesc: "Yigʻilish, maʼruza yoki intervyuni telefonda yozing: Dicta ovozlarni ajratadi, transkripsiya va AI xulosa beradi. Davra suhbati telefonlarni birlashtiradi.",
    h1: "Jonli yigʻilishlarni telefonda yozib oling",
    sub: "Telefonni stolga qoʻying. Dicta ovozlarni ajratadi va yigʻilish, maʼruza yoki intervyu transkripsiyasi hamda xulosasini beradi.",
    heroShot: "m-recording",
    heroShotAlt: "Dicta ilovasi telefonda uchrashuvni yozib olmoqda",
    heroCta: { label: "Ilovani yuklab olish", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Xona uchun, qoʻngʻiroq uchun emas",
        items: [
          { t: "Har bir ovoz ajratiladi", d: "Transkripsiyada yaxlit matn emas, kim nima deganini koʻrasiz." },
          { t: "Noutbuk ham, qoʻngʻiroq ham shart emas", d: "Choʻntagingizdagi telefonning oʻzi kifoya. Apple Watch ham yozib bera oladi." },
          { t: "Toʻrt til", d: "Oʻzbek, rus, ingliz va arab tillari." },
          { t: "Audio emas, xulosa", d: "Qaror va ijrochilari bor vazifalar bilan xulosa, shunchaki yozuv emas." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Qayerda foydali",
        body: "Stol atrofida aytilgan har bir gap saqlashga arziydi. Yozib oling, xulosani Dicta yozadi.",
        points: [
          "Rahbariyat yigʻilishlari: ijrochi va muddatli haftalik xulosa",
          "Maʼruzalar: har darsdan keyin konspekt va asosiy fikrlar",
          "Intervyular: har bir javobning toʻliq yozuvi",
          "Kengash majlislari: har bir qaror qayd etilgan xulosa",
        ],
        shot: "m-recap",
        shotAlt: "Dicta ilovasida uchrashuv xulosasi",
      },
      {
        kind: "steps",
        title: "Yozuv qanday ishlaydi",
        steps: [
          { t: "Ilovani oching va yozing", d: "iPhone yoki Android’dagi Dicta ilovasida yozuvni yoqing va telefonni stol oʻrtasiga qoʻying. Davra suhbatida har kim oʻz telefonida yozadi." },
          { t: "Dicta qayta ishlaydi", d: "Yozuv paytida audio qisqa boʻlaklarda yuklanadi. Dicta spikerlarni ajratadi, bir nechta telefon boʻlsa treklarni birlashtiradi." },
          { t: "Xulosani oʻqing", d: "Transkripsiya va qaror hamda vazifalar bilan AI xulosani oling." },
        ],
      },
    ],
    signature: {
      hero: {
        transcript: "Transkripsiya",
        speakers: "3 spiker aniqlandi",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "Ombor ishga tushirilishini 15-sanaga surib qoʻyaylik." },
          { who: "Rustam", time: stamps[1], text: "Unda shartnomalarni juma kuniga qadar imzolatib qoʻyaman." },
          { who: "Aziz", time: stamps[2], text: "Kelishdik. Mijozga bugunoq xabar beraman." },
        ],
        summary: "Xulosa tayyor",
        items: [{ t: "Ombor ishga tushirilishi 15-sanaga surildi" }, { t: "Shartnomalarni imzolash", owner: "Rustam · juma" }],
        sample: "Namunaviy uchrashuv",
        note: "iPhone, Android va Apple Watch. Bepul tarif, karta shart emas.",
      },
      roundTable: {
        eyebrow: "Davra suhbati",
        title: "Katta xona, koʻp telefon, bitta xulosa.",
        body: "Stol bitta telefon uchun uzun boʻlsa, har kim oʻz telefonida yozadi. Xona kodini ulashing, Dicta treklarni bitta uchrashuvga birlashtiradi va har bir spiker uchun uni eng yaxshi eshitgan mikrofonni tanlaydi.",
        phones: [
          { name: "1-telefon · Dilnoza", time: times[0] },
          { name: "2-telefon · Rustam", time: times[1] },
          { name: "3-telefon · Aziz", time: times[2] },
        ],
        mergedLabel: "Bitta uchrashuv · 3 trek birlashtirildi",
        mergedTitle: "Tuman kengashi majlisi",
        decisionsLabel: "Qarorlar",
        decisions: ["Yoʻl taʼmiri byudjeti tasdiqlandi", "Maktab isitilishi yanvarga surildi"],
        tasksLabel: "Vazifalar",
        tasks: ["Smetani yuborish · Rustam · juma"],
        sample: "Namuna sifatida keltirilgan uchrashuv.",
      },
    } satisfies RecorderSignatureCopy,
    faq: [
      { q: "Zoom yoki Meet qoʻngʻirogʻisiz ishlaydimi?", a: "Ha. Diktofon jonli uchrashuvlar uchun: telefonda yozib oling, shu kifoya." },
      { q: "Davra suhbati rejimi nima?", a: "Bitta xona, koʻp telefon. Har bir ishtirokchi oʻz telefonida yozadi, Dicta treklarni bitta uchrashuvga birlashtiradi." },
      { q: "Spikerlarni ajratadimi?", a: "Ha. Dicta transkripsiyada ovozlarni ajratish uchun spiker diarizatsiyasidan foydalanadi, shuning uchun kim nima deganini koʻrasiz." },
      { q: "Qaysi tillarni tushunadi?", a: "Oʻzbek, rus, ingliz va arab tillarini." },
      { q: "Yozuvni Apple Watch’dan boshlasam boʻladimi?", a: "Ha. Apple Watch uchun Dicta ilovasi soatning oʻz mikrofonida yozadi va audioni qayta ishlash uchun iPhone’ga yuboradi." },
      { q: "Menda tayyor yozuv bor. Dicta uni qayta ishlay oladimi?", a: "Ha. Audio yoki video faylni veb-ilovada yuklang: u ham xuddi shu jarayondan oʻtadi va spikerlar bilan transkripsiya hamda xulosa oladi." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Keyingi yigʻilishni stoldan turib yozib oling.",
      body: "iPhone yoki Android uchun ilovani oling. Bepul tarif, karta shart emas.",
      secondary: { label: "Onlayn qoʻngʻiroqlarmi? Uchrashuv botini koʻring", to: "notetaker" },
    },
  },
  ru: {
    name: "Диктофон",
    menuLine: "Очные встречи с телефона на столе.",
    card: "Диктофон в телефоне с разделением спикеров. Режим «круглый стол».",
    metaTitle: "Запись совещаний на телефон: расшифровка по спикерам",
    metaDesc: "Записывайте совещания, лекции и интервью на телефон. Dicta разделяет голоса, делает расшифровку и ИИ-резюме. «Круглый стол» объединяет телефоны.",
    h1: "Запись живых совещаний на телефон",
    sub: "Положите телефон на стол. Dicta различит голоса и даст расшифровку и резюме совещания, лекции или интервью.",
    heroShot: "m-recording",
    heroShotAlt: "Приложение Dicta записывает встречу на телефон",
    heroCta: { label: "Скачать приложение", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Создано для комнаты, а не для звонка",
        items: [
          { t: "Каждый голос отдельно", d: "В расшифровке видно, кто что сказал, а не сплошной текст." },
          { t: "Не нужны ни ноутбук, ни звонок", d: "Хватит телефона, который у вас уже есть. Записывать может и Apple Watch." },
          { t: "Четыре языка", d: "Узбекский, русский, английский и арабский." },
          { t: "Протокол, а не только аудио", d: "Резюме с решениями и задачами с ответственными, а не просто запись." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Где это пригодится",
        body: "Всё, что сказано за столом, стоит сохранить. Запишите, а протокол Dicta составит сама.",
        points: [
          "Совещания руководства: еженедельный протокол с ответственными и сроками",
          "Лекции: конспект и главные мысли после каждого занятия",
          "Интервью: полная запись каждого ответа",
          "Заседания совета: протокол с каждым решением",
        ],
        shot: "m-recap",
        shotAlt: "Резюме встречи в приложении Dicta",
      },
      {
        kind: "steps",
        title: "Как проходит запись",
        steps: [
          { t: "Откройте приложение и запишите", d: "Включите запись в приложении Dicta на iPhone или Android и положите телефон в центр стола. За круглым столом каждый пишет на свой телефон." },
          { t: "Dicta обрабатывает", d: "Пока вы записываете, аудио загружается короткими частями. Dicta разделяет спикеров и объединяет дорожки, если телефонов было несколько." },
          { t: "Читайте протокол", d: "Получите расшифровку и ИИ-резюме с решениями и задачами." },
        ],
      },
    ],
    signature: {
      hero: {
        transcript: "Расшифровка",
        speakers: "Определено 3 спикера",
        lines: [
          { who: "Дильноза", time: stamps[0], text: "Давайте перенесём запуск склада на 15-е." },
          { who: "Рустам", time: stamps[1], text: "Тогда договоры я подпишу к пятнице." },
          { who: "Азиз", time: stamps[2], text: "Согласен. Клиенту сообщу сегодня." },
        ],
        summary: "Резюме готово",
        items: [{ t: "Запуск склада перенесён на 15-е" }, { t: "Подписать договоры", owner: "Рустам · пятница" }],
        sample: "Пример встречи",
        note: "iPhone, Android и Apple Watch. Бесплатный тариф, карта не нужна.",
      },
      roundTable: {
        eyebrow: "Круглый стол",
        title: "Большая комната, много телефонов, один протокол.",
        body: "Когда стол слишком длинный для одного телефона, каждый записывает на свой. Поделитесь кодом комнаты, и Dicta объединит дорожки в одну встречу, выбирая для каждого спикера микрофон, который услышал его лучше всего.",
        phones: [
          { name: "Телефон 1 · Дильноза", time: times[0] },
          { name: "Телефон 2 · Рустам", time: times[1] },
          { name: "Телефон 3 · Азиз", time: times[2] },
        ],
        mergedLabel: "Одна встреча · объединено 3 дорожки",
        mergedTitle: "Заседание районного совета",
        decisionsLabel: "Решения",
        decisions: ["Утверждён бюджет на ремонт дорог", "Отопление школы перенесено на январь"],
        tasksLabel: "Задачи",
        tasks: ["Отправить смету · Рустам · пятница"],
        sample: "Пример встречи для иллюстрации.",
      },
    } satisfies RecorderSignatureCopy,
    faq: [
      { q: "Работает без звонка в Zoom или Meet?", a: "Да. Диктофон создан для живых встреч: просто запишите на телефон." },
      { q: "Что такое режим «круглый стол»?", a: "Одна комната, много телефонов. Каждый участник записывает на свой, а Dicta объединяет дорожки в одну встречу." },
      { q: "Различит ли он спикеров?", a: "Да. Dicta использует диаризацию, чтобы разделить голоса в расшифровке, поэтому видно, кто что сказал." },
      { q: "Какие языки он понимает?", a: "Узбекский, русский, английский и арабский." },
      { q: "Можно ли начать запись с Apple Watch?", a: "Да. Приложение Dicta для Apple Watch записывает на собственный микрофон часов и передаёт аудио на iPhone для обработки." },
      { q: "У меня уже есть запись. Dicta её обработает?", a: "Да. Загрузите аудио- или видеофайл в веб-приложении: он пройдёт тот же путь и вернётся расшифровкой по спикерам и резюме." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Запишите следующую встречу, не вставая из-за стола.",
      body: "Скачайте приложение для iPhone или Android. Бесплатный тариф, карта не нужна.",
      secondary: { label: "Онлайн-звонки? Смотрите бота для встреч", to: "notetaker" },
    },
  },
  en: {
    name: "Recorder",
    menuLine: "In-person meetings from a phone on the table.",
    card: "Phone recorder with speaker separation. Round table mode.",
    metaTitle: "Phone meeting recorder: record in-person meetings",
    metaDesc: "Record a meeting, lecture or interview on your phone. Dicta tells the voices apart and writes the transcript and summary. Round table merges phones.",
    h1: "Record in-person meetings on your phone",
    sub: "Put the phone on the table. Dicta tells the voices apart and gives you a transcript and a summary of the meeting, lecture or interview.",
    heroShot: "m-recording",
    heroShotAlt: "Dicta recording a meeting on a phone",
    heroCta: { label: "Get the app", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Built for the room, not the call",
        items: [
          { t: "Every voice told apart", d: "The transcript shows who said what instead of one block of text." },
          { t: "No laptop, no call", d: "Just the phone you already carry. Your Apple Watch can record too." },
          { t: "Four languages", d: "Uzbek, Russian, English and Arabic." },
          { t: "Minutes, not just audio", d: "A summary with decisions and tasks with owners, not only a recording." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Where it earns its place",
        body: "Anything said around a table is worth keeping. Record it, and Dicta writes the minutes.",
        points: [
          "Management meetings: weekly minutes with owners and deadlines",
          "Lectures: notes and key points after every class",
          "Interviews: a full record of every answer",
          "Council sessions: minutes with every decision recorded",
        ],
        shot: "m-recap",
        shotAlt: "The meeting summary in the Dicta app",
      },
      {
        kind: "steps",
        title: "How recording works",
        steps: [
          { t: "Open the app and record", d: "Start recording in the Dicta app on iPhone or Android, then put the phone in the middle of the table. For a round table, everyone records on their own phone." },
          { t: "Dicta processes it", d: "While you record, the audio uploads in short pieces. Dicta separates the speakers and merges the tracks when several phones were used." },
          { t: "Read the minutes", d: "Get the transcript and the AI summary with decisions and action items." },
        ],
      },
    ],
    signature: {
      hero: {
        transcript: "Transcript",
        speakers: "3 speakers detected",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "Let's move the warehouse launch to the 15th." },
          { who: "Rustam", time: stamps[1], text: "Then I'll have the contracts signed by Friday." },
          { who: "Aziz", time: stamps[2], text: "Agreed. I'll let the client know today." },
        ],
        summary: "Summary ready",
        items: [{ t: "Warehouse launch moved to the 15th" }, { t: "Sign the contracts", owner: "Rustam · Friday" }],
        sample: "Sample meeting",
        note: "iPhone, Android and Apple Watch. Free plan, no card.",
      },
      roundTable: {
        eyebrow: "Round table",
        title: "A big room, many phones, one set of minutes.",
        body: "When the table is too long for one phone, everyone records on their own. Share the room code, and Dicta merges the tracks into a single meeting, using for each speaker the microphone that heard them best.",
        phones: [
          { name: "Phone 1 · Dilnoza", time: times[0] },
          { name: "Phone 2 · Rustam", time: times[1] },
          { name: "Phone 3 · Aziz", time: times[2] },
        ],
        mergedLabel: "One meeting · 3 tracks merged",
        mergedTitle: "District council session",
        decisionsLabel: "Decisions",
        decisions: ["Road repair budget approved", "School heating moved to January"],
        tasksLabel: "Tasks",
        tasks: ["Send the estimate · Rustam · Friday"],
        sample: "Sample meeting for illustration.",
      },
    } satisfies RecorderSignatureCopy,
    faq: [
      { q: "Does it work without a Zoom or Meet call?", a: "Yes. The recorder is for meetings in a real room. Just record on the phone." },
      { q: "What is round table mode?", a: "One room, many phones. Each participant records on their own phone and Dicta merges the tracks into a single meeting." },
      { q: "Will it tell the speakers apart?", a: "Yes. Dicta uses speaker diarization to separate the voices in the transcript, so you can see who said what." },
      { q: "Which languages does it understand?", a: "Uzbek, Russian, English and Arabic." },
      { q: "Can I start a recording from my Apple Watch?", a: "Yes. The Dicta app for Apple Watch records with the watch's own microphone and sends the audio to your iPhone for processing." },
      { q: "I already have a recording. Can Dicta process it?", a: "Yes. Upload the audio or video file in the web app and it goes through the same pipeline, returning a transcript with speakers and a summary." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Record your next meeting from the table.",
      body: "Get the app on iPhone or Android. Free plan, no card.",
      secondary: { label: "Online calls? See Notetaker", to: "notetaker" },
    },
  },
  ar: {
    name: "المسجّل",
    menuLine: "الاجتماعات الحضورية من هاتف على الطاولة.",
    card: "مسجّل على الهاتف مع تمييز المتحدثين، ووضع الطاولة المستديرة.",
    metaTitle: "سجّل اجتماعاتك الحضورية بهاتفك مع نص بحسب المتحدثين",
    metaDesc: "سجّل اجتماعًا أو محاضرة أو مقابلة بهاتفك. تميّز Dicta الأصوات وتكتب النص والملخص. وضع الطاولة المستديرة يدمج تسجيلات عدة هواتف.",
    h1: "سجّل الاجتماعات الحضورية بهاتفك",
    sub: "ضع الهاتف على الطاولة. تميّز Dicta الأصوات وتمنحك نصًا مفرَّغًا وملخصًا للاجتماع أو المحاضرة أو المقابلة.",
    heroShot: "m-recording",
    heroShotAlt: "تطبيق Dicta يسجّل اجتماعًا على الهاتف",
    heroCta: { label: "حمّل التطبيق", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "مصمَّم للغرفة لا للمكالمة",
        items: [
          { t: "كل صوت على حدة", d: "يظهر في النص من قال ماذا بدل كتلة نص واحدة." },
          { t: "لا حاسوب ولا مكالمة", d: "يكفي الهاتف الذي في جيبك. ويمكن لساعة Apple Watch أن تسجّل أيضًا." },
          { t: "أربع لغات", d: "الأوزبكية والروسية والإنجليزية والعربية." },
          { t: "محضر لا صوت فقط", d: "ملخص بالقرارات ومهام لها مسؤولون، لا مجرد تسجيل." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "أين تفيدك",
        body: "كل ما يُقال حول الطاولة يستحق الحفظ. سجّله وستكتب Dicta المحضر.",
        points: [
          "اجتماعات الإدارة: محضر أسبوعي بالمسؤولين والمواعيد",
          "المحاضرات: ملاحظات وأهم النقاط بعد كل حصة",
          "المقابلات: سجل كامل لكل إجابة",
          "جلسات المجالس: محضر بكل قرار",
        ],
        shot: "m-recap",
        shotAlt: "ملخص الاجتماع في تطبيق Dicta",
      },
      {
        kind: "steps",
        title: "كيف يتم التسجيل",
        steps: [
          { t: "افتح التطبيق وسجّل", d: "ابدأ التسجيل في تطبيق Dicta على iPhone أو Android وضع الهاتف وسط الطاولة. وفي الطاولة المستديرة يسجّل كل شخص على هاتفه." },
          { t: "تعالج Dicta التسجيل", d: "يُرفع الصوت على أجزاء قصيرة أثناء التسجيل. تفصل Dicta المتحدثين وتدمج المسارات إذا استُخدم أكثر من هاتف." },
          { t: "اقرأ المحضر", d: "احصل على النص والملخص الذكي بالقرارات والمهام." },
        ],
      },
    ],
    signature: {
      hero: {
        transcript: "النص",
        speakers: "تم رصد 3 متحدثين",
        lines: [
          { who: "ديلنوزا", time: stamps[0], text: "لنؤجل إطلاق المستودع إلى الخامس عشر." },
          { who: "رستم", time: stamps[1], text: "إذن سأنهي توقيع العقود قبل الجمعة." },
          { who: "عزيز", time: stamps[2], text: "اتفقنا. سأبلغ العميل اليوم." },
        ],
        summary: "الملخص جاهز",
        items: [{ t: "تأجيل إطلاق المستودع إلى الخامس عشر" }, { t: "توقيع العقود", owner: "رستم · الجمعة" }],
        sample: "اجتماع تجريبي",
        note: "iPhone وAndroid وApple Watch. باقة مجانية دون بطاقة.",
      },
      roundTable: {
        eyebrow: "الطاولة المستديرة",
        title: "غرفة كبيرة وهواتف كثيرة ومحضر واحد.",
        body: "حين تكون الطاولة أطول من أن يلتقط هاتف واحد كل الأصوات، يسجّل كل شخص على هاتفه. شارك رمز الغرفة فتدمج Dicta المسارات في اجتماع واحد، وتختار لكل متحدث الميكروفون الذي سمعه بأفضل شكل.",
        phones: [
          { name: "الهاتف 1 · ديلنوزا", time: times[0] },
          { name: "الهاتف 2 · رستم", time: times[1] },
          { name: "الهاتف 3 · عزيز", time: times[2] },
        ],
        mergedLabel: "اجتماع واحد · دُمجت 3 مسارات",
        mergedTitle: "جلسة مجلس المنطقة",
        decisionsLabel: "القرارات",
        decisions: ["اعتماد ميزانية إصلاح الطرق", "تأجيل تدفئة المدرسة إلى يناير"],
        tasksLabel: "المهام",
        tasks: ["إرسال التقدير · رستم · الجمعة"],
        sample: "اجتماع تجريبي للتوضيح.",
      },
    } satisfies RecorderSignatureCopy,
    faq: [
      { q: "هل تعمل دون مكالمة Zoom أو Meet؟", a: "نعم. المسجّل مخصص للاجتماعات الواقعية: سجّل على الهاتف وحسب." },
      { q: "ما وضع الطاولة المستديرة؟", a: "غرفة واحدة وهواتف كثيرة. يسجّل كل مشارك على هاتفه وتدمج Dicta المسارات في اجتماع واحد." },
      { q: "هل تميّز بين المتحدثين؟", a: "نعم. تستخدم Dicta تمييز المتحدثين لفصل الأصوات في النص، فترى من قال ماذا." },
      { q: "ما اللغات التي تفهمها؟", a: "الأوزبكية والروسية والإنجليزية والعربية." },
      { q: "هل أبدأ التسجيل من Apple Watch؟", a: "نعم. يسجّل تطبيق Dicta لساعة Apple Watch بميكروفون الساعة نفسها ويرسل الصوت إلى iPhone لمعالجته." },
      { q: "لديّ تسجيل جاهز. هل تعالجه Dicta؟", a: "نعم. ارفع ملف الصوت أو الفيديو في تطبيق الويب فيمر بالمسار نفسه ويعود نصًا بحسب المتحدثين وملخصًا." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "سجّل اجتماعك القادم من الطاولة.",
      body: "حمّل التطبيق لـ iPhone أو Android. باقة مجانية دون بطاقة.",
      secondary: { label: "مكالمات عبر الإنترنت؟ شاهد بوت الاجتماعات", to: "notetaker" },
    },
  },
};
