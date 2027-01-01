"use client";

import { useState } from "react";

const locations = ["搬入口の左", "搬入口の右", "資材置き場"];
const initial = ["2", "1", "0"];

export function BarrierCount() {
  const [counts, setCounts] = useState(initial);
  const [twoRows, setTwoRows] = useState(true);
  const valid = counts.every(value => /^[0-9]{1,3}$/.test(value));
  const total = counts.reduce((sum, value) => sum + Number(value), 0);
  const rows = twoRows ? 2 : 1;

  return <fieldset className="min-w-0 rounded-2xl border border-emerald-900/20 bg-emerald-50 p-4 sm:p-6">
    <legend className="rounded-lg bg-emerald-900 px-3 py-1 text-base font-bold text-white">独立した柵の台数・本数を計算</legend>
    <p className="mb-3 text-sm">同じ長さの管を使い、1組ごとにスタンドを2台置く場合です。使わない場所は0にします。</p>
    <div className="grid gap-3 sm:grid-cols-3">
      {locations.map((label, i) => <label className="flex flex-wrap items-center justify-between gap-1 rounded-lg bg-white px-3 py-2 text-base font-bold" key={label}>
        {label}
        <span><input type="text" inputMode="numeric" value={counts[i]} aria-label={label + "の組数"}
          className="mr-1 w-20 rounded-md border border-emerald-800 p-2 text-right"
          onChange={e => {
            const next = e.target.value.normalize("NFKC");
            setCounts(prev => prev.map((item, j) => i === j ? next : item));
          }} />組</span>
      </label>)}
    </div>
    <div className="my-3 flex flex-wrap gap-x-6 text-base">
      {[true, false].map(double => <label className="flex min-h-11 items-center gap-2" key={String(double)}>
        <input type="radio" name="pipe-rows" checked={double === twoRows} onChange={() => setTwoRows(double)} />
        {double ? "上下2段" : "1段"}
      </label>)}
    </div>
    <div role="status" aria-atomic="true" className="rounded-xl bg-emerald-950 p-4 text-white">
      {valid ? <>
        <p className="text-sm">合計{total}組分の部材</p>
        <p className="text-xl font-bold"><span className="inline-block">スタンド {total * 2}台</span>　<span className="inline-block">単管パイプ {total * rows}本</span></p>
        <p className="mt-2 text-sm">1組あたりスタンド2台、管{rows}本で計算。重し、金具、予備は含みません。</p>
      </> : "各欄に0〜999の整数を入れてください。"}
    </div>
    <button className="mt-2 min-h-11 text-sm font-bold text-emerald-950 underline underline-offset-4" type="button"
      onClick={() => { setCounts(initial); setTwoRows(true); }}>最初の例に戻す</button>
  </fieldset>;
}
