// Copy for /products/live-translation/. Facts verified against the product: the
// host turns it on, participants can request it, and it is unavailable (not found)
// when the workspace lacks it; the feature is in Pro, Business, Top and Custom, not
// Free; minutes are counted 4 times for subtitles and 8 times for voice; languages
// uz, ru, en and ar; modes off, subtitles, voice and both; the in-app strings for
// modes, "My language", headphones and voice delay hints.
import type { ProductCopyModule } from "./types";

export interface SubtitleSwitchCopy {
  eyebrow: string;
  title: string;
  body: string;
  note: string;
  speaker: string;
  spoken: string;
  /** `lang`: the BCP 47 tag of the line, so it is announced and indexed in its own language. */
  lines: { label: string; text: string; lang: string }[];
  sample: string;
}

export interface LiveTranslationSignatureCopy {
  subtitleSwitch: SubtitleSwitchCopy;
}

// The same sentence in three languages. Language names are native in every
// locale, as in the app.
const LINES = [
  { label: "Oʻzbekcha", text: "Omborning ishga tushishini 15-sanaga suramiz.", lang: "uz" },
  { label: "Русский", text: "Переносим запуск склада на 15 число.", lang: "ru" },
  { label: "English", text: "Let's push the warehouse go-live to the 15th.", lang: "en" },
];

export const liveTranslation: ProductCopyModule = {
  uz: {
    name: "Jonli tarjima",
    menuLine: "Uchrashuv davomida tarjima qilingan subtitrlar va ovoz.",
    card: "Har kim oʻz tilida oʻqiydi va eshitadi. Pullik tariflarda.",
    metaTitle: "Jonli tarjima: uchrashuvda subtitr va ovoz",
    metaDesc: "Dicta uchrashuvida har kim boshqalarni oʻz tilida oʻqiydi va eshitadi: oʻzbek, rus, ingliz, arab. Pullik tariflarda mavjud.",
    h1: "Uchrashuv davomida jonli tarjima",
    sub: "Har bir ishtirokchi oʻz tilini tanlaydi va boshqalarni subtitrda oʻqiydi, tarjima ovozida eshitadi. Tarjimon ham, qoʻshimcha dastur ham kerak emas.",
    heroShot: "room",
    heroShotAlt: "Dicta uchrashuv xonasi",
    heroCta: { label: "Tarifni tanlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Til toʻsigʻisiz bitta uchrashuv",
        items: [
          { t: "Subtitr, ovoz yoki ikkalasi", d: "Har kim oʻzi uchun qulay usulni tanlaydi: matnni oʻqish, tarjima ovozini eshitish yoki ikkalasini birga." },
          { t: "Toʻrt til", d: "Oʻzbek, rus, ingliz va arab tillari. Til nomlari ilovada har doim oʻz yozuvida koʻrsatiladi." },
          { t: "Bitta tanlov", d: "“Mening tilim” sozlamasi siz gapiradigan, oʻqiydigan va eshitadigan tilni belgilaydi." },
          { t: "Mehmonlar ham", d: "Hisobsiz qoʻshilgan mehmon ham xuddi shu tarjimadan foydalana oladi." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Xonaning oʻzida, qoʻshimcha oynasiz",
        body: "Tarjima Dicta uchrashuv xonasining ichida ishlaydi. Boshqarish panelidagi tarjima tugmasi tilni almashtirish va rejimni tanlash imkonini beradi.",
        points: [
          "Subtitr ekranning pastki qismida chiqadi",
          "Tarjima kutilayotganda asl matn koʻrinib turadi",
          "Jonli transkript panelida barcha gaplar bir joyda",
          "Xonadagi har kimning tili roʻyxatda koʻrinadi",
        ],
        shot: "room",
        shotAlt: "Dicta uchrashuv xonasi",
      },
      {
        kind: "steps",
        title: "Qanday yoqiladi",
        steps: [
          { t: "Koʻp tilli uchrashuv yarating", d: "Uchrashuv yaratishda “Koʻp tilli uchrashuv” opsiyasini belgilang. Uchrashuv boshlangach, xost tarjimani xonadan yoqishi ham mumkin." },
          { t: "Tilingizni tanlang", d: "Har bir ishtirokchi “Mening tilim” boʻlimida oʻz tilini koʻrsatadi va subtitr, ovoz yoki ikkalasini tanlaydi." },
          { t: "Gaplashing", d: "Dicta har bir gapni tinglaydi va boshqa tilni tanlagan ishtirokchilarga tarjimasini yetkazadi." },
        ],
      },
      {
        kind: "benefits",
        title: "Bilib qoʻyish kerak",
        items: [
          { t: "Pullik funksiya", d: "Jonli tarjima Pro, Business va Top tariflarida, shuningdek maxsus shartnomada mavjud. Bepul tarifga kirmaydi." },
          { t: "Daqiqalar sarflanadi", d: "Tarjima paytida daqiqalar koʻproq ketadi: subtitr uchun ×4, ovoz uchun ×8. Ilova buni yoqishdan oldin koʻrsatadi." },
          { t: "Quloqchin tavsiya etiladi", d: "Dinamikdan chiqqan tarjima ovozi mikrofonga qaytib tushishi mumkin, shuning uchun quloqchin ishlating." },
        ],
      },
    ],
    signature: {
      subtitleSwitch: {
        eyebrow: "Subtitr almashadi",
        title: "Bitta gap, uch til.",
        body: "Bitta ishtirokchi oʻz tilida gapiradi. Boshqalar uni oʻz tilida oʻqiydi: quyidagi tasvirda subtitr oʻzbek, rus va ingliz tillari orasida almashib turadi.",
        note: "Tarjima gap tugagach taxminan bir-ikki soniyada chiqadi. Ovozli tarjima har bir gapdan ikki-uch soniya keyin boshlanadi.",
        speaker: "Dilnoza",
        spoken: "asl nusxa",
        lines: LINES,
        sample: "Namuna: Dicta ilovasi koʻrinishida chizilgan.",
      },
    } satisfies LiveTranslationSignatureCopy,
    faq: [
      { q: "Qaysi tillar orasida tarjima qiladi?", a: "Oʻzbek, rus, ingliz va arab tillari orasida." },
      { q: "Subtitr bilan ovozning farqi nima?", a: "Subtitr tarjimani matn sifatida koʻrsatadi. Ovoz rejimida tarjimani eshitasiz, ikkalasi tanlansa ikkalasi ham ishlaydi." },
      { q: "Tarjimani kim yoqadi?", a: "Xost uni uchrashuv yaratishda yoki xonaning ichida yoqadi. Ishtirokchi xostdan tarjimani yoqishni soʻray oladi." },
      { q: "Bu bepul tarifda ishlaydimi?", a: "Yoʻq. Jonli tarjima pullik tariflarga kiradi: Pro, Business, Top va maxsus tarif." },
      { q: "Tarjima qancha daqiqa sarflaydi?", a: "Subtitr uchun har bir daqiqa toʻrt marta, ovoz uchun sakkiz marta hisoblanadi. Ilova buni tarjimani yoqishda eslatadi." },
      { q: "Tarjima uchrashuv xulosasiga kiradimi?", a: "Xulosa va transkripsiya uchrashuvdan keyin odatdagi usulda tayyorlanadi. Jonli tarjima uni oʻzgartirmaydi." },
    ],
    solutions: ["education", "government", "hr-interviews"],
    final: {
      title: "Bir xonada boshqa tillarda gaplashing.",
      body: "Jonli tarjima pullik tariflarda ishlaydi. Tarifni tanlang va koʻp tilli uchrashuv yarating.",
      secondary: { label: "Uchrashuv xonasi haqida", to: "meetings" },
    },
  },
  ru: {
    name: "Живой перевод",
    menuLine: "Переведённые субтитры и голос прямо во встрече.",
    card: "Каждый читает и слышит на своём языке. На платных тарифах.",
    metaTitle: "Живой перевод на встрече: субтитры и голос",
    metaDesc: "В созвоне Dicta каждый читает и слышит остальных на своём языке: узбекский, русский, английский, арабский. Входит в платные тарифы.",
    h1: "Живой перевод прямо во время встречи",
    sub: "Каждый участник выбирает свой язык, читает остальных в субтитрах и слышит переведённый голос. Переводчик и отдельное приложение не нужны.",
    heroShot: "room",
    heroShotAlt: "Комната встречи Dicta",
    heroCta: { label: "Выбрать тариф", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Одна встреча без языкового барьера",
        items: [
          { t: "Субтитры, голос или оба", d: "Каждый выбирает удобный способ: читать текст, слышать переведённый голос или и то и другое сразу." },
          { t: "Четыре языка", d: "Узбекский, русский, английский и арабский. Названия языков в приложении всегда написаны родным письмом." },
          { t: "Один выбор", d: "Настройка «Мой язык» задаёт язык, на котором вы говорите, читаете и слушаете." },
          { t: "Гости тоже", d: "Гость, зашедший без аккаунта, получает тот же перевод." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Внутри комнаты, без лишних окон",
        body: "Перевод работает внутри комнаты Dicta. Кнопка перевода на панели управления меняет язык и режим.",
        points: [
          "Субтитры появляются внизу экрана",
          "Пока идёт перевод, виден оригинал фразы",
          "Панель живой расшифровки собирает все реплики",
          "В списке видно, на каком языке говорит каждый",
        ],
        shot: "room",
        shotAlt: "Комната встречи Dicta",
      },
      {
        kind: "steps",
        title: "Как включить",
        steps: [
          { t: "Создайте многоязычную встречу", d: "При создании отметьте «Многоязычная встреча». Организатор может включить перевод и уже в комнате." },
          { t: "Выберите свой язык", d: "В разделе «Мой язык» каждый указывает язык и выбирает субтитры, голос или оба варианта." },
          { t: "Говорите", d: "Dicta слушает каждую фразу и передаёт перевод тем, кто выбрал другой язык." },
        ],
      },
      {
        kind: "benefits",
        title: "Что стоит знать",
        items: [
          { t: "Платная функция", d: "Живой перевод входит в тарифы Pro, Business и Top, а также в индивидуальный тариф. На бесплатном его нет." },
          { t: "Расходует минуты", d: "Во время перевода минуты тратятся быстрее: ×4 для субтитров и ×8 для голоса. Приложение показывает это при включении." },
          { t: "Лучше в наушниках", d: "Переведённый голос из колонок может попасть обратно в микрофон, поэтому используйте наушники." },
        ],
      },
    ],
    signature: {
      subtitleSwitch: {
        eyebrow: "Субтитры переключаются",
        title: "Одна фраза, три языка.",
        body: "Один участник говорит на своём языке, остальные читают его на своём. На картинке ниже субтитр по очереди показывается на узбекском, русском и английском.",
        note: "Перевод появляется примерно через пару секунд после конца фразы. Переведённый голос стартует через две-три секунды после каждой фразы.",
        speaker: "Dilnoza",
        spoken: "оригинал",
        lines: LINES,
        sample: "Пример: нарисован в стиле приложения Dicta.",
      },
    } satisfies LiveTranslationSignatureCopy,
    faq: [
      { q: "Между какими языками работает перевод?", a: "Между узбекским, русским, английским и арабским." },
      { q: "Чем субтитры отличаются от голоса?", a: "Субтитры показывают перевод текстом. В режиме голоса вы слышите перевод, а при выборе обоих работают оба способа." },
      { q: "Кто включает перевод?", a: "Организатор: при создании встречи или уже в комнате. Участник может попросить организатора включить его." },
      { q: "Работает ли это на бесплатном тарифе?", a: "Нет. Живой перевод входит в платные тарифы: Pro, Business, Top и индивидуальный." },
      { q: "Сколько минут тратит перевод?", a: "Для субтитров каждая минута считается как четыре, для голоса как восемь. Приложение напоминает об этом при включении." },
      { q: "Попадает ли перевод в резюме встречи?", a: "Резюме и расшифровка после встречи готовятся как обычно. Живой перевод их не меняет." },
    ],
    solutions: ["education", "government", "hr-interviews"],
    final: {
      title: "Говорите на разных языках в одной комнате.",
      body: "Живой перевод работает на платных тарифах. Выберите тариф и создайте многоязычную встречу.",
      secondary: { label: "О комнате встречи", to: "meetings" },
    },
  },
  en: {
    name: "Live translation",
    menuLine: "Translated subtitles and dubbed voice during the meeting.",
    card: "Everyone reads and hears in their own language. On paid plans.",
    metaTitle: "Live translation in meetings: subtitles and voice",
    metaDesc: "In a Dicta meeting everyone reads and hears the others in their own language: Uzbek, Russian, English, Arabic. Included in paid plans.",
    h1: "Live translation during the meeting",
    sub: "Each participant picks a language, reads the others in subtitles and hears a translated voice. No interpreter and no extra app.",
    heroShot: "room",
    heroShotAlt: "A Dicta meeting room",
    heroCta: { label: "Choose a plan", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "One meeting without a language barrier",
        items: [
          { t: "Subtitles, voice or both", d: "Everyone chooses what suits them: reading the text, hearing the translated voice, or both at once." },
          { t: "Four languages", d: "Uzbek, Russian, English and Arabic. Language names always appear in their own script in the app." },
          { t: "One choice", d: "The My language setting sets the language you speak, read and hear." },
          { t: "Guests too", d: "A guest who joins without an account gets the same translation." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Inside the room, no extra windows",
        body: "Translation runs inside the Dicta meeting room. The translation button in the control bar switches your language and mode.",
        points: [
          "Subtitles appear at the bottom of the screen",
          "The original line stays visible while the translation arrives",
          "The live transcript panel collects every sentence in one place",
          "The roster shows which language each person speaks",
        ],
        shot: "room",
        shotAlt: "A Dicta meeting room",
      },
      {
        kind: "steps",
        title: "How to turn it on",
        steps: [
          { t: "Create a multilingual meeting", d: "Tick the multilingual meeting option when you create the meeting. The host can also turn translation on from inside the room." },
          { t: "Pick your language", d: "Under My language each participant sets a language and chooses subtitles, voice or both." },
          { t: "Talk", d: "Dicta listens to every sentence and delivers the translation to people who picked another language." },
        ],
      },
      {
        kind: "benefits",
        title: "Good to know",
        items: [
          { t: "A paid feature", d: "Live translation is part of the Pro, Business and Top plans, and of custom plans. It is not in the Free plan." },
          { t: "It uses minutes", d: "While translation is on, minutes burn faster: ×4 for subtitles and ×8 for voice. The app shows this when you turn it on." },
          { t: "Headphones help", d: "A translated voice played through a speaker can leak back into the microphone, so wear headphones." },
        ],
      },
    ],
    signature: {
      subtitleSwitch: {
        eyebrow: "Subtitles switch",
        title: "One sentence, three languages.",
        body: "One participant speaks in their own language and the others read it in theirs. In the picture below, the subtitle takes turns between Uzbek, Russian and English.",
        note: "A translation shows up about a couple of seconds after the sentence ends. The translated voice starts two to three seconds after each sentence.",
        speaker: "Dilnoza",
        spoken: "original",
        lines: LINES,
        sample: "Example, drawn in the style of the Dicta app.",
      },
    } satisfies LiveTranslationSignatureCopy,
    faq: [
      { q: "Which languages can it translate between?", a: "Uzbek, Russian, English and Arabic." },
      { q: "What is the difference between subtitles and voice?", a: "Subtitles show the translation as text. In voice mode you hear the translation, and picking both turns on both." },
      { q: "Who turns translation on?", a: "The host, either when creating the meeting or inside the room. A participant can ask the host to turn it on." },
      { q: "Does it work on the free plan?", a: "No. Live translation belongs to the paid plans: Pro, Business, Top and custom." },
      { q: "How many minutes does translation use?", a: "Each minute counts as four with subtitles and as eight with voice. The app reminds you when you switch it on." },
      { q: "Does the translation end up in the meeting summary?", a: "The summary and transcript after the meeting are prepared as usual. Live translation does not change them." },
    ],
    solutions: ["education", "government", "hr-interviews"],
    final: {
      title: "Speak different languages in one room.",
      body: "Live translation runs on paid plans. Choose a plan and create a multilingual meeting.",
      secondary: { label: "About the meeting room", to: "meetings" },
    },
  },
  ar: {
    name: "الترجمة الفورية",
    menuLine: "ترجمة نصية وصوتية أثناء الاجتماع.",
    card: "يقرأ كل شخص ويسمع بلغته. ضمن الباقات المدفوعة.",
    metaTitle: "الترجمة الفورية في الاجتماعات: نص وصوت",
    metaDesc: "في اجتماع Dicta يقرأ كل شخص الآخرين ويسمعهم بلغته: الأوزبكية والروسية والإنجليزية والعربية. ضمن الباقات المدفوعة.",
    h1: "ترجمة فورية أثناء الاجتماع",
    sub: "يختار كل مشارك لغته، ويقرأ الآخرين في ترجمة نصية ويسمع صوتًا مترجمًا. بلا مترجم ولا تطبيق إضافي.",
    heroShot: "room",
    heroShotAlt: "غرفة اجتماع في Dicta",
    heroCta: { label: "اختر باقة", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "اجتماع واحد بلا حاجز لغوي",
        items: [
          { t: "نص أو صوت أو كلاهما", d: "يختار كل شخص ما يناسبه: قراءة النص أو سماع الصوت المترجم أو الاثنين معًا." },
          { t: "أربع لغات", d: "الأوزبكية والروسية والإنجليزية والعربية. تظهر أسماء اللغات في التطبيق دائمًا بخطها الأصلي." },
          { t: "اختيار واحد", d: "يحدد إعداد لغتي اللغة التي تتحدث بها وتقرأ بها وتسمع بها." },
          { t: "الضيوف أيضًا", d: "الضيف الذي ينضم بلا حساب يحصل على الترجمة نفسها." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "داخل الغرفة بلا نوافذ إضافية",
        body: "تعمل الترجمة داخل غرفة اجتماع Dicta. يغيّر زر الترجمة في شريط التحكم لغتك والوضع الذي تفضله.",
        points: [
          "تظهر الترجمة النصية أسفل الشاشة",
          "يبقى النص الأصلي ظاهرًا حتى تصل الترجمة",
          "تجمع لوحة النص المباشر كل الجمل في مكان واحد",
          "تُظهر القائمة لغة كل مشارك",
        ],
        shot: "room",
        shotAlt: "غرفة اجتماع في Dicta",
      },
      {
        kind: "steps",
        title: "كيف تفعّلها",
        steps: [
          { t: "أنشئ اجتماعًا متعدد اللغات", d: "فعّل خيار الاجتماع متعدد اللغات عند إنشاء الاجتماع. ويمكن للمضيف أيضًا تشغيل الترجمة من داخل الغرفة." },
          { t: "اختر لغتك", d: "في لغتي يحدد كل مشارك لغته ويختار الترجمة النصية أو الصوت أو كليهما." },
          { t: "تحدثوا", d: "يستمع Dicta إلى كل جملة ويوصل ترجمتها إلى من اختاروا لغة أخرى." },
        ],
      },
      {
        kind: "benefits",
        title: "أمور تستحق المعرفة",
        items: [
          { t: "ميزة مدفوعة", d: "الترجمة الفورية ضمن باقات Pro وBusiness وTop والباقات المخصصة. وهي غير متاحة في الباقة المجانية." },
          { t: "تستهلك دقائق", d: "أثناء الترجمة تُستهلك الدقائق أسرع: ×4 للترجمة النصية و×8 للصوت. يعرض التطبيق ذلك عند التشغيل." },
          { t: "السماعات أفضل", d: "قد يعود الصوت المترجم من السماعة الخارجية إلى الميكروفون، لذا استخدم سماعات الأذن." },
        ],
      },
    ],
    signature: {
      subtitleSwitch: {
        eyebrow: "تبديل الترجمة",
        title: "جملة واحدة وثلاث لغات.",
        body: "يتحدث مشارك واحد بلغته ويقرأه الآخرون بلغاتهم. في الصورة أدناه تتبدل الترجمة النصية بين الأوزبكية والروسية والإنجليزية.",
        note: "تظهر الترجمة بعد انتهاء الجملة بنحو ثانيتين. ويبدأ الصوت المترجم بعد ثانيتين إلى ثلاث ثوانٍ من كل جملة.",
        speaker: "Dilnoza",
        spoken: "الأصل",
        lines: LINES,
        sample: "مثال مرسوم بأسلوب تطبيق Dicta.",
      },
    } satisfies LiveTranslationSignatureCopy,
    faq: [
      { q: "بين أي لغات تترجم؟", a: "بين الأوزبكية والروسية والإنجليزية والعربية." },
      { q: "ما الفرق بين الترجمة النصية والصوت؟", a: "تعرض الترجمة النصية الكلام مكتوبًا. في وضع الصوت تسمع الترجمة، وعند اختيار الاثنين يعمل الوضعان معًا." },
      { q: "من يشغّل الترجمة؟", a: "المضيف عند إنشاء الاجتماع أو من داخل الغرفة. ويمكن للمشارك أن يطلب من المضيف تشغيلها." },
      { q: "هل تعمل في الباقة المجانية؟", a: "لا. الترجمة الفورية ضمن الباقات المدفوعة: Pro وBusiness وTop والمخصصة." },
      { q: "كم دقيقة تستهلك الترجمة؟", a: "تُحسب كل دقيقة بأربع دقائق مع الترجمة النصية وبثماني مع الصوت. ويذكّرك التطبيق بذلك عند التشغيل." },
      { q: "هل تدخل الترجمة في ملخص الاجتماع؟", a: "يُجهَّز الملخص والنص بعد الاجتماع كالمعتاد. ولا تغيّرهما الترجمة الفورية." },
    ],
    solutions: ["education", "government", "hr-interviews"],
    final: {
      title: "تحدثوا بلغات مختلفة في غرفة واحدة.",
      body: "تعمل الترجمة الفورية في الباقات المدفوعة. اختر باقة وأنشئ اجتماعًا متعدد اللغات.",
      secondary: { label: "عن غرفة الاجتماع", to: "meetings" },
    },
  },
};
