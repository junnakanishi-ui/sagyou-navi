import { Options } from "./field-planning";
import { StockCards } from "./stock-cards";
import type { ComponentProps } from "react";

type Product = ComponentProps<typeof StockCards>["items"][number];

const socket = [
  ["207862", "標準・赤", "TASH-210", "6.35mm／10個用・80g"],
  ["207865", "標準・青", "TASH-310", "9.5mm／10個用・89g"],
  ["207868", "標準・黒", "TASH-410", "12.7mm／10個用・109g"],
  ["207863", "磁石付き・赤", "TASH-210M", "6.35mm／10個用・110g"],
  ["207866", "磁石付き・青", "TASH-310M", "9.5mm／10個用・119g"],
  ["207869", "磁石付き・黒", "TASH-410M", "12.7mm／10個用・139g"],
  ["207861", "6.35mm用", "TASH-205", "5個入。210・210M用"],
  ["207864", "9.5mm用", "TASH-305", "5個入。310・310M用"],
  ["207867", "12.7mm用", "TASH-405", "5個入。410・410M用"],
  ["211246", "6.35mm・6角", "TS2-S-6S", "7・8・10・12・13・14mm"],
  ["212007", "9.5mm・6角", "TS3-S-6S", "8・10・12・13・14・17mm"],
  ["212079", "12.7mm・6角", "TS4-S-6S", "10・12・13・14・17・19mm"],
] as const;

const chocks = [
  ["1117010111", "小・黒／2個組", "1117-0101-11", "ゴム製、ひも約1.3m。2t車以下用"],
  ["1117010113", "小・黄／2個組", "1117-0101-13", "ゴム製、ひも約1.3m。2t車以下用"],
  ["1117010112", "大・黒／2個組", "1117-0101-12", "ゴム製、ひも約1.8m。4t車以下用"],
  ["1117010114", "大・黄／2個組", "1117-0101-14", "ゴム製、ひも約1.8m。4t車以下用"],
  ["1117010101", "小・黒／単品", "1117-0101-01", "ゴム製・2.1kg。2t車以下用"],
  ["1117010103", "小・黄／単品", "1117-0101-03", "ゴム製・2.1kg。2t車以下用"],
  ["1117010102", "大・黒／単品", "1117-0101-02", "ゴム製・3.0kg。4t車以下用"],
  ["1117010104", "大・黄／単品", "1117-0101-04", "ゴム製・3.3kg。4t車以下用"],
] as const;

const sheets = [
  ["166395", "油用・10枚", "TOEP-4050-10P", "400×500mm、厚さ2mm。少量の補充に"],
  ["233070", "油・水両用", "TOC-T3030-5P", "300×300mm。10枚ずつ5袋で計50枚"],
  ["233074", "グレー・10枚", "TOGY-5090-10", "500×900mm。裏面加工なし"],
  ["158647", "グリーン・1枚", "TOCF-5090-1", "500×900mm。3層、裏面加工付き"],
] as const;

const rolls = [
  ["166417", "10m巻", "TOC-5010", "幅500mm。全長で5㎡分"],
  ["166418", "20m巻", "TOC-5020", "幅500mm。全長で10㎡分"],
  ["166413", "ミシン目・10m", "TOCM-5010", "幅500mm。全長で5㎡分"],
  ["166414", "ミシン目・20m", "TOCM-5020", "幅500mm。全長で10㎡分"],
  ["166415", "ミシン目・40m", "TOCM-5040", "幅500mm。全長で20㎡分"],
] as const;

const tubes = [
  ["233071", "油用・25本", "TOC-T7-25", "直径70mm×1.2m。油吸収量3.3L／本"],
  ["233072", "油・水両用・1本", "TOCW-T7", "直径70mm×1.2m。油吸収量4.4L／本"],
  ["233073", "油・水両用・25本", "TOCW-T7-25", "直径70mm×1.2m。複数箇所への配備に"],
] as const;

const labels = ["お客様専用", "契約者専用", "月極駐車場", "前向き駐車", "来客用"];
function stickers(count: 4 | 8 | 12): Product[] {
  return labels.map((name, i) => {
    const code = String(172782 + (count / 4 - 1) * 5 + i);
    return [code, name + "・" + count + "枚", code, "縦75×横300mm。左右に貼ると" + count / 2 + "台分"];
  });
}

const collections = {
  rails: socket.slice(0, 3), magnetic: socket.slice(3, 6), clips: socket.slice(6, 9), sets: socket.slice(9),
  pairs: chocks.slice(0, 4), singles: chocks.slice(4),
  sheets, rolls, tubes,
  four: stickers(4), eight: stickers(8), twelve: stickers(12),
  visitors: [stickers(4)[4], stickers(4)[0], stickers(4)[1], stickers(4)[3]],
  toolbox: [socket[1], socket[4], socket[7], socket[10]],
};

export function Products({ slug, group }: { slug: string; group: keyof typeof collections }) {
  return <StockCards slug={slug} folder="logistics" items={collections[group]} />;
}

export const oilKit = "/products/kankyo-seibi/oil-spill-kit";
export const oilSheets = "/products/kankyo-seibi/oil-catcher-k50-nk4050";
export const tire = "/solutions/parking/tire-stopper";
export const delivery = "https://gc-sign.com/enterprise/logistics-signs";
export const parking = "https://gc-sign.com/services/production/parking-signs";
export const steps = "/products/kogu-kanamono/aluminum-truck-step";

export function SpillKits({ slug }: { slug: string }) {
  const kits = [
    ["mini", "ミニ", "排水溝用1個とフェンス用2本を含む"],
    ["small", "小型", "床面用の5mロールが2本入る"],
    ["large", "大", "排水溝用と床面用ロールの両方を含む"],
    ["handy", "ハンディ", "吸着シート12枚、拭き取り用10枚、床敷き用1枚"],
  ];
  return <Options slug={slug} items={kits.map(([size, name, detail]) => ({
    code: "kit-" + size, image: "/images/logistics/spill-" + size + ".jpg", name, detail,
    path: oilKit + "#trial-spill-" + size, label: "内訳を見る",
  }))} />;
}
