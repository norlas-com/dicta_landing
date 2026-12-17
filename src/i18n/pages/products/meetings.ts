// Copy for /products/meetings/. Ranking text (H1 idea, FAQ on guests and
// scheduling) carries over from the old meeting-room feature page. Facts verified
// in the app: up to 30 participants per meeting; guests join from the browser and
// can wait in a lobby; new meetings default to auto-record and auto-transcribe and
// the host can switch transcription off; live captions in the room, full
// transcript in the recap; screen share, chat, raised hand and reactions in the
// meeting controls; meeting codes look like xxx-xxxx-xxx.
import type { ProductCopyModule } from "./types";

export interface RoomWithNotesCopy {
  eyebrow: string;
  title: string;
  body: string;
  roomLabel: string;
  code: string;
  people: [string, string, string];
  notesLabel: string;
  notesStatus: string;
  lines: { who: string; time: string; text: string }[];
  decisionsLabel: string;
  decisions: string[];
  tasksLabel: string;
  tasks: { t: string; owner: string }[];
  sample: string;
}

export interface MeetingsSignatureCopy {
  hero: { note: string };
  roomWithNotes: RoomWithNotesCopy;
}

const code = "pzs-tznz-bmk";

export const meetings: ProductCopyModule = {
  uz: {
    name: "Uchrashuvlar",
    menuLine: "Brauzerdagi video uchrashuv, xulosasi ichiga qurilgan.",
    card: "30 kishigacha video uchrashuv, tugashi bilan tayyor xulosa.",
    metaTitle: "Onlayn uchrashuv va AI xulosa: Oʻzbekistonda yaratilgan",
    metaDesc: "Video uchrashuvni brauzer yoki ilovada oʻtkazing. Dicta yozib oladi, transkripsiya va xulosa qiladi: qarorlar va vazifalar qoʻngʻiroq tugashi bilan tayyor.",
    h1: "Xulosasini oʻzi yozadigan video uchrashuvlar",
    sub: "Uchrashuvni boshlang yoki kod bilan brauzer, iOS, Android va kompyuterdan kiring. Dicta uni yozib oladi va spikerlar boʻyicha transkripsiya, xulosa hamda vazifalarni beradi.",
    heroShot: "room",
    heroShotAlt: "Dicta uchrashuv xonasi: uch ishtirokchi va qoʻngʻiroq tugmalari",
    heroCta: { label: "Uchrashuvni boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Jamoalar nega uchrashuvni shu yerda oʻtkazadi",
        items: [
          { t: "Mehmonlar hech narsa oʻrnatmaydi", d: "Mehmon havolani brauzerda ochadi. Xohlasangiz, uni kutish xonasida ushlab turib, oʻzingiz kiritasiz." },
          { t: "Qoʻngʻiroqda bot yoʻq", d: "Uchrashuvni Dicta oʻzi yozadi, shuning uchun ekranda ortiqcha ishtirokchi va qoʻshimcha havola kerak emas." },
          { t: "Gapirayotganda subtitrlar", d: "Xonada jonli subtitrlar chiqadi, toʻliq transkripsiya esa xulosada kutib turadi." },
          { t: "Butun jamoa sigʻadi", d: "Bitta uchrashuvda 30 kishigacha: ekran ulashish, chat, qoʻl koʻtarish va reaksiyalar bilan." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Xulosa trubkani qoʻyganingizda tayyor",
        body: "Qoʻngʻiroq tugagach, bir necha daqiqada uchrashuv roʻyxatingizda paydo boʻladi: transkripsiya, xulosa, qarorlar va ijrochisi bor vazifalar bilan.",
        points: ["Kim nima degani spikerlar boʻyicha koʻrinadi", "Qarorlar va vazifalar alohida ajratiladi", "Havolani ulashsangiz, xulosani hamkasblaringiz ham oʻqiydi"],
        shot: "recap",
        shotAlt: "Dicta’da uchrashuv xulosasi: qarorlar va vazifalar",
      },
      {
        kind: "featureRow",
        title: "Barcha uchrashuvlar bitta roʻyxatda",
        body: "Darhol boshlangan, rejalashtirilgan va yozib olingan uchrashuvlar yonma-yon turadi. Istalganini oching: yozuvni qayta tinglang, matndan qidiring yoki aytilganlar haqida savol bering.",
        points: ["Kod yoki havola bilan kirish", "Oldindan rejalashtirish", "Matn boʻyicha qidiruv"],
        shot: "meetings-list",
        shotAlt: "Dicta’dagi uchrashuvlar roʻyxati",
        flip: true,
      },
      {
        kind: "steps",
        title: "Havoladan xulosagacha uch qadam",
        steps: [
          { t: "Uchrashuv yarating", d: "Hoziroq boshlang yoki vaqtini belgilang, keyin kod yoki havolani ulashing." },
          { t: "Gaplashing", d: "Hamma brauzer yoki ilovadan kiradi. Siz terib oʻtirmaysiz, Dicta yozib boradi." },
          { t: "Xulosani oching", d: "Transkripsiya, AI xulosa va vazifalar tugaganidan bir necha daqiqa keyin tayyor boʻladi." },
        ],
      },
    ],
    signature: {
      hero: { note: "Brauzer, iOS, Android va kompyuter. Boshlash bepul." },
      roomWithNotes: {
        eyebrow: "Uchrashuv va yozuv yonma-yon",
        title: "Siz gaplashasiz, yozuv xonaning yonida paydo boʻladi.",
        body: "Dicta’da uchrashuv ham, uning yozuvi ham bitta joyda. Xonada subtitrlar yuradi, qoʻngʻiroq tugagach esa shu uchrashuvning transkripsiyasi, qarorlari va vazifalari tayyor turadi.",
        roomLabel: "Uchrashuvda",
        code,
        people: ["Aziza", "Nilufar", "Bobur"],
        notesLabel: "Yozuv",
        notesStatus: "Xulosa qoʻngʻiroqdan bir necha daqiqa keyin tayyor",
        lines: [
          { who: "Aziza", time: "12:04", text: "Samarqanddagi yetkazib berishni payshanbaga surib qoʻysak boʻladimi?" },
          { who: "Bobur", time: "12:06", text: "Boʻladi, faqat hisob-fakturani bugun joʻnatsak." },
          { who: "Nilufar", time: "12:07", text: "Tushlikkacha yuboraman." },
        ],
        decisionsLabel: "Qarorlar",
        decisions: ["Samarqanddagi yetkazib berish payshanbaga surildi"],
        tasksLabel: "Vazifalar",
        tasks: [{ t: "Hisob-fakturani yuborish", owner: "Nilufar · bugun" }],
        sample: "Namunaviy uchrashuv, haqiqiy mijoz maʼlumoti emas.",
      },
    } satisfies MeetingsSignatureCopy,
    faq: [
      { q: "Bitta uchrashuvda nechta odam boʻlishi mumkin?", a: "30 kishigacha. Undan katta auditoriya uchun vebinarlardan foydalaning." },
      { q: "Ishtirokchilar biror narsa oʻrnatishi kerakmi?", a: "Yoʻq, brauzerdan kirish mumkin. iOS, Android va kompyuter uchun ilovalar ham bor." },
      { q: "Uchrashuvni oldindan rejalashtirsa boʻladimi?", a: "Ha. Uchrashuvni darhol boshlash yoki keyinga rejalashtirish mumkin, kirish uchun kod ham, havola ham ishlaydi." },
      { q: "Har bir uchrashuv yozib olinadimi?", a: "Odatda ha: yangi uchrashuv yozib olinadi va transkripsiya qilinadi, ishtirokchilar kirishdan oldin buni koʻrishadi. Rahbar transkripsiyani sozlamalarda oʻchirib qoʻyishi mumkin." },
      { q: "Uchrashuvlar Zoom yoki Meet’dagi botdan nimasi bilan farq qiladi?", a: "Qoʻngʻiroq Dicta’ning oʻzida oʻtsa, bot kerak emas. Zoom, Google Meet yoki Teams’dagi qoʻngʻiroq uchun uchrashuv botini yuboring." },
      { q: "Qaysi tillarda transkripsiya qiladi?", a: "Oʻzbek, rus, ingliz va arab tillarida. Jonli tarjima alohida mahsulot va pullik tariflarda ishlaydi." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Keyingi uchrashuvni xulosasi bilan oʻtkazing.",
      body: "Brauzerda oching, kodni ulashing, qolganini Dicta bajaradi. Boshlash bepul.",
      secondary: { label: "Vebinar kerakmi? Vebinarlarni koʻring", to: "webinars" },
    },
  },
  ru: {
    name: "Встречи",
    menuLine: "Видеовстречи в браузере со встроенным протоколом.",
    card: "Видеовстречи до 30 человек, итоги готовы к концу звонка.",
    metaTitle: "Онлайн-встречи с ИИ-заметками, сделано в Узбекистане",
    metaDesc: "Проводите видеовстречи в браузере или приложении. Dicta запишет, расшифрует и подведёт итоги: решения и задачи готовы сразу после звонка.",
    h1: "Видеовстречи, которые сами пишут протокол",
    sub: "Начните встречу или войдите по коду из браузера, iOS, Android и компьютера. Dicta запишет её и выдаст расшифровку по спикерам, резюме и задачи.",
    heroShot: "room",
    heroShotAlt: "Комната встречи Dicta: три участника и кнопки управления звонком",
    heroCta: { label: "Начать встречу", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Почему команды проводят встречи здесь",
        items: [
          { t: "Гостям ничего не нужно ставить", d: "Гость открывает ссылку в браузере. При желании он ждёт в комнате ожидания, пока вы его впустите." },
          { t: "В звонке нет бота", d: "Встречу пишет сама Dicta, поэтому на экране нет лишнего участника и не нужно вставлять ссылку." },
          { t: "Субтитры по ходу разговора", d: "В комнате идут живые субтитры, а полная расшифровка ждёт в итогах встречи." },
          { t: "Помещается вся команда", d: "До 30 человек в одной встрече: демонстрация экрана, чат, поднятая рука и реакции." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Итоги готовы, когда вы повесили трубку",
        body: "Через несколько минут после звонка встреча появляется в списке: с расшифровкой, резюме, решениями и задачами с исполнителями.",
        points: ["Видно, кто что сказал, по спикерам", "Решения и задачи выделены отдельно", "Поделитесь ссылкой, и коллеги прочтут итоги"],
        shot: "recap",
        shotAlt: "Итоги встречи в Dicta: решения и задачи",
      },
      {
        kind: "featureRow",
        title: "Все встречи в одном списке",
        body: "Мгновенные, запланированные и записанные встречи лежат рядом. Откройте любую: пересмотрите запись, поищите по тексту или задайте вопрос о сказанном.",
        points: ["Вход по коду или ссылке", "Планирование заранее", "Поиск по тексту"],
        shot: "meetings-list",
        shotAlt: "Список встреч в Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "От ссылки до итогов за три шага",
        steps: [
          { t: "Создайте встречу", d: "Запустите сразу или назначьте время, затем отправьте код или ссылку." },
          { t: "Поговорите", d: "Все заходят из браузера или приложения. Вы не печатаете, Dicta пишет за вас." },
          { t: "Откройте итоги", d: "Расшифровка, ИИ-резюме и задачи готовы через несколько минут после конца." },
        ],
      },
    ],
    signature: {
      hero: { note: "Браузер, iOS, Android и компьютер. Начать можно бесплатно." },
      roomWithNotes: {
        eyebrow: "Встреча и запись рядом",
        title: "Вы говорите, а записи появляются рядом с комнатой.",
        body: "В Dicta и встреча, и её запись живут в одном месте. В комнате идут субтитры, а когда звонок закончится, расшифровка, решения и задачи именно этой встречи уже ждут вас.",
        roomLabel: "На встрече",
        code,
        people: ["Азиза", "Нилуфар", "Бобур"],
        notesLabel: "Записи",
        notesStatus: "Итоги готовы через несколько минут после звонка",
        lines: [
          { who: "Азиза", time: "12:04", text: "Можем перенести доставку в Самарканд на четверг?" },
          { who: "Бобур", time: "12:06", text: "Можем, если счёт уйдёт сегодня." },
          { who: "Нилуфар", time: "12:07", text: "Отправлю до обеда." },
        ],
        decisionsLabel: "Решения",
        decisions: ["Доставка в Самарканд перенесена на четверг"],
        tasksLabel: "Задачи",
        tasks: [{ t: "Отправить счёт", owner: "Нилуфар · сегодня" }],
        sample: "Пример встречи, не данные реального клиента.",
      },
    } satisfies MeetingsSignatureCopy,
    faq: [
      { q: "Сколько человек может быть на одной встрече?", a: "До 30 человек. Для большей аудитории есть вебинары." },
      { q: "Нужно ли участникам что-то устанавливать?", a: "Нет, можно войти из браузера. Есть и приложения для iOS, Android и компьютера." },
      { q: "Можно ли запланировать встречу заранее?", a: "Да. Встречу можно запустить сразу или назначить на потом, войти можно по коду или по ссылке." },
      { q: "Каждая встреча записывается?", a: "По умолчанию да: новая встреча записывается и расшифровывается, участники видят уведомление до входа. Организатор может отключить расшифровку в настройках." },
      { q: "Чем встречи отличаются от бота для Zoom или Meet?", a: "Если звонок проходит в самой Dicta, бот не нужен. Для звонка в Zoom, Google Meet или Teams отправьте бота встреч." },
      { q: "На каких языках идёт расшифровка?", a: "На узбекском, русском, английском и арабском. Живой перевод это отдельный продукт, он работает на платных тарифах." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Проведите следующую встречу сразу с протоколом.",
      body: "Откройте в браузере, поделитесь кодом, остальное сделает Dicta. Начать можно бесплатно.",
      secondary: { label: "Нужен вебинар? Смотрите вебинары", to: "webinars" },
    },
  },
  en: {
    name: "Meetings",
    menuLine: "Video meetings in the browser, with the notes built in.",
    card: "Video meetings for up to 30 people, with a recap when you hang up.",
    metaTitle: "Online meetings with AI notes, made in Uzbekistan",
    metaDesc: "Run video meetings in the browser or the apps. Dicta records, transcribes and summarises each one, with decisions and tasks ready when the call ends.",
    h1: "Video meetings that write their own notes",
    sub: "Start a meeting or join by code from the browser, iOS, Android or desktop. Dicta records it and hands you a transcript with speakers, a summary and tasks.",
    heroShot: "room",
    heroShotAlt: "A Dicta meeting room with three participants and the call controls",
    heroCta: { label: "Start a meeting", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Why teams run their meetings here",
        items: [
          { t: "Guests install nothing", d: "A guest opens the link in a browser. If you prefer, they wait in a lobby until you let them in." },
          { t: "No bot in the call", d: "Dicta records the meeting itself, so there is no extra tile on screen and no link to paste anywhere." },
          { t: "Captions while you talk", d: "Live captions run in the room, and the full transcript is waiting in the recap." },
          { t: "Room for the whole team", d: "Up to 30 people in one meeting, with screen sharing, chat, raised hands and reactions." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "The recap is ready when you hang up",
        body: "A few minutes after the call ends, the meeting appears in your list with a transcript, a summary, decisions and tasks that have owners.",
        points: ["See who said what, speaker by speaker", "Decisions and tasks are pulled out separately", "Share the link and colleagues can read the recap"],
        shot: "recap",
        shotAlt: "A meeting recap in Dicta with decisions and tasks",
      },
      {
        kind: "featureRow",
        title: "Every meeting in one list",
        body: "Instant, scheduled and recorded meetings sit side by side. Open any of them to replay the recording, search the text or ask a question about what was said.",
        points: ["Join with a code or a link", "Schedule ahead of time", "Search across transcripts"],
        shot: "meetings-list",
        shotAlt: "The meetings list in Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "From link to recap in three steps",
        steps: [
          { t: "Create the meeting", d: "Start it now or pick a time, then share the code or the link." },
          { t: "Talk it through", d: "Everyone joins from the browser or an app. You stop typing, because Dicta takes the notes." },
          { t: "Open the recap", d: "The transcript, the AI summary and the tasks are ready a few minutes after the end." },
        ],
      },
    ],
    signature: {
      hero: { note: "Browser, iOS, Android and desktop. Free to start." },
      roomWithNotes: {
        eyebrow: "The room and the notes, side by side",
        title: "You talk, and the notes appear next to the room.",
        body: "In Dicta the meeting and its notes live in one place. Captions run in the room, and when the call ends the transcript, decisions and tasks of that very meeting are already waiting for you.",
        roomLabel: "In the meeting",
        code,
        people: ["Aziza", "Nilufar", "Bobur"],
        notesLabel: "Notes",
        notesStatus: "The recap is ready a few minutes after the call",
        lines: [
          { who: "Aziza", time: "12:04", text: "Can we move the Samarkand delivery to Thursday?" },
          { who: "Bobur", time: "12:06", text: "Yes, if the invoice goes out today." },
          { who: "Nilufar", time: "12:07", text: "I will send it before lunch." },
        ],
        decisionsLabel: "Decisions",
        decisions: ["Samarkand delivery moves to Thursday"],
        tasksLabel: "Tasks",
        tasks: [{ t: "Send the invoice", owner: "Nilufar · today" }],
        sample: "A sample meeting, not real customer data.",
      },
    } satisfies MeetingsSignatureCopy,
    faq: [
      { q: "How many people can join one meeting?", a: "Up to 30 people. For a larger audience, use webinars." },
      { q: "Do participants need to install anything?", a: "No. They can join from the browser. Apps for iOS, Android and desktop are also available." },
      { q: "Can I schedule a meeting in advance?", a: "Yes. You can start a meeting right away or schedule it for later, and people can join with either a code or a link." },
      { q: "Is every meeting recorded?", a: "By default, yes: a new meeting is recorded and transcribed, and participants see a notice before they join. The host can switch transcription off in the settings." },
      { q: "How is this different from a bot in Zoom or Meet?", a: "When the call happens in Dicta itself, no bot is needed. For a call that already lives in Zoom, Google Meet or Teams, send the meeting notetaker." },
      { q: "Which languages does the transcript cover?", a: "Uzbek, Russian, English and Arabic. Live translation is a separate product and works on paid plans." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "Hold your next meeting with the notes already built in.",
      body: "Open it in the browser, share the code and let Dicta do the rest. Free to start.",
      secondary: { label: "Need a bigger audience? See webinars", to: "webinars" },
    },
  },
  ar: {
    name: "الاجتماعات",
    menuLine: "اجتماعات فيديو في المتصفح ومحضرها مدمج.",
    card: "اجتماعات فيديو لما يصل إلى 30 شخصًا مع ملخص عند انتهاء المكالمة.",
    metaTitle: "اجتماعات فيديو أونلاين مع ملاحظات ذكية مدمجة",
    metaDesc: "أجرِ اجتماعات الفيديو من المتصفح أو التطبيقات. تسجّل Dicta كل اجتماع وتفرّغه وتلخّصه، وتجد القرارات والمهام جاهزة عند انتهائه.",
    h1: "اجتماعات فيديو تكتب ملاحظاتها بنفسها",
    sub: "ابدأ اجتماعًا أو انضم برمز من المتصفح أو iOS أو Android أو سطح المكتب. تسجّله Dicta وتسلّمك نصًا بحسب المتحدثين وملخصًا ومهامّ.",
    heroShot: "room",
    heroShotAlt: "غرفة اجتماع في Dicta تضم ثلاثة مشاركين وأزرار التحكم بالمكالمة",
    heroCta: { label: "ابدأ اجتماعًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "لماذا تعقد الفرق اجتماعاتها هنا",
        items: [
          { t: "لا يثبّت الضيوف شيئًا", d: "يفتح الضيف الرابط في المتصفح. وإن شئت ينتظر في غرفة الانتظار إلى أن تسمح له بالدخول." },
          { t: "لا بوت في المكالمة", d: "تسجّل Dicta الاجتماع بنفسها، فلا يظهر مشارك إضافي على الشاشة ولا حاجة للصق أي رابط." },
          { t: "ترجمة نصية أثناء الحديث", d: "تظهر ترجمات نصية مباشرة في الغرفة، ويكون النص الكامل بانتظارك في الملخص." },
          { t: "مكان لفريقك كله", d: "حتى 30 شخصًا في اجتماع واحد، مع مشاركة الشاشة والدردشة ورفع اليد والتفاعلات." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "الملخص جاهز حين تنهي المكالمة",
        body: "بعد دقائق من انتهاء المكالمة يظهر الاجتماع في قائمتك مع نص وملخص وقرارات ومهام لها مسؤولون.",
        points: ["تعرف من قال ماذا بحسب المتحدثين", "تُستخرج القرارات والمهام بشكل منفصل", "شارك الرابط ليقرأ زملاؤك الملخص"],
        shot: "recap",
        shotAlt: "ملخص اجتماع في Dicta مع القرارات والمهام",
      },
      {
        kind: "featureRow",
        title: "كل اجتماعاتك في قائمة واحدة",
        body: "تجتمع الاجتماعات الفورية والمجدولة والمسجّلة جنبًا إلى جنب. افتح أيًّا منها لتعيد التسجيل أو تبحث في النص أو تسأل عمّا قيل.",
        points: ["الانضمام برمز أو برابط", "الجدولة مسبقًا", "البحث في النصوص"],
        shot: "meetings-list",
        shotAlt: "قائمة الاجتماعات في Dicta",
        flip: true,
      },
      {
        kind: "steps",
        title: "من الرابط إلى الملخص في ثلاث خطوات",
        steps: [
          { t: "أنشئ الاجتماع", d: "ابدأه الآن أو حدّد موعدًا، ثم شارك الرمز أو الرابط." },
          { t: "تحدّثوا", d: "ينضم الجميع من المتصفح أو من أحد التطبيقات. أنت لا تكتب، فـ Dicta تدوّن عنك." },
          { t: "افتح الملخص", d: "يكون النص والملخص الذكي والمهام جاهزة بعد دقائق من النهاية." },
        ],
      },
    ],
    signature: {
      hero: { note: "المتصفح وiOS وAndroid وسطح المكتب. البدء مجاني." },
      roomWithNotes: {
        eyebrow: "الغرفة وملاحظاتها جنبًا إلى جنب",
        title: "أنت تتحدث، وتظهر الملاحظات بجوار الغرفة.",
        body: "في Dicta يقيم الاجتماع وملاحظاته في مكان واحد. تظهر الترجمات النصية في الغرفة، وحين تنتهي المكالمة تجد نص هذا الاجتماع نفسه وقراراته ومهامه بانتظارك.",
        roomLabel: "في الاجتماع",
        code,
        people: ["عزيزة", "نيلوفر", "بوبور"],
        notesLabel: "الملاحظات",
        notesStatus: "يكون الملخص جاهزًا بعد دقائق من المكالمة",
        lines: [
          { who: "عزيزة", time: "12:04", text: "هل يمكننا تأجيل تسليم سمرقند إلى الخميس؟" },
          { who: "بوبور", time: "12:06", text: "نعم، إن خرجت الفاتورة اليوم." },
          { who: "نيلوفر", time: "12:07", text: "سأرسلها قبل الغداء." },
        ],
        decisionsLabel: "القرارات",
        decisions: ["تأجيل تسليم سمرقند إلى الخميس"],
        tasksLabel: "المهام",
        tasks: [{ t: "إرسال الفاتورة", owner: "نيلوفر · اليوم" }],
        sample: "اجتماع تجريبي وليس بيانات عميل حقيقي.",
      },
    } satisfies MeetingsSignatureCopy,
    faq: [
      { q: "كم شخصًا يمكنه حضور اجتماع واحد؟", a: "حتى 30 شخصًا. وللجمهور الأكبر استخدم الندوات عبر الإنترنت." },
      { q: "هل يحتاج المشاركون إلى تثبيت شيء؟", a: "لا، يمكنهم الانضمام من المتصفح. وتتوفر أيضًا تطبيقات iOS وAndroid وسطح المكتب." },
      { q: "هل يمكنني جدولة اجتماع مسبقًا؟", a: "نعم. يمكنك بدء الاجتماع فورًا أو جدولته لوقت لاحق، ويمكن الانضمام برمز أو برابط." },
      { q: "هل يُسجَّل كل اجتماع؟", a: "افتراضيًا نعم: يُسجَّل الاجتماع الجديد ويُفرَّغ، ويرى المشاركون تنبيهًا قبل الانضمام. ويمكن للمضيف إيقاف التفريغ من الإعدادات." },
      { q: "ما الفرق عن بوت في Zoom أو Meet؟", a: "حين تجري المكالمة في Dicta نفسها لا حاجة إلى بوت. أما المكالمة الموجودة أصلًا في Zoom أو Google Meet أو Teams فأرسل إليها بوت الاجتماعات." },
      { q: "ما اللغات التي يشملها النص؟", a: "الأوزبكية والروسية والإنجليزية والعربية. أما الترجمة الفورية فمنتج منفصل يعمل في الخطط المدفوعة." },
    ],
    solutions: ["government", "education", "hr-interviews"],
    final: {
      title: "اعقد اجتماعك القادم وملاحظاته مدمجة فيه.",
      body: "افتحه في المتصفح وشارك الرمز ودع Dicta تتولى الباقي. البدء مجاني.",
      secondary: { label: "تحتاج جمهورًا أكبر؟ شاهد الندوات", to: "webinars" },
    },
  },
};
