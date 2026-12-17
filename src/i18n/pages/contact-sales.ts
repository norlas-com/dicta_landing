// Copy for /contact-sales. Only product behaviour that exists today is
// described; shared form strings (send, errors, thanks) live in ui.ts `contact`.
import type { Locale } from "../locales";

export interface ContactSalesCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumbHome: string;
  eyebrow: string;
  h1: string;
  intro: string;
  reasons: { title: string; body: string }[];
  emailLead: string;
  form: {
    title: string;
    workEmail: string;
    size: string;
    sizeChoose: string;
    sizes: Record<"1-10" | "11-50" | "51-200" | "201-1000" | "1000+", string>;
    interest: string;
    interestChoose: string;
    interestOther: string;
  };
  steps: { title: string; items: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  links: { pricing: string; privacy: string; signup: string };
}

export const contactSalesPage: Record<Locale, ContactSalesCopy> = {
  en: {
    metaTitle: "Contact sales: talk to the Dicta team | Dicta",
    metaDescription:
      "Rolling Dicta out to a team, a company or an event? Tell us your team size and the products you need, and a person from the Dicta team replies.",
    breadcrumbHome: "Home",
    eyebrow: "Contact sales",
    h1: "Talk to the Dicta team",
    intro:
      "Planning to use Dicta across a company, a university or a large event? Tell us what you need and a person on our team will reply by phone or email.",
    reasons: [
      {
        title: "Choosing a plan for a whole team",
        body: "Tell us how many people join meetings and how many hours you record. We will point you to the plan on the pricing page that fits, or tell you what is missing.",
      },
      {
        title: "Webinars and large events",
        body: "Registration, questions from the audience, polls and a recording with a transcript afterwards. Describe the event and we will walk through how it runs.",
      },
      {
        title: "Questions about data and privacy",
        body: "Your IT or legal team can ask us how recordings, transcripts and accounts are handled before anyone signs up.",
      },
    ],
    emailLead: "Prefer email?",
    form: {
      title: "Tell us about your team",
      workEmail: "Work email",
      size: "Company size",
      sizeChoose: "Choose a size",
      sizes: { "1-10": "1 to 10 people", "11-50": "11 to 50 people", "51-200": "51 to 200 people", "201-1000": "201 to 1,000 people", "1000+": "More than 1,000" },
      interest: "What are you interested in?",
      interestChoose: "Choose a product",
      interestOther: "Something else",
    },
    steps: {
      title: "What happens after you send the form",
      items: [
        "Our team reads your request, including the team size and product you picked.",
        "A person replies using the phone number or email you left, with questions if something is unclear.",
        "We suggest the products and the plan that match what you described, and you decide if it fits.",
      ],
    },
    faq: {
      title: "Before you write to us",
      items: [
        {
          q: "When should I contact sales instead of signing up?",
          a: "Sign up on your own if you want to try the product or you are one person. Write to us when several departments will use Dicta, when you run events with a large audience, or when you need answers before a decision.",
        },
        {
          q: "Can I try Dicta before we talk?",
          a: "Yes. The free plan needs no card, so you can hold a meeting, record and read the transcript first. Your impressions make the conversation with us more useful.",
        },
        {
          q: "What should I put in the message?",
          a: "The number of people, the kind of meetings you hold, the languages spoken in them and what you want at the end, for example a summary or a list of tasks. Two or three lines are enough.",
        },
        {
          q: "Which languages does Dicta handle?",
          a: "Transcription and summaries work in Uzbek, Russian, English and Arabic, including meetings where people switch between them. Tell us the languages in your meetings and we will say how they are covered.",
        },
        {
          q: "Who reads my request?",
          a: "It goes to the Dicta team, not to a bot. The details you enter are used to reply to your request, and the privacy policy explains how data is handled.",
        },
        {
          q: "Is there a different way to reach you?",
          a: "Yes: write to info@dicta.uz. The form simply collects the details we would otherwise ask for, so your first reply can be specific.",
        },
      ],
    },
    links: { pricing: "See the plans and prices", privacy: "Read the privacy policy", signup: "Start free" },
  },
  ru: {
    metaTitle: "Отдел продаж: связаться с командой Dicta | Dicta",
    metaDescription:
      "Внедряете Dicta в команде, компании или на мероприятии? Напишите размер команды и нужные продукты, и человек из команды Dicta вам ответит.",
    breadcrumbHome: "Главная",
    eyebrow: "Отдел продаж",
    h1: "Поговорите с командой Dicta",
    intro:
      "Планируете использовать Dicta в компании, университете или на большом мероприятии? Расскажите, что вам нужно, и человек из нашей команды ответит по телефону или почте.",
    reasons: [
      {
        title: "Выбор тарифа для всей команды",
        body: "Напишите, сколько людей участвуют во встречах и сколько часов вы записываете. Мы подскажем подходящий тариф со страницы цен или скажем, чего не хватает.",
      },
      {
        title: "Вебинары и большие мероприятия",
        body: "Регистрация, вопросы от аудитории, опросы и запись с расшифровкой после эфира. Опишите мероприятие, и мы покажем, как всё проходит.",
      },
      {
        title: "Вопросы о данных и конфиденциальности",
        body: "Ваши ИТ-специалисты и юристы могут спросить нас, как обрабатываются записи, расшифровки и аккаунты, ещё до регистрации.",
      },
    ],
    emailLead: "Удобнее почта?",
    form: {
      title: "Расскажите о вашей команде",
      workEmail: "Рабочая почта",
      size: "Размер компании",
      sizeChoose: "Выберите размер",
      sizes: { "1-10": "От 1 до 10 человек", "11-50": "От 11 до 50 человек", "51-200": "От 51 до 200 человек", "201-1000": "От 201 до 1000 человек", "1000+": "Более 1000" },
      interest: "Что вас интересует?",
      interestChoose: "Выберите продукт",
      interestOther: "Другое",
    },
    steps: {
      title: "Что происходит после отправки формы",
      items: [
        "Наша команда читает заявку, включая размер команды и выбранный продукт.",
        "Человек отвечает по телефону или почте, которые вы оставили, и задаёт вопросы, если что-то неясно.",
        "Мы предлагаем продукты и тариф под ваше описание, а вы решаете, подходит ли это.",
      ],
    },
    faq: {
      title: "Прежде чем написать нам",
      items: [
        {
          q: "Когда писать в отдел продаж, а не регистрироваться самому?",
          a: "Регистрируйтесь сами, если хотите попробовать или работаете один. Пишите нам, когда Dicta будут использовать несколько отделов, когда вы проводите мероприятия с большой аудиторией или нужны ответы до принятия решения.",
        },
        {
          q: "Можно попробовать Dicta до разговора?",
          a: "Да. Бесплатный тариф не требует карты: можно провести встречу, записать её и прочитать расшифровку. С этими впечатлениями разговор с нами будет полезнее.",
        },
        {
          q: "Что написать в сообщении?",
          a: "Число участников, какие встречи вы проводите, на каких языках говорите и что хотите получить в конце, например краткое содержание или список задач. Достаточно двух-трёх строк.",
        },
        {
          q: "С какими языками работает Dicta?",
          a: "Расшифровка и краткое содержание работают на узбекском, русском, английском и арабском, в том числе когда участники переходят с языка на язык. Назовите языки ваших встреч, и мы скажем, как они поддерживаются.",
        },
        {
          q: "Кто читает мою заявку?",
          a: "Она попадает в команду Dicta, а не к боту. Введённые данные нужны только для ответа на вашу заявку, а политика конфиденциальности объясняет, как обрабатываются данные.",
        },
        {
          q: "Есть ли другой способ связаться с вами?",
          a: "Да, напишите на info@dicta.uz. Форма лишь собирает сведения, которые мы иначе спросили бы сами, чтобы первый ответ был конкретным.",
        },
      ],
    },
    links: { pricing: "Тарифы и цены", privacy: "Политика конфиденциальности", signup: "Начать бесплатно" },
  },
  uz: {
    metaTitle: "Savdo boʻlimi: Dicta jamoasi bilan bogʻlaning | Dicta",
    metaDescription:
      "Dictani jamoa, kompaniya yoki tadbirda joriy qilmoqchimisiz? Jamoa hajmi va kerakli mahsulotlarni yozing, Dicta jamoasidan odam javob beradi.",
    breadcrumbHome: "Bosh sahifa",
    eyebrow: "Savdo boʻlimi",
    h1: "Dicta jamoasi bilan gaplashing",
    intro:
      "Dictani kompaniya, universitet yoki katta tadbirda ishlatmoqchimisiz? Nima kerakligini yozing, jamoamizdan bir kishi telefon yoki pochta orqali javob beradi.",
    reasons: [
      {
        title: "Butun jamoa uchun reja tanlash",
        body: "Uchrashuvlarda necha kishi qatnashishini va necha soat yozib olishingizni yozing. Narxlar sahifasidagi mos rejani aytamiz yoki nima yetishmasligini bildiramiz.",
      },
      {
        title: "Vebinarlar va katta tadbirlar",
        body: "Roʻyxatdan oʻtish, auditoriya savollari, soʻrovnomalar va efirdan keyingi transkripsiyali yozuv. Tadbirni tasvirlang, qanday oʻtishini koʻrsatamiz.",
      },
      {
        title: "Maʼlumotlar va maxfiylik savollari",
        body: "IT va yuridik xodimlaringiz roʻyxatdan oʻtishdan oldin yozuvlar, transkripsiyalar va akkauntlar qanday saqlanishini bizdan soʻrashi mumkin.",
      },
    ],
    emailLead: "Pochta qulaymi?",
    form: {
      title: "Jamoangiz haqida yozing",
      workEmail: "Ish pochtasi",
      size: "Kompaniya hajmi",
      sizeChoose: "Hajmni tanlang",
      sizes: { "1-10": "1 dan 10 kishigacha", "11-50": "11 dan 50 kishigacha", "51-200": "51 dan 200 kishigacha", "201-1000": "201 dan 1000 kishigacha", "1000+": "1000 dan koʻp" },
      interest: "Nima qiziqtiradi?",
      interestChoose: "Mahsulotni tanlang",
      interestOther: "Boshqa narsa",
    },
    steps: {
      title: "Forma yuborilgach nima boʻladi",
      items: [
        "Jamoamiz soʻrovingizni, jumladan jamoa hajmi va tanlagan mahsulotni oʻqiydi.",
        "Siz qoldirgan telefon yoki pochta orqali bir kishi javob beradi, nimadir tushunarsiz boʻlsa, savol beradi.",
        "Tasvirlaganingizga mos mahsulot va rejani taklif qilamiz, mos kelish-kelmasligini oʻzingiz hal qilasiz.",
      ],
    },
    faq: {
      title: "Bizga yozishdan oldin",
      items: [
        {
          q: "Qachon oʻzim roʻyxatdan oʻtmay, savdo boʻlimiga yozaman?",
          a: "Sinab koʻrmoqchi yoki yolgʻiz ishlayotgan boʻlsangiz, oʻzingiz roʻyxatdan oʻting. Dictadan bir necha boʻlim foydalansa, katta auditoriyali tadbirlar oʻtkazsangiz yoki qaror oldidan javoblar kerak boʻlsa, bizga yozing.",
        },
        {
          q: "Gaplashishdan oldin Dictani sinab koʻrsam boʻladimi?",
          a: "Ha. Bepul reja karta talab qilmaydi: uchrashuv oʻtkazib, yozib olib, transkripsiyani oʻqishingiz mumkin. Shu taassurot bilan biz bilan suhbat foydaliroq boʻladi.",
        },
        {
          q: "Xabarga nima yozish kerak?",
          a: "Qatnashchilar soni, qanday uchrashuvlar oʻtkazishingiz, qaysi tillarda gaplashishingiz va oxirida nima olmoqchi ekanligingiz, masalan xulosa yoki vazifalar roʻyxati. Ikki-uch qator yetarli.",
        },
        {
          q: "Dicta qaysi tillar bilan ishlaydi?",
          a: "Transkripsiya va xulosa oʻzbek, rus, ingliz va arab tillarida ishlaydi, qatnashchilar tildan tilga oʻtganda ham. Uchrashuvlaringiz tillarini yozing, qanday qoʻllab-quvvatlanishini aytamiz.",
        },
        {
          q: "Soʻrovimni kim oʻqiydi?",
          a: "U botga emas, Dicta jamoasiga tushadi. Kiritgan maʼlumotlaringiz faqat soʻrovingizga javob berish uchun ishlatiladi, maxfiylik siyosati esa maʼlumotlar qanday qayta ishlanishini tushuntiradi.",
        },
        {
          q: "Siz bilan bogʻlanishning boshqa yoʻli bormi?",
          a: "Ha, info@dicta.uz manziliga yozing. Forma biz baribir soʻraydigan maʼlumotlarni yigʻadi, shunda birinchi javob aniq boʻladi.",
        },
      ],
    },
    links: { pricing: "Rejalar va narxlar", privacy: "Maxfiylik siyosati", signup: "Bepul boshlash" },
  },
  ar: {
    metaTitle: "تواصل مع المبيعات: تحدث إلى فريق Dicta | Dicta",
    metaDescription:
      "هل تريد استخدام Dicta في فريق أو شركة أو فعالية؟ أخبرنا بحجم فريقك والمنتجات التي تحتاجها، وسيرد عليك شخص من فريق Dicta.",
    breadcrumbHome: "الرئيسية",
    eyebrow: "تواصل مع المبيعات",
    h1: "تحدث إلى فريق Dicta",
    intro:
      "هل تخطط لاستخدام Dicta في شركة أو جامعة أو فعالية كبيرة؟ أخبرنا بما تحتاجه وسيرد عليك شخص من فريقنا عبر الهاتف أو البريد الإلكتروني.",
    reasons: [
      {
        title: "اختيار خطة لفريق كامل",
        body: "أخبرنا كم شخصًا يحضر الاجتماعات وكم ساعة تسجلها. سنرشدك إلى الخطة المناسبة في صفحة الأسعار أو نوضح ما ينقصك.",
      },
      {
        title: "الندوات والفعاليات الكبيرة",
        body: "التسجيل وأسئلة الحضور والاستطلاعات وتسجيل مع نص بعد البث. صف لنا الفعالية وسنشرح كيف تسير.",
      },
      {
        title: "أسئلة البيانات والخصوصية",
        body: "يمكن لفريق تقنية المعلومات أو الشؤون القانونية لديك أن يسألنا عن طريقة التعامل مع التسجيلات والنصوص والحسابات قبل التسجيل.",
      },
    ],
    emailLead: "تفضل البريد الإلكتروني؟",
    form: {
      title: "حدثنا عن فريقك",
      workEmail: "البريد الإلكتروني للعمل",
      size: "حجم الشركة",
      sizeChoose: "اختر الحجم",
      sizes: { "1-10": "من 1 إلى 10 أشخاص", "11-50": "من 11 إلى 50 شخصًا", "51-200": "من 51 إلى 200 شخص", "201-1000": "من 201 إلى 1000 شخص", "1000+": "أكثر من 1000" },
      interest: "ما الذي يهمك؟",
      interestChoose: "اختر منتجًا",
      interestOther: "شيء آخر",
    },
    steps: {
      title: "ماذا يحدث بعد إرسال النموذج",
      items: [
        "يقرأ فريقنا طلبك، بما في ذلك حجم الفريق والمنتج الذي اخترته.",
        "يرد عليك شخص عبر الهاتف أو البريد الذي تركته، ويسأل إذا كان شيء غير واضح.",
        "نقترح المنتجات والخطة المناسبة لما وصفته، وأنت تقرر ما إذا كانت تناسبك.",
      ],
    },
    faq: {
      title: "قبل أن تكتب إلينا",
      items: [
        {
          q: "متى أتواصل مع المبيعات بدل التسجيل بنفسي؟",
          a: "سجل بنفسك إذا أردت التجربة أو كنت تعمل وحدك. اكتب إلينا عندما تستخدم عدة أقسام Dicta، أو تقيم فعاليات بجمهور كبير، أو تحتاج إجابات قبل اتخاذ القرار.",
        },
        {
          q: "هل أستطيع تجربة Dicta قبل أن نتحدث؟",
          a: "نعم. الخطة المجانية لا تتطلب بطاقة، فيمكنك عقد اجتماع وتسجيله وقراءة النص. انطباعاتك تجعل حديثنا معك أكثر فائدة.",
        },
        {
          q: "ماذا أكتب في الرسالة؟",
          a: "عدد الأشخاص ونوع الاجتماعات واللغات المستخدمة فيها وما تريد الحصول عليه في النهاية، مثل ملخص أو قائمة مهام. يكفي سطران أو ثلاثة.",
        },
        {
          q: "ما اللغات التي يدعمها Dicta؟",
          a: "يعمل النسخ والملخصات بالأوزبكية والروسية والإنجليزية والعربية، حتى عندما ينتقل المشاركون بين اللغات. اذكر لغات اجتماعاتك وسنوضح كيف تُدعم.",
        },
        {
          q: "من يقرأ طلبي؟",
          a: "يصل إلى فريق Dicta وليس إلى روبوت. تُستخدم البيانات التي تدخلها للرد على طلبك فقط، وتشرح سياسة الخصوصية طريقة التعامل مع البيانات.",
        },
        {
          q: "هل هناك طريقة أخرى للتواصل معكم؟",
          a: "نعم، اكتب إلى info@dicta.uz. النموذج يجمع فقط التفاصيل التي كنا سنسألك عنها، لتكون ردودنا الأولى محددة.",
        },
      ],
    },
    links: { pricing: "الخطط والأسعار", privacy: "سياسة الخصوصية", signup: "ابدأ مجانًا" },
  },
};
