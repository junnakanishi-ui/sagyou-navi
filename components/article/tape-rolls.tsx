"use client";

import { useState } from "react";

const sample = ["28", "6", "3"];
const labels = ["通路の長さ（m）", "線を引かない長さの合計（m）", "横線などの追加分（m）"];

export function TapeRolls() {
  const [fields, setFields] = useState(sample);
  const [both, setBoth] = useState(true);
  // Work in centimetres so exact multiples of the roll length don't round up.
  const [length, gaps, extra] = fields.map(field => {
    const value = field.normalize("NFKC").trim();
    return /^\d{1,5}(?:\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : NaN;
  });
  const lines = both ? 2 : 1;
  const total = length * lines - gaps + extra;
  return <div data-field-panel="" className="space-y-4 rounded-xl bg-emerald-50 p-4 sm:p-6">
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex min-h-11 items-center gap-2 font-bold"><input type="checkbox" className="size-5" checked={both} onChange={e => setBoth(e.target.checked)} />両側に引く（2本）</label>
      <button className="ml-auto min-h-11 cursor-pointer text-sm underline" type="button" onClick={() => { setFields(sample); setBoth(true); }}>例に戻す</button>
    </div>
    <div className="grid items-end gap-4 sm:grid-cols-3">
      {labels.map((label, i) => <label className="text-sm font-semibold" key={label}>{label}
        <input className="mt-2 block w-full rounded-lg border border-emerald-700/40 bg-white p-2 text-lg" inputMode="decimal" value={fields[i]}
          onChange={e => setFields(fields.map((value, j) => j === i ? e.target.value : value))}/>
      </label>)}
    </div>
    <div aria-live="polite">
      {length > 0 && gaps <= length * lines && Number.isFinite(total) ? <>
        <p className="font-bold">{length/100}m × {lines}本 − {gaps/100}m ＋ {extra/100}m ＝ {total/100}m</p>
        <div className="mt-3 grid grid-cols-2 gap-2">{[33, 50].map(size => {
          const rolls = Math.ceil(total / (size * 100));
          return <div key={size} className="rounded-lg bg-white p-3 text-emerald-950">
            <p className="text-sm">{size}m巻の場合</p><strong className="text-2xl">{rolls}巻</strong>
            <p className="text-sm">余り {(rolls * size * 100 - total)/100}m</p>
          </div>;
        })}</div>
      </> : <p>各欄に小数第2位までの数値を入力してください。通路の長さは0より大きく、空ける長さは線の合計以内にします。不要な欄には0を入れます。</p>}
    </div>
    <p className="text-sm leading-6">同じ色・幅のテープを切り分け、余りを使い回せる場合の概算です。重ねしろや予備は含みません。</p>
  </div>;
}
