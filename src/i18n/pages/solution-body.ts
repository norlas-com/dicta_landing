// Per-solution copy for /solutions/<slug>/: a short "where it fits" paragraph
// and four benefits written for that team's intent. Nothing here is shared
// between solutions, so no sentence repeats across pages.
// Each entry has all four locales (uz, ru, en, ar).
import type { Locale } from "../locales";
import type { UseCaseSlug } from "./use-cases";

export interface SolutionBody {
  intro: string;
  benefits: { t: string; d: string }[];
}

export const SOLUTION_BODY: Record<UseCaseSlug, Record<Locale, SolutionBody>> = {
  "offline-meetings": {
    en: {
      intro:
        "Dicta suits meetings where nobody has a laptop open: a board session, a department meeting, a visit to a client. One phone in the middle of the table is enough, and the people in the room keep talking the way they normally do. When the recording ends, the minutes are waiting in the app.",
      benefits: [
        { t: "Minutes without a note-taker", d: "Nobody has to type during the meeting, so the secretary can take part in the discussion instead of writing it down." },
        { t: "Voices stay separate", d: "One phone hears the whole room, and Dicta still labels each speaker, so the minutes read like a conversation." },
        { t: "Tasks with owners", d: "Agreements are pulled out as action items with a name beside each one, ready to follow up after the meeting." },
        { t: "Two languages in one meeting", d: "A meeting that moves between Uzbek and Russian still comes out as a single readable transcript." },
      ],
    },
    uz: {
      intro:
        "Dicta hech kimning noutbuki ochiq boʻlmagan uchrashuvlar uchun qulay: kengash majlisi, boʻlim yigʻilishi, mijozga tashrif. Stol oʻrtasidagi bitta telefon yetarli, xonadagilar esa odatdagidek gaplashaveradi. Yozuv tugagach, protokol ilovada tayyor turadi.",
      benefits: [
        { t: "Yozuvchisiz protokol", d: "Uchrashuv paytida hech kim yozmaydi, shuning uchun kotib muhokamada qatnashadi, uni qogʻozga tushirmaydi." },
        { t: "Ovozlar ajratiladi", d: "Bitta telefon butun xonani eshitadi, Dicta esa har bir soʻzlovchini baribir ajratadi, protokol suhbat kabi oʻqiladi." },
        { t: "Masʼul biriktirilgan vazifalar", d: "Kelishuvlar har birining yoniga ism qoʻyilgan vazifalar boʻlib chiqadi, uchrashuvdan keyin kuzatishga tayyor." },
        { t: "Bir uchrashuvda ikki til", d: "Oʻzbek va rus tillari orasida oʻtadigan uchrashuv ham bitta oʻqish mumkin boʻlgan transkriptga aylanadi." },
      ],
    },
    ru: {
      intro:
        "Dicta подходит для встреч, где ни у кого нет открытого ноутбука: заседание совета, совещание отдела, визит к клиенту. Достаточно одного телефона посередине стола, а люди в комнате говорят как обычно. Когда запись закончилась, протокол уже ждёт в приложении.",
      benefits: [
        { t: "Протокол без стенографиста", d: "Во время встречи никто не печатает, поэтому секретарь участвует в обсуждении, а не записывает его." },
        { t: "Голоса не смешиваются", d: "Один телефон слышит всю комнату, а Dicta всё равно подписывает каждого спикера, и протокол читается как разговор." },
        { t: "Задачи с ответственными", d: "Договорённости выделяются в задачи с именем рядом с каждой, их удобно отслеживать после встречи." },
        { t: "Два языка на одной встрече", d: "Встреча, которая переходит с узбекского на русский и обратно, всё равно превращается в один читаемый транскрипт." },
      ],
    },
    ar: {
      intro:
        "تناسب Dicta الاجتماعات التي لا يفتح فيها أحد حاسوبًا محمولًا: جلسة مجلس أو اجتماع قسم أو زيارة عميل. يكفي هاتف واحد في وسط الطاولة، ويتحدث الحاضرون كما اعتادوا. وعند انتهاء التسجيل يكون المحضر جاهزًا في التطبيق.",
      benefits: [
        { t: "محضر بلا كاتب", d: "لا يكتب أحد أثناء الاجتماع، فيشارك السكرتير في النقاش بدل تدوينه." },
        { t: "الأصوات منفصلة", d: "يسمع هاتف واحد الغرفة كلها، ومع ذلك تسمّي Dicta كل متحدث، فيُقرأ المحضر كحوار." },
        { t: "مهام لها مسؤولون", d: "تُستخرج الاتفاقات كمهام يظهر بجانب كل منها اسم، جاهزة للمتابعة بعد الاجتماع." },
        { t: "لغتان في اجتماع واحد", d: "الاجتماع الذي ينتقل بين الأوزبكية والروسية يخرج مع ذلك نصًا واحدًا مقروءًا." },
      ],
    },
  },
  "round-table": {
    en: {
      intro:
        "A round table has too many voices for one phone. Here everyone who should be on the record opens the Dicta app on their own phone, and the host collects the result as a single meeting. It suits councils, conferences and long working sessions where the far end of the table matters as much as the head.",
      benefits: [
        { t: "Every seat is near a microphone", d: "Each phone hears its owner best, so remarks from the far end of the table stay clear." },
        { t: "One meeting, not twenty files", d: "The tracks are merged after upload, and the host reads and shares one transcript." },
        { t: "Quiet speakers are not lost", d: "Someone who speaks softly was still captured by their own phone, so the minutes include what they said." },
        { t: "Minutes from the merged record", d: "The summary, decisions and tasks are produced from the merged transcript once the recordings have uploaded." },
      ],
    },
    uz: {
      intro:
        "Davra suhbatida ovozlar bitta telefon uchun juda koʻp. Bu yerda yozuvga tushishi kerak har bir kishi oʻz telefonida Dicta ilovasini ochadi, mezbon esa natijani bitta uchrashuv sifatida yigʻadi. Kengashlar, konferensiyalar va uzoq ishchi majlislar uchun mos, bunda stol chetidagi ham boshidagi kabi muhim.",
      benefits: [
        { t: "Har bir oʻrin mikrofon yonida", d: "Har bir telefon egasini eng yaxshi eshitadi, shuning uchun stol chetidagi gaplar ham aniq qoladi." },
        { t: "Yigirmata fayl emas, bitta uchrashuv", d: "Yuklangandan keyin yozuvlar birlashtiriladi, mezbon bitta transkriptni oʻqiydi va ulashadi." },
        { t: "Past ovozli soʻzlovchi yoʻqolmaydi", d: "Past ovozda gapirgan kishini ham oʻz telefoni yozib olgan, shuning uchun protokolda uning gaplari bor." },
        { t: "Birlashgan yozuvdan protokol", d: "Yozuvlar yuklangach, xulosa, qarorlar va vazifalar birlashgan transkriptdan tayyorlanadi." },
      ],
    },
    ru: {
      intro:
        "За круглым столом слишком много голосов для одного телефона. Здесь каждый, кто должен попасть в запись, открывает приложение Dicta на своём телефоне, а организатор собирает результат в одну встречу. Подходит для советов, конференций и долгих рабочих сессий, где дальний конец стола важен так же, как и ближний.",
      benefits: [
        { t: "У каждого места свой микрофон", d: "Каждый телефон лучше всего слышит своего владельца, поэтому реплики с дальнего края стола остаются чёткими." },
        { t: "Одна встреча вместо двадцати файлов", d: "Дорожки объединяются после загрузки, а организатор читает и отправляет один транскрипт." },
        { t: "Тихие спикеры не теряются", d: "Того, кто говорит негромко, записал его собственный телефон, поэтому в протоколе есть его слова." },
        { t: "Протокол по объединённой записи", d: "Резюме, решения и задачи строятся по объединённому транскрипту, когда все записи загружены." },
      ],
    },
    ar: {
      intro:
        "في الطاولة المستديرة أصوات أكثر مما يتحمله هاتف واحد. هنا يفتح كل من يجب أن يُسجَّل كلامه تطبيق Dicta على هاتفه، ويجمع المضيف النتيجة في اجتماع واحد. يناسب المجالس والمؤتمرات وجلسات العمل الطويلة التي يهم فيها طرف الطاولة البعيد بقدر القريب.",
      benefits: [
        { t: "كل مقعد قرب ميكروفون", d: "يسمع كل هاتف صاحبه أفضل ما يكون، فتبقى عبارات الطرف البعيد من الطاولة واضحة." },
        { t: "اجتماع واحد لا عشرون ملفًا", d: "تُدمج المسارات بعد الرفع، ويقرأ المضيف نصًا واحدًا ويشاركه." },
        { t: "لا يضيع صاحب الصوت الخافت", d: "حتى من يتحدث بهدوء التقط كلامه هاتفه الخاص، فيتضمن المحضر ما قاله." },
        { t: "محضر من السجل المدمج", d: "يُنتَج الملخص والقرارات والمهام من النص المدمج بعد اكتمال رفع التسجيلات." },
      ],
    },
  },
  "online-meetings": {
    en: {
      intro:
        "When the meeting is held in Dicta's own room, recording and notes are not a separate chore. The host starts the call in the browser or the app, guests join from a link, and the transcript, summary and tasks appear afterwards in the same place as the call itself.",
      benefits: [
        { t: "No setup for guests", d: "Partners and clients join by link or code, with no account and nothing to install." },
        { t: "Recording belongs to the call", d: "The host starts recording inside the room, so a file never has to be sent around afterwards." },
        { t: "Webinars when the audience grows", d: "The same product runs webinars for up to 500 people, with registration, questions and polls." },
        { t: "A team space for the archive", d: "The team's calls collect in a workspace, so last month's decision is only a search away." },
      ],
    },
    uz: {
      intro:
        "Uchrashuv Dictaning oʻz xonasida oʻtganda, yozib olish va qaydlar alohida ish boʻlmaydi. Mezbon qoʻngʻiroqni brauzer yoki ilovada boshlaydi, mehmonlar havola orqali kiradi, transkript, xulosa va vazifalar esa keyin qoʻngʻiroqning oʻzi bilan bir joyda paydo boʻladi.",
      benefits: [
        { t: "Mehmonlar uchun sozlash shart emas", d: "Hamkor va mijozlar havola yoki kod bilan kiradi, hisob ham, oʻrnatish ham kerak emas." },
        { t: "Yozuv qoʻngʻiroqning bir qismi", d: "Mezbon yozuvni xona ichida boshlaydi, shuning uchun keyin faylni yuborib yurish shart emas." },
        { t: "Auditoriya kattalashsa, vebinar", d: "Shu mahsulotning oʻzida 500 kishigacha vebinar oʻtkaziladi: roʻyxatdan oʻtish, savollar va soʻrovnomalar bilan." },
        { t: "Arxiv uchun jamoa maydoni", d: "Jamoa qoʻngʻiroqlari ish maydonida yigʻiladi, oʻtgan oydagi qaror esa bitta qidiruv narida." },
      ],
    },
    ru: {
      intro:
        "Когда встреча проходит в собственной комнате Dicta, запись и заметки не превращаются в отдельную работу. Организатор начинает звонок в браузере или приложении, гости заходят по ссылке, а транскрипт, резюме и задачи потом появляются там же, где и сам звонок.",
      benefits: [
        { t: "Гостям ничего не нужно настраивать", d: "Партнёры и клиенты заходят по ссылке или коду, без аккаунта и без установки." },
        { t: "Запись принадлежит звонку", d: "Организатор включает запись прямо в комнате, поэтому файл потом не нужно пересылать." },
        { t: "Вебинар, когда аудитория растёт", d: "В том же продукте проходят вебинары до 500 человек с регистрацией, вопросами и опросами." },
        { t: "Командное пространство для архива", d: "Звонки команды собираются в рабочем пространстве, и решение прошлого месяца находится одним поиском." },
      ],
    },
    ar: {
      intro:
        "عندما يُعقد الاجتماع في غرفة Dicta نفسها لا يصبح التسجيل والتدوين عملًا منفصلًا. يبدأ المضيف المكالمة في المتصفح أو التطبيق، وينضم الضيوف برابط، ثم يظهر النص والملخص والمهام في المكان نفسه الذي جرت فيه المكالمة.",
      benefits: [
        { t: "لا إعداد للضيوف", d: "ينضم الشركاء والعملاء برابط أو رمز، بلا حساب وبلا تثبيت أي شيء." },
        { t: "التسجيل جزء من المكالمة", d: "يبدأ المضيف التسجيل داخل الغرفة، فلا حاجة لتبادل ملف بعد ذلك." },
        { t: "ندوة عندما يكبر الجمهور", d: "يدير المنتج نفسه ندوات لما يصل إلى 500 شخص مع التسجيل والأسئلة والاستطلاعات." },
        { t: "مساحة فريق للأرشيف", d: "تتجمع مكالمات الفريق في مساحة العمل، فيصبح قرار الشهر الماضي على بُعد بحث واحد." },
      ],
    },
  },
  "meeting-bot": {
    en: {
      intro:
        "Calls in Zoom, Google Meet and Microsoft Teams follow their own rules, and you may not control the account. The Dicta bot works around that by joining as a participant. You paste the call link, it records, and the transcript and notes arrive after the call ends.",
      benefits: [
        { t: "Nothing to install for the call", d: "The bot needs only the link, so the other participants do not have to change anything." },
        { t: "Cover for calls you miss", d: "When two meetings overlap, the bot attends one while you attend the other, and you read the notes later." },
        { t: "Notes in the language spoken", d: "Uzbek, Russian, English and Arabic are recognized, even when speakers change language during the call." },
        { t: "An option without a bot", d: "If a visible bot is awkward, the desktop app for macOS and Windows records the meeting from your own computer." },
      ],
    },
    uz: {
      intro:
        "Zoom, Google Meet va Microsoft Teams qoʻngʻiroqlari oʻz qoidalari bilan ishlaydi, hisob esa sizning nazoratingizda boʻlmasligi mumkin. Dicta boti ishtirokchi sifatida kirib, bu muammoni chetlab oʻtadi. Siz qoʻngʻiroq havolasini berasiz, bot yozib oladi, transkript va qaydlar qoʻngʻiroq tugagach keladi.",
      benefits: [
        { t: "Qoʻngʻiroq uchun hech narsa oʻrnatilmaydi", d: "Botga faqat havola kerak, shuning uchun boshqa ishtirokchilar hech narsani oʻzgartirmaydi." },
        { t: "Qatnasha olmagan qoʻngʻiroqlarga yordam", d: "Ikki uchrashuv toʻqnashsa, bot birida qatnashadi, siz ikkinchisida, qaydlarni esa keyin oʻqiysiz." },
        { t: "Qaydlar aytilgan tilda", d: "Oʻzbek, rus, ingliz va arab tillari taniladi, soʻzlovchilar qoʻngʻiroq paytida tilni almashtirsa ham." },
        { t: "Botsiz variant", d: "Koʻrinib turgan bot noqulay boʻlsa, macOS va Windows uchun kompyuter ilovasi uchrashuvni oʻz kompyuteringizdan yozib oladi." },
      ],
    },
    ru: {
      intro:
        "Звонки в Zoom, Google Meet и Microsoft Teams живут по своим правилам, и аккаунт может быть вам неподконтролен. Бот Dicta обходит это, подключаясь как участник. Вы даёте ссылку на звонок, он записывает, а транскрипт и заметки приходят после завершения.",
      benefits: [
        { t: "Для звонка ничего не нужно ставить", d: "Боту нужна только ссылка, поэтому остальным участникам ничего менять не придётся." },
        { t: "Замена на звонке, куда не попасть", d: "Когда две встречи совпали, бот идёт на одну, вы на другую, а заметки читаете потом." },
        { t: "Заметки на том языке, на котором говорили", d: "Узбекский, русский, английский и арабский распознаются, даже если спикеры меняют язык во время звонка." },
        { t: "Вариант без бота", d: "Если заметный бот неуместен, приложение для macOS и Windows записывает встречу с вашего же компьютера." },
      ],
    },
    ar: {
      intro:
        "تعمل مكالمات Zoom وGoogle Meet وMicrosoft Teams بقواعدها الخاصة، وقد لا تتحكم بالحساب. يتجاوز بوت Dicta ذلك بالانضمام كمشارك. تعطيه رابط المكالمة فيسجّل، ويصلك النص والملاحظات بعد انتهائها.",
      benefits: [
        { t: "لا تثبيت للمكالمة", d: "لا يحتاج البوت سوى الرابط، فلا يضطر بقية المشاركين إلى تغيير أي شيء." },
        { t: "بديل في مكالمة لا تحضرها", d: "عندما يتزامن اجتماعان يحضر البوت أحدهما وتحضر أنت الآخر، ثم تقرأ الملاحظات لاحقًا." },
        { t: "ملاحظات باللغة المنطوقة", d: "تُميَّز الأوزبكية والروسية والإنجليزية والعربية حتى لو غيّر المتحدثون اللغة أثناء المكالمة." },
        { t: "خيار بلا بوت", d: "إذا كان ظهور البوت محرجًا فإن تطبيق سطح المكتب لنظامي macOS وWindows يسجّل الاجتماع من حاسوبك أنت." },
      ],
    },
  },
  "sales-calls": {
    en: {
      intro:
        "A salesperson's memory is the weakest part of the process. Dicta keeps the facts of each customer conversation where the team can find them: what was asked, what was promised and what happens next. Managers read a summary instead of listening to an hour of audio.",
      benefits: [
        { t: "Promises on the record", d: "Prices, dates and commitments sit in the transcript, so a dispute starts from what was actually said." },
        { t: "Next steps without retyping", d: "Action items come out of the call already written, ready to copy into your tracker." },
        { t: "Customer history in one question", d: "Ask Dicta what a customer was told in earlier calls and it answers from those recordings." },
        { t: "Works for visits too", d: "Record a meeting at the customer's office on your phone and get the same notes as from a call." },
      ],
    },
    uz: {
      intro:
        "Sotuvchining xotirasi jarayonning eng nozik joyi. Dicta har bir mijoz suhbatidagi faktlarni jamoa topa oladigan joyda saqlaydi: nima soʻralgani, nima vaʼda qilingani va keyin nima boʻlishi. Menejerlar bir soatlik audioni tinglash oʻrniga xulosani oʻqiydi.",
      benefits: [
        { t: "Vaʼdalar yozuvda", d: "Narx, muddat va majburiyatlar transkriptda turadi, shuning uchun nizo haqiqatda aytilgan gapdan boshlanadi." },
        { t: "Keyingi qadamlarni qayta yozmasdan", d: "Vazifalar qoʻngʻiroqdan tayyor yozilgan holda chiqadi, trekeringizga koʻchirish qoladi." },
        { t: "Mijoz tarixi bitta savolda", d: "Dictadan mijozga avvalgi qoʻngʻiroqlarda nima aytilganini soʻrang, u shu yozuvlar asosida javob beradi." },
        { t: "Tashriflar uchun ham ishlaydi", d: "Mijoz ofisidagi uchrashuvni telefonda yozib oling va qoʻngʻiroqdagi kabi qaydlar oling." },
      ],
    },
    ru: {
      intro:
        "Память продавца самое слабое место процесса. Dicta хранит факты каждого разговора с клиентом там, где команда может их найти: о чём спросили, что пообещали и что будет дальше. Руководители читают резюме вместо того, чтобы слушать час аудио.",
      benefits: [
        { t: "Обещания зафиксированы", d: "Цены, сроки и обязательства лежат в транскрипте, поэтому спор начинается с того, что было сказано на самом деле." },
        { t: "Следующие шаги без перепечатывания", d: "Задачи выходят из звонка уже записанными, их остаётся перенести в ваш трекер." },
        { t: "История клиента одним вопросом", d: "Спросите Dicta, что говорили клиенту в прошлых звонках, и она ответит по этим записям." },
        { t: "Подходит и для визитов", d: "Запишите встречу в офисе клиента на телефон и получите такие же заметки, как после звонка." },
      ],
    },
    ar: {
      intro:
        "ذاكرة البائع هي أضعف حلقات العملية. تحفظ Dicta وقائع كل محادثة مع العميل في مكان يصل إليه الفريق: ما سُئل عنه وما وُعد به وما سيحدث بعد ذلك. ويقرأ المديرون الملخص بدل الاستماع إلى ساعة من الصوت.",
      benefits: [
        { t: "الوعود موثّقة", d: "الأسعار والمواعيد والالتزامات موجودة في النص، فيبدأ أي خلاف مما قيل فعلًا." },
        { t: "خطوات تالية بلا إعادة كتابة", d: "تخرج المهام من المكالمة مكتوبة جاهزة للنسخ إلى أداة المتابعة لديك." },
        { t: "تاريخ العميل بسؤال واحد", d: "اسأل Dicta عمّا قيل للعميل في مكالمات سابقة فتجيب من تلك التسجيلات." },
        { t: "يصلح للزيارات أيضًا", d: "سجّل اجتماعًا في مكتب العميل على هاتفك واحصل على ملاحظات كتلك التي تأتي من مكالمة." },
      ],
    },
  },
  "hr-interviews": {
    en: {
      intro:
        "An interview goes better when the recruiter looks at the candidate, not at a notebook. Dicta records the conversation and writes it down, so the evaluation afterwards rests on the candidate's actual answers rather than on the impression left at the end of a long day.",
      benefits: [
        { t: "Attention on the candidate", d: "Eye contact stays with the person while the recording runs in the background." },
        { t: "Compare answers, not impressions", d: "Read two transcripts side by side and see how each candidate answered the same question." },
        { t: "Find the answer fast", d: "Search for a word such as a skill or a salary and jump to that moment in the recording." },
        { t: "Candidate data you can remove", d: "Interview recordings can be deleted from the app, and the candidate should be told about the recording beforehand." },
      ],
    },
    uz: {
      intro:
        "Rekruter daftarga emas, nomzodga qarasa, suhbat yaxshiroq oʻtadi. Dicta suhbatni yozib oladi va matnga tushiradi, shuning uchun keyingi baho uzun kun oxiridagi taassurotga emas, nomzodning haqiqiy javoblariga tayanadi.",
      benefits: [
        { t: "Eʼtibor nomzodda", d: "Yozuv orqada ishlab turganda nigoh odamda qoladi." },
        { t: "Taassurotni emas, javoblarni solishtiring", d: "Ikkita transkriptni yonma-yon oʻqib, har bir nomzod bir xil savolga qanday javob berganini koʻring." },
        { t: "Javobni tez toping", d: "Koʻnikma yoki maosh kabi soʻzni qidiring va yozuvning aynan shu joyiga oʻting." },
        { t: "Oʻchirsa boʻladigan nomzod maʼlumoti", d: "Intervyu yozuvlarini ilovadan oʻchirish mumkin, nomzodni esa yozuv haqida oldindan ogohlantirish kerak." },
      ],
    },
    ru: {
      intro:
        "Интервью проходит лучше, когда рекрутер смотрит на кандидата, а не в блокнот. Dicta записывает разговор и переводит его в текст, поэтому оценка потом строится на реальных ответах кандидата, а не на впечатлении в конце долгого дня.",
      benefits: [
        { t: "Внимание на кандидате", d: "Пока запись идёт в фоне, взгляд остаётся на человеке." },
        { t: "Сравнивайте ответы, а не впечатления", d: "Читайте два транскрипта рядом и смотрите, как каждый кандидат ответил на один и тот же вопрос." },
        { t: "Быстро находите ответ", d: "Ищите слово, например навык или зарплату, и переходите к этому месту записи." },
        { t: "Данные кандидата можно удалить", d: "Записи интервью удаляются из приложения, а кандидата нужно заранее предупредить о записи." },
      ],
    },
    ar: {
      intro:
        "تسير المقابلة أفضل عندما ينظر المسؤول عن التوظيف إلى المرشح لا إلى دفتر. تسجّل Dicta الحديث وتدوّنه، فيقوم التقييم لاحقًا على إجابات المرشح الفعلية لا على انطباع آخر يوم طويل.",
      benefits: [
        { t: "الانتباه على المرشح", d: "يبقى التواصل البصري مع الشخص بينما يعمل التسجيل في الخلفية." },
        { t: "قارن الإجابات لا الانطباعات", d: "اقرأ نصّين جنبًا إلى جنب وانظر كيف أجاب كل مرشح عن السؤال نفسه." },
        { t: "اعثر على الإجابة بسرعة", d: "ابحث عن كلمة مثل مهارة أو راتب وانتقل إلى تلك اللحظة في التسجيل." },
        { t: "بيانات مرشح يمكن حذفها", d: "يمكن حذف تسجيلات المقابلات من التطبيق، وينبغي إبلاغ المرشح بالتسجيل مسبقًا." },
      ],
    },
  },
  education: {
    en: {
      intro:
        "Lectures move at the speed of the lecturer, not at the speed of your handwriting. Record the class on your phone and read it afterwards at your own pace. Teachers and heads of department use the same tools for staff meetings and lesson reviews.",
      benefits: [
        { t: "Listen now, write later", d: "With the recording running, you can follow the argument instead of copying every sentence." },
        { t: "A summary for revision", d: "A short summary lists the topics, so revision before the exam starts from a map." },
        { t: "Recordings you already have", d: "Upload an audio or video file from an earlier class and get a transcript from it." },
        { t: "Staff meetings too", d: "Teachers record department meetings and council sessions and get minutes with the decisions." },
      ],
    },
    uz: {
      intro:
        "Maʼruza yozuvingizning emas, maʼruzachining tezligida ketadi. Darsni telefonda yozib oling va keyin oʻz tezligingizda oʻqing. Oʻqituvchilar va kafedra mudirlari xuddi shu vositalarni xodimlar yigʻilishlari va dars tahlillari uchun ishlatadi.",
      benefits: [
        { t: "Hozir tinglang, keyin yozing", d: "Yozuv ishlab turganda har bir gapni koʻchirmasdan, fikr izini kuzatib borasiz." },
        { t: "Takrorlash uchun xulosa", d: "Qisqa xulosada mavzular sanalgan, shuning uchun imtihondan oldingi takrorlash xaritadan boshlanadi." },
        { t: "Allaqachon bor yozuvlar", d: "Oldingi darsning audio yoki video faylini yuklang va undan transkript oling." },
        { t: "Xodimlar yigʻilishlari ham", d: "Oʻqituvchilar kafedra yigʻilishlari va kengash majlislarini yozib, qarorlar bilan protokol oladi." },
      ],
    },
    ru: {
      intro:
        "Лекция идёт со скоростью лектора, а не вашего почерка. Запишите занятие на телефон и читайте потом в своём темпе. Преподаватели и заведующие кафедрами пользуются теми же инструментами для рабочих совещаний и разборов уроков.",
      benefits: [
        { t: "Слушайте сейчас, пишите потом", d: "Пока идёт запись, можно следить за мыслью, а не переписывать каждое предложение." },
        { t: "Резюме для повторения", d: "Краткое резюме перечисляет темы, поэтому подготовка к экзамену начинается с карты материала." },
        { t: "Записи, которые уже есть", d: "Загрузите аудио или видео прошлого занятия и получите по нему транскрипт." },
        { t: "И рабочие совещания тоже", d: "Преподаватели записывают заседания кафедры и советы и получают протокол с решениями." },
      ],
    },
    ar: {
      intro:
        "تسير المحاضرة بسرعة المحاضر لا بسرعة خطك. سجّل الحصة على هاتفك واقرأها لاحقًا بإيقاعك. ويستخدم المعلمون ورؤساء الأقسام الأدوات نفسها في اجتماعات الكادر ومراجعة الدروس.",
      benefits: [
        { t: "استمع الآن واكتب لاحقًا", d: "والتسجيل يعمل يمكنك متابعة الفكرة بدل نسخ كل جملة." },
        { t: "ملخص للمراجعة", d: "يسرد الملخص القصير المواضيع، فتبدأ المراجعة قبل الامتحان من خريطة." },
        { t: "تسجيلات لديك أصلًا", d: "ارفع ملفًا صوتيًا أو مرئيًا من حصة سابقة واحصل منه على نص." },
        { t: "اجتماعات الكادر أيضًا", d: "يسجّل المعلمون اجتماعات الأقسام وجلسات المجالس ويحصلون على محضر بالقرارات." },
      ],
    },
  },
  government: {
    en: {
      intro:
        "A session of a council or an agency produces decisions that people will later cite. Dicta drafts the record while the meeting is still fresh, in the languages actually spoken, and the responsible officer then checks it against the recording before it is signed.",
      benefits: [
        { t: "A draft soon after the session", d: "A draft record exists once the recording uploads, so the secretary starts by editing instead of writing from scratch." },
        { t: "Uzbek and Russian in one record", d: "Sessions that move between the two languages are transcribed as a single document." },
        { t: "Assignments with owners", d: "Assignments are listed with the person responsible, so the follow-up list needs less rework." },
        { t: "The official text stays yours", d: "Dicta produces a draft, and a staff member reviews and approves the final document." },
      ],
    },
    uz: {
      intro:
        "Kengash yoki idora majlisida keyinroq tilga olinadigan qarorlar chiqadi. Dicta yozuvni majlis hali yangi paytda, aslida aytilgan tillarda tayyorlaydi, masʼul xodim esa imzolashdan oldin uni yozuv bilan solishtirib chiqadi.",
      benefits: [
        { t: "Majlisdan keyin tez qoralama", d: "Yozuv yuklangach qoralama tayyor boʻladi, kotib esa noldan yozmay, tahrir qilishdan boshlaydi." },
        { t: "Bitta bayonnomada oʻzbek va rus tillari", d: "Ikki til orasida oʻtadigan majlislar bitta hujjat sifatida transkripsiya qilinadi." },
        { t: "Masʼulli topshiriqlar", d: "Topshiriqlar masʼul shaxs bilan sanaladi, shuning uchun nazorat roʻyxati kamroq qayta ishlashni talab qiladi." },
        { t: "Rasmiy matn sizniki qoladi", d: "Dicta qoralama tayyorlaydi, yakuniy hujjatni esa xodim tekshirib tasdiqlaydi." },
      ],
    },
    ru: {
      intro:
        "На заседании совета или ведомства принимаются решения, на которые потом будут ссылаться. Dicta готовит запись, пока заседание ещё свежо, на тех языках, на которых говорили, а ответственный сотрудник перед подписанием сверяет её с записью.",
      benefits: [
        { t: "Черновик вскоре после заседания", d: "Черновик протокола готов, как только загружена запись, и секретарь начинает с правки, а не с чистого листа." },
        { t: "Узбекский и русский в одном протоколе", d: "Заседания, которые идут на двух языках, расшифровываются как один документ." },
        { t: "Поручения с исполнителями", d: "Поручения перечислены с ответственным, поэтому список для контроля требует меньше переделки." },
        { t: "Официальный текст остаётся за вами", d: "Dicta готовит черновик, а итоговый документ проверяет и утверждает сотрудник." },
      ],
    },
    ar: {
      intro:
        "تصدر عن جلسة المجلس أو الجهة قرارات يُستشهد بها لاحقًا. تعدّ Dicta السجل والجلسة ما تزال حاضرة، باللغات التي جرى بها الحديث فعلًا، ثم يطابقه الموظف المسؤول مع التسجيل قبل التوقيع.",
      benefits: [
        { t: "مسودة بعد الجلسة سريعًا", d: "تتوفر مسودة المحضر بمجرد رفع التسجيل، فيبدأ السكرتير بالتحرير لا بالكتابة من الصفر." },
        { t: "الأوزبكية والروسية في سجل واحد", d: "تُفرَّغ الجلسات التي تنتقل بين اللغتين في مستند واحد." },
        { t: "تكليفات لها مسؤولون", d: "تُدرَج التكليفات مع المسؤول عنها، فتحتاج قائمة المتابعة إلى إعادة عمل أقل." },
        { t: "النص الرسمي يبقى لك", d: "تنتج Dicta مسودة، ويراجع موظف الوثيقة النهائية ويعتمدها." },
      ],
    },
  },
};

/** A short "how to start" paragraph per solution, written for that team. */
export const SOLUTION_START: Record<UseCaseSlug, Record<Locale, string>> = {
  "offline-meetings": {
    en: "Start with one meeting you already hold every week. Place the phone flat in the middle of the table, press record in the Dicta app, and carry on as usual. Compare the minutes with your own notes afterwards. That comparison shows how much of the writing you can hand over from the next meeting on.",
    uz: "Har hafta oʻtkazadigan bitta uchrashuvdan boshlang. Telefonni stol oʻrtasiga yotqizib qoʻying, Dicta ilovasida yozuvni bosing va odatdagidek davom eting. Keyin protokolni oʻz qaydlaringiz bilan solishtiring: shunda keyingi uchrashuvdan boshlab yozuv ishining qanchasini topshirish mumkinligini koʻrasiz.",
    ru: "Начните с одной встречи, которая и так проходит каждую неделю. Положите телефон на середину стола, нажмите запись в приложении Dicta и работайте как обычно. Потом сравните протокол со своими заметками: так будет видно, какую часть записи можно передать, начиная со следующей встречи.",
    ar: "ابدأ باجتماع واحد تعقده أصلًا كل أسبوع. ضع الهاتف مسطحًا في وسط الطاولة، واضغط التسجيل في تطبيق Dicta، وتابع كالمعتاد. ثم قارن المحضر بملاحظاتك: فتعرف كم من الكتابة يمكنك تسليمه بدءًا من الاجتماع التالي.",
  },
  "round-table": {
    en: "Try it first with five or six people, not the whole hall. Ask each person to open the app before the session begins and to stop recording when it ends. Once the tracks have merged, check that every voice appears in the transcript, then repeat with the full group.",
    uz: "Avval butun zal bilan emas, besh-olti kishi bilan sinab koʻring. Har bir odamdan majlis boshlanishidan oldin ilovani ochishni va tugagach yozuvni toʻxtatishni soʻrang. Yozuvlar birlashgach, har bir ovoz transkriptda borligini tekshiring, soʻng toʻliq guruh bilan takrorlang.",
    ru: "Сначала попробуйте с пятью-шестью людьми, а не со всем залом. Попросите каждого открыть приложение до начала сессии и остановить запись, когда она закончится. Когда дорожки объединятся, проверьте, что в транскрипте есть каждый голос, и повторите с полным составом.",
    ar: "جرّب أولًا مع خمسة أو ستة أشخاص لا مع القاعة كلها. اطلب من كل شخص فتح التطبيق قبل بدء الجلسة وإيقاف التسجيل عند انتهائها. وبعد دمج المسارات تحقق من ظهور كل صوت في النص، ثم كرّر التجربة مع المجموعة الكاملة.",
  },
  "online-meetings": {
    en: "Create a meeting in the app, copy the link and send it to the people who will join. Start recording from inside the room when the discussion begins. When the call ends, open the meeting to read the summary, then share the tasks with the team in the same workspace.",
    uz: "Ilovada uchrashuv yarating, havolani nusxalang va qoʻshiladigan odamlarga yuboring. Muhokama boshlanganda yozuvni xona ichidan yoqing. Qoʻngʻiroq tugagach, uchrashuvni ochib xulosani oʻqing, soʻng vazifalarni shu ish maydonidagi jamoa bilan ulashing.",
    ru: "Создайте встречу в приложении, скопируйте ссылку и отправьте тем, кто подключится. Включите запись прямо в комнате, когда начнётся обсуждение. Когда звонок закончится, откройте встречу, прочитайте резюме и поделитесь задачами с командой в том же рабочем пространстве.",
    ar: "أنشئ اجتماعًا في التطبيق وانسخ الرابط وأرسله إلى من سينضمون. ابدأ التسجيل من داخل الغرفة عندما يبدأ النقاش. وعند انتهاء المكالمة افتح الاجتماع واقرأ الملخص، ثم شارك المهام مع الفريق في مساحة العمل نفسها.",
  },
  "meeting-bot": {
    en: "Take the link of your next Zoom, Google Meet or Teams call and give it to Dicta before the start time. Let the bot join and admit it as a participant. After the call, compare the notes with what you remember, and decide which regular calls the bot should attend from now on.",
    uz: "Navbatdagi Zoom, Google Meet yoki Teams qoʻngʻirogʻi havolasini boshlanishdan oldin Dictaga bering. Botni qoʻshilishga qoʻyib, uni ishtirokchi sifatida qabul qiling. Qoʻngʻiroqdan keyin qaydlarni eslab qolganlaringiz bilan solishtiring va qaysi doimiy qoʻngʻiroqlarga endi bot kirishini hal qiling. Qolganlarini odatdagidek oʻzingiz oʻtkazaverasiz.",
    ru: "Возьмите ссылку на ближайший звонок в Zoom, Google Meet или Teams и передайте её Dicta до начала. Пусть бот подключится, а вы допустите его как участника. После звонка сравните заметки с тем, что помните, и решите, на какие регулярные звонки бот будет ходить дальше.",
    ar: "خذ رابط مكالمتك القادمة في Zoom أو Google Meet أو Teams وأعطه لـ Dicta قبل موعد البدء. دع البوت ينضم واقبله كمشارك. وبعد المكالمة قارن الملاحظات بما تتذكره، وقرر أي المكالمات الدورية سيحضرها البوت من الآن فصاعدًا.",
  },
  "sales-calls": {
    en: "Pick one active deal and record the next call or visit with that customer. Read the action items the same day and move them into your tracker. After a week, ask Dicta what the customer was told, and see whether the team now trusts the notes more than memory.",
    uz: "Bitta faol bitimni tanlab, shu mijoz bilan navbatdagi qoʻngʻiroq yoki tashrifni yozib oling. Vazifalarni shu kunning oʻzida oʻqib, trekerga koʻchiring. Bir haftadan keyin Dictadan mijozga nima aytilganini soʻrang va jamoa endi qaydlarga xotiradan koʻra koʻproq ishonishini tekshiring.",
    ru: "Выберите одну живую сделку и запишите следующий звонок или визит к этому клиенту. Прочитайте задачи в тот же день и перенесите их в трекер. Через неделю спросите Dicta, что говорили клиенту, и проверьте, верит ли команда заметкам больше, чем памяти.",
    ar: "اختر صفقة نشطة واحدة وسجّل المكالمة أو الزيارة القادمة مع ذلك العميل. اقرأ المهام في اليوم نفسه وانقلها إلى أداة المتابعة. وبعد أسبوع اسأل Dicta عمّا قيل للعميل، وانظر هل صار الفريق يثق بالملاحظات أكثر من الذاكرة.",
  },
  "hr-interviews": {
    en: "Run your next interview with the recording on, after telling the candidate about it. Read the transcript while the impression is fresh and note the answers that decided your view. After three or four interviews, search the transcripts for the same skill and compare the candidates side by side.",
    uz: "Navbatdagi intervyuni, nomzodni yozuv haqida ogohlantirib, yozuv bilan oʻtkazing. Taassurot yangi paytda transkriptni oʻqib, fikringizni belgilagan javoblarni belgilang. Uch-toʻrt intervyudan keyin transkriptlardan bir xil koʻnikmani qidirib, nomzodlarni yonma-yon solishtiring. Shunda hamma nomzod bir xil savollar va bir xil mezon bilan baholanadi, qaror esa uzoq kun oxiridagi xotiraga emas, matnga tayanadi.",
    ru: "Проведите следующее интервью с включённой записью, предупредив кандидата. Прочитайте транскрипт, пока впечатление свежо, и отметьте ответы, которые решили ваше мнение. После трёх-четырёх интервью найдите в транскриптах один и тот же навык и сравните кандидатов рядом.",
    ar: "أجرِ مقابلتك القادمة والتسجيل يعمل بعد إبلاغ المرشح به. اقرأ النص والانطباع ما زال طازجًا وسجّل الإجابات التي حسمت رأيك. وبعد ثلاث أو أربع مقابلات ابحث في النصوص عن المهارة نفسها وقارن المرشحين جنبًا إلى جنب.",
  },
  education: {
    en: "Open the Dicta app before the next lecture and put the phone near the front. Listen without writing everything down. Afterwards read the summary first, then go through the transcript for the parts that were unclear, and use search to find a term before the exam.",
    uz: "Navbatdagi maʼruzadan oldin Dicta ilovasini oching va telefonni oldinroqqa qoʻying. Hammasini yozmasdan tinglang. Keyin avval xulosani oʻqing, soʻng tushunarsiz joylar uchun transkriptni koʻring, imtihondan oldin esa qidiruv orqali kerakli atamani toping. Oldingi darslarning audio fayllari ham boʻlsa, ularni yuklab, xuddi shu tartibda oʻqing. Shu tariqa har bir dars keyin qayta oʻqish va qidirish mumkin boʻlgan matn bilan birga qoladi, imtihon oldidagi shoshilinch qayta yozish esa kamayadi.",
    ru: "Откройте приложение Dicta перед следующей лекцией и положите телефон поближе к кафедре. Слушайте, не записывая всё подряд. Потом сначала прочитайте резюме, затем просмотрите транскрипт в непонятных местах, а перед экзаменом ищите нужный термин через поиск. Если у вас уже есть записи прошлых занятий, загрузите их и пройдите тот же порядок. Так каждое занятие остаётся с текстом, который можно перечитать и в котором можно искать.",
    ar: "افتح تطبيق Dicta قبل المحاضرة القادمة وضع الهاتف قريبًا من المنصة. استمع دون أن تكتب كل شيء. وبعدها اقرأ الملخص أولًا، ثم راجع النص في المواضع الغامضة، واستخدم البحث للعثور على مصطلح قبل الامتحان.",
  },
  government: {
    en: "Begin with a working meeting rather than a formal session. Record it, read the draft record with the responsible officer, and mark what had to be corrected. Use what you learn to set the routine for formal sessions, where the approved text remains the signed document.",
    uz: "Rasmiy majlisdan emas, ishchi yigʻilishdan boshlang. Uni yozib oling, qoralama bayonnomani masʼul xodim bilan oʻqing va nimani tuzatish kerak boʻlganini belgilang. Shundan chiqib, rasmiy majlislar tartibini belgilang, bunda tasdiqlangan matn imzolanadigan hujjat boʻlib qoladi.",
    ru: "Начните с рабочего совещания, а не с формального заседания. Запишите его, прочитайте черновик протокола вместе с ответственным сотрудником и отметьте, что пришлось исправить. По этому опыту выстройте порядок для формальных заседаний, где подписываемым документом остаётся утверждённый текст.",
    ar: "ابدأ باجتماع عمل لا بجلسة رسمية. سجّله واقرأ مسودة المحضر مع الموظف المسؤول وحدّد ما احتاج إلى تصحيح. ثم ضع من تجربتك روتينًا للجلسات الرسمية التي يبقى فيها النص المعتمد هو المستند الموقَّع.",
  },
};
