// Copy for /products/dictation-keyboard/. Facts verified against the apps and the
// dictation service: Dicta Voice is a dictation-only keyboard (hold the mic or tap
// once for hands-free; Android 12 or newer, iOS 17), it steps aside in number,
// phone, date, email and password fields, the iOS keyboard needs Full Access and
// starts a dictation session from the app because a keyboard extension cannot
// record, dictation is stateless (audio and text are discarded, only minutes are
// metered, billed by the second), and the languages are uz, ru, en and ar plus
// mixed and auto.
import type { ProductCopyModule } from "./types";

export interface KeyboardHeroCopy {
  contact: string;
  incoming: string;
  sent: string;
  draft: string;
  keyboard: string;
  listening: string;
  hint: string;
  note: string;
  sample: string;
}

export interface TypeVsSpeakCopy {
  eyebrow: string;
  title: string;
  body: string;
  typeLabel: string;
  typeNote: string;
  speakLabel: string;
  speakNote: string;
  keyboard: string;
  hint: string;
  message: string;
  sample: string;
}

export interface KeyboardSignatureCopy {
  hero: KeyboardHeroCopy;
  typeVsSpeak: TypeVsSpeakCopy;
}

export const dictationKeyboard: ProductCopyModule = {
  uz: {
    name: "Ovozli klaviatura",
    menuLine: "Istalgan ilovada yozish oʻrniga gapiring.",
    card: "iPhone va Android uchun ovozli klaviatura. Mikrofonni bosing, gapiring, qoʻyib yuboring.",
    metaTitle: "iPhone va Android uchun ovozli klaviatura",
    metaDesc: "Dicta Voice: iPhone va Android uchun diktovka klaviaturasi. Mikrofonni bosib gapiring, matn istalgan ilovaga tushadi. Oʻzbek, rus, ingliz, arab tillari.",
    h1: "Ovozli klaviatura: istalgan ilovada yozish oʻrniga gapiring",
    sub: "Dicta Voice bitta vazifali klaviatura: ovozingizni kursor turgan joyda matnga aylantiradi, xoh messenjer, xoh qaydlar, xoh pochta boʻlsin.",
    heroShotAlt: "Messenjerda ochilgan Dicta Voice klaviaturasi",
    heroCta: { label: "Ilovani yuklab olish", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Xabar yozish odatiga mos",
        items: [
          { t: "Istalgan ilovada ishlaydi", d: "Dicta Voice tizim klaviaturasi, shuning uchun messenjerga, qaydlarga, pochtaga va brauzerga yozadi, faqat Dictaning oʻzigagina emas." },
          { t: "Bosing, gapiring, qoʻyib yuboring", d: "Mikrofonni bosib turing va gapiring, soʻng qoʻyib yuboring. Qoʻl band boʻlsa, bir marta bosing va tugagach yana bosing." },
          { t: "Toʻrt til va aralash nutq", d: "Oʻzbek, rus, ingliz yoki arab tilida diktovka qiling. Gap tilni almashtirsa, aralash rejimni tanlang." },
          { t: "Matn bor, audio saqlanmaydi", d: "Dicta yozuvni matnga aylantiradi va audioni oʻchirib tashlaydi. Kutubxonangizda hech narsa qolmaydi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "steps",
        title: "Uch qadamda sozlang",
        steps: [
          { t: "Klaviaturani yoqing", d: "iPhone: Sozlamalar, Umumiy, Klaviatura, Klaviaturalar boʻlimida Dicta Voice qoʻshing va Toʻliq kirishga ruxsat bering. Android: Sozlamalar, Klaviaturalar boʻlimida Dicta Voice ni yoqing. Dicta ilovasi buni Sozlamalar, Dicta klaviaturasi sahifasida bosqichma-bosqich koʻrsatadi." },
          { t: "Mikrofonga ruxsat bering", d: "Dicta ruxsatni bir marta soʻraydi. Klaviatura faqat mikrofonni bosib turganingizda yoki bosganingizda yozadi." },
          { t: "Almashtiring va gapiring", d: "Istalgan matn maydonida globus tugmasini bosing, Dicta Voice ni tanlang va xabaringizni ayting. iPhone’da birinchi diktovka Dicta ilovasida qisqa seans ochadi, chunki iOS klaviaturaga mikrofondan foydalanishga ruxsat bermaydi." },
        ],
      },
      {
        kind: "benefits",
        title: "Bilib qoʻying",
        items: [
          { t: "Faqat diktovka", d: "Dicta Voice da harf tugmalari yoʻq. Yozish kerak boʻlsa, globus tugmasi odatiy klaviaturaga qaytaradi." },
          { t: "Kerak joyda chetga chiqadi", d: "Parol, elektron pochta, telefon, raqam va sana maydonlarida Dicta Voice sizni odatiy klaviaturaga qaytaradi." },
          { t: "Daqiqalar sekundlab hisoblanadi", d: "Diktovka ish maydoningiz daqiqalaridan sarflanadi, sekundlab hisoblanadi. Jim yozuvlar bepul." },
        ],
      },
    ],
    signature: {
      hero: {
        contact: "Dilnoza",
        incoming: "Manzilni yuborib yuborasizmi?",
        sent: "Hozir, tekshirib koʻraman.",
        draft: "Ofis Navoiy koʻchasi, 12-uyda.",
        keyboard: "Dicta Voice",
        listening: "Tinglamoqda",
        hint: "Gapirish uchun bosib turing",
        note: "iPhone va Android uchun. Matn kursor turgan joyga tushadi.",
        sample: "Namunaviy suhbat.",
      },
      typeVsSpeak: {
        eyebrow: "Yozish yoki gapirish",
        title: "Bir xil xabar, ikki yoʻl.",
        body: "Chap tomonda xabar harfma-harf terilmoqda. Oʻng tomonda esa xuddi shu xabar bir nafasda aytildi. Ikkalasi ham bir xil matn bilan tugaydi.",
        typeLabel: "Yozish",
        typeNote: "Har bir harf alohida bosiladi, xato qilsangiz tuzatasiz.",
        speakLabel: "Gapirish",
        speakNote: "Mikrofonni bosib gapirasiz, matn tayyor boʻladi.",
        keyboard: "Dicta Voice",
        hint: "Qoʻyib yuboring",
        message: "Oʻn daqiqa kechikaman, menisiz boshlayvering.",
        sample: "Namuna sifatida keltirilgan xabar.",
      },
    } satisfies KeyboardSignatureCopy,
    faq: [
      { q: "Qaysi telefonlarda ishlaydi?", a: "iOS 17 va undan yangi iPhone’larda hamda Android 12 va undan yangi telefonlarda. Dicta Voice alohida klaviatura boʻlib, uni tizim sozlamalarida qoʻshasiz." },
      { q: "Odatiy klaviaturamni almashtiradimi?", a: "Yoʻq. U faqat diktovka qiladi va harf tugmalari yoʻq. Gapirmoqchi boʻlsangiz globus tugmasi bilan unga oʻting, yozmoqchi boʻlsangiz qaytib keling." },
      { q: "Qaysi tillarda diktovka qilsa boʻladi?", a: "Oʻzbek, rus, ingliz va arab tillarida, shuningdek gap tilni almashtirganda aralash rejimda." },
      { q: "Bu bepulmi?", a: "Diktovka ish maydoningiz daqiqalaridan sarflanadi va sekundlab hisoblanadi, jim yozuvlar esa bepul. Daqiqalar tugasa, klaviatura buni aytadi va siz Dicta ilovasida qoʻshishingiz mumkin." },
      { q: "Yozuvlarim saqlanadimi?", a: "Yoʻq. Dicta yozuvni matnga aylantiradi va audioni oʻchirib tashlaydi. Diktovka kutubxonangizda uchrashuv yoki transkripsiya yaratmaydi." },
      { q: "iPhone’da nega Dicta ilovasi kerak?", a: "iOS klaviaturaga mikrofondan foydalanishga ruxsat bermaydi. Shuning uchun diktovka seansi yoqilganda yozuvni Dicta ilovasi oladi, klaviatura esa matnni joyiga qoʻyadi." },
    ],
    solutions: ["offline-meetings", "sales-calls", "education"],
    final: {
      title: "Keyingi xabaringizni yozmay, ayting.",
      body: "iPhone yoki Android’da Dicta Voice ni yoqing va navbatdagi xabaringizni diktovka qiling.",
      secondary: { label: "Butun uchrashuvni yozmoqchimisiz? Diktofonni koʻring", to: "recorder" },
    },
  },
  ru: {
    name: "Голосовая клавиатура",
    menuLine: "Говорите вместо набора текста в любом приложении.",
    card: "Голосовая клавиатура для iPhone и Android. Зажмите микрофон, скажите, отпустите.",
    metaTitle: "Голосовая клавиатура для iPhone и Android",
    metaDesc: "Dicta Voice: клавиатура-диктовка для iPhone и Android. Зажмите микрофон и говорите, текст появится в любом приложении. Четыре языка.",
    h1: "Голосовая клавиатура: говорите вместо набора в любом приложении",
    sub: "Dicta Voice: клавиатура с одной задачей, она превращает голос в текст там, где стоит курсор, в мессенджере, заметках или почте.",
    heroShotAlt: "Клавиатура Dicta Voice в мессенджере",
    heroCta: { label: "Скачать приложение", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Создана под привычку писать сообщения",
        items: [
          { t: "Работает в любом приложении", d: "Dicta Voice, системная клавиатура, поэтому пишет в мессенджеры, заметки, почту и браузер, а не только в Dicta." },
          { t: "Зажали, сказали, отпустили", d: "Удерживайте микрофон и говорите, затем отпустите. Заняты руки? Нажмите один раз, чтобы начать, и ещё раз, чтобы закончить." },
          { t: "Четыре языка и смешанная речь", d: "Диктуйте на узбекском, русском, английском или арабском. Если фраза меняет язык, выберите смешанный режим." },
          { t: "Есть текст, аудио не хранится", d: "Dicta превращает запись в текст и удаляет аудио. В вашей библиотеке ничего не остаётся." },
        ],
      },
      { kind: "signature" },
      {
        kind: "steps",
        title: "Настройка за три шага",
        steps: [
          { t: "Включите клавиатуру", d: "iPhone: Настройки, Основные, Клавиатура, Клавиатуры, добавьте Dicta Voice и разрешите полный доступ. Android: Настройки, Клавиатуры, включите Dicta Voice. Приложение Dicta проведёт по шагам в разделе «Настройки», «Клавиатура Dicta»." },
          { t: "Разрешите микрофон", d: "Dicta спросит один раз. Клавиатура записывает только пока вы держите или нажимаете микрофон." },
          { t: "Переключитесь и говорите", d: "В любом текстовом поле нажмите глобус, выберите Dicta Voice и скажите сообщение. На iPhone первая диктовка запускает короткий сеанс в приложении Dicta, потому что iOS не даёт клавиатуре пользоваться микрофоном." },
        ],
      },
      {
        kind: "benefits",
        title: "Что стоит знать",
        items: [
          { t: "Только диктовка", d: "В Dicta Voice нет букв. Когда нужно набрать текст, глобус вернёт обычную клавиатуру." },
          { t: "Отступает, где нужно", d: "В полях пароля, почты, телефона, числа и даты Dicta Voice возвращает вас к обычной клавиатуре." },
          { t: "Минуты считаются по секундам", d: "Диктовка расходует минуты рабочего пространства и считается по секундам. Тихие записи бесплатны." },
        ],
      },
    ],
    signature: {
      hero: {
        contact: "Дильноза",
        incoming: "Пришлёшь адрес?",
        sent: "Секунду, проверю.",
        draft: "Офис на улице Навои, дом 12.",
        keyboard: "Dicta Voice",
        listening: "Слушает",
        hint: "Зажмите, чтобы говорить",
        note: "Для iPhone и Android. Текст появляется там, где стоит курсор.",
        sample: "Пример переписки.",
      },
      typeVsSpeak: {
        eyebrow: "Набрать или сказать",
        title: "Одно сообщение, два пути.",
        body: "Слева сообщение набирают по букве. Справа то же сообщение сказано на одном дыхании. В обоих случаях в поле оказывается одинаковый текст.",
        typeLabel: "Набор текста",
        typeNote: "Каждая буква нажимается отдельно, ошибки приходится править.",
        speakLabel: "Голос",
        speakNote: "Вы зажимаете микрофон и говорите, текст готов.",
        keyboard: "Dicta Voice",
        hint: "Отпустите",
        message: "Опаздываю на десять минут, начинайте без меня.",
        sample: "Сообщение приведено для примера.",
      },
    } satisfies KeyboardSignatureCopy,
    faq: [
      { q: "На каких телефонах работает?", a: "На iPhone с iOS 17 и новее и на телефонах с Android 12 и новее. Dicta Voice, отдельная клавиатура, которую вы добавляете в системных настройках." },
      { q: "Она заменит мою обычную клавиатуру?", a: "Нет. Она только диктует и не содержит букв. Переключайтесь на неё глобусом, когда хотите говорить, и обратно, когда хотите печатать." },
      { q: "На каких языках можно диктовать?", a: "На узбекском, русском, английском и арабском, а также в смешанном режиме, когда фраза меняет язык." },
      { q: "Это бесплатно?", a: "Диктовка расходует минуты вашего рабочего пространства и считается по секундам, а тихие записи бесплатны. Когда минуты кончатся, клавиатура сообщит об этом, а добавить их можно в приложении Dicta." },
      { q: "Мои записи сохраняются?", a: "Нет. Dicta превращает запись в текст и удаляет аудио. Диктовка не создаёт в вашей библиотеке ни встречи, ни расшифровки." },
      { q: "Зачем на iPhone нужно приложение Dicta?", a: "iOS не позволяет клавиатуре пользоваться микрофоном. Поэтому, пока идёт сеанс диктовки, звук принимает приложение Dicta, а клавиатура вставляет текст на место." },
    ],
    solutions: ["offline-meetings", "sales-calls", "education"],
    final: {
      title: "Следующее сообщение не пишите, а скажите.",
      body: "Включите Dicta Voice на iPhone или Android и надиктуйте следующее сообщение.",
      secondary: { label: "Нужно записать всю встречу? Смотрите диктофон", to: "recorder" },
    },
  },
  en: {
    name: "Dictation keyboard",
    menuLine: "Speak instead of typing, in any app.",
    card: "Voice keyboard for iPhone and Android. Hold the mic, speak, release.",
    metaTitle: "Voice dictation keyboard for iPhone and Android",
    metaDesc: "Dicta Voice is a dictation keyboard for iPhone and Android. Hold the mic, speak, and the text lands in any app. Uzbek, Russian, English and Arabic.",
    h1: "A voice keyboard: speak instead of typing, in any app",
    sub: "Dicta Voice is a keyboard with one job: turn your voice into text wherever the cursor is, in a messenger, in notes or in email.",
    heroShotAlt: "The Dicta Voice keyboard open in a messenger",
    heroCta: { label: "Get the app", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "Made for the way you write messages",
        items: [
          { t: "Works in any app", d: "Dicta Voice is a system keyboard, so it types into messengers, notes, email and browsers, not only into Dicta." },
          { t: "Hold, speak, release", d: "Hold the mic and talk, then let go. Hands busy? Tap once to start and tap again to finish." },
          { t: "Four languages and mixed speech", d: "Dictate in Uzbek, Russian, English or Arabic. When a sentence switches language, pick mixed." },
          { t: "Text stays, audio does not", d: "Dicta turns the clip into text and discards the audio. Nothing is left in your library." },
        ],
      },
      { kind: "signature" },
      {
        kind: "steps",
        title: "Set up in three steps",
        steps: [
          { t: "Turn the keyboard on", d: "iPhone: Settings, General, Keyboard, Keyboards, add Dicta Voice and allow Full Access. Android: Settings, Keyboards, switch Dicta Voice on. The Dicta app walks you through it under Settings, Dicta keyboard." },
          { t: "Allow the microphone", d: "Dicta asks once. The keyboard records only while you hold or tap the mic." },
          { t: "Switch and speak", d: "In any text field, tap the globe, choose Dicta Voice and say your message. On iPhone the first dictation starts a short session in the Dicta app, because iOS keyboards cannot use the microphone themselves." },
        ],
      },
      {
        kind: "benefits",
        title: "Good to know",
        items: [
          { t: "Dictation only", d: "Dicta Voice has no letter keys. When you need to type, the globe brings your usual keyboard back." },
          { t: "It steps aside when it should", d: "In password, email, phone, number and date fields, Dicta Voice hands you back your usual keyboard." },
          { t: "Minutes count by the second", d: "Dictation draws on your workspace minutes and is counted by the second. Silent clips are free." },
        ],
      },
    ],
    signature: {
      hero: {
        contact: "Dilnoza",
        incoming: "Can you send me the address?",
        sent: "One second, checking.",
        draft: "The office is on Navoi Street, building 12.",
        keyboard: "Dicta Voice",
        listening: "Listening",
        hint: "Hold to speak",
        note: "For iPhone and Android. The text lands where your cursor is.",
        sample: "Example conversation.",
      },
      typeVsSpeak: {
        eyebrow: "Type or speak",
        title: "One message, two ways to write it.",
        body: "On the left the message is typed one letter at a time. On the right the same message is said in a single breath. Both end with the same text in the field.",
        typeLabel: "Typing",
        typeNote: "Every letter is a separate tap, and typos are yours to fix.",
        speakLabel: "Speaking",
        speakNote: "You hold the mic and talk, and the text is ready.",
        keyboard: "Dicta Voice",
        hint: "Release",
        message: "Running ten minutes late, start without me.",
        sample: "The message is shown as an example.",
      },
    } satisfies KeyboardSignatureCopy,
    faq: [
      { q: "Which phones does it work on?", a: "iPhones with iOS 17 or later and Android phones with Android 12 or later. Dicta Voice is a separate keyboard that you add in system settings." },
      { q: "Does it replace my usual keyboard?", a: "No. It only dictates and has no letter keys. Switch to it with the globe key when you want to speak, and back when you want to type." },
      { q: "Which languages can I dictate in?", a: "Uzbek, Russian, English and Arabic, plus a mixed mode for sentences that switch language." },
      { q: "Is it free?", a: "Dictation draws on your workspace minutes and is counted by the second, while silent clips are free. When the minutes run out the keyboard tells you, and you can add more in the Dicta app." },
      { q: "Are my recordings saved?", a: "No. Dicta turns the clip into text and discards the audio. Dictation creates no meeting and no transcript in your library." },
      { q: "Why does the iPhone need the Dicta app?", a: "iOS does not let a keyboard use the microphone. So while a dictation session is on, the Dicta app takes the audio and the keyboard puts the text in place." },
    ],
    solutions: ["offline-meetings", "sales-calls", "education"],
    final: {
      title: "Say your next message instead of typing it.",
      body: "Turn on Dicta Voice on iPhone or Android and dictate the next message you send.",
      secondary: { label: "Recording a whole meeting? See the recorder", to: "recorder" },
    },
  },
  ar: {
    name: "لوحة المفاتيح الصوتية",
    menuLine: "تحدّث بدلًا من الكتابة في أي تطبيق.",
    card: "لوحة مفاتيح صوتية لـ iPhone وAndroid. اضغط الميكروفون وتحدّث ثم أفلت.",
    metaTitle: "لوحة مفاتيح صوتية للإملاء على iPhone وAndroid",
    metaDesc: "Dicta Voice لوحة مفاتيح للإملاء على iPhone وAndroid. اضغط الميكروفون وتحدّث ليظهر النص في أي تطبيق. الأوزبكية والروسية والإنجليزية والعربية.",
    h1: "لوحة مفاتيح صوتية: تحدّث بدلًا من الكتابة في أي تطبيق",
    sub: "Dicta Voice لوحة مفاتيح لها مهمة واحدة: تحويل صوتك إلى نص حيث يوجد المؤشر، في تطبيق المراسلة أو الملاحظات أو البريد.",
    heroShotAlt: "لوحة مفاتيح Dicta Voice مفتوحة في تطبيق مراسلة",
    heroCta: { label: "حمّل التطبيق", href: "download" },
    sections: [
      {
        kind: "benefits",
        title: "مصمَّمة لطريقتك في كتابة الرسائل",
        items: [
          { t: "تعمل في أي تطبيق", d: "Dicta Voice لوحة مفاتيح للنظام، فتكتب في تطبيقات المراسلة والملاحظات والبريد والمتصفحات، لا في Dicta وحده." },
          { t: "اضغط وتحدّث وأفلت", d: "اضغط الميكروفون مطوّلًا وتحدّث ثم أفلت. يداك مشغولتان؟ اضغط مرة للبدء ومرة أخرى للإنهاء." },
          { t: "أربع لغات وكلام مختلط", d: "أملِ بالأوزبكية أو الروسية أو الإنجليزية أو العربية. وإن تبدّلت اللغة داخل الجملة فاختر الوضع المختلط." },
          { t: "يبقى النص ولا يبقى الصوت", d: "تحوّل Dicta المقطع إلى نص وتحذف الصوت. ولا يُحفظ شيء في مكتبتك." },
        ],
      },
      { kind: "signature" },
      {
        kind: "steps",
        title: "الإعداد في ثلاث خطوات",
        steps: [
          { t: "فعّل لوحة المفاتيح", d: "في iPhone: الإعدادات، عام، لوحة المفاتيح، لوحات المفاتيح، أضف Dicta Voice واسمح بالوصول الكامل. في Android: الإعدادات، لوحات المفاتيح، فعّل Dicta Voice. ويرشدك تطبيق Dicta إلى ذلك من الإعدادات، لوحة مفاتيح Dicta." },
          { t: "اسمح باستخدام الميكروفون", d: "تسأل Dicta مرة واحدة. ولا تسجّل لوحة المفاتيح إلا أثناء ضغطك على الميكروفون أو لمسه." },
          { t: "بدّل وتحدّث", d: "في أي حقل نصي، اضغط رمز الكرة الأرضية واختر Dicta Voice وقل رسالتك. وفي iPhone يبدأ أول إملاء جلسة قصيرة في تطبيق Dicta، لأن لوحات مفاتيح iOS لا تستطيع استخدام الميكروفون بنفسها." },
        ],
      },
      {
        kind: "benefits",
        title: "من المفيد أن تعرف",
        items: [
          { t: "إملاء فقط", d: "لا تحتوي Dicta Voice على أزرار حروف. وحين تحتاج إلى الكتابة يعيد لك رمز الكرة الأرضية لوحتك المعتادة." },
          { t: "تتنحّى حيث يلزم", d: "في حقول كلمة المرور والبريد والهاتف والأرقام والتواريخ تعيدك Dicta Voice إلى لوحة مفاتيحك المعتادة." },
          { t: "الدقائق بالثانية", d: "يستهلك الإملاء من دقائق مساحة عملك ويُحسب بالثانية. والمقاطع الصامتة مجانية." },
        ],
      },
    ],
    signature: {
      hero: {
        contact: "دلنوزة",
        incoming: "هل يمكنك إرسال العنوان؟",
        sent: "لحظة، سأتأكد.",
        draft: "المكتب في شارع نوائي، مبنى 12.",
        keyboard: "Dicta Voice",
        listening: "يستمع",
        hint: "اضغط مطوّلًا للتحدث",
        note: "لـ iPhone وAndroid. يظهر النص حيث يوجد المؤشر.",
        sample: "محادثة توضيحية.",
      },
      typeVsSpeak: {
        eyebrow: "اكتب أو تحدّث",
        title: "رسالة واحدة وطريقتان لكتابتها.",
        body: "على اليمين تُكتب الرسالة حرفًا حرفًا. وعلى اليسار تُقال الرسالة نفسها بنَفَس واحد. وفي الحالتين ينتهي الحقل بالنص ذاته.",
        typeLabel: "الكتابة",
        typeNote: "كل حرف لمسة مستقلة، وتصحيح الأخطاء عليك.",
        speakLabel: "التحدث",
        speakNote: "تضغط الميكروفون وتتحدث فيصبح النص جاهزًا.",
        keyboard: "Dicta Voice",
        hint: "أفلت",
        message: "سأتأخر عشر دقائق، ابدأوا بدوني.",
        sample: "الرسالة معروضة كمثال.",
      },
    } satisfies KeyboardSignatureCopy,
    faq: [
      { q: "على أي هواتف تعمل؟", a: "على أجهزة iPhone بنظام iOS 17 أو أحدث، وهواتف Android بنظام Android 12 أو أحدث. Dicta Voice لوحة مفاتيح مستقلة تضيفها من إعدادات النظام." },
      { q: "هل تحلّ محل لوحة مفاتيحي المعتادة؟", a: "لا. هي للإملاء فقط وليس فيها أزرار حروف. انتقل إليها بزر الكرة الأرضية حين تريد التحدث، وارجع حين تريد الكتابة." },
      { q: "بأي لغات يمكنني الإملاء؟", a: "بالأوزبكية والروسية والإنجليزية والعربية، مع وضع مختلط للجمل التي تتبدّل فيها اللغة." },
      { q: "هل هي مجانية؟", a: "يستهلك الإملاء من دقائق مساحة عملك ويُحسب بالثانية، أما المقاطع الصامتة فمجانية. وعند نفاد الدقائق تخبرك لوحة المفاتيح ويمكنك إضافة المزيد من تطبيق Dicta." },
      { q: "هل تُحفظ تسجيلاتي؟", a: "لا. تحوّل Dicta المقطع إلى نص وتحذف الصوت. ولا ينشئ الإملاء اجتماعًا ولا نصًا مفرَّغًا في مكتبتك." },
      { q: "لماذا يحتاج iPhone إلى تطبيق Dicta؟", a: "لا يسمح iOS للوحة المفاتيح باستخدام الميكروفون. لذا، أثناء جلسة الإملاء، يلتقط تطبيق Dicta الصوت وتضع لوحة المفاتيح النص في مكانه." },
    ],
    solutions: ["offline-meetings", "sales-calls", "education"],
    final: {
      title: "قل رسالتك التالية بدل أن تكتبها.",
      body: "فعّل Dicta Voice على iPhone أو Android وأملِ الرسالة التالية.",
      secondary: { label: "تسجّل اجتماعًا كاملًا؟ شاهد المسجّل", to: "recorder" },
    },
  },
};
