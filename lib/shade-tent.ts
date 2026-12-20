import { heatGuide } from "./construction-heatstroke";

const slug = "worksite-shade-tent-rental";

export const tentGuide = {
  slug,
  path: "/articles/" + slug,
  title: "工事現場の休憩所テントをレンタル｜3m角は何人分？日よけの配置と料金例",
  shortTitle: "休憩所の日よけテントレンタル",
  description: "工事現場の休憩所や屋外イベントの熱中症対策に、日よけテントをレンタルするときの準備を解説。3m角に机と椅子を置く図、舗装面の固定、1か月と短期の見積もりの違いを紹介。必要な張数の試算とA4下見シートも使えます。",
  thumbnail: "/images/articles/worksite-shade-tent-heat-protection.jpg",
  date: "2026-12-20",
  destination: heatGuide.destination,
} as const;
