import Image from "next/image";
import { Call, NextGuide } from "./field-planning";
import { SafetyGuideLink } from "./safety-guide-link";

export const rail = "/products/temporary-guardrail";
export const roadSource = {
  href: "https://www.skr.mlit.go.jp/road/r6hoan.pdf",
  label: "国土交通省 四国地方整備局｜道路工事保安施設設置基準（案）・標準図の例",
};

export function RailConsult({ slug, children }: { slug: string; children: React.ReactNode }) {
  return <aside data-field-panel="" className="grid items-center gap-4 rounded-xl bg-[#eef5f1] p-4 md:grid-cols-[1fr_2fr] md:gap-7 md:p-6">
    <SafetyGuideLink article={slug} placement="image-guardrail" destination={"https://gc-anzen.com" + rail}
      className="relative block aspect-[2.3] overflow-hidden rounded-lg md:aspect-[1.5]">
      <Image alt="グリーンクロスの仮設ガードレールの使用例と規格を見る" src="/images/field-planning/guardrail-site.webp" fill sizes="(max-width:767px) 90vw, 350px" className="object-cover" />
    </SafetyGuideLink>
    <div className="space-y-3">
      <p className="font-bold text-emerald-950">道路工事で仮設ガードレールを借りる場合</p>
      <p className="text-base leading-7">{children}</p>
      <Call slug={slug} placement="guardrail" action={{ href: rail + "#planner", label: "グリーンクロスで本数を試算・相談" }} />
      <NextGuide slug="temporary-guardrail-rental">3m材と5m材の違い、工区別の見積もり例</NextGuide>
    </div>
  </aside>;
}

export function RailLengths() {
  return <figure className="rounded-2xl border border-emerald-900/15 bg-stone-50 p-4 sm:p-7">
    <figcaption className="font-bold">同じ合計20mでも、出入口で本体の組み合わせが変わる</figcaption>
    {[
      { label: "ひと続きの20m", pieces: [5, 5, 5, 5], result: "5m材が4基" },
      { label: "9mと11mの間に出入口がある場合", pieces: [3, 3, 3, 0, 3, 3, 5], result: "3m材が5基、5m材が1基" },
    ].map(({label,pieces,result}) => <div key={label} className="mt-5 text-sm sm:text-base">
      <p className="mb-2 font-semibold">{label}</p>
      <div className="flex gap-1">{pieces.map((n,i) =>
        <div key={i} style={{ flex: n || 5 }} className={"grid min-h-12 place-items-center rounded text-xs font-bold sm:text-base " +
          (n === 5 ? "bg-emerald-900 text-white" : n === 3 ? "bg-teal-200 text-emerald-950" : "border border-dashed border-orange-600 bg-orange-50 text-orange-950")}>
          {n ? n + "m" : "出入口"}
        </div>)}</div>
      <p className="mt-1">{result}</p>
    </div>)}
    <p className="mt-4 text-sm leading-6 text-stone-600">本体の呼び長さを並べた模式図です。出入口は合計20mの外にあり、図の幅は実寸を表しません。端部や継ぎ目は省いています。</p>
  </figure>;
}
