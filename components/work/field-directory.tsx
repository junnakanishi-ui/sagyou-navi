import Image from "next/image";
import Link from "next/link";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SAFETY_GUIDES } from "@/lib/safety-guides";
import { winterBulk, winterShop } from "@/lib/field-guides";

const themes = [
  { key: "guardrail", name: "仮設ガードレールのレンタル", image: "/images/field-planning/guardrail-site.webp",
    article: "temporary-guardrail-rental", label: "工区ごとの見積もり例を見る", dest: "https://gc-anzen.com/products/temporary-guardrail#planner", action: "3m・5m材の本数を試算・相談" },
  { key: "winter", name: "駐車場の雪・凍結対策", image: "/images/articles/winter-snow-tools/winter.jpg",
    article: "deicer-parking-howto", label: "在庫を引いて発注袋数を計算", dest: winterBulk, action: "融雪剤の大量手配" },
  { key: "construction", name: "工事の着工準備", image: SAFETY_GUIDES.construction.image,
    article: SAFETY_GUIDES.construction.slug, label: "保安用品の手配リストを見る", dest: "https://gc-anzen.com/site-start", action: "現場一式を相談" },
  { key: "event", name: "イベントの会場づくり", image: SAFETY_GUIDES.queue.image,
    article: SAFETY_GUIDES.fence.slug, label: "フェンスの必要枚数を考える", dest: "https://gc-anzen.com/events", action: "会場用品を相談" },
  { key: "warehouse", name: "工場・倉庫の通路整備", image: "/images/articles/worksite-safety-walkway-cone-cover-hero.jpg",
    article: "safety-walkway-setup", label: "安全通路の作り方を見る", dest: "https://gc-anzen.com/solutions/factory-aisles", action: "区画・床表示を相談" },
  { key: "heat", name: "休憩所と暑さ対策", image: "/images/articles/industrial-fan-rest-area-placement.jpg",
    article: "industrial-fan-rental", label: "送風機の配置と電力を確認", dest: "https://gc-anzen.com/heatstroke", action: "冷房のレンタル相談" },
  { key: "bcp", name: "会社の災害対策", image: SAFETY_GUIDES.flood.image,
    article: "corporate-disaster-stockpile-list-guide", label: "防災備蓄リストを確認", dest: "https://gc-anzen.com/solutions/bcp-stock", action: "備蓄の必要量を計算" },
];

export function FieldDirectory() {
  return <section id="field" className="scroll-mt-16 border-t border-border bg-[#f3f7f5]" aria-labelledby="field-title">
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <h2 id="field-title" className="text-2xl font-black md:text-3xl">現場別に、必要な用品を探す</h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-700">準備の手順を記事で確認できます。数量や納期を相談したい方は、各カードからグリーンクロスの法人窓口へお進みください。</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map(t => <div key={t.key} className={"flex flex-col overflow-hidden rounded-xl border border-[#cedeD6] bg-white" + (t.key === "guardrail" ? " col-span-full md:flex-row md:items-center" : "")}>
          <Link href={"/articles/" + t.article} className="group flex flex-1 items-center gap-4 p-4">
            <Image src={t.image} width={160} height={160} sizes="84px" alt="" className="size-[72px] rounded-lg object-cover md:size-[84px]" />
            <div><h3 className="font-black leading-7 text-emerald-950 md:text-lg">{t.name}</h3>
              <span className="mt-1 block text-sm font-semibold leading-6 text-emerald-800 group-hover:underline">{t.label} →</span></div>
          </Link>
          <SafetyGuideLink article="home" placement={"field-" + t.key} destination={t.dest}
            className={"mx-4 mb-4 rounded-lg bg-[#124b3c] px-3 py-3 text-center text-sm font-bold text-white hover:bg-emerald-900" + (t.key === "guardrail" ? " md:mb-0" : "")}>{t.action} ↗</SafetyGuideLink>
        </div>)}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 leading-7">
        <span className="text-sm font-bold">商品を直接購入する方へ</span>
        <SafetyGuideLink article="home" placement="field-winter-shop" destination={winterShop} className="text-sm font-bold text-emerald-900 underline underline-offset-4">防寒・除雪用品の特集 ↗</SafetyGuideLink>
        <SafetyGuideLink article="home" placement="field-shop" destination="https://www.gc-select.com/" className="text-sm font-bold text-emerald-900 underline underline-offset-4">GCセレクトで商品を探す ↗</SafetyGuideLink>
      </div>
    </div>
  </section>;
}
