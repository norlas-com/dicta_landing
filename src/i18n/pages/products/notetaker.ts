// Copy for /products/notetaker/. Ranking text (H1, platforms, FAQ answers)
// carries over from the old notetaker-bot feature page. Product facts verified
// against the app: Zoom, Google Meet and Teams links only, the bot joins as
// "<First>'s Dicta Notetaker", the host may need to admit it from the lobby, and
// the call spends plan minutes.
import type { ProductCopyModule } from "./types";

export interface SendTheBotCopy {
  eyebrow: string;
  title: string;
  body: string;
  example: string;
  linkLabel: string;
  placeholder: string;
  send: string;
  botNote: string;
  statusTitle: string;
  /** Starting, Joining, Recording, Processing, Done. */
  steps: [string, string, string, string, string];
}

const placeholder = "https://meet.google.com/abc-defg-hij";

export const notetaker: ProductCopyModule = {
  uz: {
    name: "Uchrashuv boti",
    menuLine: "Zoom, Google Meet va Teams qoʻngʻiroqlariga qoʻshiladi.",
    card: "Zoom, Google Meet va Teams qoʻngʻiroqlarini bot bilan yozib olish.",
    metaTitle: "Zoom va Google Meet uchrashuvini yozib olish boti",
    metaDesc: "Dicta botini Zoom, Google Meet yoki Teams qoʻngʻirogʻiga yuboring: u uchrashuvni yozib oladi, spikerlar bilan transkripsiya va AI xulosa beradi.",
    h1: "Zoom, Google Meet va Teams uchun yozuv boti",
    sub: "Uchrashuv havolasini qoʻying. Dicta qoʻngʻiroqqa kiradi, uni oxirigacha yozib oladi va transkripsiya bilan xulosani yuboradi.",
    heroShot: "notetaker-status",
    heroShotAlt: "Dicta ilovasida notetaker holati: qoʻshilish, yozib olish va qayta ishlash bosqichlari",
    heroPhoneShot: "m-notetaker",
    heroPhoneAlt: "Dicta ilovasida notetaker yuborish va holati",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      { kind: "signature" },
      {
        kind: "benefits",
        title: "Nega jamoalar botni yuboradi",
        items: [
          { t: "Odatiy xizmatlarda ishlaydi", d: "Zoom, Google Meet va Microsoft Teams: jamoangiz uchrashuv usulini oʻzgartirmaydi." },
          { t: "Siz suhbatdasiz", d: "Bot yozib boradi, siz esa terib oʻtirmasdan tinglaysiz va gapirasiz." },
          { t: "Har bir spiker nomi bilan", d: "Transkripsiyada kim nima deganini qoʻngʻiroqdagi nomlar bilan koʻrasiz." },
          { t: "Matn emas, vazifalar", d: "Qarorlar va ijrochilari boʻlgan vazifalar tayyor, ularni Trello’ga yuborish mumkin." },
        ],
      },
      {
        kind: "featureRow",
        title: "Siz gapirasiz, yozuvni bot yuritadi.",
        body: "Botning nomida “Dicta Notetaker” boʻladi, shuning uchun qoʻngʻiroqdagi hamma uni koʻradi. Siz terib oʻtirmaysiz, qoʻngʻiroq tugashi bilan transkripsiya tayyor boʻladi.",
        points: ["Spikerlar qoʻngʻiroqdagi nomlari bilan koʻrinadi", "Yozuvni qayta tinglash mumkin", "Hammasi boshqa uchrashuvlaringiz bilan bir roʻyxatda turadi"],
        shot: "transcript",
        shotAlt: "Har bir spikeri nomi bilan Dicta transkripsiyasi",
      },
      {
        kind: "featureRow",
        title: "Qoʻngʻiroqdan keyin ish allaqachon taqsimlangan.",
        body: "Dicta xulosa yozadi, qarorlarni sanab beradi va vazifalarni ijrochilari bilan ajratadi. Ularni xulosada koʻrib chiqing va Trello’ga yuboring.",
        shot: "tasks",
        shotAlt: "Uchrashuvdagi vazifalar ijrochilari bilan",
        flip: true,
      },
      {
        kind: "steps",
        title: "Bot qanday ishlaydi",
        steps: [
          { t: "Havolani qoʻying", d: "Dicta’ga Zoom, Meet yoki Teams uchrashuv havolasini qoʻshing." },
          { t: "Bot qoʻngʻiroqqa kiradi", d: "Dicta Notetaker ulanadi va uchrashuvni oxirigacha yozib oladi." },
          { t: "Natijani oling", d: "Transkripsiya, xulosa va vazifalar hisobingizda sizni kutadi." },
        ],
      },
    ],
    signature: {
      example: "Namuna",
      eyebrow: "Botni yuborish",
      title: "Havolani qoʻying, qolganini bot qiladi.",
      body: "Veb-ilovada, iPhone yoki Android’da Zoom, Google Meet yoki Microsoft Teams havolasini qoʻshing. Dicta notetaker ishga tushiradi, siz esa uni birinchi qadamdan tayyor xulosagacha kuzatib borasiz.",
      linkLabel: "Uchrashuv havolasi",
      placeholder,
      send: "Botni yuborish",
      botNote: "Botning nomida “Dicta Notetaker” boʻladi. Host uni lobbidan qabul qilishi kerak boʻlishi mumkin.",
      statusTitle: "Notetaker holati",
      steps: ["Boshlanmoqda", "Qoʻshilmoqda", "Yozib olinmoqda", "Qayta ishlanmoqda", "Tayyor"],
    } satisfies SendTheBotCopy,
    faq: [
      { q: "Notetaker qaysi platformalarni qoʻllab-quvvatlaydi?", a: "Zoom, Google Meet va Microsoft Teams. Istalganining havolasini qoʻying, bot kiradi. Dicta’ning oʻz xonasidagi uchrashuvlarga bot kerak emas." },
      { q: "Uchrashuv tashkilotchisi boʻlishim shartmi?", a: "Yoʻq. Faqat uchrashuv havolasi kerak. Bot ishtirokchi sifatida kiradi, host esa uni lobbidan qabul qilishi kerak boʻlishi mumkin. Host yozib olishga ruxsat bermasa, bot bu qoʻngʻiroqni yozib ololmaydi." },
      { q: "Boshqa ishtirokchilar yozuv ketayotganini biladimi?", a: "Ha. Bot ishtirokchilar roʻyxatida nomida “Dicta Notetaker” bilan koʻrinadi. Suhbatdoshlarni yozuv ketayotgani haqida oldindan ogohlantiring." },
      { q: "Qoʻngʻiroqdan keyin nima olaman?", a: "Yozuv, spikerlar boʻyicha transkripsiya hamda qaror va vazifalar bilan AI xulosa. Hammasi uchrashuvlar roʻyxatida, veb va ilovalarda koʻrinadi." },
      { q: "Bot qancha vaqtda ishga tushadi?", a: "Botni tayyorlash bir-ikki daqiqa oladi, shuning uchun uni qoʻngʻiroq boshlanishidan sal oldin yuboring. Ilova har bir bosqichni koʻrsatadi: boshlanish, qoʻshilish, yozib olish va qayta ishlash." },
      { q: "Tarif daqiqalaridan sarflanadimi?", a: "Ha. Yozib olingan qoʻngʻiroq tarifingizdagi oylik yozuv va AI daqiqalaridan hisoblanadi. Bepul tarif karta talab qilmaydi, bir martalik daqiqa paketlari esa muddati tugamaydi." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: { title: "Botni keyingi qoʻngʻiroqqa yuboring.", body: "Bepul tarif, karta shart emas. Havolani qoʻying va qoʻngʻiroqdan keyin yozuvni oling." },
  },
  ru: {
    name: "Бот для встреч",
    menuLine: "Подключается к звонкам в Zoom, Google Meet и Teams.",
    card: "Запись звонков Zoom, Google Meet и Teams ботом.",
    metaTitle: "Бот для записи Zoom, Google Meet и Microsoft Teams",
    metaDesc: "Отправьте бота Dicta на звонок в Zoom, Google Meet или Teams. Он запишет встречу и пришлёт расшифровку по спикерам и ИИ-резюме.",
    h1: "Бот для записи Zoom, Google Meet и Teams",
    sub: "Вставьте ссылку на встречу. Dicta зайдёт в звонок, запишет его до конца и пришлёт расшифровку с резюме.",
    heroShot: "notetaker-status",
    heroShotAlt: "Статус notetaker в приложении Dicta: подключение, запись и обработка",
    heroPhoneShot: "m-notetaker",
    heroPhoneAlt: "Отправка notetaker и его статус в приложении Dicta",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      { kind: "signature" },
      {
        kind: "benefits",
        title: "Зачем отправляют бота",
        items: [
          { t: "Работает в привычных сервисах", d: "Zoom, Google Meet и Microsoft Teams: команда встречается как раньше." },
          { t: "Вы участвуете в разговоре", d: "Бот ведёт запись, а вы слушаете и говорите, не отвлекаясь на заметки." },
          { t: "Каждый спикер подписан", d: "В расшифровке видно, кто что сказал, по именам из звонка." },
          { t: "Задачи, а не просто текст", d: "Решения и задачи с ответственными готовы к экспорту в Trello." },
        ],
      },
      {
        kind: "featureRow",
        title: "Вы говорите, заметки пишутся сами.",
        body: "В имени бота есть «Dicta Notetaker», поэтому все на звонке видят его. Вы не печатаете, а расшифровка ждёт вас, как только звонок закончится.",
        points: ["Спикеры подписаны так, как они названы в звонке", "Запись можно переслушать", "Всё лежит в одном списке с другими вашими встречами"],
        shot: "transcript",
        shotAlt: "Расшифровка Dicta с подписью каждого спикера",
      },
      {
        kind: "featureRow",
        title: "После звонка работа уже разделена.",
        body: "Dicta пишет резюме, выделяет решения и находит задачи с ответственными. Проверьте их в итогах и отправьте в Trello.",
        shot: "tasks",
        shotAlt: "Задачи встречи с ответственными",
        flip: true,
      },
      {
        kind: "steps",
        title: "Как работает бот",
        steps: [
          { t: "Вставьте ссылку", d: "Добавьте ссылку на встречу в Zoom, Meet или Teams в Dicta." },
          { t: "Бот заходит в звонок", d: "Dicta Notetaker подключается и записывает встречу до конца." },
          { t: "Получите результат", d: "Расшифровка, резюме и задачи ждут вас в аккаунте." },
        ],
      },
    ],
    signature: {
      example: "Пример",
      eyebrow: "Отправка бота",
      title: "Вставьте ссылку, остальное сделает бот.",
      body: "Добавьте ссылку на Zoom, Google Meet или Microsoft Teams в веб-приложении, на iPhone или на Android. Dicta запустит notetaker, а вы увидите весь путь от запуска до готовых заметок.",
      linkLabel: "Ссылка на встречу",
      placeholder,
      send: "Отправить бота",
      botNote: "В имени бота будет «Dicta Notetaker». Хосту может потребоваться впустить его из лобби.",
      statusTitle: "Статус notetaker",
      steps: ["Запуск", "Подключение", "Запись", "Обработка", "Готово"],
    } satisfies SendTheBotCopy,
    faq: [
      { q: "Какие платформы поддерживает notetaker?", a: "Zoom, Google Meet и Microsoft Teams. Вставьте ссылку на любую из них, и бот зайдёт. Для встреч в собственной комнате Dicta бот не нужен." },
      { q: "Нужно ли быть организатором?", a: "Нет. Нужна только ссылка на встречу. Бот заходит как участник, а хосту может потребоваться впустить его из лобби. Если хост не разрешил запись, бот не сможет записать этот звонок." },
      { q: "Узнают ли остальные, что идёт запись?", a: "Да. Бот виден в списке участников, в его имени есть «Dicta Notetaker». Заранее предупредите собеседников, что идёт запись." },
      { q: "Что я получу после звонка?", a: "Запись, расшифровку по спикерам и ИИ-резюме с решениями и задачами. Всё появится в списке встреч, в вебе и в приложениях." },
      { q: "Сколько времени бот запускается?", a: "Подготовка бота занимает пару минут, поэтому отправьте его незадолго до начала звонка. Приложение показывает каждый этап: запуск, подключение, запись и обработку." },
      { q: "Списываются ли минуты тарифа?", a: "Да. Записанный звонок расходует ежемесячные минуты записи и ИИ в вашем тарифе. Бесплатный тариф не требует карты, а разовые пакеты минут не сгорают." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: { title: "Отправьте бота на следующий звонок.", body: "Бесплатный тариф, карта не нужна. Вставьте ссылку и получите заметки после звонка." },
  },
  en: {
    name: "Notetaker",
    menuLine: "Joins your Zoom, Google Meet and Teams calls.",
    card: "Record Zoom, Google Meet and Teams calls with a bot.",
    metaTitle: "AI notetaker bot for Zoom, Google Meet and Teams",
    metaDesc: "Send the Dicta bot to a Zoom, Google Meet or Teams call. It records the meeting, then gives you a transcript with speakers and an AI summary.",
    h1: "A notetaker bot for Zoom, Google Meet and Teams",
    sub: "Paste the meeting link. Dicta joins the call, records it to the end, and sends you the transcript and summary.",
    heroShot: "notetaker-status",
    heroShotAlt: "Notetaker status in the Dicta app: joining, recording and processing steps",
    heroPhoneShot: "m-notetaker",
    heroPhoneAlt: "Sending the notetaker to a call in the Dicta app",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      { kind: "signature" },
      {
        kind: "benefits",
        title: "Why people send the bot",
        items: [
          { t: "Works where you already meet", d: "Zoom, Google Meet and Microsoft Teams, with no change to how your team meets." },
          { t: "You stay present", d: "The bot takes the notes, so you listen and talk instead of typing." },
          { t: "Every speaker named", d: "The transcript shows who said what, using the names from the call." },
          { t: "Tasks, not just text", d: "Decisions and action items with owners, ready to export to Trello." },
        ],
      },
      {
        kind: "featureRow",
        title: "You talk. The notes take themselves.",
        body: "The bot has “Dicta Notetaker” in its name, so everyone on the call can see it is there. You stay in the conversation instead of typing, and the transcript is waiting when the call ends.",
        points: ["Speakers appear under the names they have in the call", "A recording you can play back", "Everything sits in one list with your other meetings"],
        shot: "transcript",
        shotAlt: "A Dicta transcript with every speaker named",
      },
      {
        kind: "featureRow",
        title: "After the call, the work is already split up.",
        body: "Dicta writes a summary, lists the decisions and pulls out the tasks with owners. Review them in the recap, then send them to Trello.",
        shot: "tasks",
        shotAlt: "Tasks from a meeting with owners",
        flip: true,
      },
      {
        kind: "steps",
        title: "How the notetaker works",
        steps: [
          { t: "Paste the link", d: "Add the Zoom, Meet or Teams meeting link in Dicta." },
          { t: "The bot joins", d: "Dicta Notetaker enters the call and records it to the end." },
          { t: "Get the results", d: "The transcript, summary and tasks wait in your account." },
        ],
      },
    ],
    signature: {
      example: "Example",
      eyebrow: "Send the bot",
      title: "Paste a link. The bot does the rest.",
      body: "Add a Zoom, Google Meet or Microsoft Teams link in the web app, on iPhone or on Android. Dicta starts a notetaker, and you can follow it from the first step to the finished notes.",
      linkLabel: "Meeting link",
      placeholder,
      send: "Send the bot",
      botNote: "The bot shows up with “Dicta Notetaker” in its name. The host may need to admit it from the lobby.",
      statusTitle: "Notetaker status",
      steps: ["Starting", "Joining", "Recording", "Processing", "Done"],
    } satisfies SendTheBotCopy,
    faq: [
      { q: "Which platforms does the notetaker support?", a: "Zoom, Google Meet and Microsoft Teams. Paste the link of any of them and the bot joins. Meetings held in Dicta's own room need no bot." },
      { q: "Do I need to be the host?", a: "No. You need the meeting link. The bot joins as a participant, and the host may need to admit it from the lobby. If the host does not allow recording, the bot cannot record that call." },
      { q: "Will the other people know the call is recorded?", a: "Yes. The bot is listed among the participants with “Dicta Notetaker” in its name. Tell the people on the call up front that it is recording." },
      { q: "What do I get after the call?", a: "A recording, a transcript with speakers and an AI summary with decisions and tasks. All of it appears in your meetings list, on the web and in the apps." },
      { q: "How long does the bot take to start?", a: "Setting up the bot takes a couple of minutes, so send it shortly before the call begins. The app shows each stage: starting, joining, recording and processing." },
      { q: "Does it use my plan minutes?", a: "Yes. A recorded call counts toward the monthly recording and AI minutes of your plan. The Free plan needs no card, and one-time minute packs never expire." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: { title: "Send the bot to your next call.", body: "Free plan, no card. Paste a link and read the notes after the call." },
  },
  ar: {
    name: "روبوت الاجتماعات",
    menuLine: "ينضم إلى مكالماتك على Zoom وGoogle Meet وTeams.",
    card: "تسجيل مكالمات Zoom وGoogle Meet وTeams عبر بوت.",
    metaTitle: "بوت تسجيل لاجتماعات Zoom وGoogle Meet وMicrosoft Teams",
    metaDesc: "أرسل بوت Dicta إلى مكالمة Zoom أو Google Meet أو Teams. يسجّل الاجتماع ثم يمنحك نصًا مفرَّغًا بالمتحدثين وملخصًا بالذكاء الاصطناعي.",
    h1: "بوت تسجيل لـ Zoom وGoogle Meet وTeams",
    sub: "الصق رابط الاجتماع. تنضم Dicta إلى المكالمة وتسجّلها حتى نهايتها وترسل لك النص والملخص.",
    heroShot: "notetaker-status",
    heroShotAlt: "حالة مدوّن الملاحظات في تطبيق Dicta: الانضمام والتسجيل والمعالجة",
    heroPhoneShot: "m-notetaker",
    heroPhoneAlt: "إرسال مدوّن الملاحظات إلى مكالمة في تطبيق Dicta",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      { kind: "signature" },
      {
        kind: "benefits",
        title: "لماذا يرسل الناس البوت",
        items: [
          { t: "يعمل في أدواتك المعتادة", d: "Zoom وGoogle Meet وMicrosoft Teams، دون تغيير طريقة اجتماع فريقك." },
          { t: "تبقى حاضرًا في النقاش", d: "يدوّن البوت بدلًا منك، فتستمع وتتحدث بدل الكتابة." },
          { t: "كل متحدث باسمه", d: "يظهر في النص من قال ماذا، بالأسماء الظاهرة في المكالمة." },
          { t: "مهام لا نص فقط", d: "قرارات ومهام لها مسؤولون، جاهزة للتصدير إلى Trello." },
        ],
      },
      {
        kind: "featureRow",
        title: "تتحدث أنت وتُكتب الملاحظات وحدها.",
        body: "يحمل البوت في اسمه «Dicta Notetaker» فيراه كل من في المكالمة. لا تنشغل بالكتابة، ويكون النص بانتظارك عند انتهاء المكالمة.",
        points: ["يظهر المتحدثون بأسمائهم في المكالمة", "يمكنك إعادة الاستماع إلى التسجيل", "كل شيء في قائمة واحدة مع اجتماعاتك الأخرى"],
        shot: "transcript",
        shotAlt: "نص من Dicta مع اسم كل متحدث",
      },
      {
        kind: "featureRow",
        title: "بعد المكالمة يكون العمل قد وُزّع.",
        body: "تكتب Dicta الملخص وتحدد القرارات وتستخرج المهام مع مسؤوليها. راجعها في الملخص ثم أرسلها إلى Trello.",
        shot: "tasks",
        shotAlt: "مهام الاجتماع مع مسؤوليها",
        flip: true,
      },
      {
        kind: "steps",
        title: "كيف يعمل البوت",
        steps: [
          { t: "الصق الرابط", d: "أضف رابط اجتماع Zoom أو Meet أو Teams في Dicta." },
          { t: "ينضم البوت", d: "يدخل Dicta Notetaker المكالمة ويسجّلها حتى النهاية." },
          { t: "احصل على النتائج", d: "يكون النص والملخص والمهام بانتظارك في حسابك." },
        ],
      },
    ],
    signature: {
      example: "مثال",
      eyebrow: "إرسال البوت",
      title: "الصق الرابط ويتولى البوت الباقي.",
      body: "أضف رابط Zoom أو Google Meet أو Microsoft Teams في تطبيق الويب أو على iPhone أو Android. تشغّل Dicta مدوّن الملاحظات وتتابع أنت كل خطوة حتى تصبح الملاحظات جاهزة.",
      linkLabel: "رابط الاجتماع",
      placeholder,
      send: "إرسال البوت",
      botNote: "يظهر البوت وفي اسمه «Dicta Notetaker». وقد يحتاج المضيف إلى قبوله من غرفة الانتظار.",
      statusTitle: "حالة مدوّن الملاحظات",
      steps: ["التجهيز", "الانضمام", "جارٍ التسجيل", "المعالجة", "تم"],
    } satisfies SendTheBotCopy,
    faq: [
      { q: "ما المنصات التي يدعمها البوت؟", a: "Zoom وGoogle Meet وMicrosoft Teams. الصق رابط أيٍّ منها فينضم البوت. أما الاجتماعات في غرفة Dicta نفسها فلا تحتاج إلى بوت." },
      { q: "هل يجب أن أكون المضيف؟", a: "لا. تحتاج إلى رابط الاجتماع فقط. ينضم البوت كمشارك، وقد يحتاج المضيف إلى قبوله من غرفة الانتظار. وإذا لم يسمح المضيف بالتسجيل فلن يتمكن البوت من تسجيل تلك المكالمة." },
      { q: "هل يعرف الآخرون أن المكالمة تُسجَّل؟", a: "نعم. يظهر البوت في قائمة المشاركين وفي اسمه «Dicta Notetaker». أخبر الحاضرين مسبقًا بأن التسجيل جارٍ." },
      { q: "ماذا أحصل بعد المكالمة؟", a: "تسجيلًا ونصًا بحسب المتحدثين وملخصًا بالذكاء الاصطناعي بالقرارات والمهام. يظهر كل ذلك في قائمة اجتماعاتك على الويب وفي التطبيقات." },
      { q: "كم يستغرق تشغيل البوت؟", a: "يستغرق تجهيز البوت دقيقة أو دقيقتين، لذا أرسله قبل بدء المكالمة بقليل. يعرض التطبيق كل مرحلة: التجهيز والانضمام والتسجيل والمعالجة." },
      { q: "هل يستهلك دقائق باقتي؟", a: "نعم. تُحتسب المكالمة المسجّلة من دقائق التسجيل والذكاء الاصطناعي الشهرية في باقتك. الباقة المجانية لا تتطلب بطاقة، وحزم الدقائق لمرة واحدة لا تنتهي صلاحيتها." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: { title: "أرسل البوت إلى مكالمتك القادمة.", body: "باقة مجانية دون بطاقة. الصق الرابط واقرأ الملاحظات بعد المكالمة." },
  },
};
