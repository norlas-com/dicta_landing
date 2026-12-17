// /download: what each Dicta app is for, under the store and installer links.
// Facts only, as the product pages state them. Each entry has all four locales.
import type { Locale } from "../locales";
import type { PageKey } from "../../lib/products";

export interface DownloadAppsCopy {
  title: string;
  items: { t: string; d: string; product: PageKey }[];
}

export const DOWNLOAD_APPS: Record<Locale, DownloadAppsCopy> = {
  en: {
    title: "What each app is for",
    items: [
      { t: "In the browser", d: "Nothing to install. Start a meeting or join one by code, upload audio or video files up to 4 GB, and read every transcript and summary.", product: "meetings" },
      { t: "On iPhone and Android", d: "Record an in-person meeting with the phone on the table, send the notetaker bot to a Zoom, Google Meet or Teams call, or run a round table where every phone in the room records.", product: "recorder" },
      { t: "On Mac and Windows", d: "The desktop app notices when a Zoom, Meet or Teams call starts and records it on your computer, so no bot joins the call. macOS 13 or later, Windows 10 or 11 (64-bit).", product: "apps" },
      { t: "On Apple Watch", d: "Record with the watch's own microphone, or start and stop the iPhone recorder from your wrist. The audio goes to your iPhone for the transcript and summary.", product: "apple-watch" },
    ],
  },
  uz: {
    title: "Qaysi ilova nima uchun",
    items: [
      { t: "Brauzerda", d: "Hech narsa oʻrnatish shart emas. Uchrashuv boshlang yoki unga kod orqali qoʻshiling, 4 GB gacha audio yoki video fayl yuklang, barcha transkript va xulosalarni oʻqing.", product: "meetings" },
      { t: "iPhone va Androidda", d: "Telefonni stolga qoʻyib yuzma-yuz uchrashuvni yozib oling, Zoom, Google Meet yoki Teams qoʻngʻirogʻiga botni yuboring yoki xonadagi har bir telefon yozib oladigan davra suhbatini oʻtkazing.", product: "recorder" },
      { t: "Mac va Windowsda", d: "Kompyuter ilovasi Zoom, Meet yoki Teams qoʻngʻirogʻi boshlanganini oʻzi sezadi va uni kompyuterda yozib oladi, qoʻngʻiroqqa bot qoʻshilmaydi. macOS 13 va undan yangi, Windows 10 yoki 11 (64-bit).", product: "apps" },
      { t: "Apple Watchda", d: "Soatning oʻz mikrofoni bilan yozib oling yoki iPhone diktofonini bilagingizdan yoqib-oʻchiring. Transkript va xulosa uchun audio iPhoneʼga yuboriladi.", product: "apple-watch" },
    ],
  },
  ru: {
    title: "Какое приложение для чего",
    items: [
      { t: "В браузере", d: "Ничего не нужно устанавливать. Начните встречу или войдите в неё по коду, загрузите аудио- или видеофайл до 4 ГБ и читайте все расшифровки и итоги.", product: "meetings" },
      { t: "На iPhone и Android", d: "Запишите живую встречу, положив телефон на стол, отправьте бота в звонок Zoom, Google Meet или Teams или проведите круглый стол, где записывает каждый телефон в комнате.", product: "recorder" },
      { t: "На Mac и Windows", d: "Приложение для компьютера само замечает начало звонка в Zoom, Meet или Teams и записывает его на компьютере, без бота в звонке. macOS 13 и новее, Windows 10 или 11 (64-бит).", product: "apps" },
      { t: "На Apple Watch", d: "Записывайте на микрофон самих часов или запускайте и останавливайте диктофон iPhone с запястья. Звук уходит на iPhone для расшифровки и итогов.", product: "apple-watch" },
    ],
  },
  ar: {
    title: "أي تطبيق لأي غرض",
    items: [
      { t: "في المتصفح", d: "لا حاجة إلى تثبيت أي شيء. ابدأ اجتماعًا أو انضم إليه بالرمز، وارفع ملفات صوت أو فيديو حتى 4 غيغابايت، واقرأ كل النصوص والملخصات.", product: "meetings" },
      { t: "على iPhone وAndroid", d: "سجّل اجتماعًا حضوريًا والهاتف على الطاولة، أو أرسل البوت إلى مكالمة Zoom أو Google Meet أو Teams، أو أدر طاولة مستديرة يسجّل فيها كل هاتف في القاعة.", product: "recorder" },
      { t: "على Mac وWindows", d: "يلاحظ تطبيق الكمبيوتر بدء مكالمة Zoom أو Meet أو Teams ويسجّلها على جهازك، فلا ينضم أي بوت إلى المكالمة. macOS 13 أو أحدث، وWindows 10 أو 11 (64 بت).", product: "apps" },
      { t: "على Apple Watch", d: "سجّل بميكروفون الساعة نفسه، أو شغّل مسجّل iPhone وأوقفه من معصمك. يُرسل الصوت إلى iPhone لإعداد النص والملخص.", product: "apple-watch" },
    ],
  },
};
