// Copy for /ai/tasks/. Facts verified against the product: an action item has
// text, an assignee and mentions, key decisions are listed beside them; the five
// trackers (Hisobot, Trello, Jira, ClickUp, Asana) all support auto-export; the
// web Tasks page has tabs (Mine and All), search by title or assignee, a manual
// "Add task", "Send to...", Share and Export to Excel. Export to trackers needs a
// paid plan.
import type { ProductCopyModule } from "./types";

export interface TasksToTrelloCopy {
  eyebrow: string;
  title: string;
  body: string;
  meetingLabel: string;
  meeting: string;
  tasks: { text: string; who: string; due: string }[];
  sendTo: string;
  trello: { name: string; column: string };
  hisobot: { name: string; assignedTo: string };
  sample: string;
}

export interface TasksSignatureCopy {
  tasksToTrello: TasksToTrelloCopy;
}

export const aiTasks: ProductCopyModule = {
  uz: {
    name: "Qarorlar va vazifalar",
    menuLine: "Kim, nima va qachongacha qiladi, trekeringizga yuboriladi.",
    card: "Uchrashuvdan egasi bor vazifalar, Trello yoki Hisobotga yuborish.",
    metaTitle: "Uchrashuv vazifalari egasi bilan: Trello, Hisobot",
    metaDesc: "Dicta uchrashuvdan vazifalarni ajratib, egasi va muddatini yozadi. Bitta bosishda Trello, Hisobot, Jira, ClickUp yoki Asana’ga yuboring.",
    h1: "Uchrashuvdagi gap vazifaga aylansin",
    sub: "Dicta har bir uchrashuvdan vazifalarni topadi, kim va qachongacha qilishini yozadi. Siz ularni bir joyda koʻrib, trekeringizga yuborasiz.",
    heroShot: "tasks",
    heroShotAlt: "Dicta vazifalar sahifasi: egasi va muddati bilan",
    heroCta: { label: "Bepul boshlash", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Vazifalar yoʻqolmasin",
        items: [
          { t: "Egasi va muddati", d: "Har bir vazifada mas’ul odam yoziladi, aytilgan boʻlsa muddati ham." },
          { t: "Barcha uchrashuvlar bir roʻyxatda", d: "Vazifalar uchrashuv boʻyicha guruhlanadi. “Meniki” filtri sizga tegishlilarini koʻrsatadi." },
          { t: "Aytilgan joyga havola", d: "Yozuv boʻlsa, vazifadan u aytilgan daqiqaga oʻtish mumkin." },
          { t: "Qoʻlda ham qoʻshiladi", d: "Uchrashuvda aytilmagan vazifani oʻzingiz yozib qoʻyasiz." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Kerakli joyga yuboring",
        body: "Har bir vazifa yonida “Yuborish” tugmasi bor. Manzilni tanlang va vazifa shu yerda kartochka yoki topshiriq boʻlib paydo boʻladi. Hisobot, Trello, Jira, ClickUp va Asana uchun xulosa tayyor boʻlishi bilan avtomatik yuborishni yoqish mumkin.",
        points: [
          "Hisobot, Trello, Jira, ClickUp va Asana’ga eksport",
          "Qaror va vazifalarni birga yuborish imkoni",
          "Roʻyxatni Excel fayliga yuklab olish",
          "Vazifalar roʻyxatini havola orqali ulashish",
        ],
        shot: "tasks",
        shotAlt: "Dicta vazifalar roʻyxati va “Yuborish” tugmalari",
        flip: true,
      },
      {
        kind: "steps",
        title: "Uchrashuvdan kartochkagacha",
        steps: [
          { t: "Uchrashuv oʻtadi", d: "Dicta uni qaysi usulda yozib olgan boʻlsa ham, vazifalar xulosadan ajratib olinadi." },
          { t: "Vazifalarni koʻrib chiqing", d: "Egasini va muddatini tekshiring, kerakmasini olib tashlang yoki yangisini qoʻshing." },
          { t: "Trekerga yuboring", d: "Manzilni tanlang. Dicta vazifa yaratilganini belgilab qoʻyadi, shuning uchun qayta urinish ikkinchi kartochka yaratmaydi." },
        ],
      },
    ],
    signature: {
      tasksToTrello: {
        eyebrow: "Egasi bilan vazifa, trekerda kartochka",
        title: "Vazifa egasi bilan birga yetib boradi.",
        body: "Chapda uchrashuvdan olingan vazifalar, oʻngda ular yuborilgan joy. Kartochkada ham, topshiriqda ham mas’ul odam saqlanadi.",
        meetingLabel: "Uchrashuvdan olingan vazifalar",
        meeting: "Bojxona hujjatlari boʻyicha uchrashuv",
        tasks: [
          { text: "Samarqand yuki uchun bojxona hujjatlarini yuborish", who: "Dilshod", due: "Juma kuniga qadar" },
          { text: "Toshkent uchun choraklik marshrut rejasini yangilash", who: "Malika", due: "25 dekabrgacha" },
          { text: "Yetkazib beruvchi bilan yoqilgʻi narxini tasdiqlash", who: "Jasur", due: "Chorshanbagacha" },
        ],
        sendTo: "Yuborish",
        trello: { name: "Trello", column: "Bajarilishi kerak" },
        hisobot: { name: "Hisobot", assignedTo: "Mas’ul" },
        sample: "Namuna sifatida keltirilgan vazifalar.",
      },
    } satisfies TasksSignatureCopy,
    faq: [
      { q: "Vazifalar qayerdan olinadi?", a: "Dicta uchrashuv transkripsiyasini oʻqib, kimdir bajarishi kerak boʻlgan narsalarni ajratadi. Egasi aytilgan gaplardan aniqlanadi." },
      { q: "Vazifani oʻzim qoʻshsam boʻladimi?", a: "Ha. Vazifalar sahifasida “Vazifa qoʻshish” maydoni bor, ajratilgan vazifalarni esa tahrirlash yoki olib tashlash mumkin." },
      { q: "Qaysi trekerlarga yuborish mumkin?", a: "Hisobot, Trello, Jira, ClickUp va Asana’ga. Ulash sozlamalardagi Integratsiyalar boʻlimida amalga oshiriladi." },
      { q: "Yuborish avtomatik boʻlishi mumkinmi?", a: "Ha, ulangan beshala xizmat uchun: xulosa tayyor boʻlishi bilan vazifalar yaratiladi, har bir uchrashuv va xizmat uchun bir marta. Hisobotda bir uchrashuvga bitta topshiriq ochiladi, bandlar unga xabar sifatida yoziladi." },
      { q: "Qaysi tariflarda yuborish bor?", a: "Integratsiyalar va eksport pullik tariflarga kiradi. Bepul tarifda vazifalar roʻyxati bor, trekerga yuborish esa yoʻq." },
      { q: "Vazifalarni Excelga yuklab olsam boʻladimi?", a: "Ha, vazifalar sahifasidan roʻyxatni Excel fayli sifatida yuklab olasiz." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Keyingi uchrashuvdan keyin vazifalar oʻz egasiga yetib borsin.",
      body: "Bepul boshlang, vazifalarni koʻring va trekeringizni ulang.",
      secondary: { label: "Integratsiyalarni koʻrish", to: "integrations" },
    },
  },
  ru: {
    name: "Решения и задачи",
    menuLine: "Кто, что и к какому сроку, прямо в ваш трекер.",
    card: "Задачи с исполнителями из встречи, отправка в Trello или Hisobot.",
    metaTitle: "Задачи из встреч с исполнителями: Trello, Hisobot",
    metaDesc: "Dicta выделяет задачи из встречи, указывает исполнителя и срок. Отправьте их в Trello, Hisobot, Jira, ClickUp или Asana в один клик.",
    h1: "Сказанное на встрече становится задачей",
    sub: "Dicta находит задачи в каждой встрече и пишет, кто и к какому сроку их делает. Вы видите всё в одном месте и отправляете в свой трекер.",
    heroShot: "tasks",
    heroShotAlt: "Страница задач в Dicta с исполнителями и сроками",
    heroCta: { label: "Начать бесплатно", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Чтобы задачи не терялись",
        items: [
          { t: "Исполнитель и срок", d: "У каждой задачи указан ответственный, а если срок прозвучал, то и он." },
          { t: "Все встречи в одном списке", d: "Задачи сгруппированы по встречам. Фильтр «Мои» оставляет только ваши." },
          { t: "Ссылка на момент в записи", d: "Если есть запись, от задачи можно перейти к минуте, когда о ней говорили." },
          { t: "Можно добавить вручную", d: "Задачу, которой не было в разговоре, вы вносите сами." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Отправьте туда, где работает команда",
        body: "Рядом с каждой задачей есть кнопка «Отправить». Выберите назначение, и задача появится там карточкой или поручением. Для Hisobot, Trello, Jira, ClickUp и Asana можно включить автоматическую отправку, как только резюме готово.",
        points: [
          "Экспорт в Hisobot, Trello, Jira, ClickUp и Asana",
          "Решения можно отправить вместе с задачами",
          "Выгрузка списка в файл Excel",
          "Список задач можно отправить ссылкой",
        ],
        shot: "tasks",
        shotAlt: "Список задач Dicta с кнопками «Отправить»",
        flip: true,
      },
      {
        kind: "steps",
        title: "От встречи до карточки",
        steps: [
          { t: "Проходит встреча", d: "Как бы Dicta её ни записал, задачи выделяются из резюме." },
          { t: "Просмотрите задачи", d: "Проверьте исполнителей и сроки, уберите лишнее или добавьте своё." },
          { t: "Отправьте в трекер", d: "Выберите назначение. Dicta отмечает созданные задачи, поэтому повторная попытка не создаст вторую карточку." },
        ],
      },
    ],
    signature: {
      tasksToTrello: {
        eyebrow: "Задача с исполнителем, карточка в трекере",
        title: "Задача доезжает вместе со своим исполнителем.",
        body: "Слева задачи, которые Dicta нашёл во встрече, справа места, куда они отправлены. И в карточке, и в поручении остаётся ответственный.",
        meetingLabel: "Задачи из встречи",
        meeting: "Встреча по таможенным документам",
        tasks: [
          { text: "Отправить таможенные документы по самаркандскому грузу", who: "Дильшод", due: "До пятницы" },
          { text: "Обновить квартальный маршрутный план для Ташкента", who: "Малика", due: "До 25 декабря" },
          { text: "Подтвердить цену топлива у поставщика", who: "Жасур", due: "До среды" },
        ],
        sendTo: "Отправить",
        trello: { name: "Trello", column: "К выполнению" },
        hisobot: { name: "Hisobot", assignedTo: "Ответственный" },
        sample: "Задачи показаны как пример.",
      },
    } satisfies TasksSignatureCopy,
    faq: [
      { q: "Откуда берутся задачи?", a: "Dicta читает расшифровку встречи и выделяет то, что кто-то должен сделать. Исполнителя он определяет по сказанному." },
      { q: "Можно ли добавить задачу самому?", a: "Да. На странице задач есть поле «Добавить задачу», а найденные задачи можно править или убирать." },
      { q: "В какие трекеры можно отправлять?", a: "В Hisobot, Trello, Jira, ClickUp и Asana. Подключение находится в разделе «Интеграции» в настройках." },
      { q: "Можно ли отправлять автоматически?", a: "Да, для всех пяти сервисов: задачи создаются, как только готово резюме, один раз на встречу и сервис. В Hisobot на встречу создаётся одно поручение, а пункты добавляются в него сообщениями." },
      { q: "На каких тарифах есть отправка?", a: "Интеграции и экспорт входят в платные тарифы. На бесплатном тарифе есть список задач, но нет отправки в трекер." },
      { q: "Можно ли выгрузить задачи в Excel?", a: "Да, со страницы задач список выгружается файлом Excel." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Пусть задачи после следующей встречи доходят до исполнителей.",
      body: "Начните бесплатно, посмотрите задачи и подключите свой трекер.",
      secondary: { label: "Смотреть интеграции", to: "integrations" },
    },
  },
  en: {
    name: "Decisions and tasks",
    menuLine: "Who does what by when, sent to your tracker.",
    card: "Tasks with owners from a meeting, sent to Trello or Hisobot.",
    metaTitle: "Meeting tasks with owners, sent to Trello or Hisobot",
    metaDesc: "Dicta pulls tasks out of a meeting and names the owner and due date. Send them to Trello, Hisobot, Jira, ClickUp or Asana with one click.",
    h1: "What was said in the meeting becomes a task",
    sub: "Dicta finds the tasks in every meeting and writes down who does them and by when. You see them in one place and send them to your tracker.",
    heroShot: "tasks",
    heroShotAlt: "The Dicta tasks page with owners and due dates",
    heroCta: { label: "Start free", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "Keep tasks from getting lost",
        items: [
          { t: "An owner and a due date", d: "Each task names the person responsible and, when it was said, the deadline." },
          { t: "Every meeting in one list", d: "Tasks are grouped by meeting. The Mine filter keeps only the ones that are yours." },
          { t: "A link to the moment", d: "When there is a recording, a task leads to the minute it was discussed." },
          { t: "Add your own", d: "A task nobody said out loud is easy to type in yourself." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "Send it where your team works",
        body: "Every task has a Send to button beside it. Pick a destination and the task appears there as a card or an assignment. For Hisobot, Trello, Jira, ClickUp and Asana you can switch on automatic sending, so tasks go out as soon as the summary is ready.",
        points: [
          "Export to Hisobot, Trello, Jira, ClickUp and Asana",
          "Decisions can travel with the tasks",
          "Download the list as an Excel file",
          "Share the task list with a link",
        ],
        shot: "tasks",
        shotAlt: "The Dicta task list with Send to buttons",
        flip: true,
      },
      {
        kind: "steps",
        title: "From meeting to card",
        steps: [
          { t: "Hold the meeting", d: "However Dicta captured it, the tasks are taken from the summary." },
          { t: "Review the tasks", d: "Check owners and dates, remove what does not belong and add what is missing." },
          { t: "Send them to your tracker", d: "Choose a destination. Dicta marks each task as created, so a retry never makes a second card." },
        ],
      },
    ],
    signature: {
      tasksToTrello: {
        eyebrow: "A task with an owner, a card in your tracker",
        title: "The task arrives with its owner attached.",
        body: "On the left, the tasks Dicta found in a meeting. On the right, where they were sent. The person responsible stays on the card and on the assignment.",
        meetingLabel: "Tasks from the meeting",
        meeting: "Customs clearance sync",
        tasks: [
          { text: "Send the customs documents for the Samarkand shipment", who: "Dilshod", due: "By Friday" },
          { text: "Update the Q1 route plan for Tashkent", who: "Malika", due: "By December 25" },
          { text: "Confirm the fuel price with the supplier", who: "Jasur", due: "By Wednesday" },
        ],
        sendTo: "Send to",
        trello: { name: "Trello", column: "To do" },
        hisobot: { name: "Hisobot", assignedTo: "Assigned to" },
        sample: "Tasks shown as an example.",
      },
    } satisfies TasksSignatureCopy,
    faq: [
      { q: "Where do the tasks come from?", a: "Dicta reads the transcript of the meeting and picks out what somebody has to do. The owner is worked out from what was said." },
      { q: "Can I add a task myself?", a: "Yes. The Tasks page has an Add task field, and the tasks Dicta found can be edited or removed." },
      { q: "Which trackers can I send to?", a: "Hisobot, Trello, Jira, ClickUp and Asana. You connect them in the Integrations tab of your settings." },
      { q: "Can sending be automatic?", a: "Yes, for all five services: tasks are created as soon as the summary exists, once per meeting and service. In Hisobot a meeting gets one task, with the items added to it as messages." },
      { q: "Which plans include sending?", a: "Sending to a tracker needs a paid plan. The Free plan keeps the task list but has no sending to a tracker." },
      { q: "Can I get the tasks in Excel?", a: "Yes. From the Tasks page you can download the list as an Excel file." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "Let the tasks from your next meeting reach their owners.",
      body: "Start free, look at the tasks and connect your tracker.",
      secondary: { label: "See integrations", to: "integrations" },
    },
  },
  ar: {
    name: "القرارات والمهام",
    menuLine: "من يفعل ماذا ومتى، مرسلة إلى أداة المهام لديك.",
    card: "مهام لها أصحابها من الاجتماع، وإرسالها إلى Trello أو Hisobot.",
    metaTitle: "مهام الاجتماعات مع أصحابها: Trello وHisobot",
    metaDesc: "يستخرج Dicta المهام من الاجتماع ويحدد صاحبها وموعدها. أرسلها بنقرة إلى Trello أو Hisobot أو Jira أو ClickUp أو Asana.",
    h1: "ما قيل في الاجتماع يصبح مهمة",
    sub: "يجد Dicta المهام في كل اجتماع ويكتب من سيؤديها ومتى. تراها في مكان واحد وترسلها إلى أداة المهام لديك.",
    heroShot: "tasks",
    heroShotAlt: "صفحة المهام في Dicta مع أصحاب المهام والمواعيد",
    heroCta: { label: "ابدأ مجانًا", href: "app" },
    sections: [
      {
        kind: "benefits",
        title: "حتى لا تضيع المهام",
        items: [
          { t: "صاحب وموعد", d: "تذكر كل مهمة الشخص المسؤول عنها، ومعها الموعد إذا ذُكر." },
          { t: "كل الاجتماعات في قائمة واحدة", d: "تُجمَّع المهام حسب الاجتماع، ويُبقي مرشح «مهامي» ما يخصك فقط." },
          { t: "رابط إلى اللحظة", d: "إذا وُجد تسجيل، تقودك المهمة إلى الدقيقة التي نوقشت فيها." },
          { t: "أضف مهامك بنفسك", d: "المهمة التي لم تُقَل بصوت عالٍ يسهل عليك كتابتها بيدك." },
        ],
      },
      { kind: "signature" },
      {
        kind: "featureRow",
        title: "أرسلها إلى حيث يعمل فريقك",
        body: "بجانب كل مهمة زر «إرسال إلى». اختر الوجهة فتظهر المهمة هناك بطاقةً أو تكليفًا. ومع Hisobot وTrello وJira وClickUp وAsana يمكنك تفعيل الإرسال التلقائي ليتم بمجرد جاهزية الملخص.",
        points: [
          "تصدير إلى Hisobot وTrello وJira وClickUp وAsana",
          "يمكن إرسال القرارات مع المهام",
          "تنزيل القائمة كملف Excel",
          "مشاركة قائمة المهام برابط",
        ],
        shot: "tasks",
        shotAlt: "قائمة المهام في Dicta مع أزرار «إرسال إلى»",
        flip: true,
      },
      {
        kind: "steps",
        title: "من الاجتماع إلى البطاقة",
        steps: [
          { t: "اعقد الاجتماع", d: "أيًا كانت طريقة تسجيله في Dicta، تُؤخذ المهام من الملخص." },
          { t: "راجع المهام", d: "تحقق من الأصحاب والمواعيد، واحذف ما لا يلزم وأضف ما ينقص." },
          { t: "أرسلها إلى أداتك", d: "اختر الوجهة. يضع Dicta علامة على كل مهمة أُنشئت، فلا تُنشئ إعادة المحاولة بطاقة ثانية." },
        ],
      },
    ],
    signature: {
      tasksToTrello: {
        eyebrow: "مهمة لها صاحب وبطاقة في أداتك",
        title: "تصل المهمة ومعها صاحبها.",
        body: "على اليسار المهام التي وجدها Dicta في الاجتماع، وعلى اليمين الأماكن التي أُرسلت إليها. يبقى المسؤول مذكورًا في البطاقة وفي التكليف.",
        meetingLabel: "مهام الاجتماع",
        meeting: "اجتماع التخليص الجمركي",
        tasks: [
          { text: "إرسال وثائق الجمارك لشحنة سمرقند", who: "دلشود", due: "حتى الجمعة" },
          { text: "تحديث خطة المسارات الفصلية لطشقند", who: "ماليكا", due: "حتى 25 ديسمبر" },
          { text: "تأكيد سعر الوقود مع المورّد", who: "جاسور", due: "حتى الأربعاء" },
        ],
        sendTo: "إرسال إلى",
        trello: { name: "Trello", column: "للتنفيذ" },
        hisobot: { name: "Hisobot", assignedTo: "المسؤول" },
        sample: "المهام معروضة كمثال.",
      },
    } satisfies TasksSignatureCopy,
    faq: [
      { q: "من أين تأتي المهام؟", a: "يقرأ Dicta النص الكامل للاجتماع ويستخرج ما يجب على أحدهم فعله. ويُعرَف صاحب المهمة مما قيل." },
      { q: "هل يمكنني إضافة مهمة بنفسي؟", a: "نعم. في صفحة المهام حقل لإضافة مهمة، ويمكن تعديل المهام التي وجدها Dicta أو حذفها." },
      { q: "إلى أي أدوات يمكن الإرسال؟", a: "إلى Hisobot وTrello وJira وClickUp وAsana. ويتم الربط من تبويب التكاملات في الإعدادات." },
      { q: "هل يمكن أن يكون الإرسال تلقائيًا؟", a: "نعم، مع الخدمات الخمس كلها: تُنشأ المهام بمجرد وجود الملخص، مرة واحدة لكل اجتماع وخدمة. وفي Hisobot تُفتح مهمة واحدة للاجتماع وتُضاف البنود إليها كرسائل." },
      { q: "أي الخطط تتيح الإرسال؟", a: "التكاملات والتصدير ضمن الخطط المدفوعة. وفي الخطة المجانية قائمة المهام دون الإرسال إلى أداة خارجية." },
      { q: "هل يمكنني تنزيل المهام بصيغة Excel؟", a: "نعم. من صفحة المهام يمكنك تنزيل القائمة كملف Excel." },
    ],
    solutions: ["online-meetings", "sales-calls", "hr-interviews"],
    final: {
      title: "دع مهام اجتماعك القادم تصل إلى أصحابها.",
      body: "ابدأ مجانًا واطلع على المهام ثم اربط أداتك.",
      secondary: { label: "اطلع على التكاملات", to: "integrations" },
    },
  },
};
