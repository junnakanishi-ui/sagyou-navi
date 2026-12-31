"use client";

import { useState } from "react";

export function StairTape() {
  const [length, setLength] = useState("850");
  const [steps, setSteps] = useState("12");
  const [strips, setStrips] = useState(1);
  const valid = [steps, length].every(value => Number.isInteger(+value) && +value > 0 && +value <= 10000);
  const total = +steps * strips;
  const control = "mt-1 block min-h-12 w-full rounded-md border border-emerald-800/40 bg-white px-3 text-lg";
  return <div data-field-panel="" className="rounded-2xl bg-emerald-950/5 p-4 text-base sm:p-6">
    <div className="grid gap-4 sm:grid-cols-3">
      <label>1本の長さ（mm）<input type="number" min="1" max="10000" inputMode="numeric" className={control} value={length} onChange={e => setLength(e.target.value)} /></label>
      <label>段数（段）<input type="number" min="1" max="10000" inputMode="numeric" className={control} value={steps} onChange={e => setSteps(e.target.value)} /></label>
      <label>1段あたり<select className={control} value={strips} onChange={e => setStrips(+e.target.value)}>
        {[1,2,3].map(n => <option value={n} key={n}>{n}本</option>)}
      </select></label>
    </div>
    <div aria-live="polite" className="mt-5">
      {!valid ? <p>長さと段数には1〜10,000の整数を入れてください。</p> : <>
        <p className="mb-3 font-bold">必要な本数は{total}本（合計 {+length * total / 1000}m）</p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[2,3,5,10].map(m => {
            const perRoll = Math.floor(m * 1000 / +length);
            const rolls = perRoll ? Math.ceil(total / perRoll) : 0;
            return <div key={m} className="rounded-lg bg-white p-3 text-sm leading-6">
              <p>{m}m巻なら</p>
              {perRoll ? <><p className="my-2 text-xl font-black text-emerald-900">{rolls}巻</p>
                <p>1巻から{perRoll}本</p><p>余り計 {rolls*m*1000-total*(+length)}mm</p></> :
                <p className="mt-2 font-bold">長さが足りません</p>}
            </div>;
          })}
        </div>
      </>}
    </div>
    <p className="mt-4 text-sm">寸法が同じ場合の概算です。予備と試し貼り分は含みません。巻の長さごとに製品や用途が異なります。</p>
  </div>;
}
