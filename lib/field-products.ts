export const cones = "/products/color-cone";
export const coneRental = "/articles/color-cone-rental-ryoukin";
export const lights = "/rental/battery-light";

export const coneModels = [
  { code: "1105010102", image: "1500.jpg", name: "標準の赤いコーン", detail: "1105-0101-02。高さ700mm、反射帯なし。重りは別に確認。", path: cones + "#code-1105-0101-02", label: "本体を見る" },
  { code: "4105210112", image: "red.webp", name: "ヘビーコーン", detail: "レンタル品番 4105-2101-12。赤白反射、高さ700mm、底面360mm角。", path: coneRental + "#loan-cones", label: "借りる場合" },
  { code: "strong", image: "strong.webp", name: "ストロングコーン", detail: "高さ714mm。補充時は台座と反射帯の色も照合。", path: cones + "/heavy-strong-cone#specs", label: "寸法を比較" },
  { code: "cut", image: "cut-r.webp", name: "カットコーン", detail: "上部に穴があるタイプ。保安灯などを付ける前に穴径50mm・40mmの違いを確認。", path: cones + "/cut-best-cone", label: "取付穴を見る" },
];

export const coneParts = [
  { code: "bar", image: "cones-with-bar.webp", name: "コーンバー", detail: "1.5m・2m・伸縮式。つなぐ区間の長さと、輪を掛ける位置を確認。", path: cones + "/cone-bar#planner", label: "バーの本数を試算" },
  { code: "chain", image: "scene.webp", name: "コーンチェーン", detail: "両端にリングがある2mと、巻き取る16mのリール式。", path: cones + "/cone-chain-reel#specs", label: "形状を比較" },
  { code: "base", image: "base2.webp", name: "コーンベース", detail: "写真は2kgの装着例。4kgタイプとは中央の穴の大きさが異なります。", path: cones + "/cone-base#specs", label: "重りの寸法を見る" },
  { code: "sign", image: "11224.jpg", name: "駐車禁止の表示", detail: "反射カバーや上部に付ける表示板。文字の向きと枚数を確認。", path: cones + "/cone-sign#choose", label: "表示を選ぶ" },
];

export const workLights = [
  { code: "ev", image: "ev.webp", name: "LEDフィールドライトEV", detail: "ZLS-12LFS-EV。新品電池・25℃で約11時間。車輪で運べる場所に。", path: lights + "#lamp-ev", label: "点灯条件を見る" },
  { code: "4135058011", image: "rechargeable-uplight-4135058011.webp", name: "充電式LEDアップライト", detail: "4135058011。三脚式で4.5kg。明るさ100％で約4時間。", path: lights + "#lamp-tripod", label: "調光ごとの時間" },
  { code: "lb030cc-l-2", image: "9973.jpg", name: "バルーン投光器", detail: "LB030CC-L-2。台車込みの搬入経路と連続点灯時間を貸出先に確認。", path: lights + "#lamp-balloon", label: "搬入条件を見る" },
  { code: "lb202cc", image: "led-spotlight-lb202cc.jpg", name: "2灯式スポットライト", detail: "LB202CC。200W×2灯。本体にAC100V電源が必要。電源機器は別途確認。", path: "/events/lighting-rental#products", label: "電源と付属品" },
];

export const lightSources = [
  { href: lights, label: "グリーンクロス｜充電式投光器の仕様・レンタル条件" },
  { href: "/events/lighting-rental", label: "グリーンクロス｜会場照明の種類と電源の手配" },
  { href: "https://www.nissei-polarg.co.jp/product-nissei/269/", label: "日星工業｜LEDフィールドライトEVの仕様・測定条件" },
];
