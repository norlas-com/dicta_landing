// Copy for the "At a glance" facts blocks: one per product and AI page, and a
// compact one on the home page. Labels and value phrasing only; the facts
// themselves come from src/lib/products.ts and the billing catalog (see
// src/lib/product-facts.ts). Each entry has all four locales.
import type { Locale } from "../locales";
import type { PageKey } from "../../lib/products";

export interface FactsCopy {
  title: string;
  platforms: string;
  languages: string;
  plans: string;
  limits: string;
  worksWith: string;
  /** "Web" in this language; the other platform names stay as written. */
  web: string;
  languageList: string;
  /** Appended to the plan list when only paid plans include the product. */
  paidOnly: string;
  /** Plan list fallback when the catalog could not be fetched at build. */
  allPlansNoCatalog: string;
  paidPlansNoCatalog: string;
  /** Joins list items ("Web, iOS, Android"). */
  sep: string;
  /** Per-product limits, only where a real limit exists. */
  limitText: Partial<Record<PageKey, string>>;
  home: {
    title: string;
    languages: string;
    platforms: string;
    products: string;
    productsDetail: (n: number) => string;
    plans: string;
  };
}

export const FACTS: Record<Locale, FactsCopy> = {
  en: {
    title: "At a glance",
    platforms: "Platforms",
    languages: "Languages",
    plans: "Plans",
    limits: "Limits",
    worksWith: "Works with",
    web: "Web",
    languageList: "Uzbek, Russian, English, Arabic",
    paidOnly: " (paid plans only)",
    allPlansNoCatalog: "Every plan, including Free",
    paidPlansNoCatalog: "Paid plans",
    sep: ", ",
    limitText: {
      meetings: "Up to 30 participants in a meeting",
      webinars: "50 to 500 seats, up to 1,000 on request; 60 to 240 minutes long",
      "live-translation": "Minutes count 4 times faster with subtitles, 8 times with voice",
      transcribe: "Any audio or video file up to 4 GB",
    },
    home: {
      title: "Dicta at a glance",
      languages: "Languages",
      platforms: "Platforms",
      products: "Products",
      productsDetail: (n) => `${n} products, plus Dicta AI`,
      plans: "Plans",
    },
  },
  uz: {
    title: "Qisqacha",
    platforms: "Platformalar",
    languages: "Tillar",
    plans: "Tariflar",
    limits: "Cheklovlar",
    worksWith: "Qaysi xizmatlar bilan ishlaydi",
    web: "Veb",
    languageList: "Oʻzbek, rus, ingliz, arab",
    paidOnly: " (faqat pullik tariflarda)",
    allPlansNoCatalog: "Barcha tariflarda, Free ham",
    paidPlansNoCatalog: "Pullik tariflar",
    sep: ", ",
    limitText: {
      meetings: "Bitta uchrashuvda 30 tagacha ishtirokchi",
      webinars: "50 dan 500 gacha oʻrin, soʻrov boʻyicha 1000 tagacha; davomiyligi 60 dan 240 daqiqagacha",
      "live-translation": "Daqiqalar subtitrda 4 baravar, ovozda 8 baravar tez sarflanadi",
      transcribe: "4 GB gacha boʻlgan istalgan audio yoki video fayl",
    },
    home: {
      title: "Dicta qisqacha",
      languages: "Tillar",
      platforms: "Platformalar",
      products: "Mahsulotlar",
      productsDetail: (n) => `${n} ta mahsulot va Dicta AI`,
      plans: "Tariflar",
    },
  },
  ru: {
    title: "Коротко",
    platforms: "Платформы",
    languages: "Языки",
    plans: "Тарифы",
    limits: "Ограничения",
    worksWith: "Работает с",
    web: "Веб",
    languageList: "узбекский, русский, английский, арабский",
    paidOnly: " (только платные тарифы)",
    allPlansNoCatalog: "Все тарифы, включая Free",
    paidPlansNoCatalog: "Платные тарифы",
    sep: ", ",
    limitText: {
      meetings: "До 30 участников во встрече",
      webinars: "От 50 до 500 мест, до 1000 по запросу; длительность от 60 до 240 минут",
      "live-translation": "Минуты расходуются в 4 раза быстрее с субтитрами и в 8 раз с голосом",
      transcribe: "Любой аудио- или видеофайл до 4 ГБ",
    },
    home: {
      title: "Dicta в цифрах",
      languages: "Языки",
      platforms: "Платформы",
      products: "Продукты",
      productsDetail: (n) => `${n} продуктов и Dicta AI`,
      plans: "Тарифы",
    },
  },
  ar: {
    title: "لمحة سريعة",
    platforms: "المنصات",
    languages: "اللغات",
    plans: "الخطط",
    limits: "الحدود",
    worksWith: "يعمل مع",
    web: "الويب",
    languageList: "الأوزبكية، الروسية، الإنجليزية، العربية",
    paidOnly: " (الخطط المدفوعة فقط)",
    allPlansNoCatalog: "كل الخطط، ومنها Free",
    paidPlansNoCatalog: "الخطط المدفوعة",
    sep: "، ",
    limitText: {
      meetings: "حتى 30 مشاركًا في الاجتماع الواحد",
      webinars: "من 50 إلى 500 مقعد، وحتى 1000 عند الطلب؛ ومدة من 60 إلى 240 دقيقة",
      "live-translation": "تُستهلك الدقائق أسرع بأربع مرات مع الترجمة المكتوبة وبثماني مرات مع الصوت",
      transcribe: "أي ملف صوت أو فيديو حتى 4 غيغابايت",
    },
    home: {
      title: "Dicta في أرقام",
      languages: "اللغات",
      platforms: "المنصات",
      products: "المنتجات",
      productsDetail: (n) => `${n} منتجات، إضافة إلى Dicta AI`,
      plans: "الخطط",
    },
  },
};
