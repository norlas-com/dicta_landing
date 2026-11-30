import type { Locale } from "../locales";

/** Home page <title> and meta description, written around the three SEO
 *  pillars: offline meetings, online meetings, the meeting bot. */
export const HOME_META: Record<Locale, { title: string; description: string }> = {
  uz: {
    title: "Dicta: uchrashuvni yozib olish va transkripsiya, AI xulosa",
    description:
      "Dicta uchrashuvni yozib oladi, ovozni o'zbekcha matnga aylantiradi (transkripsiya) va AI xulosa tuzadi. Oflayn majlis, onlayn uchrashuv, Zoom va Meet boti.",
  },
  ru: {
    title: "Dicta: запись встреч и ИИ-протокол, бот для Zoom и Meet",
    description:
      "Dicta записывает встречи, расшифровывает речь и составляет протокол с задачами. Офлайн-совещания, онлайн-встречи и бот для Zoom, Meet и Teams.",
  },
  en: {
    title: "Dicta: AI meeting notes and transcription, Zoom and Meet bot",
    description:
      "Dicta records and transcribes meetings in Uzbek, Russian and English, then writes AI meeting notes and tasks. In person, online, or a bot for Zoom and Meet.",
  },
  ar: {
    title: "Dicta: تسجيل الاجتماعات وتفريغها نصًّا وملاحظات ذكية",
    description:
      "تسجّل Dicta اجتماعاتك وتفرّغها نصًّا وتكتب الملخص والمهام. اجتماعات حضورية وعبر الإنترنت وبوت لـ Zoom وMeet وTeams.",
  },
};
