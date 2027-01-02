"use client";

import { useId, useState } from "react";
import { hoseBands } from "@/lib/hose-bands";
import { SafetyGuideLink } from "./safety-guide-link";

export function BandFinder({slug}: {slug: string}) {
  const [value, setValue] = useState("");
  const [around, setAround] = useState(false);
  const note = useId();
  const input = value.normalize("NFKC").trim();
  const mm = /^\d{1,5}(?:\.\d{1,3})?$/.test(input) ? Number(input) : NaN;
  const diameter = around ? mm / Math.PI : mm;
  // 判定する前に丸めると境界を超えた径まで表示してしまう。
  const matches = hoseBands.filter(([, , min, max]) => min <= diameter && diameter <= max);
  return <div data-field-panel="" className="space-y-4 rounded-xl bg-emerald-50 p-4 text-base sm:p-6">
    <div role="group" aria-label="測った寸法" className="flex gap-2">
      {["外径で探す","外周で探す"].map((text, i) => <button type="button" key={text}
        className="min-h-11 rounded-lg border border-emerald-800 px-3 font-bold text-emerald-950 aria-pressed:bg-emerald-900 aria-pressed:text-white"
        aria-pressed={around === Boolean(i)} onClick={() => {
          if (around !== Boolean(i)) { setAround(Boolean(i)); setValue(""); }
        }}>{text}</button>)}
    </div>
    <label className="flex flex-wrap items-center gap-2 font-bold">{around ? "外周" : "外径"}
      <input inputMode="decimal" value={value} onChange={e => setValue(e.target.value)}
        className="min-h-12 w-32 rounded-lg border border-emerald-800 bg-white px-3"
        placeholder={around ? "例 65" : "例 20"} aria-describedby={note} aria-invalid={!!input && !(diameter > 0)}/> mm
    </label>
    <p id={note} className="text-sm leading-6">継手を差し込んだ後の寸法をmmで入力します。小数点以下は3桁まで。対応する径の範囲だけで絞り込みます。</p>
    <p role="status" className="font-bold text-emerald-950">
      {!input ? "寸法を入れると候補を表示します。" : !(diameter > 0) ? "0より大きい数値を入力してください。" :
        (around ? "外径は約" + diameter.toFixed(3) + "mm。 " : "") +
        (matches.length ? "掲載16品番のうち" + matches.length + "件が範囲内です。" : "掲載16品番には該当がありません。")}
    </p>
    {matches.map(([id, model, min, max, width]) => <div key={id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white p-3">
      <div><strong>{model}</strong><p className="text-sm">{min}〜{max}mm・幅{width}mm</p></div>
      <div className="flex flex-wrap gap-2">
        <SafetyGuideLink article={slug} sponsored destination={"https://store.shopping.yahoo.co.jp/signcity-yshop/"+id+".html"}
          placement={"finder-yahoo-"+id} className="grid min-h-11 place-items-center rounded-lg bg-amber-300 px-3 text-sm font-bold text-stone-950">{model}をYahoo!店で見る ↗</SafetyGuideLink>
        <SafetyGuideLink article={slug} sponsored destination={"https://item.rakuten.co.jp/signcity2024/"+id+"/"}
          placement={"finder-rakuten-"+id} className="grid min-h-11 place-items-center rounded-lg border border-red-800/40 px-3 text-sm font-bold text-red-900">{model}を楽天で見る ↗</SafetyGuideLink>
      </div>
    </div>)}
    <p className="text-sm leading-6">外周からの換算は断面が円の場合の概算です。表示する前の数値で比較します。境界付近は実測し直し、継手の指定・バンド幅・使用条件も確認してください。</p>
  </div>;
}
