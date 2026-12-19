// Copy for the landing chat widget (src/lib/chat/widget.ts). The widget ships
// all four languages in its lazy chunk and picks one from <html lang>, so the
// pages themselves carry no chat text.
import type { Locale } from "../locales";

export interface ChatCopy {
  open: string;
  title: string;
  online: string;
  person: string;
  close: string;
  placeholder: string;
  send: string;
  greeting: string;
  ai: string;
  chipsLabel: string;
  /** [label, message sent] — the last chip is "Talk to a person" (handover). */
  chips: [string, string][];
  tgPrompt: string;
  tgLink: string;
  contactAsk: string;
  contactPlaceholder: string;
  contactSave: string;
  contactSkip: string;
  contactThanks: string;
  contactInvalid: string;
  handover: string;
  error: string;
  unread: string;
  typing: string;
}

export const chatCopy: Record<Locale, ChatCopy> = {
  uz: {
    open: "Dicta jamoasi bilan chat",
    title: "Dicta jamoasi",
    online: "Onlayn",
    person: "Odam bilan gaplashish",
    close: "Yopish",
    placeholder: "Savolingizni yozing…",
    send: "Yuborish",
    greeting: "Salom! 👋 Uchrashuvlar, Notetaker yoki narxlar haqida Dicta jamoasidan istalgan narsani soʻrang.",
    ai: "Dicta AI",
    chipsLabel: "Tezkor savollar",
    chips: [
      ["Narxlar", "Narxlar va tariflar qanday?"],
      ["Demo band qilish", "Demo koʻrsatuv band qilmoqchiman."],
      ["Notetaker qanday ishlaydi", "Notetaker qanday ishlaydi?"],
      ["Muammo bor", "Menda muammo bor."],
      ["Odam bilan gaplashish", ""],
    ],
    tgPrompt: "Telegram qulayroqmi?",
    tgLink: "Bizga yozing",
    contactAsk: "Sahifadan chiqib ketsangiz, javobni qayerga yuboraylik?",
    contactPlaceholder: "Telefon yoki email",
    contactSave: "Saqlash",
    contactSkip: "Oʻtkazib yuborish",
    contactThanks: "Rahmat! Javob shu yerga ham, siz qoldirgan manzilga ham keladi.",
    contactInvalid: "Telefon raqam yoki email kiriting.",
    handover: "Jamoamizdan kimdir tez orada shu yerda javob beradi.",
    error: "Yuborilmadi. Qayta urinib koʻring.",
    unread: "yangi xabar",
    typing: "Yozmoqda…",
  },
  ru: {
    open: "Чат с командой Dicta",
    title: "Команда Dicta",
    online: "Онлайн",
    person: "Связаться с человеком",
    close: "Закрыть",
    placeholder: "Напишите вопрос…",
    send: "Отправить",
    greeting: "Здравствуйте! 👋 Спросите команду Dicta о встречах, Notetaker или ценах.",
    ai: "Dicta AI",
    chipsLabel: "Быстрые вопросы",
    chips: [
      ["Цены", "Какие у вас цены и тарифы?"],
      ["Записаться на демо", "Хочу записаться на демо."],
      ["Как работает Notetaker", "Как работает Notetaker?"],
      ["У меня проблема", "У меня проблема."],
      ["Связаться с человеком", ""],
    ],
    tgPrompt: "Удобнее в Telegram?",
    tgLink: "Напишите нам",
    contactAsk: "Куда ответить, если вы уйдёте со страницы?",
    contactPlaceholder: "Телефон или email",
    contactSave: "Сохранить",
    contactSkip: "Пропустить",
    contactThanks: "Спасибо! Ответ придёт сюда и на указанный контакт.",
    contactInvalid: "Введите телефон или email.",
    handover: "Сотрудник команды скоро ответит здесь.",
    error: "Не отправилось. Попробуйте ещё раз.",
    unread: "новое сообщение",
    typing: "Печатает…",
  },
  en: {
    open: "Chat with the Dicta team",
    title: "Dicta team",
    online: "Online",
    person: "Talk to a person",
    close: "Close",
    placeholder: "Type your question…",
    send: "Send",
    greeting: "Hi! 👋 Ask the Dicta team anything about meetings, Notetaker or pricing.",
    ai: "Dicta AI",
    chipsLabel: "Quick questions",
    chips: [
      ["Pricing", "How much does Dicta cost?"],
      ["Book a demo", "I'd like to book a demo."],
      ["How Notetaker works", "How does Notetaker work?"],
      ["I have a problem", "I have a problem."],
      ["Talk to a person", ""],
    ],
    tgPrompt: "Prefer Telegram?",
    tgLink: "Write to us",
    contactAsk: "Where should we reply if you leave?",
    contactPlaceholder: "Phone or email",
    contactSave: "Save",
    contactSkip: "Skip",
    contactThanks: "Thanks! We'll reply here and to that contact.",
    contactInvalid: "Enter a phone number or an email.",
    handover: "Someone from the team will reply here shortly.",
    error: "Couldn't send. Please try again.",
    unread: "new message",
    typing: "Typing…",
  },
  ar: {
    open: "الدردشة مع فريق Dicta",
    title: "فريق Dicta",
    online: "متصل",
    person: "التحدث إلى شخص",
    close: "إغلاق",
    placeholder: "اكتب سؤالك…",
    send: "إرسال",
    greeting: "مرحبًا! 👋 اسأل فريق Dicta عن الاجتماعات أو Notetaker أو الأسعار.",
    ai: "Dicta AI",
    chipsLabel: "أسئلة سريعة",
    chips: [
      ["الأسعار", "كم تكلفة Dicta؟"],
      ["حجز عرض توضيحي", "أريد حجز عرض توضيحي."],
      ["كيف يعمل Notetaker", "كيف يعمل Notetaker؟"],
      ["لديّ مشكلة", "لديّ مشكلة."],
      ["التحدث إلى شخص", ""],
    ],
    tgPrompt: "تفضّل Telegram؟",
    tgLink: "راسلنا",
    contactAsk: "أين نرد عليك إذا غادرت الصفحة؟",
    contactPlaceholder: "الهاتف أو البريد الإلكتروني",
    contactSave: "حفظ",
    contactSkip: "تخطي",
    contactThanks: "شكرًا! سنرد هنا وعلى وسيلة التواصل التي تركتها.",
    contactInvalid: "أدخل رقم هاتف أو بريدًا إلكترونيًا.",
    handover: "سيرد عليك أحد أعضاء الفريق هنا قريبًا.",
    error: "تعذّر الإرسال. حاول مرة أخرى.",
    unread: "رسالة جديدة",
    typing: "يكتب…",
  },
};
