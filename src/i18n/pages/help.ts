// Copy for /help. The question and answer wording for most entries lives in the
// shared FAQ dictionary (ui.ts, via src/lib/faq.ts); this file holds the page
// framing, the group titles and the entries only this page carries.
import type { Locale } from "../locales";

export interface HelpGroupCopy {
  title: string;
  intro: string;
}
export interface HelpPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  groups: Record<"account" | "billing" | "recording" | "privacy", HelpGroupCopy>;
  /** Entries written for this page. */
  extra: Record<"outside" | "refund" | "contract" | "delete", { q: string; a: string; aNoOffer?: string }>;
  deleteMore: string;
  cta: { title: string; body: string; label: string; secondary: string };
}

export const helpPage: Record<Locale, HelpPageCopy> = {
  en: {
    metaTitle: "Dicta help: account, billing, recording and privacy",
    metaDescription:
      "Answers about your Dicta account, plans and billing, recording and AI summaries, and how your data is handled. Find the answer or write to our team.",
    h1: "Help and frequently asked questions",
    sub: "Short answers about your account, plans and billing, recording and AI, and your data. Can't find yours? Write to us.",
    groups: {
      account: { title: "Account and apps", intro: "Getting started, the apps and how to reach us." },
      billing: { title: "Plans and billing", intro: "Free minutes, plans, paying and refunds." },
      recording: { title: "Recording and AI", intro: "How meetings are recorded, transcribed and summarized." },
      privacy: { title: "Privacy and your data", intro: "What we keep, who can see it and how to delete it." },
    },
    extra: {
      outside: {
        q: "How do I pay from outside Uzbekistan?",
        a: "Outside Uzbekistan, subscribe in the Dicta iOS or Android app: payment goes through the App Store or Google Play in-app purchase, in US dollars. Stripe is not available.",
      },
      refund: {
        q: "Can I get a refund?",
        a: "A refund is made only for a duplicate or erroneous charge, or where a plan was paid for but never activated. The free plan lets you try the service in full before you pay. The full procedure is in the public offer.",
        aNoOffer: "A refund is made only for a duplicate or erroneous charge, or where a plan was paid for but never activated. The free plan lets you try the service in full before you pay. To request one, write to info@dicta.uz.",
      },
      contract: {
        q: "My company needs a contract. What do I do?",
        a: "Write to legal@dicta.uz and request a separate contract, or use the contact form on our home page.",
      },
      delete: {
        q: "How do I delete my account?",
        a: "Open Settings, then Account, then Data and privacy, and choose Delete account. On the web it is under Settings, then Data and privacy. Your account is locked at once and erased after 30 days, and signing in again during that time restores it. If you own a workspace that still has other members, hand over ownership or remove them first, because deletion is blocked until then.",
      },
    },
    deleteMore: "Read how deletion works",
    cta: {
      title: "Still have a question?",
      body: "Write to info@dicta.uz and our team will answer. For plans and contracts, talk to sales.",
      label: "Write to us",
      secondary: "Contact sales",
    },
  },
  uz: {
    metaTitle: "Dicta yordam: akkaunt, toʻlov, yozuv va maxfiylik",
    metaDescription:
      "Dicta akkaunti, rejalar va toʻlov, yozuv va AI xulosalari hamda maʼlumotlaringiz qanday saqlanishi haqida javoblar. Javobni toping yoki jamoamizga yozing.",
    h1: "Yordam va koʻp beriladigan savollar",
    sub: "Akkaunt, rejalar va toʻlov, yozuv va AI hamda maʼlumotlaringiz haqida qisqa javoblar. Savolingiz topilmadimi? Bizga yozing.",
    groups: {
      account: { title: "Akkaunt va ilovalar", intro: "Boshlash, ilovalar va biz bilan bogʻlanish." },
      billing: { title: "Rejalar va toʻlov", intro: "Bepul daqiqalar, rejalar, toʻlov va pulni qaytarish." },
      recording: { title: "Yozuv va AI", intro: "Uchrashuvlar qanday yoziladi, matnga aylantiriladi va xulosa qilinadi." },
      privacy: { title: "Maxfiylik va maʼlumotlaringiz", intro: "Nimani saqlaymiz, kim koʻra oladi va qanday oʻchirish mumkin." },
    },
    extra: {
      outside: {
        q: "Oʻzbekistondan tashqarida qanday toʻlayman?",
        a: "Oʻzbekistondan tashqarida Dicta iOS yoki Android ilovasida obuna boʻling: toʻlov App Store yoki Google Play ilova ichidagi xarid orqali AQSh dollarida amalga oshadi. Stripe mavjud emas.",
      },
      refund: {
        q: "Pulni qaytarib olish mumkinmi?",
        a: "Pul faqat takroriy yoki xato yechilgan toʻlov uchun, yoki reja toʻlangan-u, faollashmagan boʻlsa qaytariladi. Bepul reja toʻlovdan oldin xizmatni toʻliq sinab koʻrish imkonini beradi. Tartib ommaviy oferta matnida bayon etilgan.",
        aNoOffer: "Pul faqat takroriy yoki xato yechilgan toʻlov uchun, yoki reja toʻlangan-u, faollashmagan boʻlsa qaytariladi. Bepul reja toʻlovdan oldin xizmatni toʻliq sinab koʻrish imkonini beradi. Qaytarishni soʻrash uchun info@dicta.uz manziliga yozing.",
      },
      contract: {
        q: "Kompaniyamizga shartnoma kerak. Nima qilish kerak?",
        a: "legal@dicta.uz manziliga yozib, alohida shartnoma soʻrang yoki bosh sahifadagi aloqa formasidan foydalaning.",
      },
      delete: {
        q: "Akkauntimni qanday oʻchiraman?",
        a: "Sozlamalar, keyin Akkaunt, keyin Maʼlumotlar va maxfiylik boʻlimini ochib, Akkauntni oʻchirish tugmasini bosing. Veb-versiyada u Sozlamalar, keyin Maʼlumotlar va maxfiylik ichida. Akkaunt darhol bloklanadi va 30 kundan keyin oʻchiriladi, shu muddatda qayta kirsangiz u tiklanadi. Agar boshqa aʼzolari bor ish maydoniga egalik qilsangiz, avval egalikni topshiring yoki ularni olib tashlang, aks holda oʻchirish bloklanadi.",
      },
    },
    deleteMore: "Oʻchirish qanday ishlashini oʻqing",
    cta: {
      title: "Savolingiz hali bormi?",
      body: "info@dicta.uz manziliga yozing, jamoamiz javob beradi. Rejalar va shartnomalar boʻyicha savdo boʻlimiga murojaat qiling.",
      label: "Bizga yozish",
      secondary: "Savdo boʻlimiga yozish",
    },
  },
  ru: {
    metaTitle: "Помощь Dicta: аккаунт, оплата, запись и приватность",
    metaDescription:
      "Ответы об аккаунте Dicta, тарифах и оплате, записи и ИИ-итогах, а также об обработке ваших данных. Найдите ответ или напишите нашей команде.",
    h1: "Помощь и частые вопросы",
    sub: "Короткие ответы про аккаунт, тарифы и оплату, запись и ИИ, а также ваши данные. Не нашли свой вопрос? Напишите нам.",
    groups: {
      account: { title: "Аккаунт и приложения", intro: "Начало работы, приложения и как с нами связаться." },
      billing: { title: "Тарифы и оплата", intro: "Бесплатные минуты, тарифы, оплата и возвраты." },
      recording: { title: "Запись и ИИ", intro: "Как встречи записываются, расшифровываются и обобщаются." },
      privacy: { title: "Приватность и ваши данные", intro: "Что мы храним, кто это видит и как всё удалить." },
    },
    extra: {
      outside: {
        q: "Как оплатить из-за пределов Узбекистана?",
        a: "За пределами Узбекистана оформите подписку в приложении Dicta для iOS или Android: оплата проходит через встроенные покупки App Store или Google Play в долларах США. Stripe недоступен.",
      },
      refund: {
        q: "Можно ли вернуть деньги?",
        a: "Возврат делается только за повторное или ошибочное списание либо если тариф оплачен, но не активирован. Бесплатный тариф позволяет полностью попробовать сервис до оплаты. Порядок возврата описан в публичной оферте.",
        aNoOffer: "Возврат делается только за повторное или ошибочное списание либо если тариф оплачен, но не активирован. Бесплатный тариф позволяет полностью попробовать сервис до оплаты. Чтобы запросить возврат, напишите на info@dicta.uz.",
      },
      contract: {
        q: "Нашей компании нужен договор. Что делать?",
        a: "Напишите на legal@dicta.uz и запросите отдельный договор или воспользуйтесь формой связи на главной странице.",
      },
      delete: {
        q: "Как удалить аккаунт?",
        a: "Откройте Настройки, затем Аккаунт, затем Данные и конфиденциальность и выберите Удалить аккаунт. В веб-версии это Настройки, затем Данные и конфиденциальность. Аккаунт блокируется сразу и стирается через 30 дней, а если снова войти в этот срок, он восстановится. Если вы владеете рабочим пространством, где остались другие участники, сначала передайте владение или удалите их: пока этого не сделано, удаление заблокировано.",
      },
    },
    deleteMore: "Как работает удаление",
    cta: {
      title: "Остались вопросы?",
      body: "Напишите на info@dicta.uz, и наша команда ответит. По тарифам и договорам обращайтесь в отдел продаж.",
      label: "Написать нам",
      secondary: "Связаться с отделом продаж",
    },
  },
  ar: {
    metaTitle: "مساعدة Dicta: الحساب والدفع والتسجيل والخصوصية",
    metaDescription:
      "إجابات عن حسابك في Dicta والباقات والدفع والتسجيل وملخصات الذكاء الاصطناعي وكيفية التعامل مع بياناتك. اعثر على إجابتك أو راسل فريقنا.",
    h1: "المساعدة والأسئلة الشائعة",
    sub: "إجابات قصيرة عن حسابك والباقات والدفع والتسجيل والذكاء الاصطناعي وبياناتك. لم تجد سؤالك؟ راسلنا.",
    groups: {
      account: { title: "الحساب والتطبيقات", intro: "البدء والتطبيقات وكيفية التواصل معنا." },
      billing: { title: "الباقات والدفع", intro: "الدقائق المجانية والباقات والدفع والاسترداد." },
      recording: { title: "التسجيل والذكاء الاصطناعي", intro: "كيف تُسجَّل الاجتماعات وتُفرَّغ وتُلخَّص." },
      privacy: { title: "الخصوصية وبياناتك", intro: "ما نحتفظ به ومن يستطيع رؤيته وكيف تحذفه." },
    },
    extra: {
      outside: {
        q: "كيف أدفع من خارج أوزبكستان؟",
        a: "خارج أوزبكستان، اشترك من تطبيق Dicta على iOS أو Android: يتم الدفع عبر الشراء داخل التطبيق من App Store أو Google Play بالدولار الأمريكي. خدمة Stripe غير متاحة.",
      },
      refund: {
        q: "هل يمكنني استرداد المبلغ؟",
        a: "يُردّ المبلغ فقط عن الخصم المكرر أو الخاطئ، أو إذا دُفعت قيمة باقة ولم تُفعَّل. وتتيح لك الباقة المجانية تجربة الخدمة كاملة قبل الدفع. وتفاصيل الإجراء في العرض العام.",
        aNoOffer: "يُردّ المبلغ فقط عن الخصم المكرر أو الخاطئ، أو إذا دُفعت قيمة باقة ولم تُفعَّل. وتتيح لك الباقة المجانية تجربة الخدمة كاملة قبل الدفع. لطلب الاسترداد، راسلنا على info@dicta.uz.",
      },
      contract: {
        q: "شركتنا تحتاج إلى عقد. ماذا أفعل؟",
        a: "اكتب إلى legal@dicta.uz واطلب عقدًا مستقلًا، أو استخدم نموذج التواصل في الصفحة الرئيسية.",
      },
      delete: {
        q: "كيف أحذف حسابي؟",
        a: "افتح الإعدادات ثم الحساب ثم البيانات والخصوصية واختر حذف الحساب. وفي الويب تجده تحت الإعدادات ثم البيانات والخصوصية. يُقفل حسابك فورًا ويُمحى بعد 30 يومًا، وإذا سجلت الدخول مجددًا خلال هذه المدة فسيُستعاد. وإذا كنت تملك مساحة عمل لا يزال فيها أعضاء آخرون فانقل الملكية أو أزِلهم أولًا، لأن الحذف يبقى محظورًا حتى ذلك الحين.",
      },
    },
    deleteMore: "اقرأ كيف يعمل الحذف",
    cta: {
      title: "هل لديك سؤال آخر؟",
      body: "راسل info@dicta.uz وسيجيبك فريقنا. وبخصوص الباقات والعقود تواصل مع المبيعات.",
      label: "راسلنا",
      secondary: "تواصل مع المبيعات",
    },
  },
};
