// Shared strings for the plain document pages (pricing, help, compare,
// what's new, developers, download, legal, 404): breadcrumb root and the few
// call-to-action labels they all use. Page names come from NAV (nav.ts).
import type { Locale } from "../locales";

export interface DocCopy {
  home: string;
  crumbsLabel: string;
  startFree: string;
  seePricing: string;
  contactUs: string;
  updated: string;
}

export const docCopy: Record<Locale, DocCopy> = {
  uz: {
    home: "Bosh sahifa",
    crumbsLabel: "Sahifa yoʻli",
    startFree: "Bepul boshlash",
    seePricing: "Narxlarni koʻrish",
    contactUs: "Biz bilan bogʻlanish",
    updated: "Yangilangan",
  },
  ru: {
    home: "Главная",
    crumbsLabel: "Навигационная цепочка",
    startFree: "Начать бесплатно",
    seePricing: "Смотреть цены",
    contactUs: "Связаться с нами",
    updated: "Обновлено",
  },
  en: {
    home: "Home",
    crumbsLabel: "Breadcrumb",
    startFree: "Start free",
    seePricing: "See pricing",
    contactUs: "Contact us",
    updated: "Updated",
  },
  ar: {
    home: "الرئيسية",
    crumbsLabel: "مسار التنقل",
    startFree: "ابدأ مجانًا",
    seePricing: "عرض الأسعار",
    contactUs: "تواصل معنا",
    updated: "آخر تحديث",
  },
};
