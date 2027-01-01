"use client";

import { useState } from "react";
import { SafetyGuideLink } from "./safety-guide-link";

const labels = ["別付けの重りを使う本数", "使える重りの在庫数", "1回で運ぶ予定の個数"];

export function ConeLoadPlan({ slug }: { slug: string }) {
  const [input, setInput] = useState(["24", "6", "5"]);
  const [weight, setWeight] = useState(2);
  const [count, stock, batch] = input.map(Number);
  const valid = input.every((v,i) => /^\d+$/.test(v) && +v >= (i === 2 ? 1 : 0) && +v <= 9999);
  const needed = Math.max(count - stock, 0);
  const trips = Math.ceil(count / batch);
  return <div data-field-panel="" className="rounded-2xl bg-emerald-950/5 p-4 text-base sm:p-6">
    <fieldset className="mb-4">
      <legend className="font-bold">使う重りの種類</legend>
      <div className="mt-2 flex gap-4">
        {[2,4].map(w => <label key={w} className="flex min-h-11 items-center gap-2 rounded-lg bg-white px-4">
          <input type="radio" name="cone-weight" checked={weight === w} onChange={()=>setWeight(w)} />{w}kg
        </label>)}
      </div>
    </fieldset>
    <div className="grid gap-3 md:grid-cols-3">
      {labels.map((label,i)=><label key={label} className="font-bold">{label}
        <input className="mt-1 block min-h-12 w-full rounded-lg border border-emerald-900/40 bg-white px-3 text-lg" type="number"
          min={i === 2 ? 1 : 0} max="9999" inputMode="numeric" value={input[i]} onChange={e=>setInput(input.map((v,j)=>i===j ? e.target.value : v))} />
      </label>)}
    </div>
    <div className="mt-4 rounded-lg bg-white p-4" aria-live="polite">
      {valid ? <>
        <p className="text-lg font-bold text-emerald-950">買い足す分は{needed}個（{needed*weight}kg）</p>
        <p>在庫から使う{Math.min(count, stock)}個を含め、設置する重りは計{count}個（{count*weight}kg）です。</p>
        {count>0 && <p>全部を同じ場所から運ぶと{trips}回。最後は{count-(trips-1)*batch}個（{(count-(trips-1)*batch)*weight}kg）です。</p>}
      </> : <p>本数と在庫は0〜9,999、1回の個数は1〜9,999の整数で入力してください。</p>}
    </div>
    <p className="my-4 text-sm">重りだけの計算です。1回の個数は作業条件や運搬機器に合わせて決めてください。初期値は計算例です。</p>
    <SafetyGuideLink article={slug} placement={"load-"+weight+"kg"} destination="https://gc-anzen.com/products/color-cone/cone-base#order"
      className="flex min-h-12 items-center justify-center rounded-lg bg-yellow-400 px-4 py-3 text-center font-bold text-gray-950">
      グリーンクロスで{weight}kgの品番と手配方法を見る ↗
    </SafetyGuideLink>
  </div>;
}
