import { heatGuide } from "./construction-heatstroke";

const slug = "wbgt-meter-rental";

export const wbgtGuide = {
  slug,
  path: "/articles/" + slug,
  title: "工事現場のWBGT測定器レンタル｜暑さ指数計の選び方・1か月の料金例と記録表",
  shortTitle: "WBGT測定器のレンタル",
  description: "工事現場で暑さ指数計（WBGT測定器）をレンタルする前に、1か月の料金例、黒球式と大型表示器の違い、測定場所・台数、CSV保存、校正証明書を確認。ExcelとPDFの測定記録表、現場別の見積もり依頼文を用意しました。",
  thumbnail: "/images/articles/outdoor-wbgt-measurement-worksite.jpg",
  date: "2026-12-20",
  destination: heatGuide.destination,
} as const;
