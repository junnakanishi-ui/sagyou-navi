import Image from "next/image";
import { SafetyGuideLink } from "./safety-guide-link";

type Item = readonly [id: string, name: string, model: string, specs: string];

export const tapes = {
  economy: [
    ["6300004123", "黄", "6300004123", "幅50mm × 33m"],
    ["6300004124", "白", "6300004124", "幅50mm × 33m"],
    ["6300004125", "トラ柄", "6300004125", "幅50mm × 33m"],
    ["159189", "黄・L型 4枚", "DFSL-M-Y", "線幅50mm、外寸150×150mm。置き場の角に。"],
  ],
  backed: [
    ["159171", "白・剥離紙あり", "TLT-50EAW", "幅50mm × 50m"],
    ["159172", "黄・剥離紙あり", "TLT-50EAY", "幅50mm × 50m"],
    ["159176", "白・剥離紙あり", "TLT-75EAW", "幅75mm × 50m"],
    ["159179", "白・剥離紙なし", "TLTS-50EW", "幅50mm × 50m"],
  ],
  colors: [
    ["159180", "黄・剥離紙なし", "TLTS-50EY", "幅50mm × 50m"],
    ["159181", "青・剥離紙なし", "TLTS-50EB", "幅50mm × 50m"],
    ["159182", "緑・剥離紙なし", "TLTS-50EGN", "幅50mm × 50m"],
    ["159183", "赤・剥離紙なし", "TLTS-50ER", "幅50mm × 50m"],
  ],
} as const;

export const stands = {
  a4: [
    ["078757", "A4 縦", "DOYA3-A4T", "全高1,130mm・2.3kg"],
    ["078755", "A4 縦ロウ", "DOYA3-A4TL", "全高870mm・2.2kg"],
    ["078758", "A4 横", "DOYA3-A4Y", "全高1,040mm・2.3kg"],
    ["078756", "A4 横ロウ", "DOYA3-A4YL", "全高780mm・2.2kg"],
  ],
  a3: [
    ["078761", "A3 縦", "DOYA3-A3T", "全高1,250mm・2.6kg"],
    ["078759", "A3 縦ロウ", "DOYA3-A3TL", "全高990mm・2.5kg"],
    ["078762", "A3 横", "DOYA3-A3Y", "全高1,130mm・2.6kg"],
    ["078760", "A3 横ロウ", "DOYA3-A3YL", "全高870mm・2.5kg"],
  ],
} as const;

function shops(id: string) {
  if (/^\d{10}$/.test(id)) return [
    { key: "gc", name: "GCセレクト", url: "https://www.gc-select.com/products/" + id },
  ];
  return [
    { key: "yahoo", name: "Yahoo!店", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/" + id + ".html" },
    { key: "rakuten", name: "楽天市場店", url: "https://item.rakuten.co.jp/signcity2024/" + id + "/" },
  ];
}

export function StockCards({ slug, items, folder = "floor-signs" }: { slug: string; items: readonly Item[]; folder?: string }) {
  return <div data-field-panel="" className={"grid grid-cols-2 gap-3 sm:gap-5 " + (items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
    {items.map(([id, name, model, specs]) => {
      const links = shops(id);
      const rail = items.length === 3 && /^TASH-[234]10/.test(model);
      return <div className="flex min-w-0 flex-col rounded-xl border border-emerald-900/20 bg-white p-2.5 sm:p-4" key={id}>
        <SafetyGuideLink article={slug} sponsored destination={links[0].url} placement={"image-" + links[0].key + "-" + id}
          className={"relative block " + (rail ? "aspect-[2/1]" : "aspect-square")}>
          <Image src={"/images/" + folder + "/" + id + ".jpg"} alt={name + " " + model + "を" + links[0].name + "で見る"} fill sizes="(min-width:1024px) 230px, 42vw" className={rail ? "object-cover" : "object-contain"}/>
        </SafetyGuideLink>
        <p className="mt-3 text-base font-bold text-emerald-950 sm:text-lg">{name}</p>
        <span className="[overflow-wrap:anywhere] text-[13px] font-medium text-stone-600 sm:text-sm">{model}</span>
        <p className="mt-1 mb-3 flex-1 text-sm leading-6">{specs}</p>
        {links.map(({ key, name, url }) =>
          <SafetyGuideLink key={key} sponsored article={slug} destination={url} placement={"button-" + key + "-" + id}
            className={"mt-2 grid min-h-11 place-items-center rounded-lg px-1 text-center text-[13px] font-bold sm:text-sm " +
              (key === "rakuten" ? "border border-red-800/40 text-red-900 hover:bg-red-50" : key === "gc" ? "bg-emerald-900 text-white hover:bg-emerald-800" : "bg-yellow-400 text-gray-950 hover:bg-yellow-300")}>
            <span>{name} ↗</span>
          </SafetyGuideLink>)}
      </div>;
    })}
  </div>;
}
