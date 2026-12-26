import Image from "next/image";
import { SafetyGuideLink } from "./safety-guide-link";

export const survey = "/products/sokuryo";
export const surveyQuote = "/contact?product=測量器具&source=catalog&type=商品の見積り依頼";
export const spark = "/products/kakoi/spatter-sheet";
export const surveySources = [
  { href: "https://www.infra.kochi-tech.ac.jp/takagi/SurveyP/level_1.html", label: "高知工科大学｜水準測量と2点の高低差" },
  { href: "https://www.topconpositioning.asia/jp/ja/products/brand/topcon/rl-h5a/", label: "トプコン｜RL-H5Aの測定範囲・1軸の勾配設定" },
  { href: "https://sts-s.co.jp/product/detail/19", label: "STS｜SLH-600の2軸勾配設定と付属品" },
  { href: survey, label: "グリーンクロス｜測量器具の取扱品と手配条件" },
];
export const sparkSources = [
  { href: "https://www.city.ota.gunma.jp/page/1065939.html", label: "太田市消防本部｜工事中の火花・火炎による火災への注意" },
  { href: "https://www.city.fuji.shizuoka.jp/3005200000/p007646.html", label: "富士市｜溶接・切断作業中の火災事例" },
  { href: "https://jsite.mhlw.go.jp/tokyo-roudoukyoku/content/contents/000540931.pdf#page=5", label: "東京労働局掲載資料｜工事中の防火管理（東京消防庁）" },
  { href: "https://www.jtccm.or.jp/exam/quality/fireproof/06", label: "建材試験センター｜建築工事用シートの難燃性試験" },
  { href: spark, label: "グリーンクロス｜スパッタシートの規格と適合確認" },
];

function equipment(id: number, code: string, name: string, detail: string) {
  return { code, image: id + ".jpg", name, detail: code + "　" + detail, path: "/products/specs?item=c%3A" + id, label: "仕様・見積り" };
}
export const staffs = [
  equipment(2992, "1120-0601-33", "アルミスタッフ 3m・3段", "最長3m。必要な読みに届くか確認。"),
  equipment(2993, "1120-0601-53", "アルミスタッフ 5m・3段", "5m型のうち継ぎ目が少ない構成。"),
  equipment(2994, "1120-0601-54", "アルミスタッフ 5m・4段", "固定金具の位置と目盛りの見え方を確認。"),
  equipment(2995, "1120-0601-55", "アルミスタッフ 5m・5段", "縮めた寸法と車載スペースを照合。"),
];
export const surveyTools = [
  equipment(11520, "1120-2503-05", "デジタル水平器", "ブルーレベルPRO2。全長600mm、マグネット付き。"),
  equipment(11515, "1120-2503-00", "ポール用ミニレベル", "Revo。ポール径25〜32mmに対応。"),
  equipment(3033, "1120-1701-20", "丁張ロッド", "20cm間隔。幅50mm、長さ25m巻。"),
  equipment(2988, "1120-0401-01", "クロスロットⅡ型", "1×1.1m、2枚で1組。スライド金具式。"),
];

const sheets: [number, string, string, number, number][] = [
  [5763, "2号", "1138-4001-02", 920, 1920],
  [5764, "4号", "1138-4001-03", 1900, 1920],
  [5765, "6号", "1138-4001-04", 1900, 2920],
  [5762, "原反", "1138-4001-01", 1000, 30000],
];

export function SheetSizes({ slug }: { slug: string }) {
  return <figure data-field-panel="">
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {sheets.map(([id, name, code, w, h]) => {
        const url = "https://gc-anzen.com" + spark + "#sku-" + id;
        return <div key={code} className="rounded-xl border border-emerald-900/20 bg-white p-3">
          <SafetyGuideLink article={slug} destination={url} placement={"image-" + code} className="flex h-32 items-end justify-center rounded-md bg-stone-50">
            {id === 5762 ? <Image src="/images/field-planning/5762.jpg" width={115} height={115} alt="スパッタシートの使用例から原反の詳細へ" /> :
              <span role="img" aria-label={name + "の形状から商品詳細へ"} className="flex items-center justify-center rounded-sm border-2 border-emerald-950 bg-emerald-800 font-bold text-white outline-1 -outline-offset-4 outline-dashed outline-white/60" style={{ width: w / 24, height: h / 24 }}>{name}</span>}
          </SafetyGuideLink>
          <p className="mt-2 font-bold">{name}</p>
          <p className="text-sm font-semibold">{id === 5762 ? "幅1m × 30m巻" : w + "×" + h + "mm"}</p>
          <p className="mb-3 mt-1 text-xs text-gray-600">{code}</p>
          <SafetyGuideLink article={slug} destination={url} placement={"button-" + code} className="flex min-h-11 items-center justify-center rounded-lg bg-yellow-400 px-2 text-center text-sm font-bold text-gray-950 hover:bg-yellow-300">{name}の詳細 ↗</SafetyGuideLink>
        </div>;
      })}
    </div>
    <figcaption className="mt-2 text-sm leading-6">グリーンクロスの掲載例。2号・4号・6号の図は同じ縮尺です。原反はシリーズ共通の参考写真です。</figcaption>
  </figure>;
}

type Item = { id: number; url: string; name: string; detail: string };
export function ShopItems({ slug, items, shop }: { slug: string; items: Item[]; shop: "楽天市場" | "Yahoo!店" }) {
  const yahoo = shop === "Yahoo!店";
  const folder = yahoo ? "welding-spark-protection-sheet-selection" : "one-person-leveling-rotary-laser-guide";
  return <div data-field-panel="" className={items.length === 2 ? "grid max-w-xl grid-cols-2 gap-3" : "grid grid-cols-2 gap-3 lg:grid-cols-4"}>
    {items.map(({ id, name, detail, url }) => {
      const placement = (yahoo ? "yahoo-" : "rakuten-") + new URL(url).pathname.split("/").filter(Boolean).pop();
      return <div key={id} className="flex min-w-0 flex-col rounded-xl border border-stone-200 bg-white p-3">
        <SafetyGuideLink article={slug} destination={url} sponsored placement={"image-" + placement} className="relative block aspect-[1.45]">
          <Image src={"/images/articles/" + folder + "/products/" + id + ".webp"} alt={name + "の商品詳細"} fill className="object-contain" sizes="(max-width: 1023px) 45vw, 230px" />
        </SafetyGuideLink>
        <p className="mt-3 text-base font-bold leading-6">{name}</p>
        <p className="mb-3 mt-1 flex-1 text-sm leading-6">{detail}</p>
        <SafetyGuideLink article={slug} destination={url} sponsored placement={"button-" + placement} className="flex min-h-11 items-center justify-center rounded-lg bg-stone-100 p-2 text-center text-[13px] font-bold leading-5 hover:bg-stone-200">{shop}で見る ↗</SafetyGuideLink>
      </div>;
    })}
  </div>;
}

export const screens = [
  { id: 225716, name: "YAK-1020RS", detail: "火花用衝立。枠内幅1,000×高さ2,000mm。固定式、5.1kg。" },
  { id: 225718, name: "YAK-2020RS", detail: "火花用衝立。枠内幅2,000×高さ2,000mm。固定式、7.3kg。" },
  { id: 222628, name: "SPS-R-CUT-W", detail: "DXロールカット。幅2,000mm、長さはm単位で注文。" },
].map(item => ({ ...item, url: "https://store.shopping.yahoo.co.jp/signcity-yshop/" + item.id + ".html" }));

export function WorkPhoto({ slug, file, caption }: { slug: string; file: string; caption: string }) {
  return <figure>
    <Image width={1280} height={720} sizes="(max-width: 768px) 95vw, 900px"
      className="mx-auto h-auto w-full max-w-4xl rounded-xl" src={"/images/articles/" + slug + "/" + file} alt={caption} />
    <figcaption className="mt-2 text-center text-sm leading-6 text-gray-600">{caption}（イメージ）</figcaption>
  </figure>;
}
