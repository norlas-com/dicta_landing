// Copy for /products/transcribe/. Ranking text carries over from the old upload
// feature page. Facts verified against the product: audio and video files only,
// 4 GiB per file, direct-to-storage upload, the spoken language is detected
// automatically, uploads are blocked when the workspace is out of minutes or
// storage, same pipeline as live meetings, the web uploads page (accepted types
// MP3, M4A, WAV, MP4, MOV; stage names) and the Free plan (60 minutes a month).
import type { ProductCopyModule } from "./types";

export interface UploadToTextCopy {
  eyebrow: string;
  title: string;
  body: string;
  dropTitle: string;
  formats: string;
  limit: string;
  file: { name: string; size: string };
  stages: string[];
  transcript: string;
  speakers: string;
  lines: { who: string; time: string; text: string }[];
  summary: string;
  summaryLine: string;
  sample: string;
}

export interface TranscribeSignatureCopy {
  uploadToText: UploadToTextCopy;
}

const file = { name: "sales-call.m4a", size: "38 MB" };
const stamps = ["00:03", "00:12", "00:21"];

export const transcribe: ProductCopyModule = {
  uz: {
    name: "Transkripsiya",
    menuLine: "Audio yoki video faylni yuklang, matn va xulosa oling.",
    card: "Tayyor yozuvdan spikerlar bilan matn va xulosa.",
    metaTitle: "Oʻzbek tilida transkripsiya: audio va videoni matnga",
    metaDesc: "Audio yoki video faylni yuklang: Dicta spikerlar bilan transkripsiya va AI xulosa beradi. Oʻzbek, rus, ingliz va arab tillari. Fayl 4 GB gacha.",
    h1: "Har qanday yozuvdagi oʻzbekcha nutqni matnga aylantiring, spikerlar bilan",
    sub: "Audio yoki video yozuvingiz bormi? Yuklang: Dicta uni spikerlar bilan transkripsiya qiladi va xulosa yozadi.",
    heroShot: "upload",
    heroShotAlt: "Dicta veb-ilovasidagi yuklash sahifasi",
    heroCta: { label: "Faylni yuklash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Yozuvdan ishlaydigan matngacha",
        items: [
          { t: "Audio ham, video ham", d: "Boshqa dasturdagi yozuv, diktofon yoki telefon fayli: har qanday audio va video fayl qabul qilinadi." },
          { t: "Spikerlar ajratilgan", d: "Matnda kim nima deganini koʻrasiz, yaxlit sahifani oʻqib chiqish shart emas." },
          { t: "Til oʻzi aniqlanadi", d: "Oʻzbek, rus, ingliz va arab tillari. Gapirilgan tilni tanlash shart emas." },
          { t: "Jonli uchrashuv bilan bir xil natija", d: "Transkripsiya, AI xulosa, qarorlar va vazifalar xuddi jonli uchrashuvdagidek tayyorlanadi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Natija yozuv yonida",
        body: "Tayyor transkripsiyani oching, qidiring va kerakli joyni nusxalang. Xulosa, vazifalar va AI suhbat shu yerning oʻzida. Natija saqlanib qoladi va uni istalgan vaqtda qayta ochish mumkin boʻladi.",
        points: [
          "Har bir gap vaqti va spikeri bilan",
          "Butun transkripsiyani bir bosishda nusxalash",
          "Xulosa, transkripsiya va vazifalar alohida yorliqlarda",
          "Yozuv haqida AI chatda savol berish mumkin",
        ],
        shot: "transcript",
        shotAlt: "Dicta transkripsiyasi spikerlar bilan",
        flip: true,
      },
      {
        kind: "steps",
        title: "Yuklash qanday ishlaydi",
        steps: [
          { t: "Faylni tanlang", d: "Veb-ilovaning yuklash sahifasida faylni tashlang yoki tanlang. Fayl toʻgʻridan-toʻgʻri saqlashga yuklanadi, shuning uchun katta fayllar ham oʻtadi." },
          { t: "Dicta qayta ishlaydi", d: "Videodan audio ajratiladi, nutq matnga aylantiriladi, ovozlar ajratiladi va xulosa yoziladi. Jarayon bosqichma-bosqich koʻrinib turadi." },
          { t: "Natijani oching", d: "Tayyor boʻlgach transkripsiya, xulosa va vazifalarni oʻqing yoki AI chatda soʻrang." },
        ],
      },
    ],
    signature: {
      uploadToText: {
        eyebrow: "Yuklash, qayta ishlash, matn",
        title: "Fayl kiradi, spikerli matn chiqadi.",
        body: "Fayl turi va hajmi oddiy: har qanday audio yoki video, har biri 4 GB gacha. Qolganini Dicta oʻzi qiladi va har bosqichni koʻrsatib boradi.",
        dropTitle: "Boshlash uchun faylni tashlang",
        formats: "MP3, M4A, WAV, MP4, MOV va boshqa audio, video fayllar",
        limit: "Bitta fayl 4 GB gacha",
        file,
        stages: ["Yuklanmoqda", "Audio chiqarilmoqda", "Transkripsiya", "Ovozlar ajratilmoqda", "Xulosa tayyorlanmoqda", "Tayyor"],
        transcript: "Transkripsiya",
        speakers: "3 spiker",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "Bu oy rejaning 92 foizini bajardik." },
          { who: "Rustam", time: stamps[1], text: "Toshkentda buyurtmalar yetkazib berish kechikkani uchun bekor qilindi." },
          { who: "Aziz", time: stamps[2], text: "Keyingi buyurtmaga bepul yetkazib berishni taklif qilaylik." },
        ],
        summary: "Xulosa",
        summaryLine: "Kechikish sabab aniqlandi, bepul yetkazib berish taklifi qabul qilindi.",
        sample: "Namuna sifatida keltirilgan yozuv.",
      },
    } satisfies TranscribeSignatureCopy,
    faq: [
      { q: "Qanday fayllarni yuklash mumkin?", a: "Har qanday audio yoki video faylni, masalan MP3, M4A, WAV, MP4 yoki MOV. Fayl hajmi 4 GB gacha." },
      { q: "Spikerlar va xulosa ham boʻladimi?", a: "Ha. Yuklangan yozuv jonli uchrashuv bilan bir xil jarayondan oʻtadi: spikerlar bilan transkripsiya, AI xulosa, qarorlar va vazifalar." },
      { q: "Qaysi tillar qoʻllab-quvvatlanadi?", a: "Oʻzbek, rus, ingliz va arab tillari. Til oʻzi aniqlanadi." },
      { q: "Yuklash daqiqalarni sarflaydimi?", a: "Ha. Qayta ishlash tarifingizdagi daqiqalardan ayriladi. Bepul tarifda oyiga 60 daqiqa bor. Daqiqa yoki joy tugasa, ilova yangi fayl qabul qilmaydi." },
      { q: "Telefonda yuklasam boʻladimi?", a: "Yuklash veb-ilovada. Telefonda uchrashuvni toʻgʻridan-toʻgʻri yozib olish uchun Diktofon sahifasiga qarang." },
      { q: "Yuklangan faylni oʻchirish mumkinmi?", a: "Ha. Yuklamani oʻchirsangiz, fayl, transkripsiya, xulosa va yozuv butunlay oʻchadi. Buni qaytarib boʻlmaydi." },
    ],
    solutions: ["hr-interviews", "education", "sales-calls"],
    final: {
      title: "Yozuvlaringizni qidiriladigan matnga aylantiring.",
      body: "Veb-ilovada ochib, birinchi faylni yuklang. Bepul tarifda oyiga 60 daqiqa bor.",
      secondary: { label: "Telefonda yozib olish", to: "recorder" },
    },
  },
  ru: {
    name: "Транскрибация",
    menuLine: "Загрузите аудио или видео и получите текст и резюме.",
    card: "Текст со спикерами и резюме из готовой записи.",
    metaTitle: "Расшифровка аудио и видео в текст на узбекском и русском",
    metaDesc: "Загрузите аудио или видео: Dicta вернёт расшифровку со спикерами и AI-резюме. Узбекский, русский, английский и арабский. Файл до 4 ГБ.",
    h1: "Узбекская и русская речь в текст из любой записи, по спикерам",
    sub: "Есть аудио или видеозапись? Загрузите её: Dicta расшифрует речь по спикерам и напишет резюме.",
    heroShot: "upload",
    heroShotAlt: "Страница загрузки в веб-приложении Dicta",
    heroCta: { label: "Загрузить файл", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "От записи до текста, с которым можно работать",
        items: [
          { t: "И аудио, и видео", d: "Запись из другого сервиса, диктофона или телефона: подойдёт любой аудио или видеофайл." },
          { t: "Спикеры разделены", d: "В тексте видно, кто что сказал, и не нужно читать сплошное полотно." },
          { t: "Язык определяется сам", d: "Узбекский, русский, английский и арабский. Выбирать язык речи не нужно." },
          { t: "Тот же результат, что у живой встречи", d: "Расшифровка, AI-резюме, решения и задачи готовятся так же, как после обычной встречи." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Результат рядом с записью",
        body: "Откройте готовую расшифровку, ищите по тексту и копируйте нужное. Резюме, задачи и AI-чат находятся там же.",
        points: [
          "Каждая реплика с временем и именем спикера",
          "Вся расшифровка копируется одним нажатием",
          "Резюме, расшифровка и задачи на отдельных вкладках",
          "По записи можно задавать вопросы в AI-чате",
        ],
        shot: "transcript",
        shotAlt: "Расшифровка Dicta со спикерами",
        flip: true,
      },
      {
        kind: "steps",
        title: "Как работает загрузка",
        steps: [
          { t: "Выберите файл", d: "На странице загрузок в веб-приложении перетащите файл или выберите его. Файл уходит прямо в хранилище, поэтому большие записи проходят." },
          { t: "Dicta обрабатывает", d: "Из видео извлекается звук, речь превращается в текст, голоса разделяются и пишется резюме. Каждый этап виден по ходу." },
          { t: "Откройте результат", d: "Когда всё готово, читайте расшифровку, резюме и задачи или задавайте вопросы в AI-чате." },
        ],
      },
    ],
    signature: {
      uploadToText: {
        eyebrow: "Загрузка, обработка, текст",
        title: "Файл на входе, текст со спикерами на выходе.",
        body: "Формат и размер понятны: любой аудио или видеофайл, до 4 ГБ каждый. Остальное делает Dicta и показывает каждый этап.",
        dropTitle: "Перетащите файл, чтобы начать",
        formats: "MP3, M4A, WAV, MP4, MOV и другие аудио и видеофайлы",
        limit: "До 4 ГБ на файл",
        file,
        stages: ["Загрузка", "Извлечение аудио", "Транскрипция", "Определяем говорящих", "Подготовка резюме", "Готово"],
        transcript: "Расшифровка",
        speakers: "3 спикера",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "В этом месяце мы выполнили девяносто два процента плана." },
          { who: "Rustam", time: stamps[1], text: "В Ташкенте отменённые заказы объясняются задержкой доставки." },
          { who: "Aziz", time: stamps[2], text: "Давайте предложим этим клиентам бесплатную доставку." },
        ],
        summary: "Резюме",
        summaryLine: "Причина отмен найдена, предложение о бесплатной доставке принято.",
        sample: "Запись приведена как пример.",
      },
    } satisfies TranscribeSignatureCopy,
    faq: [
      { q: "Какие файлы можно загрузить?", a: "Любые аудио и видеофайлы, например MP3, M4A, WAV, MP4 или MOV. Размер файла до 4 ГБ." },
      { q: "Будут ли спикеры и резюме?", a: "Да. Загруженная запись проходит тот же путь, что и живая встреча: расшифровка со спикерами, AI-резюме, решения и задачи." },
      { q: "Какие языки поддерживаются?", a: "Узбекский, русский, английский и арабский. Язык определяется автоматически." },
      { q: "Тратит ли загрузка минуты?", a: "Да. Обработка списывает минуты вашего тарифа. На бесплатном тарифе их 60 в месяц. Если минуты или место закончились, приложение не примет новый файл." },
      { q: "Можно ли загрузить файл с телефона?", a: "Загрузка работает в веб-приложении. Чтобы записать встречу прямо на телефон, откройте страницу Диктофона." },
      { q: "Можно ли удалить загруженный файл?", a: "Да. Если удалить загрузку, файл, расшифровка, резюме и запись исчезают насовсем. Это нельзя отменить." },
    ],
    solutions: ["hr-interviews", "education", "sales-calls"],
    final: {
      title: "Превратите записи в текст, по которому можно искать.",
      body: "Откройте веб-приложение и загрузите первый файл. На бесплатном тарифе доступно 60 минут в месяц.",
      secondary: { label: "Запись с телефона", to: "recorder" },
    },
  },
  en: {
    name: "Transcribe",
    menuLine: "Upload audio or video and get a transcript and a summary.",
    card: "A transcript with speakers and a summary from a finished recording.",
    metaTitle: "Uzbek transcription: audio and video to text, by speaker",
    metaDesc: "Upload an audio or video file: Dicta returns a transcript with speakers and an AI summary. Uzbek, Russian, English and Arabic. Files up to 4 GB.",
    h1: "Uzbek speech to text from any recording, every speaker labelled",
    sub: "Already have the audio or video? Upload it and Dicta transcribes it by speaker and writes the summary.",
    heroShot: "upload",
    heroShotAlt: "The uploads page in the Dicta web app",
    heroCta: { label: "Upload a file", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "From a recording to text you can work with",
        items: [
          { t: "Audio or video", d: "A recording from another tool, a dictaphone or a phone: any audio or video file is accepted." },
          { t: "Speakers separated", d: "The text shows who said what, so you do not have to read one solid page." },
          { t: "Language detected for you", d: "Uzbek, Russian, English and Arabic. You do not pick the spoken language." },
          { t: "Same result as a live meeting", d: "The transcript, AI summary, decisions and tasks are prepared the way they are after a regular meeting." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "The result sits next to the recording",
        body: "Open the finished transcript, search it and copy what you need. The summary, the tasks and the AI chat are in the same place.",
        points: [
          "Every line with its time and speaker",
          "Copy the whole transcript in one click",
          "Summary, transcript and follow-ups on separate tabs",
          "Ask questions about the recording in AI chat",
        ],
        shot: "transcript",
        shotAlt: "A Dicta transcript with speakers",
        flip: true,
      },
      {
        kind: "steps",
        title: "How uploading works",
        steps: [
          { t: "Pick the file", d: "On the uploads page of the web app, drop a file or choose one. The file goes straight to storage, so large recordings get through." },
          { t: "Dicta processes it", d: "Audio is pulled out of video, speech becomes text, voices are told apart and the summary is written. Each stage is visible as it runs." },
          { t: "Open the result", d: "When it is ready, read the transcript, the summary and the tasks, or ask questions in AI chat." },
        ],
      },
    ],
    signature: {
      uploadToText: {
        eyebrow: "Upload, process, text",
        title: "A file goes in, a transcript with speakers comes out.",
        body: "The format and the size are simple: any audio or video file, up to 4 GB each. Dicta does the rest and shows every stage.",
        dropTitle: "Drop a file to begin",
        formats: "MP3, M4A, WAV, MP4, MOV and other audio and video files",
        limit: "Up to 4 GB per file",
        file,
        stages: ["Uploading", "Extracting audio", "Transcribing", "Identifying speakers", "Summarizing", "Ready"],
        transcript: "Transcript",
        speakers: "3 speakers",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "This month we hit ninety-two percent of the plan." },
          { who: "Rustam", time: stamps[1], text: "The cancelled orders in Tashkent came from late delivery." },
          { who: "Aziz", time: stamps[2], text: "Let's offer those customers free delivery on the next order." },
        ],
        summary: "Summary",
        summaryLine: "Cause of the cancellations found, free delivery offer agreed.",
        sample: "A sample recording, shown as an example.",
      },
    } satisfies TranscribeSignatureCopy,
    faq: [
      { q: "What kind of files can I upload?", a: "Any audio or video file, for example MP3, M4A, WAV, MP4 or MOV. A file can be up to 4 GB." },
      { q: "Will I get speakers and a summary?", a: "Yes. An uploaded recording goes through the same pipeline as a live meeting: a transcript with speakers, an AI summary, decisions and tasks." },
      { q: "Which languages are supported?", a: "Uzbek, Russian, English and Arabic. The language is detected automatically." },
      { q: "Does uploading use my minutes?", a: "Yes. Processing is taken from the minutes of your plan, and the Free plan has 60 a month. When minutes or storage run out, the app stops accepting new files." },
      { q: "Can I upload from my phone?", a: "Uploading is in the web app. To record a meeting straight on your phone, see the Recorder page." },
      { q: "Can I delete an uploaded file?", a: "Yes. Deleting an upload removes the file, the transcript, the summary and the recording for good. This cannot be undone." },
    ],
    solutions: ["hr-interviews", "education", "sales-calls"],
    final: {
      title: "Turn your recordings into searchable text.",
      body: "Open the web app and upload your first file. The Free plan includes 60 minutes a month.",
      secondary: { label: "Record on your phone", to: "recorder" },
    },
  },
  ar: {
    name: "التفريغ النصي",
    menuLine: "ارفع ملفًا صوتيًا أو مرئيًا لتحصل على نص وملخص.",
    card: "نص بالمتحدثين وملخص من تسجيل جاهز.",
    metaTitle: "تفريغ الصوت والفيديو إلى نص بالأوزبكية والعربية",
    metaDesc: "ارفع ملفًا صوتيًا أو مرئيًا: يعيد Dicta نصًا بالمتحدثين وملخصًا بالذكاء الاصطناعي. الأوزبكية والروسية والإنجليزية والعربية. حتى 4 جيجابايت.",
    h1: "حوّل الكلام الأوزبكي والعربي في أي تسجيل إلى نص، مع تمييز كل متحدث",
    sub: "لديك تسجيل صوتي أو مرئي؟ ارفعه وسيفرّغه Dicta حسب المتحدث ويكتب لك الملخص.",
    heroShot: "upload",
    heroShotAlt: "صفحة الرفع في تطبيق Dicta على الويب",
    heroCta: { label: "ارفع ملفًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "من التسجيل إلى نص يمكنك العمل به",
        items: [
          { t: "صوت أو فيديو", d: "تسجيل من أداة أخرى أو جهاز تسجيل أو هاتف: يُقبل أي ملف صوتي أو مرئي." },
          { t: "المتحدثون منفصلون", d: "يُظهر النص من قال ماذا، فلا تحتاج إلى قراءة صفحة واحدة متصلة." },
          { t: "تُكتشف اللغة تلقائيًا", d: "الأوزبكية والروسية والإنجليزية والعربية. لا تحتاج إلى اختيار لغة الكلام." },
          { t: "النتيجة نفسها كالاجتماع المباشر", d: "يُجهَّز النص والملخص والقرارات والمهام كما بعد أي اجتماع عادي." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "النتيجة بجانب التسجيل",
        body: "افتح النص الجاهز وابحث فيه وانسخ ما تحتاجه. الملخص والمهام والدردشة بالذكاء الاصطناعي في المكان نفسه.",
        points: [
          "كل سطر مع وقته واسم متحدثه",
          "نسخ النص كاملًا بنقرة واحدة",
          "الملخص والنص والمتابعات في تبويبات منفصلة",
          "اطرح أسئلة عن التسجيل في دردشة الذكاء الاصطناعي",
        ],
        shot: "transcript",
        shotAlt: "نص من Dicta مع المتحدثين",
        flip: true,
      },
      {
        kind: "steps",
        title: "كيف يعمل الرفع",
        steps: [
          { t: "اختر الملف", d: "في صفحة الملفات المرفوعة بتطبيق الويب، أفلت الملف أو اخترْه. يُرفع الملف مباشرة إلى التخزين، فتمرّ التسجيلات الكبيرة." },
          { t: "يعالجه Dicta", d: "يُستخرج الصوت من الفيديو ويتحول الكلام إلى نص وتُفصل الأصوات ويُكتب الملخص. تظهر كل مرحلة أثناء سيرها." },
          { t: "افتح النتيجة", d: "عند الانتهاء اقرأ النص والملخص والمهام، أو اطرح أسئلة في دردشة الذكاء الاصطناعي." },
        ],
      },
    ],
    signature: {
      uploadToText: {
        eyebrow: "رفع ومعالجة ونص",
        title: "يدخل ملف ويخرج نص بالمتحدثين.",
        body: "الصيغة والحجم واضحان: أي ملف صوتي أو مرئي، حتى 4 جيجابايت للملف. يتولى Dicta الباقي ويعرض كل مرحلة.",
        dropTitle: "أفلت ملفًا للبدء",
        formats: "‏MP3 وM4A وWAV وMP4 وMOV وغيرها من الملفات الصوتية والمرئية",
        limit: "حتى 4 جيجابايت للملف",
        file,
        stages: ["جارٍ الرفع", "استخراج الصوت", "التفريغ النصي", "تحديد المتحدثين", "جارٍ التلخيص", "جاهز"],
        transcript: "النص",
        speakers: "3 متحدثين",
        lines: [
          { who: "Dilnoza", time: stamps[0], text: "حققنا هذا الشهر اثنين وتسعين بالمئة من الخطة." },
          { who: "Rustam", time: stamps[1], text: "سبب الطلبات الملغاة في طشقند هو تأخر التوصيل." },
          { who: "Aziz", time: stamps[2], text: "لنعرض على هؤلاء العملاء توصيلًا مجانيًا في طلبهم القادم." },
        ],
        summary: "الملخص",
        summaryLine: "عُرف سبب الإلغاءات واتُّفق على عرض التوصيل المجاني.",
        sample: "تسجيل نموذجي يُعرض كمثال.",
      },
    } satisfies TranscribeSignatureCopy,
    faq: [
      { q: "ما الملفات التي يمكنني رفعها؟", a: "أي ملف صوتي أو مرئي مثل MP3 وM4A وWAV وMP4 وMOV. ويصل حجم الملف إلى 4 جيجابايت." },
      { q: "هل أحصل على المتحدثين والملخص؟", a: "نعم. يمر التسجيل المرفوع بالمسار نفسه الذي يمر به الاجتماع المباشر: نص بالمتحدثين وملخص بالذكاء الاصطناعي وقرارات ومهام." },
      { q: "ما اللغات المدعومة؟", a: "الأوزبكية والروسية والإنجليزية والعربية. وتُكتشف اللغة تلقائيًا." },
      { q: "هل يستهلك الرفع دقائقي؟", a: "نعم. تُخصم المعالجة من دقائق باقتك، وفي الباقة المجانية 60 دقيقة شهريًا. وإذا نفدت الدقائق أو المساحة يتوقف التطبيق عن قبول ملفات جديدة." },
      { q: "هل أستطيع الرفع من هاتفي؟", a: "الرفع متاح في تطبيق الويب. ولتسجيل اجتماع مباشرة على هاتفك راجع صفحة المسجّل." },
      { q: "هل أستطيع حذف ملف مرفوع؟", a: "نعم. يؤدي حذف الرفع إلى إزالة الملف والنص والملخص والتسجيل نهائيًا، ولا يمكن التراجع عن ذلك." },
    ],
    solutions: ["hr-interviews", "education", "sales-calls"],
    final: {
      title: "حوّل تسجيلاتك إلى نص قابل للبحث.",
      body: "افتح تطبيق الويب وارفع أول ملف. تتضمن الباقة المجانية 60 دقيقة شهريًا.",
      secondary: { label: "سجّل على هاتفك", to: "recorder" },
    },
  },
};
