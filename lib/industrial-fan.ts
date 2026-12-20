import { heatGuide } from "./construction-heatstroke";

const slug = "industrial-fan-rental";

export const fanGuide = {
  slug,
  path: "/articles/" + slug,
  title: "工事現場の工場扇レンタル｜大型扇風機は屋外で使える？料金・台数・100V電源",
  shortTitle: "工場扇・大型扇風機のレンタル",
  description: "工事現場の休憩所、工場・倉庫の作業台、屋外イベントで工場扇を借りる前に。1日・1か月のレンタル料金例、45cmと75cmの大型扇風機の違い、雨天時の使用条件を解説。台数と消費電力を集計して見積もり依頼文を作れます。",
  thumbnail: "/images/articles/industrial-fan-rest-area-placement.jpg",
  date: "2026-12-20",
  destination: heatGuide.destination,
} as const;
