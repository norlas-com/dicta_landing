// Strings the product page template owns (section titles that are not part of a
// page's own copy). Page names, group names and CTA labels come from nav.ts and
// doc.ts, so they cannot drift from the menu.
import type { Locale } from "../../locales";

export interface ProductUi {
  faqTitle: string;
  relatedTitle: string;
}

export const productUi: Record<Locale, ProductUi> = {
  uz: { faqTitle: "Savollar", relatedTitle: "Tegishli mahsulotlar" },
  ru: { faqTitle: "Вопросы", relatedTitle: "Связанные продукты" },
  en: { faqTitle: "Questions", relatedTitle: "Related products" },
  ar: { faqTitle: "أسئلة", relatedTitle: "منتجات ذات صلة" },
};
