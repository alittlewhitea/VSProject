import type { Locale } from "../../i18n/routing";

export type TemplateAspectFilter = "all" | "portrait" | "landscape" | "square";

export function studioTemplateCategoryLabel(translate: (key: string) => string, category: string) {
  if (category === "shorts") return "Shorts";
  if (category === "pet-sing-dance") return "Pet Sing & Dance";
  return translate(category === "all" ? "studio.gallery.category.all" : `studio.templates.category.${category}`);
}

type FilterUiCopy = {
  ratioAria: string;
  ratioAll: string;
  ratioPortrait: string;
  ratioLandscape: string;
  ratioSquare: string;
  reset: string;
};

const FILTER_UI_COPY: Record<Locale, FilterUiCopy> = {
  en: { ratioAria: "Aspect ratio", ratioAll: "All ratios", ratioPortrait: "9:16 Vertical", ratioLandscape: "16:9 Wide", ratioSquare: "1:1 Square", reset: "Reset" },
  "zh-CN": { ratioAria: "画幅比例", ratioAll: "全部比例", ratioPortrait: "竖屏 9:16", ratioLandscape: "横屏 16:9", ratioSquare: "方形 1:1", reset: "重置" },
  "zh-TW": { ratioAria: "畫幅比例", ratioAll: "全部比例", ratioPortrait: "直式 9:16", ratioLandscape: "橫式 16:9", ratioSquare: "方形 1:1", reset: "重設" },
  "pt-BR": { ratioAria: "Proporção", ratioAll: "Todas", ratioPortrait: "9:16 Vertical", ratioLandscape: "16:9 Horizontal", ratioSquare: "1:1 Quadrado", reset: "Limpar" },
  ru: { ratioAria: "Формат", ratioAll: "Все форматы", ratioPortrait: "9:16 Вертикальный", ratioLandscape: "16:9 Широкий", ratioSquare: "1:1 Квадрат", reset: "Сбросить" },
  vi: { ratioAria: "Tỷ lệ khung hình", ratioAll: "Mọi tỷ lệ", ratioPortrait: "9:16 Dọc", ratioLandscape: "16:9 Ngang", ratioSquare: "1:1 Vuông", reset: "Đặt lại" },
  de: { ratioAria: "Seitenverhältnis", ratioAll: "Alle Formate", ratioPortrait: "9:16 Hochformat", ratioLandscape: "16:9 Querformat", ratioSquare: "1:1 Quadrat", reset: "Zurücksetzen" },
  fr: { ratioAria: "Format", ratioAll: "Tous formats", ratioPortrait: "9:16 Vertical", ratioLandscape: "16:9 Paysage", ratioSquare: "1:1 Carré", reset: "Réinitialiser" },
  ja: { ratioAria: "比率", ratioAll: "すべての比率", ratioPortrait: "縦長 9:16", ratioLandscape: "横長 16:9", ratioSquare: "正方形 1:1", reset: "リセット" },
  th: { ratioAria: "อัตราส่วน", ratioAll: "ทุกอัตราส่วน", ratioPortrait: "แนวตั้ง 9:16", ratioLandscape: "แนวนอน 16:9", ratioSquare: "จัตุรัส 1:1", reset: "รีเซ็ต" },
  nl: { ratioAria: "Beeldverhouding", ratioAll: "Alle formaten", ratioPortrait: "9:16 Staand", ratioLandscape: "16:9 Liggend", ratioSquare: "1:1 Vierkant", reset: "Resetten" },
  he: { ratioAria: "יחס גובה-רוחב", ratioAll: "כל היחסים", ratioPortrait: "9:16 אנכי", ratioLandscape: "16:9 רחב", ratioSquare: "1:1 מרובע", reset: "איפוס" },
  ko: { ratioAria: "화면 비율", ratioAll: "전체 비율", ratioPortrait: "세로 9:16", ratioLandscape: "가로 16:9", ratioSquare: "정사각형 1:1", reset: "초기화" },
  es: { ratioAria: "Proporción", ratioAll: "Todos", ratioPortrait: "9:16 Vertical", ratioLandscape: "16:9 Horizontal", ratioSquare: "1:1 Cuadrado", reset: "Restablecer" },
  it: { ratioAria: "Proporzioni", ratioAll: "Tutti i formati", ratioPortrait: "9:16 Verticale", ratioLandscape: "16:9 Orizzontale", ratioSquare: "1:1 Quadrato", reset: "Ripristina" },
  ar: { ratioAria: "نسبة العرض", ratioAll: "كل النسب", ratioPortrait: "عمودي 9:16", ratioLandscape: "أفقي 16:9", ratioSquare: "مربع 1:1", reset: "إعادة ضبط" }
};

export function studioTemplateFilterUiCopy(locale: Locale): FilterUiCopy {
  return FILTER_UI_COPY[locale] || FILTER_UI_COPY.en;
}
