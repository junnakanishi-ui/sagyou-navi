export const snowImages = "/images/articles/winter-snow-tools/";
export const snowLinks = {
  poles: "https://www.gc-select.com/collections/bokan2026-snowpole",
  dumpYahoo: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?aq=&oq=&storeid=signcity-yshop&strcid=4cbcca298b2&p=%E3%82%B9%E3%83%8E%E3%83%BC%E3%83%80%E3%83%B3%E3%83%97&sc_i=shopping-pc-web-category-storesg-h_srch-srchbtn-sgstfrom-category-storeitm-h_srch-srchbox",
  dumpRakuten: "https://search.rakuten.co.jp/search/mall/%E3%82%B9%E3%83%8E%E3%83%BC%E3%83%80%E3%83%B3%E3%83%97/?l-id=shoptop_shopmenu_search_bar&sid=431961",
  shovelYahoo: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?aq=&oq=&p=%E9%9B%AA%E3%82%B9%E3%82%B3&storeid=signcity-yshop&strcid=4cbcca298b2&sc_i=shopping-pc-web-result-storesg-h_srch-srchbtn-sgstfrom-result-storesch-h_srch-srchbox",
  shovelRakuten: "https://search.rakuten.co.jp/search/mall/%E9%9B%AA%E3%82%B9%E3%82%B3/",
  winter: "https://www.gc-select.com/pages/%E9%98%B2%E5%AF%92%E5%AF%BE%E7%AD%962026-2027",
};

const base = {
  date: "2026-12-18", category: "compare", categoryLabel: "商品比較ガイド",
  available: true, readTime: "約7分",
} as const;

export const winterGuides = {
  poles: {
    ...base, slug: "snow-pole-parking-lot", path: "/articles/snow-pole-parking-lot",
    title: "駐車場のスノーポールの選び方｜長さ・設置間隔・必要本数の決め方",
    shortTitle: "駐車場のスノーポールの選び方",
    description: "除雪の目印になるスノーポールは何m必要？駐車場の積雪や雪山、縁石の位置から長さと設置間隔を考える手順を解説。2m・3m・4m、剣先付き、反射タイプと関連部品を写真で比較。5本・10本セットの購入数も計算できます。",
    thumbnail: snowImages + "6300036532.jpg",
  },
  tools: {
    ...base, slug: "snow-dump-shovel-selection", path: "/articles/snow-dump-shovel-selection",
    title: "スノーダンプの大きさはどう選ぶ？雪かきスコップとの使い分けと12商品比較",
    shortTitle: "スノーダンプと雪スコの選び方",
    description: "駐車場や玄関前の雪かきに使うスノーダンプ8点と雪スコ4点を写真で比較。小型と大型、樹脂と鉄、アルミの角型と炭スコ型はどう違う？刃先幅・全長・重さを2商品ずつ比べられます。",
    thumbnail: snowImages + "187346.jpg",
  },
};
export type WinterTopic = keyof typeof winterGuides;
