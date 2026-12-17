import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { spatterGuide as guide, spatterShops } from "@/lib/spatter-guide";

type Product = {
  id: string;
  model?: string;
  name: string;
  tag: string;
  size: string;
  note: string;
  primary?: "rakuten" | "yahoo";
  localPhoto?: boolean;
};

const shelves = {
  large: [
    { id: "225355", model: "TSP-4PD", name: "プラチナデラックス", tag: "4号", size: "1,920 × 1,920 mm", note: "A種・ハトメ16個。緑の面は火花をはじき、黒い面は付着させます。" },
    { id: "1138400103", name: "スパッタシート 4号", tag: "4号", size: "1,900 × 1,920 mm", note: "厚さ1 mm。ハトメの間隔が500 mmの枠と照合できます。" },
    { id: "225364", model: "TSP-6PS", name: "プレミアムシルバー", tag: "6号", size: "1,920 × 2,920 mm", note: "A種・厚さ約1.6 mm。火花をはじく織物で、ハトメは20個です。", primary: "rakuten" },
    { id: "1138400104", name: "スパッタシート 6号", tag: "6号", size: "1,900 × 2,920 mm", note: "4号と同じ幅で長さは1 m長く、ハトメの間隔は500 mmです。" },
  ],
  small: [
    { id: "221664", model: "20AD-M", name: "スパッタフェルトAD", tag: "ミニ", size: "550 × 600 mm", note: "C種・厚さ1.65 mm。ハトメの間隔は短辺510 mm、長辺560 mmです。", localPhoto: true },
    { id: "221660", model: "20AD-1", name: "スパッタフェルトAD", tag: "1号", size: "920 × 920 mm", note: "C種・厚さ1.65 mm。正方形で、4か所にハトメが付いています。", localPhoto: true, primary: "rakuten" },
    { id: "221675", model: "28EX-2", name: "スパッタフェルトEX", tag: "2号", size: "920 × 1,920 mm", note: "A種・厚さ2.5 mm。片面加工のフェルトで、ハトメは12個です。", localPhoto: true },
    { id: "1138400102", name: "スパッタシート 2号", tag: "2号", size: "920 × 1,920 mm", note: "厚さ1 mmの織物。ハトメの間隔は500 mmです。" },
  ],
  rolls: [
    { id: "222628", model: "SPS-R-CUT-W", name: "スパッタシートDX", tag: "切り売り", size: "幅2 m × 1 m単位", note: "A種・両面加工。長さを指定して注文できます。端部の加工は要確認です。", primary: "rakuten" },
    { id: "1138400101", name: "スパッタシート AS200S", tag: "幅1 m", size: "1 m × 30 m", note: "厚さ1 mm。1巻の重さは22.5 kgで、搬入や保管場所の目安になります。" },
    { id: "225385", model: "TSP-RBWG-W", name: "ベーシック両面 グリーン", tag: "幅2 m", size: "2 m × 30 m", note: "A種・厚さ約1 mm。両面を加工し、どちらの面も火花をはじきます。" },
    { id: "225397", model: "TSP-RPD-W", name: "プラチナデラックス", tag: "幅2 m", size: "2 m × 30 m", note: "A種・厚さ約1.3 mm。緑と黒の面で火花の受け方を変えられます。", primary: "rakuten" },
  ],
  screens: [
    { id: "225536", model: "TTHSS4-749-PS", name: "超小型スリム衝立", tag: "4面セット", size: "369 × 749 mm", note: "1面の幅は369 mm。4枚の角度を変え、弧を描くように囲えます。", localPhoto: true, primary: "rakuten" },
    { id: "225529", model: "TTH3-900-PS", name: "小型火花用衝立", tag: "3面セット", size: "900 × 900 mm", note: "1面が900 mm角。コの字に広げられ、収納時は折りたためます。" },
    { id: "225716", model: "YAK-1020RS", name: "アルミ製火花用衝立", tag: "固定式", size: "1,000 × 2,000 mm", note: "枠内幅1 m。両面加工のB種シートを使った、重さ5.1 kgの単体型です。", primary: "rakuten" },
    { id: "225718", model: "YAK-2020RS", name: "アルミ製火花用衝立", tag: "固定式", size: "2,000 × 2,000 mm", note: "枠内幅2 m。両面加工のB種シートを使った、重さ7.3 kgの単体型です。" },
  ],
} satisfies Record<string, Product[]>;

export const productCount = Object.values(shelves).flat().length;

function ProductCard({ product }: { product: Product }) {
  const { id, model, name, tag, size, note } = product;
  const urls = {
    yahoo: "https://store.shopping.yahoo.co.jp/signcity-yshop/" + id + ".html",
    rakuten: "https://item.rakuten.co.jp/signcity2024/" + id + "/",
    select: "https://www.gc-select.com/products/" + id,
  };
  const shops = spatterShops.filter(shop => model ? shop.key !== "select" : shop.key === "select");
  const primary = shops.find(shop => shop.key === product.primary) ?? shops[0];
  // GCセレクトの4品は同一の火花養生写真を掲載している。
  const photo = !model ? "/images/articles/" + guide.slug + "/1138400103.jpg"
    : product.localPhoto ? "/images/articles/" + guide.slug + "/" + id + ".jpg"
    : "/images/articles/welding-spark-protection-sheet-selection/products/" + id + ".webp";
  return (
    <li className="spark-card">
      <SafetyGuideLink article={guide.slug} destination={urls[primary.key]} placement={"photo-" + id + "-" + primary.key} className="spark-detail">
        <div className="spark-photo">
          <Image src={photo} alt={model ? name + " " + tag : "溶接火花の養生イメージ"} fill sizes="(max-width: 899px) 45vw, 270px" />
          <span>{tag}</span>
        </div>
        <div className="spark-info">
          <strong>{size}</strong>
          <h3>{name}</h3>
          <div className="spark-model">{model ? "TRUSCO " + model : "品番 " + id}</div>
          <p>{note}</p>
          <span className="sr-only">{primary.label}で商品を見る</span>
        </div>
      </SafetyGuideLink>
      <div className="spark-buy">
        {shops.map(shop => (
          <SafetyGuideLink key={shop.key} article={guide.slug} destination={urls[shop.key]} placement={"buy-" + id + "-" + shop.key} className={"spark-store spark-" + shop.key}>
            <span className="sr-only">{model ?? id}の</span>{shop.short}で見る <span aria-hidden="true">↗</span>
          </SafetyGuideLink>
        ))}
      </div>
    </li>
  );
}

export function ProductShelf({ group }: { group: keyof typeof shelves }) {
  return (
    <ul className="spark-shelf" data-spatter-inline="">
      {shelves[group].map(product => <ProductCard key={product.id} product={product} />)}
    </ul>
  );
}
