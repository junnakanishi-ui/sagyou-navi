import { heatGuide } from "./construction-heatstroke";

const slug = "mist-fan-rental";

export const mistGuide = {
  slug,
  path: "/articles/" + slug,
  title: "ミストファンのレンタル｜工事現場・屋外イベントの台数と給水量の決め方",
  shortTitle: "ミストファンのレンタル",
  description: "水道が近くにない工事現場や屋外イベントでミストファンをレンタルするには？ 休憩所と待機列の配置例、1日料金の例、100V電源とタンクの運転時間を解説。給水量の計算、見積もり依頼文の作成、A4下見シートが使えます。",
  thumbnail: "/images/articles/" + slug + "/heat-rest-station.webp",
  date: "2026-12-20",
  destination: heatGuide.destination,
} as const;
