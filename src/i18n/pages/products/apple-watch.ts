// Copy for /products/apple-watch/. Facts verified against the Apple Watch app
// (watchOS 11): it records 30-second AAC parts with its own microphone and hands
// each to the iPhone; it never talks to the Dicta API and holds no token. Its
// screens are drawn in HTML and CSS (the only capture we own is an old Uzbek one).
// The watch UI has uz/ru/en strings; Arabic falls back to English on the watch
// itself.
import type { ProductCopyModule } from "./types";

export interface WatchLabels {
  record: string;
  hint: string;
  recording: string;
  stop: string;
  onIphone: string;
  recordOnIphone: string;
  iphoneRecording: string;
}

export interface WristControlsCopy {
  eyebrow: string;
  title: string;
  body: string;
  labels: WatchLabels;
  screens: { t: string; d: string }[];
  handoffTitle: string;
  handoff: { t: string; d: string }[];
  example: string;
}

export interface WatchSignatureCopy {
  hero: { note: string };
  wrist: WristControlsCopy;
}

const labelsEn: WatchLabels = {
  record: "Record",
  hint: "Record a meeting from your wrist",
  recording: "Recording",
  stop: "Stop",
  onIphone: "On iPhone",
  recordOnIphone: "Record on iPhone",
  iphoneRecording: "iPhone is recording",
};

export const appleWatch: ProductCopyModule = {
  uz: {
    name: "Apple Watch",
    menuLine: "Yozuvni bilagingizdan boshlang va toʻxtating.",
    card: "Soatda yozing yoki iPhone yozuvini bilakdan boshqaring.",
    metaTitle: "Apple Watch’da uchrashuvlarni yozib olish",
    metaDesc: "Apple Watch uchun Dicta soat mikrofonida yozadi, iPhone yozuvini boshlaydi va toʻxtatadi, audioni transkripsiya va xulosa uchun iPhone’ga yuboradi.",
    h1: "Uchrashuvni bilagingizdan yozib oling",
    sub: "Yozish uchun soatga bosing yoki uni iPhone’dagi Dicta diktofonining pulti sifatida ishlating. Audio telefonga yetadi, transkripsiya va xulosa orqasidan keladi.",
    heroShot: "watch",
    heroShotAlt: "Apple Watch’dagi Dicta uchrashuv yozilayotganda",
    heroCta: { label: "Ilovani yuklab olish", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Telefon qoʻl ostida boʻlmagan onlar uchun",
        items: [
          { t: "Telefonsiz yozish", d: "Soatning oʻz mikrofoni bor. Yozuvni stol yonida boshlang, telefon esa sumkada qolaversin." },
          { t: "iPhone uchun pult", d: "Telefondagi yozuvni bilakdan boshlang va toʻxtating, uning taymeri soatda ham koʻrinadi." },
          { t: "Aloqadan chiqsangiz ham yoʻqolmaydi", d: "Audio soatdan 30 soniyalik boʻlaklarda chiqadi. Telefon uzoqda paytida yozilgan boʻlak u qaytib kelganda yetkaziladi." },
          { t: "Soat siferblatidan bir bosish", d: "Dicta komplikatsiyasi yoki Smart Stack kartasini qoʻshing, yoki Siri va Shortcuts’dan foydalaning. Apple Watch Ultra’da Action Button ham ishlaydi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Xulosa iPhone’ingizda paydo boʻladi",
        body: "Toʻxtatganingizda soat oxirgi boʻlakni yuboradi va nechta boʻlak telefonga yetganini koʻrsatadi. iPhone audioni oʻz yozuvlari bilan bir xil navbat orqali yuklaydi, transkripsiya, gapiruvchilar va AI xulosa esa uchrashuvlaringizda paydo boʻladi.",
        points: [
          "Soat oʻzi hisobga kirmaydi: iPhone’dagi akkauntdan foydalanadi",
          "Soatdagi “Soʻnggi yozuvlar” roʻyxatida har bir yozuvning yuborilish holati bor",
          "Transkripsiya va vazifalar uchun uchrashuvni iPhone yoki veb-ilovada oching",
        ],
        shot: "m-recap",
        shotAlt: "Dicta ilovasida soatdan yozilgan uchrashuv xulosasi",
      },
      {
        kind: "steps",
        title: "Sozlash uch qadamda",
        steps: [
          { t: "iPhone’da Dicta’ga kiring", d: "Dicta ilovasiga iPhone’da kiring. Soat ilovasi watchOS 11 yoki undan yangi versiyali Apple Watch’da ishlaydi." },
          { t: "Yozishni bosing", d: "Soatda Dicta’ni oching yoki komplikatsiyani bosing. Taymer va daraja koʻrsatkichi mikrofon yoqilganini bildiradi." },
          { t: "Toʻxtating va yuborilishini kuting", d: "“Toʻxtatish”ni bosing. Soat audioni iPhone’ga yuboradi, qayta ishlash tugagach xulosa oʻsha yerda paydo boʻladi." },
        ],
      },
    ],
    signature: {
      hero: { note: "iPhone’da Dicta hisobi kerak. Bepul tarif, karta shart emas." },
      wrist: {
        eyebrow: "Bilakdagi boshqaruv",
        title: "Soatda yozing yoki undan iPhone’ni boshqaring.",
        body: "Hamma narsa uchta ekranga sigʻadi. Bosh ekranda katta yozish tugmasi va iPhone diktofoni kartasi bor. Yozayotganingizda soat taymer va jonli daraja koʻrsatkichini chiqaradi. Telefon yozayotgan boʻlsa, uning taymeri soatda toʻxtatish tugmasi bilan koʻrinadi.",
        labels: {
          record: "Yozish",
          hint: "Uchrashuvni soatdan yozing",
          recording: "Yozilmoqda",
          stop: "Toʻxtatish",
          onIphone: "iPhone’da",
          recordOnIphone: "iPhone’da yozish",
          iphoneRecording: "iPhone yozmoqda",
        },
        screens: [
          { t: "Bosh ekran", d: "Soatda yozing yoki pastdagi kartadan iPhone diktofonini ishga tushiring." },
          { t: "Soatda yozish", d: "Taymer, kirish darajasi va toʻxtatish. Audio gapirayotganingizda 30 soniyalik boʻlaklarga boʻlinadi." },
          { t: "iPhone’da yozish", d: "Telefonning oʻz taymeri soatda aks etadi. Uni bilakdan toʻxtating." },
        ],
        handoffTitle: "Audio iPhone’ga qanday yetadi",
        handoff: [
          { t: "Boʻlaklar soatdan chiqadi", d: "Soat har 30 soniyada boʻlakni yopib, iPhone’ga topshiradi. Nechta boʻlak yetganini soatning oʻzi koʻrsatadi." },
          { t: "iPhone yuklaydi", d: "Telefon audioni oʻz yozuvlari kabi navbatga qoʻyadi, shuning uchun aloqadan tashqarida yozilgan boʻlak ham baribir yetib keladi." },
          { t: "Xulosa paydo boʻladi", d: "Qayta ishlashdan keyin transkripsiya va xulosa iPhone va veb-ilovadagi uchrashuvlaringizda turadi." },
        ],
        example: "Soat ekranlarining rasmi. Soat iPhone ilovasida tanlangan tilga mos keladi.",
      },
    } satisfies WatchSignatureCopy,
    faq: [
      { q: "Apple Watch ilovasi iPhone’siz ishlaydimi?", a: "Yozish faqat soatning oʻzida ishlaydi. Har bir 30 soniyalik boʻlak navbatga turadi va iPhone yaqinlashganda unga topshiriladi. Yuklash va qayta ishlashni iPhone bajaradi, shuning uchun transkripsiya audio telefonga yetgandan keyin tayyor boʻladi." },
      { q: "Menga nima kerak?", a: "Dicta’ga kirilgan iPhone va watchOS 11 yoki undan yangi versiyali Apple Watch. iPhone ilovasidan chiqilgan boʻlsa, soat avval oʻsha yerda kirishni soʻraydi." },
      { q: "Soatdan iPhone yozuvini boshlasam boʻladimi?", a: "Ha. “iPhone’da” kartasi telefon diktofonini boshlaydi va toʻxtatadi. Telefonda Dicta ochiq boʻlmasa, soʻrov navbatda turadi va ilovani ochishingiz bilan bajariladi." },
      { q: "Action Button yoki Siri ishlaydimi?", a: "Ha. Dicta Siri, Shortcuts va Apple Watch Ultra’dagi Action Button bilan ishlaydigan “Yozish” va “Toʻxtatish” buyruqlarini qoʻshadi. “Yozish” ilovani ochadi, chunki watchOS mikrofonni faqat ekrandagi ilovaga beradi." },
      { q: "Soat qaysi tillarda koʻrinadi?", a: "Oʻzbek, rus va ingliz tillarida, iPhone ilovasidagi tilga qarab. Arabcha soatda hali tarjima qilinmagan, shuning uchun inglizcha koʻrinadi. Transkripsiya va xulosa esa odatdagidek toʻrt tilda ishlaydi." },
      { q: "Soatda joy kam boʻlsa ogohlantiradimi?", a: "Ha. Soat xotirasi toʻlib borayotgan boʻlsa, ekranda ogohlantirish chiqadi." },
    ],
    solutions: ["offline-meetings", "round-table", "education"],
    final: {
      title: "Telefonni choʻntakda qoldiring.",
      body: "iPhone uchun Dicta’ni oling va bilagingizdan yozing. Bepul tarif, karta shart emas.",
      secondary: { label: "Telefonda yozasizmi? Diktofonni koʻring", to: "recorder" },
    },
  },
  ru: {
    name: "Apple Watch",
    menuLine: "Запуск и остановка записи с запястья.",
    card: "Запись на часах или управление записью на iPhone.",
    metaTitle: "Запись встреч на Apple Watch",
    metaDesc: "Dicta для Apple Watch пишет на микрофон часов, запускает и останавливает запись на iPhone и передаёт звук на телефон для расшифровки и резюме.",
    h1: "Записывайте встречу с запястья",
    sub: "Нажмите на часы, чтобы записать, или используйте их как пульт диктофона Dicta на iPhone. Звук уходит на телефон, а расшифровка и резюме приходят следом.",
    heroShot: "watch",
    heroShotAlt: "Dicta на Apple Watch во время записи встречи",
    heroCta: { label: "Скачать приложение", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Для моментов, когда телефон не под рукой",
        items: [
          { t: "Запись без телефона", d: "У часов свой микрофон. Начните запись за столом, а телефон оставьте в сумке." },
          { t: "Пульт для iPhone", d: "Запускайте и останавливайте запись на телефоне с запястья, его таймер отображается и на часах." },
          { t: "Ничего не теряется вне зоны связи", d: "Звук уходит с часов частями по 30 секунд. Часть, записанная пока телефон был далеко, доставляется, когда он снова рядом." },
          { t: "Одно касание с циферблата", d: "Добавьте комплекцию или карточку Smart Stack Dicta либо используйте Siri и «Команды». На Apple Watch Ultra работает и кнопка действия." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Итоги появляются на iPhone",
        body: "Когда вы останавливаете запись, часы отправляют последнюю часть и показывают, сколько частей дошло до телефона. iPhone загружает звук той же очередью, что и собственные записи, а расшифровка, спикеры и ИИ-резюме появляются среди ваших встреч.",
        points: [
          "Часы не входят в аккаунт сами: они используют вход на вашем iPhone",
          "В списке «Недавние записи» на часах у каждой записи виден статус отправки",
          "Расшифровку и задачи смотрите во встрече на iPhone или в веб-приложении",
        ],
        shot: "m-recap",
        shotAlt: "Резюме встречи, записанной с часов, в приложении Dicta",
      },
      {
        kind: "steps",
        title: "Настройка в три шага",
        steps: [
          { t: "Войдите в Dicta на iPhone", d: "Войдите в приложение Dicta на iPhone. Приложение для часов работает на Apple Watch с watchOS 11 и новее." },
          { t: "Нажмите «Записать»", d: "Откройте Dicta на часах или коснитесь комплекции. Таймер и индикатор уровня показывают, что микрофон включён." },
          { t: "Остановите и дождитесь отправки", d: "Нажмите «Стоп». Часы отправят звук на iPhone, и после обработки итоги появятся там." },
        ],
      },
    ],
    signature: {
      hero: { note: "Нужен аккаунт Dicta на iPhone. Бесплатный тариф, карта не нужна." },
      wrist: {
        eyebrow: "Управление с запястья",
        title: "Записывайте на часах или управляйте iPhone с них.",
        body: "Всё помещается в три экрана. На главном есть большая кнопка записи и карточка диктофона iPhone. Во время записи часы показывают таймер и живой уровень звука. Если пишет телефон, его таймер дублируется на часах вместе с кнопкой «Стоп».",
        labels: {
          record: "Записать",
          hint: "Запишите встречу с часов",
          recording: "Идёт запись",
          stop: "Стоп",
          onIphone: "На iPhone",
          recordOnIphone: "Записать на iPhone",
          iphoneRecording: "iPhone записывает",
        },
        screens: [
          { t: "Главный экран", d: "Пишите на часах или запустите диктофон iPhone с карточки ниже." },
          { t: "Запись на часах", d: "Таймер, уровень входного сигнала и «Стоп». Пока вы говорите, звук режется на части по 30 секунд." },
          { t: "Запись на iPhone", d: "Собственный таймер телефона отражается на часах. Остановите его с запястья." },
        ],
        handoffTitle: "Как звук попадает на iPhone",
        handoff: [
          { t: "Части уходят с часов", d: "Каждые 30 секунд часы закрывают часть и передают её iPhone. Сколько частей дошло, видно прямо на часах." },
          { t: "iPhone загружает", d: "Телефон ставит звук в очередь, как свои записи, поэтому часть, записанная вне зоны связи, всё равно дойдёт." },
          { t: "Появляются итоги", d: "После обработки расшифровка и резюме лежат среди ваших встреч на iPhone и в вебе." },
        ],
        example: "Рисунок экранов часов. Часы следуют языку, выбранному в приложении на iPhone.",
      },
    } satisfies WatchSignatureCopy,
    faq: [
      { q: "Работает ли приложение для Apple Watch без iPhone?", a: "Записывать можно на одних часах. Каждая часть по 30 секунд встаёт в очередь и передаётся на iPhone, когда он рядом. Загрузку и обработку выполняет iPhone, поэтому расшифровка готова после того, как звук дошёл до телефона." },
      { q: "Что мне нужно?", a: "iPhone с выполненным входом в Dicta и Apple Watch с watchOS 11 или новее. Если на iPhone вы вышли из аккаунта, часы сначала попросят войти там." },
      { q: "Можно запустить запись на iPhone с часов?", a: "Да. Карточка «На iPhone» запускает и останавливает диктофон телефона. Если Dicta на телефоне не открыта, запрос ждёт в очереди и выполняется, как только вы откроете приложение." },
      { q: "Работают ли кнопка действия и Siri?", a: "Да. Dicta добавляет команды «Записать» и «Стоп» для Siri, «Команд» и кнопки действия на Apple Watch Ultra. «Записать» открывает приложение, потому что watchOS отдаёт микрофон только приложению на экране." },
      { q: "На каких языках интерфейс часов?", a: "На узбекском, русском и английском, по языку приложения на iPhone. Арабский на часах пока не переведён, поэтому там английский. Расшифровка и резюме, как обычно, работают на четырёх языках." },
      { q: "Предупредят ли, если на часах мало места?", a: "Да. Когда память часов заканчивается, на экране появляется предупреждение." },
    ],
    solutions: ["offline-meetings", "round-table", "education"],
    final: {
      title: "Оставьте телефон в кармане.",
      body: "Установите Dicta на iPhone и записывайте с запястья. Бесплатный тариф, карта не нужна.",
      secondary: { label: "Пишете на телефон? Смотрите диктофон", to: "recorder" },
    },
  },
  en: {
    name: "Apple Watch",
    menuLine: "Start and stop a recording from your wrist.",
    card: "Record on the watch or run the iPhone recorder from your wrist.",
    metaTitle: "Record meetings from your Apple Watch",
    metaDesc: "Dicta for Apple Watch records with the watch microphone, controls the iPhone recorder, and hands the audio to your iPhone for the transcript and summary.",
    h1: "Record a meeting from your wrist",
    sub: "Tap the watch to record, or use it as a remote for the Dicta recorder on your iPhone. The audio goes to your phone, and the transcript and summary follow.",
    heroShot: "watch",
    heroShotAlt: "Dicta on Apple Watch while a meeting is being recorded",
    heroCta: { label: "Get the app", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "For the moments when a phone is out of reach",
        items: [
          { t: "Record without the phone", d: "The watch has its own microphone. Start a recording at the table and leave the phone in your bag." },
          { t: "A remote for the iPhone", d: "Start and stop the phone recorder from your wrist, and see its timer mirrored on the watch." },
          { t: "Nothing lost out of range", d: "Audio leaves the watch in 30-second parts. A part recorded while the phone was away is delivered when it comes back." },
          { t: "One tap from the watch face", d: "Add the Dicta complication or Smart Stack card, or use Siri and Shortcuts. The Action Button on Apple Watch Ultra works too." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "The recap lands on your iPhone",
        body: "When you stop, the watch sends the last part and shows how many parts have reached the phone. The iPhone uploads the audio through the same queue as its own recordings, and the transcript, speakers and AI summary appear in your meetings.",
        points: [
          "The watch never signs in by itself: it uses the account on your iPhone",
          "The Recent list on the watch shows the sync status of each take",
          "Open the meeting on iPhone or the web for the transcript and tasks",
        ],
        shot: "m-recap",
        shotAlt: "Recap of a meeting recorded from the watch, in the Dicta app",
      },
      {
        kind: "steps",
        title: "Set up in three steps",
        steps: [
          { t: "Sign in on your iPhone", d: "Sign in to the Dicta app on your iPhone. The watch app runs on an Apple Watch with watchOS 11 or later." },
          { t: "Tap Record", d: "Open Dicta on the watch or tap the complication. A timer and a level meter show that the microphone is live." },
          { t: "Stop and let it sync", d: "Tap Stop. The watch sends the audio to the iPhone, and the recap appears there when processing ends." },
        ],
      },
    ],
    signature: {
      hero: { note: "Needs a Dicta account on your iPhone. Free plan, no card required." },
      wrist: {
        eyebrow: "Wrist controls",
        title: "Record on the watch, or run the iPhone from it.",
        body: "Three screens cover everything. The home screen has a big Record button and a card for the iPhone recorder. While you record, the watch shows the timer and a live level. When the phone is recording, its timer is mirrored on the watch with a Stop button.",
        labels: labelsEn,
        screens: [
          { t: "Home", d: "Record on the watch, or start the iPhone recorder from the card below." },
          { t: "Recording on the watch", d: "Timer, input level and Stop. The audio is cut into 30-second parts as you speak." },
          { t: "Recording on the iPhone", d: "The phone's own timer, mirrored on the watch. Stop it from your wrist." },
        ],
        handoffTitle: "How the audio gets to your iPhone",
        handoff: [
          { t: "Parts leave the watch", d: "Every 30 seconds the watch closes a part and hands it to the iPhone. The watch shows how many parts have arrived." },
          { t: "The iPhone uploads", d: "The phone queues the audio like its own recordings, so a part made out of range still arrives." },
          { t: "The recap appears", d: "After processing, the transcript and summary sit in your meetings on iPhone and on the web." },
        ],
        example: "Illustration of the watch screens. The watch follows the language set in the iPhone app.",
      },
    } satisfies WatchSignatureCopy,
    faq: [
      { q: "Does the Apple Watch app work without the iPhone?", a: "Recording works on the watch alone. Each 30-second part is queued and handed to the iPhone when it is in range, and the iPhone does the upload and processing. The transcript is therefore ready once the audio has reached the phone." },
      { q: "What do I need?", a: "An iPhone with Dicta signed in and an Apple Watch running watchOS 11 or later. If the iPhone app is signed out, the watch asks you to sign in there first." },
      { q: "Can I start the iPhone recorder from the watch?", a: "Yes. The On iPhone card starts and stops the phone's recorder. If Dicta is not open on the phone, the request waits in a queue and runs as soon as you open the app." },
      { q: "Can I use the Action Button or Siri?", a: "Yes. Dicta adds Record and Stop shortcuts that work with Siri, Shortcuts and the Action Button on Apple Watch Ultra. Record opens the app, because watchOS gives the microphone only to an app that is on screen." },
      { q: "Which languages does the watch show?", a: "Uzbek, Russian and English, following the language of the iPhone app. Arabic is not translated on the watch yet, so it shows English. The transcript and summary still work in all four languages." },
      { q: "Does the watch warn me when its storage is low?", a: "Yes. When the watch is running out of space, it shows a warning on screen." },
    ],
    solutions: ["offline-meetings", "round-table", "education"],
    final: {
      title: "Leave the phone in your pocket.",
      body: "Get Dicta for iPhone and record from your wrist. Free plan, no card required.",
      secondary: { label: "Recording with the phone? See the recorder", to: "recorder" },
    },
  },
  ar: {
    name: "Apple Watch",
    menuLine: "ابدأ التسجيل وأوقفه من معصمك.",
    card: "سجّل على الساعة أو شغّل مسجّل iPhone من معصمك.",
    metaTitle: "سجّل اجتماعاتك من Apple Watch",
    metaDesc: "يسجّل Dicta على Apple Watch بميكروفون الساعة، ويبدأ تسجيل iPhone ويوقفه، ويسلّم الصوت إلى هاتفك للحصول على النص والملخص.",
    h1: "سجّل اجتماعك من معصمك",
    sub: "المس الساعة لتبدأ التسجيل، أو استخدمها كجهاز تحكم بمسجّل Dicta على iPhone. ينتقل الصوت إلى هاتفك ثم يصل النص والملخص.",
    heroShot: "watch",
    heroShotAlt: "تطبيق Dicta على Apple Watch أثناء تسجيل اجتماع",
    heroCta: { label: "حمّل التطبيق", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "للحظات التي يكون فيها الهاتف بعيدًا",
        items: [
          { t: "تسجيل دون الهاتف", d: "للساعة ميكروفون خاص بها. ابدأ التسجيل على الطاولة واترك الهاتف في حقيبتك." },
          { t: "جهاز تحكم بالـ iPhone", d: "ابدأ تسجيل الهاتف وأوقفه من معصمك، ويظهر مؤقته على الساعة أيضًا." },
          { t: "لا يضيع شيء خارج النطاق", d: "يخرج الصوت من الساعة على أجزاء مدة كل منها 30 ثانية. والجزء الذي سُجّل والهاتف بعيد يصل حين يعود." },
          { t: "لمسة واحدة من واجهة الساعة", d: "أضف تعقيد Dicta أو بطاقة Smart Stack، أو استخدم Siri والاختصارات. ويعمل زر الإجراء في Apple Watch Ultra أيضًا." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "يصل الملخص إلى iPhone",
        body: "حين توقف التسجيل ترسل الساعة الجزء الأخير وتعرض عدد الأجزاء التي وصلت إلى الهاتف. يرفع iPhone الصوت عبر الطابور نفسه الذي تستخدمه تسجيلاته، ثم يظهر النص والمتحدثون وملخص الذكاء الاصطناعي ضمن اجتماعاتك.",
        points: [
          "لا تسجّل الساعة الدخول وحدها، بل تستخدم الحساب الموجود على iPhone",
          "تعرض قائمة التسجيلات الأخيرة على الساعة حالة إرسال كل تسجيل",
          "افتح الاجتماع على iPhone أو الويب لقراءة النص والمهام",
        ],
        shot: "m-recap",
        shotAlt: "ملخص اجتماع سُجّل من الساعة في تطبيق Dicta",
      },
      {
        kind: "steps",
        title: "الإعداد في ثلاث خطوات",
        steps: [
          { t: "سجّل الدخول على iPhone", d: "سجّل الدخول إلى تطبيق Dicta على iPhone. يعمل تطبيق الساعة على Apple Watch بنظام watchOS 11 أو أحدث." },
          { t: "المس تسجيل", d: "افتح Dicta على الساعة أو المس التعقيد. يدل المؤقت ومؤشر المستوى على أن الميكروفون يعمل." },
          { t: "أوقف وانتظر الإرسال", d: "المس إيقاف. ترسل الساعة الصوت إلى iPhone، وبعد المعالجة يظهر الملخص هناك." },
        ],
      },
    ],
    signature: {
      hero: { note: "يلزم حساب Dicta على iPhone. باقة مجانية دون بطاقة." },
      wrist: {
        eyebrow: "التحكم من المعصم",
        title: "سجّل على الساعة أو شغّل iPhone منها.",
        body: "ثلاث شاشات تكفي لكل شيء. في الشاشة الرئيسية زر تسجيل كبير وبطاقة لمسجّل iPhone. أثناء التسجيل تعرض الساعة المؤقت ومستوى الصوت مباشرة. وإذا كان الهاتف يسجّل ظهر مؤقته على الساعة مع زر إيقاف.",
        labels: labelsEn,
        screens: [
          { t: "الشاشة الرئيسية", d: "سجّل على الساعة، أو شغّل مسجّل iPhone من البطاقة في الأسفل." },
          { t: "التسجيل على الساعة", d: "المؤقت ومستوى الدخل وزر الإيقاف. يُقطَّع الصوت إلى أجزاء من 30 ثانية أثناء حديثك." },
          { t: "التسجيل على iPhone", d: "مؤقت الهاتف نفسه يظهر على الساعة. أوقفه من معصمك." },
        ],
        handoffTitle: "كيف يصل الصوت إلى iPhone",
        handoff: [
          { t: "تخرج الأجزاء من الساعة", d: "كل 30 ثانية تغلق الساعة جزءًا وتسلّمه إلى iPhone. وتعرض الساعة عدد الأجزاء التي وصلت." },
          { t: "يرفع iPhone الصوت", d: "يضع الهاتف الصوت في الطابور مثل تسجيلاته، فيصل حتى الجزء المسجّل خارج النطاق." },
          { t: "يظهر الملخص", d: "بعد المعالجة يوجد النص والملخص ضمن اجتماعاتك على iPhone وعلى الويب." },
        ],
        example: "رسم توضيحي لشاشات الساعة. واجهة الساعة نفسها تظهر بالإنجليزية في العربية.",
      },
    } satisfies WatchSignatureCopy,
    faq: [
      { q: "هل يعمل تطبيق Apple Watch دون iPhone؟", a: "يعمل التسجيل على الساعة وحدها. يدخل كل جزء مدته 30 ثانية في طابور ويُسلَّم إلى iPhone حين يكون قريبًا، ويتولى iPhone الرفع والمعالجة. لذلك يجهز النص بعد وصول الصوت إلى الهاتف." },
      { q: "ماذا أحتاج؟", a: "iPhone مسجَّل فيه الدخول إلى Dicta وساعة Apple Watch بنظام watchOS 11 أو أحدث. وإذا كان تطبيق iPhone مسجَّل الخروج فستطلب الساعة تسجيل الدخول هناك أولًا." },
      { q: "هل أبدأ تسجيل iPhone من الساعة؟", a: "نعم. تبدأ بطاقة iPhone مسجّل الهاتف وتوقفه. وإذا لم يكن Dicta مفتوحًا على الهاتف ينتظر الطلب في الطابور وينفَّذ بمجرد فتح التطبيق." },
      { q: "هل يعمل زر الإجراء أو Siri؟", a: "نعم. يضيف Dicta اختصارين للتسجيل والإيقاف يعملان مع Siri والاختصارات وزر الإجراء في Apple Watch Ultra. يفتح التسجيل التطبيق لأن watchOS لا تمنح الميكروفون إلا لتطبيق ظاهر على الشاشة." },
      { q: "بأي لغات تظهر الساعة؟", a: "بالأوزبكية والروسية والإنجليزية حسب لغة تطبيق iPhone. العربية غير مترجمة على الساعة بعد، لذلك تظهر بالإنجليزية. أما النص والملخص فيعملان بالعربية وباللغات الأخرى." },
      { q: "هل تنبّهني الساعة حين تقل مساحتها؟", a: "نعم. حين توشك مساحة الساعة على النفاد يظهر تحذير على الشاشة." },
    ],
    solutions: ["offline-meetings", "round-table", "education"],
    final: {
      title: "اترك الهاتف في جيبك.",
      body: "حمّل Dicta على iPhone وسجّل من معصمك. باقة مجانية دون بطاقة.",
      secondary: { label: "تسجّل بالهاتف؟ شاهد المسجّل", to: "recorder" },
    },
  },
};
