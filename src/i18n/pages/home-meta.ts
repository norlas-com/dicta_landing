import type { Locale } from "../locales";

/** Home page <title> and meta description, written around the three SEO
 *  pillars: offline meetings, online meetings, the meeting bot. */
export const HOME_META: Record<Locale, { title: string; description: string }> = {
  uz: {
    title: "Dicta: oflayn va onlayn uchrashuvlar, Zoom va Meet uchun bot",
    description:
      "Dicta uchrashuvni yozib oladi, ovozni o'zbekcha matnga aylantiradi (transkripsiya) va AI xulosa tuzadi. Oflayn majlis, onlayn uchrashuv, Zoom va Meet boti.",
  },
  ru: {
    title: "Dicta: протокол офлайн и онлайн встреч, бот для Zoom и Meet",
    description:
      "Dicta записывает встречи, расшифровывает речь и составляет протокол с задачами. Офлайн-совещания, онлайн-встречи и бот для Zoom, Meet и Teams.",
  },
  en: {
    title: "Dicta: offline and online meeting notes, Zoom and Meet bot",
    description:
      "Dicta records and transcribes meetings in Uzbek, Russian and English, then writes AI notes and tasks. In person, online, or a bot for Zoom and Meet.",
  },
  ar: {
    title: "Dicta: ملاحظات اجتماعات حضورية وأونلاين، وبوت Zoom وMeet",
    description:
      "تسجّل Dicta اجتماعاتك وتفرّغها نصًّا وتكتب الملخص والمهام. اجتماعات حضورية وعبر الإنترنت وبوت لـ Zoom وMeet وTeams.",
  },
};
