// Copy for /compare/, /compare/zoom/ and /compare/aisha-ai/. Claims about
// Dicta restate what the product and the existing comparison posts say. About
// other tools we write only what is publicly known and otherwise send the
// reader to the vendor's own site instead of guessing.
import type { Locale } from "../locales";

export const COMPARE_SLUGS = ["zoom", "aisha-ai"] as const;
export type CompareSlug = (typeof COMPARE_SLUGS)[number];

export interface CompareRow {
  label: string;
  dicta: string;
  other: string;
}
export interface CompareDetailCopy {
  metaTitle: string;
  metaDescription: string;
  /** Short name used in the breadcrumb and the index card. */
  crumb: string;
  card: string;
  h1: string;
  sub: string;
  disclosure: string;
  tableTitle: string;
  caption: string;
  cols: { aspect: string; dicta: string; other: string };
  rows: CompareRow[];
  /** The "price to start" row. {n} = free-plan minutes, {price} = cheapest paid plan. */
  start: CompareRow;
  chooseTitle: string;
  chooseDicta: { title: string; items: string[] };
  chooseOther: { title: string; items: string[] };
  nextTitle: string;
  nextBody: string;
  postLabel: string;
  cta: { title: string; body: string; label: string };
  faq: { title: string; items: { q: string; a: string }[] };
}
export interface CompareIndexCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  cardsTitle: string;
  read: string;
  methodTitle: string;
  method: string[];
  testTitle: string;
  testSteps: { t: string; d: string }[];
  blogLabel: string;
  cta: { title: string; body: string; label: string };
  faq: { title: string; items: { q: string; a: string }[] };
}
export interface CompareCopy {
  index: CompareIndexCopy;
  zoom: CompareDetailCopy;
  "aisha-ai": CompareDetailCopy;
}

export const comparePages: Record<Locale, CompareCopy> = {
  en: {
    index: {
      metaTitle: "Compare Dicta with Zoom and Aisha AI",
      metaDescription:
        "Honest side-by-side tables: how Dicta compares with Zoom and Aisha AI for meetings, transcripts in Uzbek, summaries and tasks. Check every claim yourself.",
      h1: "How Dicta compares with other tools",
      sub: "Side-by-side tables against the tools people ask us about. We describe Dicta as it works today, and we say plainly when we do not know about the other tool.",
      cardsTitle: "Comparisons",
      read: "Read the comparison",
      methodTitle: "How we compare",
      method: [
        "We describe Dicta as it works today, and we check each claim in the product before we write it.",
        "We write about other tools only from what they state publicly. When we are unsure, the table tells you to check their site.",
        "We are the Dicta team, and every comparison says so at the top.",
      ],
      testTitle: "Run your own test",
      testSteps: [
        { t: "Pick one real recording", d: "Take a meeting of about 10 minutes, ideally with two or three people and some noise, like your real meetings." },
        { t: "Run it through both tools", d: "Signing up for Dicta is free, so you can upload the file and read the transcript and summary within minutes." },
        { t: "Compare what matters to you", d: "Look at accuracy in your language, who said what, and whether the summary and tasks save you time." },
      ],
      blogLabel: "Longer write-ups on the blog",
      cta: {
        title: "Try Dicta on your own recording",
        body: "Meetings are free. Upload a recording and see the transcript, summary and tasks for yourself.",
        label: "Start free",
      },
      faq: {
        title: "About these comparisons",
        items: [
          { q: "Are these comparisons neutral?", a: "No. We are the Dicta team and we write from our side. We try to be fair, we name the strengths of the other tools, and we do not guess about things we cannot confirm." },
          { q: "Where do the facts come from?", a: "For Dicta, from the product itself and the plan catalog. For other tools, only from what they say publicly. Products change quickly, so check their sites for current plans and features." },
          { q: "What should I compare when choosing a meeting tool?", a: "The job you need done, accuracy in your language, whether speakers are told apart, and what you get after the meeting: summary, tasks and search across past meetings." },
          { q: "How do I check Dicta myself?", a: "Meetings are free on every plan and the Free plan needs no card. Hold a meeting or upload a recording and compare the result with your current tool." },
          { q: "Can I suggest another comparison?", a: "Yes. Write to info@dicta.uz and tell us which tool you are weighing against Dicta." },
        ],
      },
    },
    zoom: {
      metaTitle: "Dicta vs Zoom: side-by-side comparison",
      metaDescription:
        "Dicta and Zoom side by side: what each is for, what you get after the meeting, Uzbek transcription, tasks, webinars and price to start. Use them together.",
      crumb: "Dicta vs Zoom",
      card: "Video calls against a meeting platform that keeps the result.",
      h1: "Dicta vs Zoom: what each one is for",
      sub: "Zoom runs video calls. Dicta runs the meeting and then keeps the result: the recording, a transcript by speaker, a summary and tasks.",
      disclosure: "We are the Dicta team, so this page is written from our side. Where we do not know a Zoom feature for certain, we say so and point you to Zoom instead of guessing.",
      tableTitle: "Dicta and Zoom side by side",
      caption: "Dicta compared with Zoom: purpose, after the meeting, languages, guests, tasks, webinars and price to start",
      cols: { aspect: "What you need", dicta: "Dicta", other: "Zoom" },
      rows: [
        { label: "What it is for", dicta: "A meeting platform where the result matters: every meeting comes with a recording, a transcript and a summary.", other: "Video calls." },
        { label: "After the meeting", dicta: "A transcript split by speaker, an AI summary of decisions and tasks, and the recording, ready when the meeting ends.", other: "Someone has to recall what was agreed, rewatch the recording and write the minutes. Zoom also has built-in AI features: check what they cover on Zoom's site." },
        { label: "Languages", dicta: "Uzbek, Russian and English, including meetings that mix them.", other: "Check the languages Zoom supports." },
        { label: "Guests", dicta: "Join with a link in the browser: no guest account and nothing to install.", other: "Check Zoom's requirements for guests." },
        { label: "Tasks", dicta: "Created automatically, assigned to participants and sent to Jira, Trello, Asana or ClickUp.", other: "Check Zoom's integrations." },
        { label: "Questions across meetings", dicta: "Ask AI answers questions about your past meetings.", other: "Check Zoom's AI features." },
        { label: "Webinars", dicta: "Up to 500 attendees, 1,000 on request.", other: "Check Zoom's webinar options." },
        { label: "Recording other calls", dicta: "The Dicta bot joins Zoom, Google Meet and Teams calls, or the desktop app records without a bot.", other: "Not its job: Zoom hosts the call." },
      ],
      start: { label: "Price to start", dicta: "A free plan with {n} minutes a month and no card. Paid plans from {price} a month.", other: "See Zoom's pricing page." },
      chooseTitle: "Which one to choose",
      chooseDicta: {
        title: "Choose Dicta when",
        items: [
          "You want minutes, tasks and a summary after every meeting without writing them.",
          "Your team speaks Uzbek, Russian or English, often in the same meeting.",
          "You also meet in person or around a table and want those meetings recorded too.",
        ],
      },
      chooseOther: {
        title: "Zoom is enough when",
        items: [
          "Your organisation already runs on Zoom and you need nothing written after the call.",
          "You depend on Zoom-only features and you have checked they fit your needs.",
        ],
      },
      nextTitle: "You can use both",
      nextBody: "Keep your calls in Zoom and let the Dicta bot join to record, transcribe and summarise, or record on your computer with the desktop app and no bot in the call. Where the law requires consent to record, getting it from every participant is your responsibility.",
      postLabel: "Read the full write-up on the blog",
      cta: {
        title: "Try Dicta on your next meeting",
        body: "Hold a meeting in Dicta or send the bot to your Zoom call, and see the transcript, summary and tasks.",
        label: "Start free",
      },
      faq: {
        title: "Dicta and Zoom: questions",
        items: [
          { q: "Is Dicta a Zoom alternative?", a: "Partly. Dicta hosts online meetings in the browser and in the apps, with recording and summaries built in. If you only need video calls, Zoom is built for that. If you need the outcome of the call, Dicta is built for that." },
          { q: "Can I use Dicta with Zoom?", a: "Yes. The Dicta bot joins your Zoom call on your behalf, or the desktop app for macOS and Windows records the call with no bot visible. Either way you get a transcript and a summary." },
          { q: "Does Dicta transcribe Uzbek?", a: "Yes. Dicta transcribes Uzbek, Russian and English and attributes each person's words to the right speaker." },
          { q: "Do my guests need an account?", a: "No. Guests join by link, with no guest account and nothing to install." },
          { q: "How much does it cost to try?", a: "Meetings are free on every plan. The Free plan includes monthly minutes for recording, transcription and AI, and needs no card. The pricing page lists the current numbers." },
        ],
      },
    },
    "aisha-ai": {
      metaTitle: "Dicta vs Aisha AI: meeting transcription compared",
      metaDescription:
        "Dicta and Aisha AI side by side: what each is for, meeting transcripts in Uzbek, speakers, tasks and price to start. Test both on your own audio.",
      crumb: "Dicta vs Aisha AI",
      card: "Uzbek speech technology against meeting transcription.",
      h1: "Dicta vs Aisha AI: which suits your meetings",
      sub: "Aisha AI is known for Uzbek speech and language technology. Dicta is built around meetings: a transcript by speaker, a summary and tasks.",
      disclosure: "We are the Dicta team, so we describe our own product in detail and keep claims about Aisha AI to what is publicly known. Check Aisha AI's official site for current plans and features.",
      tableTitle: "Dicta and Aisha AI side by side",
      caption: "Dicta compared with Aisha AI: purpose, meeting transcripts, speakers and tasks, ways to record, languages, apps and limits",
      cols: { aspect: "What you need", dicta: "Dicta", other: "Aisha AI" },
      rows: [
        { label: "What it is for", dicta: "Meetings: recording, a transcript by speaker and an AI summary.", other: "Uzbek speech and language technology, developed by Voicelab." },
        { label: "Meeting transcripts", dicta: "The core job. Every meeting ends in a transcript and a summary.", other: "Check what is available on Aisha AI's official site." },
        { label: "Speakers and tasks", dicta: "Speakers are labelled in the transcript, and tasks are taken from the meeting.", other: "Varies by plan. Check on the official site or in a demo." },
        { label: "Ways to record", dicta: "In person on a phone, a round table, online meeting rooms, a bot for Zoom, Meet and Teams, and file upload.", other: "Check Aisha AI's current options." },
        { label: "Languages", dicta: "Uzbek, Russian and English.", other: "Built for Uzbek." },
        { label: "Apps", dicta: "Web, iOS, Android, macOS and Windows.", other: "Check Aisha AI's current apps." },
        { label: "Best for", dicta: "Meetings with several people, minutes and action items.", other: "Mostly Uzbek speech-to-text, or a voice solution tailored to the local language." },
        { label: "Limits", dicta: "Not a notebook or a text generator. Like any automatic transcription, accuracy drops in noisy rooms, when people talk over each other and with strong dialects.", other: "Test it on your own audio." },
      ],
      start: { label: "Price to start", dicta: "A free plan with {n} minutes a month and no card. Paid plans from {price} a month.", other: "See Aisha AI's official site." },
      chooseTitle: "Which one to choose",
      chooseDicta: {
        title: "Choose Dicta when",
        items: [
          "You run meetings with several people and need minutes and tasks.",
          "You want one tool for in-person, online and uploaded recordings.",
          "You want summaries in Telegram and tasks in your own tracker.",
        ],
      },
      chooseOther: {
        title: "Look at Aisha AI when",
        items: [
          "Your main need is Uzbek speech-to-text or a local voice solution.",
          "You want a vendor with experience in Uzbek speech and language technology.",
        ],
      },
      nextTitle: "Test both on the same audio",
      nextBody: "Run one 10-minute meeting recording through both tools and compare Uzbek accuracy, speaker separation and summary quality. Signing up for Dicta is free, so trying it costs nothing.",
      postLabel: "Read the full write-up on the blog",
      cta: {
        title: "Upload a recording and judge for yourself",
        body: "Dicta returns a transcript by speaker and a summary of decisions and tasks. The Free plan needs no card.",
        label: "Start free",
      },
      faq: {
        title: "Dicta and Aisha AI: questions",
        items: [
          { q: "Is Dicta an alternative to Aisha AI?", a: "For meeting transcription, yes. For pure Uzbek speech-to-text or a voice solution, Aisha AI is worth a look. The two do different jobs, and some teams try both." },
          { q: "Which is better for Uzbek meetings?", a: "Test both on your own recording. Run the same 10-minute meeting through each and compare Uzbek accuracy, speaker separation and summary quality." },
          { q: "Can Dicta transcribe a recording I already have?", a: "Yes. Upload audio or video and Dicta returns a transcript and a summary." },
          { q: "Does Dicta tell speakers apart?", a: "Yes. Each person's words are attributed to the right speaker, and the mobile app separates the voices of an in-person meeting." },
          { q: "How accurate is Dicta in noisy rooms?", a: "Like any automatic transcription, it loses accuracy in noisy rooms, when people talk over each other and with strong dialects. Review important documents before you rely on them." },
        ],
      },
    },
  },
  uz: {
    index: {
      metaTitle: "Dicta taqqosi: Zoom va Aisha AI bilan",
      metaDescription:
        "Halol jadvallar: Dicta uchrashuvlar, oʻzbekcha transkript va xulosa boʻyicha Zoom va Aisha AI bilan qanday farq qiladi. Daʼvolarni oʻzingiz tekshiring.",
      h1: "Dicta boshqa vositalar bilan qanday taqqoslanadi",
      sub: "Bizdan koʻp soʻraladigan vositalar bilan yonma-yon jadvallar. Dictani bugungi kunda qanday ishlasa, shunday yozamiz, boshqa vosita haqida bilmasak, ochiq aytamiz.",
      cardsTitle: "Taqqoslashlar",
      read: "Taqqoslashni oʻqish",
      methodTitle: "Qanday taqqoslaymiz",
      method: [
        "Dictani bugungi kunda qanday ishlasa, shunday yozamiz va har bir daʼvoni yozishdan oldin mahsulotda tekshiramiz.",
        "Boshqa vositalar haqida faqat ular ochiq aytgan narsani yozamiz. Ishonchimiz komil boʻlmasa, jadval ularning saytini tekshirishni aytadi.",
        "Biz Dicta jamoasimiz va har bir taqqoslash tepasida shuni aytamiz.",
      ],
      testTitle: "Oʻzingiz sinab koʻring",
      testSteps: [
        { t: "Bitta haqiqiy yozuvni tanlang", d: "Taxminan 10 daqiqalik, ikki-uch kishi va biroz shovqinli uchrashuvni oling, xuddi haqiqiy uchrashuvlaringizdagidek." },
        { t: "Ikkala vositadan oʻtkazing", d: "Dictaga roʻyxatdan oʻtish bepul, shuning uchun faylni yuklab, transkript va xulosani bir necha daqiqada oʻqiysiz." },
        { t: "Siz uchun muhimini solishtiring", d: "Tilingizdagi aniqlikka, kim nima degani va xulosa hamda vazifalar vaqtingizni tejashiga qarang." },
      ],
      blogLabel: "Blogda batafsil maqolalar",
      cta: {
        title: "Dictani oʻz yozuvingizda sinang",
        body: "Uchrashuvlar bepul. Yozuvni yuklang va transkript, xulosa hamda vazifalarni oʻzingiz koʻring.",
        label: "Bepul boshlash",
      },
      faq: {
        title: "Bu taqqoslashlar haqida",
        items: [
          { q: "Bu taqqoslashlar betarafmi?", a: "Yoʻq. Biz Dicta jamoasimiz va oʻz tomonimizdan yozamiz. Adolatli boʻlishga harakat qilamiz, boshqa vositalarning kuchli tomonlarini aytamiz va tasdiqlay olmagan narsalarni taxmin qilmaymiz." },
          { q: "Maʼlumotlar qayerdan olinadi?", a: "Dicta uchun mahsulotning oʻzidan va rejalar katalogidan. Boshqa vositalar uchun faqat ular ochiq aytgan narsadan. Mahsulotlar tez oʻzgaradi, joriy reja va imkoniyatlar uchun ularning saytlarini tekshiring." },
          { q: "Uchrashuv vositasini tanlashda nimani solishtirish kerak?", a: "Kerakli ishni, tilingizdagi aniqlikni, gapiruvchilar ajratilishini va uchrashuvdan keyin nima olishingizni: xulosa, vazifalar va oʻtgan uchrashuvlar boʻyicha qidiruv." },
          { q: "Dictani oʻzim qanday tekshiraman?", a: "Uchrashuvlar har bir rejada bepul, Free rejaga karta shart emas. Uchrashuv oʻtkazing yoki yozuv yuklang va natijani hozirgi vositangiz bilan solishtiring." },
          { q: "Boshqa taqqoslashni taklif qilsam boʻladimi?", a: "Ha. info@dicta.uz manziliga yozing va Dicta bilan qaysi vositani solishtirayotganingizni aytib bering." },
        ],
      },
    },
    zoom: {
      metaTitle: "Dicta va Zoom: yonma-yon taqqoslash",
      metaDescription:
        "Dicta va Zoom yonma-yon: har biri nima uchun, uchrashuvdan keyin nima olasiz, oʻzbekcha transkripsiya, vazifalar, vebinarlar va narx.",
      crumb: "Dicta va Zoom",
      card: "Video qoʻngʻiroqlar va natijani saqlaydigan uchrashuv platformasi.",
      h1: "Dicta va Zoom: har biri nima uchun",
      sub: "Zoom video qoʻngʻiroqlarni oʻtkazadi. Dicta uchrashuvni oʻtkazadi va natijani saqlaydi: yozuv, gapiruvchilar boʻyicha transkript, xulosa va vazifalar.",
      disclosure: "Biz Dicta jamoasimiz, shuning uchun sahifa bizning tomondan yozilgan. Zoomning biror imkoniyatini aniq bilmasak, taxmin qilmay, shuni aytamiz va Zoomga yoʻnaltiramiz.",
      tableTitle: "Dicta va Zoom yonma-yon",
      caption: "Dicta va Zoom taqqosi: vazifasi, uchrashuvdan keyin, tillar, mehmonlar, vazifalar, vebinarlar va boshlash narxi",
      cols: { aspect: "Sizga nima kerak", dicta: "Dicta", other: "Zoom" },
      rows: [
        { label: "Nima uchun moʻljallangan", dicta: "Natija muhim boʻlgan uchrashuv platformasi: har bir uchrashuv yozuv, transkript va xulosa bilan keladi.", other: "Video qoʻngʻiroqlar." },
        { label: "Uchrashuvdan keyin", dicta: "Gapiruvchilar boʻyicha transkript, qarorlar va vazifalarning AI xulosasi hamda yozuv: uchrashuv tugashi bilan tayyor.", other: "Kelishilganini kimdir eslab qolishi, yozuvni qayta koʻrishi va bayonnomani yozishi kerak. Zoomda AI funksiyalari ham bor: ular nimani qamrab olishini Zoom saytida tekshiring." },
        { label: "Tillar", dicta: "Oʻzbek, rus va ingliz tillari, ularni aralashtirgan uchrashuvlar ham.", other: "Zoom qoʻllab-quvvatlaydigan tillarni tekshiring." },
        { label: "Mehmonlar", dicta: "Brauzerda havola orqali kirish: mehmon akkaunti va oʻrnatish kerak emas.", other: "Zoomning mehmonlar uchun talablarini tekshiring." },
        { label: "Vazifalar", dicta: "Avtomatik yaratiladi, ishtirokchilarga biriktiriladi va Jira, Trello, Asana yoki ClickUpga yuboriladi.", other: "Zoomning integratsiyalarini tekshiring." },
        { label: "Uchrashuvlar boʻyicha savollar", dicta: "AIʼdan soʻrash oʻtgan uchrashuvlaringiz haqidagi savollarga javob beradi.", other: "Zoomning AI imkoniyatlarini tekshiring." },
        { label: "Vebinarlar", dicta: "500 ishtirokchigacha, 1000 tagacha soʻrov bilan.", other: "Zoomning vebinar imkoniyatlarini tekshiring." },
        { label: "Boshqa qoʻngʻiroqlarni yozish", dicta: "Dicta boti Zoom, Google Meet va Teams qoʻngʻiroqlariga kiradi, yoki desktop ilova botsiz yozadi.", other: "Uning vazifasi emas: Zoom qoʻngʻiroqni oʻtkazadi." },
      ],
      start: { label: "Boshlash narxi", dicta: "Oyiga {n} daqiqali bepul reja, karta shart emas. Pullik rejalar oyiga {price} dan.", other: "Zoomning narxlar sahifasiga qarang." },
      chooseTitle: "Qaysi birini tanlash kerak",
      chooseDicta: {
        title: "Dictani tanlang, agar",
        items: [
          "Har bir uchrashuvdan keyin bayonnoma, vazifalar va xulosani oʻzingiz yozmasdan olishni xohlasangiz.",
          "Jamoangiz oʻzbek, rus yoki ingliz tilida, koʻpincha bitta uchrashuvda aralashtirib gapirsa.",
          "Yuzma-yuz yoki davra stoli atrofida ham uchrashsangiz va ularni ham yozmoqchi boʻlsangiz.",
        ],
      },
      chooseOther: {
        title: "Zoom yetarli, agar",
        items: [
          "Tashkilotingiz allaqachon Zoomda ishlasa va qoʻngʻiroqdan keyin hech narsa yozish kerak boʻlmasa.",
          "Faqat Zoomdagi imkoniyatlarga tayansangiz va ular sizga mosligini tekshirgan boʻlsangiz.",
        ],
      },
      nextTitle: "Ikkalasidan birga foydalansa boʻladi",
      nextBody: "Qoʻngʻiroqlarni Zoomda qoldiring va Dicta botini yozish, transkripsiya va xulosa uchun qoʻshing, yoki kompyuteringizda desktop ilova bilan qoʻngʻiroqda botsiz yozing. Qonun yozib olishga rozilikni talab qilsa, uni har bir ishtirokchidan olish sizning zimmangizda.",
      postLabel: "Blogda toʻliq maqolani oʻqing",
      cta: {
        title: "Dictani keyingi uchrashuvda sinab koʻring",
        body: "Dictada uchrashuv oʻtkazing yoki botni Zoom qoʻngʻirogʻingizga yuboring va transkript, xulosa hamda vazifalarni koʻring.",
        label: "Bepul boshlash",
      },
      faq: {
        title: "Dicta va Zoom: savollar",
        items: [
          { q: "Dicta Zoomning analogimi?", a: "Qisman. Dicta onlayn uchrashuvlarni brauzer va ilovalarda oʻtkazadi, yozuv va xulosalar ichiga oʻrnatilgan. Faqat video qoʻngʻiroq kerak boʻlsa, Zoom shunga moʻljallangan. Qoʻngʻiroq natijasi kerak boʻlsa, Dicta shunga moʻljallangan." },
          { q: "Dictani Zoom bilan birga ishlatsa boʻladimi?", a: "Ha. Dicta boti sizning nomingizdan Zoom qoʻngʻirogʻiga kiradi, yoki macOS va Windows uchun desktop ilova qoʻngʻiroqni koʻrinadigan botsiz yozadi. Ikkala holatda ham transkript va xulosa olasiz." },
          { q: "Dicta oʻzbek tilini matnga aylantiradimi?", a: "Ha. Dicta oʻzbek, rus va ingliz tillarini matnga aylantiradi va har kimning soʻzini toʻgʻri gapiruvchiga bogʻlaydi." },
          { q: "Mehmonlarimga akkaunt kerakmi?", a: "Yoʻq. Mehmonlar havola orqali kiradi, mehmon akkaunti va oʻrnatish kerak emas." },
          { q: "Sinab koʻrish qancha turadi?", a: "Uchrashuvlar har bir rejada bepul. Free rejada yozuv, transkripsiya va AI uchun oylik daqiqalar bor, karta shart emas. Joriy raqamlar narxlar sahifasida." },
        ],
      },
    },
    "aisha-ai": {
      metaTitle: "Dicta va Aisha AI: uchrashuv transkripsiyasi taqqosi",
      metaDescription:
        "Dicta va Aisha AI yonma-yon: har biri nima uchun, oʻzbekcha transkriptlar, gapiruvchilar, vazifalar va narx. Ikkalasini oʻz audioingizda sinang.",
      crumb: "Dicta va Aisha AI",
      card: "Oʻzbekcha nutq texnologiyasi va uchrashuv transkripsiyasi.",
      h1: "Dicta va Aisha AI: qaysi biri uchrashuvlaringizga mos",
      sub: "Aisha AI oʻzbek nutqi va tili texnologiyalari bilan tanilgan. Dicta uchrashuvlar atrofida qurilgan: gapiruvchilar boʻyicha transkript, xulosa va vazifalar.",
      disclosure: "Biz Dicta jamoasimiz, shuning uchun oʻz mahsulotimizni batafsil yozamiz, Aisha AI haqidagi daʼvolarni esa ommaga maʼlum narsalar bilan cheklaymiz. Joriy reja va imkoniyatlar uchun Aisha AIʼning rasmiy saytini tekshiring.",
      tableTitle: "Dicta va Aisha AI yonma-yon",
      caption: "Dicta va Aisha AI taqqosi: vazifasi, uchrashuv transkriptlari, gapiruvchilar va vazifalar, yozish usullari, tillar, ilovalar va cheklovlar",
      cols: { aspect: "Sizga nima kerak", dicta: "Dicta", other: "Aisha AI" },
      rows: [
        { label: "Nima uchun moʻljallangan", dicta: "Uchrashuvlar: yozuv, gapiruvchilar boʻyicha transkript va AI xulosa.", other: "Voicelab ishlab chiqqan oʻzbek nutqi va tili texnologiyalari." },
        { label: "Uchrashuv transkriptlari", dicta: "Asosiy vazifa. Har bir uchrashuv transkript va xulosa bilan tugaydi.", other: "Nimalar mavjudligini Aisha AIʼning rasmiy saytida tekshiring." },
        { label: "Gapiruvchilar va vazifalar", dicta: "Transkriptda gapiruvchilar belgilanadi, vazifalar uchrashuvdan olinadi.", other: "Rejaga bogʻliq. Rasmiy saytda yoki demoda tekshiring." },
        { label: "Yozish usullari", dicta: "Telefonda yuzma-yuz, davra suhbati, onlayn uchrashuv xonalari, Zoom, Meet va Teams uchun bot hamda fayl yuklash.", other: "Aisha AIʼning joriy imkoniyatlarini tekshiring." },
        { label: "Tillar", dicta: "Oʻzbek, rus va ingliz tillari.", other: "Oʻzbek tili uchun yaratilgan." },
        { label: "Ilovalar", dicta: "Veb, iOS, Android, macOS va Windows.", other: "Aisha AIʼning joriy ilovalarini tekshiring." },
        { label: "Kimga mos", dicta: "Bir necha kishi ishtirok etadigan uchrashuvlar, bayonnoma va vazifalar.", other: "Asosan oʻzbekcha nutqni matnga aylantirish yoki mahalliy tilga moslangan ovozli yechim." },
        { label: "Cheklovlar", dicta: "Daftar ham, matn generatori ham emas. Har qanday avtomatik transkripsiya kabi, shovqinli xonada, bir-birining ustidan gapirganda va kuchli shevalarda aniqlik pasayadi.", other: "Uni oʻz audioingizda sinab koʻring." },
      ],
      start: { label: "Boshlash narxi", dicta: "Oyiga {n} daqiqali bepul reja, karta shart emas. Pullik rejalar oyiga {price} dan.", other: "Aisha AIʼning rasmiy saytiga qarang." },
      chooseTitle: "Qaysi birini tanlash kerak",
      chooseDicta: {
        title: "Dictani tanlang, agar",
        items: [
          "Bir necha kishi bilan uchrashuvlar oʻtkazsangiz va bayonnoma hamda vazifalar kerak boʻlsa.",
          "Yuzma-yuz, onlayn va yuklangan yozuvlar uchun bitta vosita xohlasangiz.",
          "Xulosalarni Telegramda, vazifalarni oʻz trekeringizda olishni xohlasangiz.",
        ],
      },
      chooseOther: {
        title: "Aisha AIʼga qarang, agar",
        items: [
          "Asosiy ehtiyojingiz oʻzbekcha nutqni matnga aylantirish yoki mahalliy ovozli yechim boʻlsa.",
          "Oʻzbek nutqi va tili texnologiyalarida tajribasi bor yetkazib beruvchi kerak boʻlsa.",
        ],
      },
      nextTitle: "Ikkalasini bir xil audioda sinang",
      nextBody: "10 daqiqalik bitta uchrashuv yozuvini ikkala vositadan oʻtkazing va oʻzbekcha aniqlikni, gapiruvchilar ajratilishini hamda xulosa sifatini solishtiring. Dictaga roʻyxatdan oʻtish bepul, sinab koʻrish hech narsaga tushmaydi.",
      postLabel: "Blogda toʻliq maqolani oʻqing",
      cta: {
        title: "Yozuvni yuklang va oʻzingiz baholang",
        body: "Dicta gapiruvchilar boʻyicha transkript hamda qarorlar va vazifalar xulosasini qaytaradi. Free rejaga karta shart emas.",
        label: "Bepul boshlash",
      },
      faq: {
        title: "Dicta va Aisha AI: savollar",
        items: [
          { q: "Dicta Aisha AIʼga muqobilmi?", a: "Uchrashuv transkripsiyasi uchun ha. Sof oʻzbekcha nutqni matnga aylantirish yoki ovozli yechim uchun Aisha AIʼga qarashga arziydi. Ikkalasi turli ishlarni bajaradi, baʼzi jamoalar ikkalasini ham sinaydi." },
          { q: "Oʻzbekcha uchrashuvlar uchun qaysi biri yaxshi?", a: "Ikkalasini oʻz yozuvingizda sinang. Bir xil 10 daqiqalik uchrashuvni har biridan oʻtkazing va oʻzbekcha aniqlik, gapiruvchilar ajratilishi hamda xulosa sifatini solishtiring." },
          { q: "Dicta menda bor yozuvni matnga aylantira oladimi?", a: "Ha. Audio yoki videoni yuklang, Dicta transkript va xulosa qaytaradi." },
          { q: "Dicta gapiruvchilarni ajratadimi?", a: "Ha. Har kimning soʻzi toʻgʻri gapiruvchiga bogʻlanadi, mobil ilova esa yuzma-yuz uchrashuvdagi ovozlarni ajratadi." },
          { q: "Shovqinli xonada Dicta qanchalik aniq?", a: "Har qanday avtomatik transkripsiya kabi, shovqinli xonada, bir-birining ustidan gapirganda va kuchli shevalarda aniqlik pasayadi. Muhim hujjatlarni tayanishdan oldin tekshiring." },
        ],
      },
    },
  },
  ru: {
    index: {
      metaTitle: "Сравнение Dicta с Zoom и Aisha AI",
      metaDescription:
        "Честные таблицы рядом: чем Dicta отличается от Zoom и Aisha AI в встречах, расшифровке на узбекском, итогах и задачах. Проверьте каждое утверждение сами.",
      h1: "Как Dicta соотносится с другими сервисами",
      sub: "Таблицы рядом с теми сервисами, о которых нас спрашивают. Мы описываем Dicta так, как он работает сегодня, и прямо говорим, когда не знаем, как устроен другой сервис.",
      cardsTitle: "Сравнения",
      read: "Читать сравнение",
      methodTitle: "Как мы сравниваем",
      method: [
        "Мы описываем Dicta таким, какой он сегодня, и проверяем каждое утверждение в продукте, прежде чем его написать.",
        "О других сервисах пишем только то, что они заявляют публично. Если не уверены, таблица предлагает проверить их сайт.",
        "Мы команда Dicta, и в начале каждого сравнения об этом сказано.",
      ],
      testTitle: "Проведите свой тест",
      testSteps: [
        { t: "Возьмите одну настоящую запись", d: "Встреча примерно на 10 минут, лучше с двумя-тремя людьми и шумом, как в ваших реальных встречах." },
        { t: "Пропустите её через оба сервиса", d: "Регистрация в Dicta бесплатна, так что вы загрузите файл и прочитаете расшифровку и итоги за несколько минут." },
        { t: "Сравните то, что важно вам", d: "Смотрите на точность на вашем языке, на то, кто что сказал, и экономят ли вам время итоги и задачи." },
      ],
      blogLabel: "Подробные разборы в блоге",
      cta: {
        title: "Проверьте Dicta на своей записи",
        body: "Встречи бесплатны. Загрузите запись и сами посмотрите расшифровку, итоги и задачи.",
        label: "Начать бесплатно",
      },
      faq: {
        title: "Об этих сравнениях",
        items: [
          { q: "Эти сравнения нейтральны?", a: "Нет. Мы команда Dicta и пишем со своей стороны. Мы стараемся быть честными, называем сильные стороны других сервисов и не додумываем то, что не можем подтвердить." },
          { q: "Откуда берутся факты?", a: "О Dicta из самого продукта и каталога тарифов. О других сервисах только из того, что они говорят публично. Продукты быстро меняются, поэтому актуальные тарифы и функции смотрите на их сайтах." },
          { q: "Что сравнивать при выборе сервиса для встреч?", a: "Задачу, которую нужно решить, точность на вашем языке, различает ли он говорящих и что вы получаете после встречи: итоги, задачи и поиск по прошлым встречам." },
          { q: "Как проверить Dicta самому?", a: "Встречи бесплатны на любом тарифе, а для Free карта не нужна. Проведите встречу или загрузите запись и сравните результат с вашим текущим сервисом." },
          { q: "Можно ли предложить другое сравнение?", a: "Да. Напишите на info@dicta.uz, с каким сервисом вы сравниваете Dicta." },
        ],
      },
    },
    zoom: {
      metaTitle: "Dicta и Zoom: сравнение рядом",
      metaDescription:
        "Dicta и Zoom рядом: для чего каждый, что вы получаете после встречи, расшифровка на узбекском, задачи, вебинары и цена старта.",
      crumb: "Dicta и Zoom",
      card: "Видеозвонки и платформа встреч, которая сохраняет результат.",
      h1: "Dicta и Zoom: для чего нужен каждый",
      sub: "Zoom проводит видеозвонки. Dicta проводит встречу и сохраняет результат: запись, расшифровку по говорящим, итоги и задачи.",
      disclosure: "Мы команда Dicta, поэтому страница написана с нашей стороны. Если мы не знаем точно, есть ли функция у Zoom, мы так и говорим и отправляем вас к Zoom, а не гадаем.",
      tableTitle: "Dicta и Zoom рядом",
      caption: "Сравнение Dicta и Zoom: назначение, после встречи, языки, гости, задачи, вебинары и цена старта",
      cols: { aspect: "Что вам нужно", dicta: "Dicta", other: "Zoom" },
      rows: [
        { label: "Для чего", dicta: "Платформа встреч, где важен результат: к каждой встрече прилагаются запись, расшифровка и итоги.", other: "Видеозвонки." },
        { label: "После встречи", dicta: "Расшифровка по говорящим, ИИ-итоги с решениями и задачами и запись: всё готово, когда встреча закончилась.", other: "Кто-то должен вспомнить, о чём договорились, пересмотреть запись и написать протокол. В Zoom есть и встроенные ИИ-функции: что они покрывают, смотрите на сайте Zoom." },
        { label: "Языки", dicta: "Узбекский, русский и английский, в том числе встречи со смешением языков.", other: "Проверьте, какие языки поддерживает Zoom." },
        { label: "Гости", dicta: "Вход по ссылке в браузере: без гостевого аккаунта и установки.", other: "Проверьте требования Zoom к гостям." },
        { label: "Задачи", dicta: "Создаются автоматически, назначаются участникам и отправляются в Jira, Trello, Asana или ClickUp.", other: "Проверьте интеграции Zoom." },
        { label: "Вопросы по всем встречам", dicta: "«Спросить ИИ» отвечает на вопросы о ваших прошлых встречах.", other: "Проверьте ИИ-функции Zoom." },
        { label: "Вебинары", dicta: "До 500 участников, до 1000 по запросу.", other: "Проверьте возможности Zoom для вебинаров." },
        { label: "Запись чужих звонков", dicta: "Бот Dicta заходит в звонки Zoom, Google Meet и Teams, либо десктопное приложение записывает без бота.", other: "Это не его задача: Zoom проводит сам звонок." },
      ],
      start: { label: "Цена старта", dicta: "Бесплатный тариф с {n} минутами в месяц, карта не нужна. Платные тарифы от {price} в месяц.", other: "Смотрите страницу цен Zoom." },
      chooseTitle: "Что выбрать",
      chooseDicta: {
        title: "Выбирайте Dicta, если",
        items: [
          "Вам нужны протокол, задачи и итоги после каждой встречи без ручной работы.",
          "Ваша команда говорит на узбекском, русском или английском, часто в одной встрече.",
          "Вы встречаетесь и лично, за столом, и хотите записывать такие встречи тоже.",
        ],
      },
      chooseOther: {
        title: "Zoom достаточно, если",
        items: [
          "Ваша организация уже работает в Zoom и после звонка ничего писать не нужно.",
          "Вы опираетесь на функции, которые есть только в Zoom, и проверили, что они вам подходят.",
        ],
      },
      nextTitle: "Можно использовать оба",
      nextBody: "Оставьте звонки в Zoom и подключите бота Dicta, чтобы записывать, расшифровывать и подводить итоги, либо записывайте на компьютере десктопным приложением, и бота в звонке не будет. Если закон требует согласия на запись, получить его у каждого участника должны вы.",
      postLabel: "Полный разбор читайте в блоге",
      cta: {
        title: "Попробуйте Dicta на следующей встрече",
        body: "Проведите встречу в Dicta или отправьте бота в звонок Zoom и посмотрите расшифровку, итоги и задачи.",
        label: "Начать бесплатно",
      },
      faq: {
        title: "Dicta и Zoom: вопросы",
        items: [
          { q: "Dicta это аналог Zoom?", a: "Отчасти. Dicta проводит онлайн-встречи в браузере и приложениях, запись и итоги встроены. Если нужны только видеозвонки, для этого создан Zoom. Если нужен результат звонка, для этого создан Dicta." },
          { q: "Можно ли использовать Dicta вместе с Zoom?", a: "Да. Бот Dicta заходит в ваш звонок Zoom вместо вас, либо десктопное приложение для macOS и Windows записывает звонок без видимого бота. В обоих случаях вы получаете расшифровку и итоги." },
          { q: "Dicta расшифровывает узбекский?", a: "Да. Dicta расшифровывает узбекский, русский и английский и относит слова каждого человека к нужному говорящему." },
          { q: "Нужен ли гостям аккаунт?", a: "Нет. Гости входят по ссылке, без гостевого аккаунта и установки." },
          { q: "Сколько стоит попробовать?", a: "Встречи бесплатны на любом тарифе. В Free есть минуты в месяц на запись, расшифровку и ИИ, карта не нужна. Актуальные цифры на странице цен." },
        ],
      },
    },
    "aisha-ai": {
      metaTitle: "Dicta и Aisha AI: расшифровка встреч в сравнении",
      metaDescription:
        "Dicta и Aisha AI рядом: для чего каждый, расшифровка встреч на узбекском, говорящие, задачи и цена старта. Проверьте оба на своём аудио.",
      crumb: "Dicta и Aisha AI",
      card: "Узбекские речевые технологии и расшифровка встреч.",
      h1: "Dicta и Aisha AI: что подойдёт вашим встречам",
      sub: "Aisha AI известна речевыми и языковыми технологиями для узбекского. Dicta построен вокруг встреч: расшифровка по говорящим, итоги и задачи.",
      disclosure: "Мы команда Dicta, поэтому свой продукт описываем подробно, а утверждения об Aisha AI ограничиваем общедоступными сведениями. Актуальные тарифы и функции смотрите на официальном сайте Aisha AI.",
      tableTitle: "Dicta и Aisha AI рядом",
      caption: "Сравнение Dicta и Aisha AI: назначение, расшифровка встреч, говорящие и задачи, способы записи, языки, приложения и ограничения",
      cols: { aspect: "Что вам нужно", dicta: "Dicta", other: "Aisha AI" },
      rows: [
        { label: "Для чего", dicta: "Встречи: запись, расшифровка по говорящим и ИИ-итоги.", other: "Речевые и языковые технологии для узбекского, разработка Voicelab." },
        { label: "Расшифровка встреч", dicta: "Основная задача. Каждая встреча заканчивается расшифровкой и итогами.", other: "Что доступно, смотрите на официальном сайте Aisha AI." },
        { label: "Говорящие и задачи", dicta: "В расшифровке подписаны говорящие, а задачи берутся из встречи.", other: "Зависит от тарифа. Проверьте на официальном сайте или в демо." },
        { label: "Способы записи", dicta: "Лично на телефон, круглый стол, онлайн-комнаты встреч, бот для Zoom, Meet и Teams и загрузка файлов.", other: "Проверьте текущие возможности Aisha AI." },
        { label: "Языки", dicta: "Узбекский, русский и английский.", other: "Создан для узбекского." },
        { label: "Приложения", dicta: "Веб, iOS, Android, macOS и Windows.", other: "Проверьте текущие приложения Aisha AI." },
        { label: "Кому подходит", dicta: "Встречи с несколькими людьми, протоколы и задачи.", other: "В основном перевод узбекской речи в текст или голосовое решение под местный язык." },
        { label: "Ограничения", dicta: "Это не записная книжка и не генератор текстов. Как у любой автоматической расшифровки, точность падает в шумных помещениях, когда говорят одновременно, и при сильных диалектах.", other: "Проверьте на своём аудио." },
      ],
      start: { label: "Цена старта", dicta: "Бесплатный тариф с {n} минутами в месяц, карта не нужна. Платные тарифы от {price} в месяц.", other: "Смотрите официальный сайт Aisha AI." },
      chooseTitle: "Что выбрать",
      chooseDicta: {
        title: "Выбирайте Dicta, если",
        items: [
          "Вы проводите встречи с несколькими людьми и вам нужны протокол и задачи.",
          "Вам нужен один инструмент для личных, онлайн-встреч и загруженных записей.",
          "Вы хотите получать итоги в Telegram, а задачи в своём трекере.",
        ],
      },
      chooseOther: {
        title: "Посмотрите на Aisha AI, если",
        items: [
          "Вам главным образом нужен перевод узбекской речи в текст или местное голосовое решение.",
          "Вам нужен поставщик с опытом в речевых и языковых технологиях узбекского.",
        ],
      },
      nextTitle: "Проверьте оба на одном аудио",
      nextBody: "Пропустите одну запись встречи на 10 минут через оба сервиса и сравните точность на узбекском, разделение говорящих и качество итогов. Регистрация в Dicta бесплатна, так что попробовать ничего не стоит.",
      postLabel: "Полный разбор читайте в блоге",
      cta: {
        title: "Загрузите запись и оцените сами",
        body: "Dicta вернёт расшифровку по говорящим и итоги с решениями и задачами. Для Free карта не нужна.",
        label: "Начать бесплатно",
      },
      faq: {
        title: "Dicta и Aisha AI: вопросы",
        items: [
          { q: "Dicta это альтернатива Aisha AI?", a: "Для расшифровки встреч да. Для чистого перевода узбекской речи в текст или голосового решения стоит посмотреть на Aisha AI. Они решают разные задачи, и некоторые команды пробуют оба." },
          { q: "Что лучше для встреч на узбекском?", a: "Проверьте оба на своей записи. Пропустите одну и ту же встречу на 10 минут через каждый сервис и сравните точность на узбекском, разделение говорящих и качество итогов." },
          { q: "Может ли Dicta расшифровать готовую запись?", a: "Да. Загрузите аудио или видео, и Dicta вернёт расшифровку и итоги." },
          { q: "Различает ли Dicta говорящих?", a: "Да. Слова каждого человека относятся к нужному говорящему, а мобильное приложение разделяет голоса на личной встрече." },
          { q: "Насколько точен Dicta в шумных комнатах?", a: "Как у любой автоматической расшифровки, точность падает в шуме, когда говорят одновременно, и при сильных диалектах. Важные документы проверяйте, прежде чем на них опираться." },
        ],
      },
    },
  },
  ar: {
    index: {
      metaTitle: "مقارنة Dicta مع Zoom وAisha AI",
      metaDescription:
        "جداول صريحة جنبًا إلى جنب: كيف يقارن Dicta مع Zoom وAisha AI في الاجتماعات والتفريغ بالأوزبكية والملخصات والمهام. تحقق من كل ادعاء بنفسك.",
      h1: "كيف يقارن Dicta بالأدوات الأخرى",
      sub: "جداول جنبًا إلى جنب مع الأدوات التي يسألنا عنها الناس. نصف Dicta كما يعمل اليوم، ونقول بوضوح عندما لا نعرف شيئًا عن الأداة الأخرى.",
      cardsTitle: "المقارنات",
      read: "اقرأ المقارنة",
      methodTitle: "كيف نقارن",
      method: [
        "نصف Dicta كما يعمل اليوم، ونتحقق من كل ادعاء داخل المنتج قبل أن نكتبه.",
        "نكتب عن الأدوات الأخرى فقط ما تعلنه علنًا. وعندما لا نكون متأكدين يطلب منك الجدول مراجعة موقعها.",
        "نحن فريق Dicta، وتذكر كل مقارنة ذلك في أعلاها.",
      ],
      testTitle: "أجرِ اختبارك بنفسك",
      testSteps: [
        { t: "اختر تسجيلًا حقيقيًا واحدًا", d: "خذ اجتماعًا مدته نحو 10 دقائق، ويفضل أن يضم شخصين أو ثلاثة وبعض الضجيج، كاجتماعاتك الفعلية." },
        { t: "مرّره عبر الأداتين", d: "التسجيل في Dicta مجاني، فيمكنك رفع الملف وقراءة النص والملخص خلال دقائق." },
        { t: "قارن ما يهمك", d: "انظر إلى الدقة بلغتك، ومن قال ماذا، وهل توفر لك الملخصات والمهام وقتًا." },
      ],
      blogLabel: "مقالات أطول في المدونة",
      cta: {
        title: "جرّب Dicta على تسجيلك الخاص",
        body: "الاجتماعات مجانية. ارفع تسجيلًا وشاهد النص والملخص والمهام بنفسك.",
        label: "ابدأ مجانًا",
      },
      faq: {
        title: "عن هذه المقارنات",
        items: [
          { q: "هل هذه المقارنات محايدة؟", a: "لا. نحن فريق Dicta ونكتب من جانبنا. نحاول أن نكون منصفين، ونذكر نقاط قوة الأدوات الأخرى، ولا نخمّن ما لا نستطيع تأكيده." },
          { q: "من أين تأتي المعلومات؟", a: "عن Dicta من المنتج نفسه وكتالوج الباقات. وعن الأدوات الأخرى فقط مما تقوله علنًا. المنتجات تتغير بسرعة، فراجع مواقعها لمعرفة الباقات والميزات الحالية." },
          { q: "ماذا أقارن عند اختيار أداة للاجتماعات؟", a: "المهمة التي تحتاجها، والدقة بلغتك، وهل تميّز المتحدثين، وما تحصل عليه بعد الاجتماع: ملخص ومهام وبحث في الاجتماعات السابقة." },
          { q: "كيف أتحقق من Dicta بنفسي؟", a: "الاجتماعات مجانية في كل باقة، والباقة المجانية لا تحتاج إلى بطاقة. أجرِ اجتماعًا أو ارفع تسجيلًا وقارن النتيجة بأداتك الحالية." },
          { q: "هل يمكنني اقتراح مقارنة أخرى؟", a: "نعم. راسل info@dicta.uz وأخبرنا بالأداة التي تقارنها مع Dicta." },
        ],
      },
    },
    zoom: {
      metaTitle: "Dicta مقابل Zoom: مقارنة جنبًا إلى جنب",
      metaDescription:
        "Dicta وZoom جنبًا إلى جنب: لماذا يُستخدم كل منهما، وما تحصل عليه بعد الاجتماع، والتفريغ بالأوزبكية، والمهام، والندوات، وسعر البداية. يمكن استخدامهما معًا.",
      crumb: "Dicta مقابل Zoom",
      card: "مكالمات الفيديو مقابل منصة اجتماعات تحفظ النتيجة.",
      h1: "Dicta مقابل Zoom: لماذا يُستخدم كل منهما",
      sub: "يدير Zoom مكالمات الفيديو. أما Dicta فيدير الاجتماع ثم يحفظ النتيجة: التسجيل ونصًا مفرّغًا بحسب المتحدث وملخصًا ومهامًا.",
      disclosure: "نحن فريق Dicta، لذلك كُتبت الصفحة من جانبنا. وحين لا نعرف ميزة في Zoom على وجه اليقين نقول ذلك ونحيلك إلى Zoom بدل أن نخمّن.",
      tableTitle: "Dicta وZoom جنبًا إلى جنب",
      caption: "مقارنة Dicta مع Zoom: الغرض، وما بعد الاجتماع، واللغات، والضيوف، والمهام، والندوات، وسعر البداية",
      cols: { aspect: "ما تحتاجه", dicta: "Dicta", other: "Zoom" },
      rows: [
        { label: "الغرض", dicta: "منصة اجتماعات تهتم بالنتيجة: يأتي كل اجتماع مع تسجيل ونص وملخص.", other: "مكالمات الفيديو." },
        { label: "بعد الاجتماع", dicta: "نص مفرّغ بحسب المتحدث، وملخص بالذكاء الاصطناعي للقرارات والمهام، والتسجيل، وكلها جاهزة عند انتهاء الاجتماع.", other: "على أحد ما أن يتذكر ما اتُّفق عليه ويعيد مشاهدة التسجيل ويكتب المحضر. ولدى Zoom أيضًا ميزات ذكاء اصطناعي مدمجة: راجع موقع Zoom لمعرفة ما تغطيه." },
        { label: "اللغات", dicta: "الأوزبكية والروسية والإنجليزية، بما فيها الاجتماعات التي تمزج بينها.", other: "راجع اللغات التي يدعمها Zoom." },
        { label: "الضيوف", dicta: "الدخول برابط من المتصفح: دون حساب ضيف ودون تثبيت.", other: "راجع متطلبات Zoom للضيوف." },
        { label: "المهام", dicta: "تُنشأ تلقائيًا وتُسند إلى المشاركين وتُرسل إلى Jira أو Trello أو Asana أو ClickUp.", other: "راجع تكاملات Zoom." },
        { label: "الأسئلة عبر الاجتماعات", dicta: "ميزة اسأل الذكاء الاصطناعي تجيب عن أسئلة حول اجتماعاتك السابقة.", other: "راجع ميزات الذكاء الاصطناعي في Zoom." },
        { label: "الندوات", dicta: "حتى 500 مشارك، وحتى 1000 عند الطلب.", other: "راجع خيارات الندوات في Zoom." },
        { label: "تسجيل المكالمات الأخرى", dicta: "ينضم روبوت Dicta إلى مكالمات Zoom وGoogle Meet وTeams، أو يسجّل تطبيق سطح المكتب دون روبوت.", other: "ليست مهمته: Zoom يستضيف المكالمة." },
      ],
      start: { label: "سعر البداية", dicta: "باقة مجانية بـ {n} دقيقة شهريًا ودون بطاقة. والباقات المدفوعة بدءًا من {price} شهريًا.", other: "راجع صفحة أسعار Zoom." },
      chooseTitle: "أيهما تختار",
      chooseDicta: {
        title: "اختر Dicta إذا",
        items: [
          "أردت محضرًا ومهامًا وملخصًا بعد كل اجتماع دون كتابتها.",
          "كان فريقك يتحدث الأوزبكية أو الروسية أو الإنجليزية، وغالبًا في اجتماع واحد.",
          "كنت تجتمع حضوريًا أو حول طاولة وتريد تسجيل هذه الاجتماعات أيضًا.",
        ],
      },
      chooseOther: {
        title: "يكفيك Zoom إذا",
        items: [
          "كانت مؤسستك تعمل على Zoom أصلًا ولا تحتاج إلى شيء مكتوب بعد المكالمة.",
          "كنت تعتمد على ميزات موجودة في Zoom وحده وتأكدت أنها تناسبك.",
        ],
      },
      nextTitle: "يمكنك استخدامهما معًا",
      nextBody: "أبقِ مكالماتك في Zoom ودع روبوت Dicta ينضم ليسجّل ويفرّغ ويلخّص، أو سجّل على حاسوبك بتطبيق سطح المكتب دون روبوت في المكالمة. وحيث يشترط القانون موافقة على التسجيل، فالحصول عليها من كل مشارك مسؤوليتك.",
      postLabel: "اقرأ المقال الكامل في المدونة",
      cta: {
        title: "جرّب Dicta في اجتماعك القادم",
        body: "أجرِ اجتماعًا في Dicta أو أرسل الروبوت إلى مكالمة Zoom وشاهد النص والملخص والمهام.",
        label: "ابدأ مجانًا",
      },
      faq: {
        title: "Dicta وZoom: أسئلة",
        items: [
          { q: "هل Dicta بديل لـ Zoom؟", a: "جزئيًا. يستضيف Dicta الاجتماعات عبر الإنترنت في المتصفح والتطبيقات، والتسجيل والملخصات مدمجة فيه. إذا احتجت إلى مكالمات فيديو فقط فـ Zoom مصمم لذلك. وإذا احتجت إلى نتيجة المكالمة فـ Dicta مصمم لذلك." },
          { q: "هل أستخدم Dicta مع Zoom؟", a: "نعم. ينضم روبوت Dicta إلى مكالمة Zoom نيابة عنك، أو يسجّل تطبيق سطح المكتب لنظامي macOS وWindows المكالمة دون روبوت ظاهر. وفي الحالتين تحصل على نص وملخص." },
          { q: "هل يفرّغ Dicta الأوزبكية؟", a: "نعم. يفرّغ Dicta الأوزبكية والروسية والإنجليزية وينسب كلام كل شخص إلى المتحدث الصحيح." },
          { q: "هل يحتاج ضيوفي إلى حساب؟", a: "لا. ينضم الضيوف برابط، دون حساب ضيف ودون تثبيت." },
          { q: "كم تكلفة التجربة؟", a: "الاجتماعات مجانية في كل باقة. وتتضمن الباقة المجانية دقائق شهرية للتسجيل والتفريغ والذكاء الاصطناعي دون بطاقة. الأرقام الحالية في صفحة الأسعار." },
        ],
      },
    },
    "aisha-ai": {
      metaTitle: "Dicta مقابل Aisha AI: مقارنة تفريغ الاجتماعات",
      metaDescription:
        "Dicta وAisha AI جنبًا إلى جنب: لماذا يُستخدم كل منهما، وتفريغ الاجتماعات بالأوزبكية، والمتحدثون، والمهام، وسعر البداية. جرّبهما على تسجيلك.",
      crumb: "Dicta مقابل Aisha AI",
      card: "تقنية الكلام الأوزبكية مقابل تفريغ الاجتماعات.",
      h1: "Dicta مقابل Aisha AI: أيهما يناسب اجتماعاتك",
      sub: "يُعرف Aisha AI بتقنيات الكلام واللغة الأوزبكية. أما Dicta فمبني حول الاجتماعات: نص بحسب المتحدث وملخص ومهام.",
      disclosure: "نحن فريق Dicta، لذلك نصف منتجنا بالتفصيل ونقصر ما نقوله عن Aisha AI على المعلوم للجميع. راجع الموقع الرسمي لـ Aisha AI لمعرفة الباقات والميزات الحالية.",
      tableTitle: "Dicta وAisha AI جنبًا إلى جنب",
      caption: "مقارنة Dicta مع Aisha AI: الغرض، وتفريغ الاجتماعات، والمتحدثون والمهام، وطرق التسجيل، واللغات، والتطبيقات، والحدود",
      cols: { aspect: "ما تحتاجه", dicta: "Dicta", other: "Aisha AI" },
      rows: [
        { label: "الغرض", dicta: "الاجتماعات: تسجيل ونص بحسب المتحدث وملخص بالذكاء الاصطناعي.", other: "تقنيات الكلام واللغة الأوزبكية، من تطوير Voicelab." },
        { label: "تفريغ الاجتماعات", dicta: "المهمة الأساسية. ينتهي كل اجتماع بنص وملخص.", other: "راجع ما هو متاح في الموقع الرسمي لـ Aisha AI." },
        { label: "المتحدثون والمهام", dicta: "يُسمّى المتحدثون في النص، وتُستخرج المهام من الاجتماع.", other: "يختلف بحسب الباقة. راجع الموقع الرسمي أو جرّب عرضًا توضيحيًا." },
        { label: "طرق التسجيل", dicta: "حضوريًا على الهاتف، وطاولة مستديرة، وغرف اجتماعات عبر الإنترنت، وروبوت لـ Zoom وMeet وTeams، ورفع الملفات.", other: "راجع الخيارات الحالية لدى Aisha AI." },
        { label: "اللغات", dicta: "الأوزبكية والروسية والإنجليزية.", other: "مبني للأوزبكية." },
        { label: "التطبيقات", dicta: "الويب وiOS وAndroid وmacOS وWindows.", other: "راجع التطبيقات الحالية لدى Aisha AI." },
        { label: "الأنسب لـ", dicta: "اجتماعات متعددة المشاركين، والمحاضر، والمهام.", other: "في الغالب تحويل الكلام الأوزبكي إلى نص، أو حل صوتي مصمم للغة المحلية." },
        { label: "الحدود", dicta: "ليس دفتر ملاحظات ولا مولّد نصوص. وكأي تفريغ آلي تنخفض الدقة في الغرف الصاخبة وعند تداخل الكلام ومع اللهجات القوية.", other: "جرّبه على تسجيلك الخاص." },
      ],
      start: { label: "سعر البداية", dicta: "باقة مجانية بـ {n} دقيقة شهريًا ودون بطاقة. والباقات المدفوعة بدءًا من {price} شهريًا.", other: "راجع الموقع الرسمي لـ Aisha AI." },
      chooseTitle: "أيهما تختار",
      chooseDicta: {
        title: "اختر Dicta إذا",
        items: [
          "كنت تدير اجتماعات بعدة أشخاص وتحتاج إلى محضر ومهام.",
          "أردت أداة واحدة للتسجيلات الحضورية وعبر الإنترنت والمرفوعة.",
          "أردت الملخصات في Telegram والمهام في أداة المتابعة لديك.",
        ],
      },
      chooseOther: {
        title: "ألقِ نظرة على Aisha AI إذا",
        items: [
          "كانت حاجتك الرئيسية تحويل الكلام الأوزبكي إلى نص أو حلًا صوتيًا محليًا.",
          "أردت مزوّدًا لديه خبرة في تقنيات الكلام واللغة الأوزبكية.",
        ],
      },
      nextTitle: "جرّب الأداتين على التسجيل نفسه",
      nextBody: "مرّر تسجيل اجتماع واحدًا مدته 10 دقائق عبر الأداتين وقارن الدقة بالأوزبكية وفصل المتحدثين وجودة الملخص. التسجيل في Dicta مجاني، فالتجربة لا تكلفك شيئًا.",
      postLabel: "اقرأ المقال الكامل في المدونة",
      cta: {
        title: "ارفع تسجيلًا واحكم بنفسك",
        body: "يعيد Dicta نصًا بحسب المتحدث وملخصًا بالقرارات والمهام. والباقة المجانية لا تحتاج إلى بطاقة.",
        label: "ابدأ مجانًا",
      },
      faq: {
        title: "Dicta وAisha AI: أسئلة",
        items: [
          { q: "هل Dicta بديل لـ Aisha AI؟", a: "لتفريغ الاجتماعات نعم. أما لتحويل الكلام الأوزبكي إلى نص بحتًا أو لحل صوتي فيستحق Aisha AI النظر. الأداتان تؤديان مهمتين مختلفتين، وبعض الفرق تجرّب الاثنتين." },
          { q: "أيهما أفضل للاجتماعات بالأوزبكية؟", a: "جرّب الأداتين على تسجيلك. مرّر الاجتماع نفسه ومدته 10 دقائق عبر كل منهما وقارن الدقة بالأوزبكية وفصل المتحدثين وجودة الملخص." },
          { q: "هل يفرّغ Dicta تسجيلًا لديّ بالفعل؟", a: "نعم. ارفع ملفًا صوتيًا أو مرئيًا ويعيد Dicta نصًا وملخصًا." },
          { q: "هل يميّز Dicta بين المتحدثين؟", a: "نعم. يُنسب كلام كل شخص إلى المتحدث الصحيح، ويفصل التطبيق على الهاتف بين الأصوات في الاجتماع الحضوري." },
          { q: "ما دقة Dicta في الغرف الصاخبة؟", a: "كأي تفريغ آلي تنخفض الدقة في الغرف الصاخبة وعند تداخل الكلام ومع اللهجات القوية. راجع المستندات المهمة قبل الاعتماد عليها." },
        ],
      },
    },
  },
};
