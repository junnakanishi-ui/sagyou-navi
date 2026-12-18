const slug = "pitaring-road-work-mat";

export const pitaringGuide = {
  slug, path: "/articles/" + slug,
  title: "ピタリング（道路用減速喚起リング）φ600×9輪とは？道路工事での用途とレンタル",
  shortTitle: "道路工事のピタリングとは？",
  description: "道路工事で見かけるオレンジ色の輪っかは何？ 体感マット「ピタリング」の写真で、振動と音で減速を促す仕組み、φ600×9輪で幅3mになる理由、ピタリングラインとの違いを解説。品番1118030301の価格確認やレンタル相談にも使えます。",
  thumbnail: "/images/articles/" + slug + "/1118-0303-01.jpg",
  date: "2026-12-18",
};

export const pitaringStores = [
  { key: "product", label: "9輪の価格を見る", url: "https://www.gc-select.com/products/1118030301" },
  { key: "list", label: "ピタリング一覧", url: "https://www.gc-select.com/pages/search-results-page?q=%E3%83%94%E3%82%BF%E3%83%AA%E3%83%B3%E3%82%B0" },
  { key: "consult", label: "レンタル相談", url: "https://gc-anzen.com/products/road-material" },
] as const;
