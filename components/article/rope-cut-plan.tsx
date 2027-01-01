"use client";

import { useState } from "react";
import { SafetyGuideLink } from "./safety-guide-link";

const rows = [
  ["支点間の長さ（cm）", "3600", 20000],
  ["両端などに足す長さの合計（cm）", "100", 20000],
  ["同じ長さで切り出す本数", "5", 9999],
] as const;

function metres(cm: number) {
  return (cm / 100).toLocaleString("ja-JP", { maximumFractionDigits: 2 }) + "m";
}

export function RopeCutPlan({slug}: {slug:string}) {
  const [values, setValues] = useState<string[]>(() => rows.map(r => r[1]));
  const valid = rows.every(([, , max], i) =>
    /^\d+$/.test(values[i]) && Number(values[i]) >= (i === 1 ? 0 : 1) && Number(values[i]) <= max);
  const [span, allowance, count] = values.map(Number);
  const piece = span + allowance;
  return <div data-field-panel="" className="rounded-2xl bg-[#eff5f1] p-4 sm:p-6">
    <div className="grid gap-4 lg:grid-cols-3">
      {rows.map(([label, , max], i) => <label key={label} className="flex flex-col justify-between gap-2 text-sm font-bold">
        {label}
        <input type="number" min={i === 1 ? 0 : 1} max={max} step="1" inputMode="numeric"
          value={values[i]} onChange={e => setValues(values.map((v, j) => j === i ? e.target.value : v))}
          className="min-h-12 w-full rounded-md border border-emerald-900/40 bg-white px-3 text-base font-normal"/>
      </label>)}
    </div>
    <div aria-live="polite" aria-atomic="true" className="mt-5">
      {valid ? <>
        <p className="mb-3 font-semibold">1本 {metres(piece)} × {count}本。必要な総延長は{metres(piece * count)}です。</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[100, 200].map(length => {
            const roll = length * 100;
            const yieldCount = Math.floor(roll / piece);
            if (!yieldCount) return <p key={length} className="rounded-lg bg-white p-4">{length}m巻を使うと、途中で継がずに1本を取ることができません。</p>;
            const rolls = Math.ceil(count / yieldCount);
            const last = count - (rolls - 1) * yieldCount;
            return <div key={length} className="rounded-lg bg-white p-4">
              <p className="text-xl font-black text-emerald-900">{length}m巻なら{rolls}巻</p>
              <p className="my-2 text-sm leading-7">1巻から最大{yieldCount}本。
                {rolls > 1 && <>先に{rolls - 1}巻から各{yieldCount}本を取り、各{metres(roll - piece * yieldCount)}残ります。</>}
                {rolls > 1 ? "最後の巻から" : "今回は"}{last}本を取ると、残りは{metres(roll - last * piece)}です。</p>
              <SafetyGuideLink article={slug} placement={"cut-roll-" + length} destination={"https://gc-anzen.com/products/kogu-kanamono/tora-rope#rope-" + (length === 100 ? "5581" : "5582")}
                className="block rounded-lg bg-yellow-400 px-2 py-3 text-center text-sm font-bold text-gray-950">#9の{length}m巻の仕様を見る ↗</SafetyGuideLink>
            </div>;
          })}
        </div>
      </> : <p>長さは1〜20,000cm、追加分は0〜20,000cm、本数は1〜9,999の整数で入力してください。</p>}
    </div>
    <p className="mt-4 text-xs leading-6">通常のロープを同じ長さに切る場合の試算。初期値は計算例です。固定方法に応じた余りや切りしろは追加分に含めてください。旗付きや電装品には使えません。</p>
  </div>;
}
