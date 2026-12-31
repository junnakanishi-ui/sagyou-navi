"use client";

import { useState } from "react";

export function VisitorQuantity() {
  const [people, setPeople] = useState("43");
  const [changes, setChanges] = useState("1");
  const [extra, setExtra] = useState("5");
  const fields = [
    { label: "対象人数（人）", value: people, set: setPeople, min: 1 },
    { label: "1人の使用数（足）", value: changes, set: setChanges, min: 1 },
    { label: "予備（足）", value: extra, set: setExtra, min: 0 },
  ];
  const valid = fields.every(({value, min}) =>
    value !== "" && Number.isInteger(+value) && +value >= min && +value <= 9999);
  const total = +people * +changes + +extra;
  return <div data-field-panel="" className="rounded-2xl bg-emerald-950/5 p-4 text-base sm:p-6">
    <div className="grid gap-3 sm:grid-cols-3">
      {fields.map(({label,value,set,min}) => <label key={label}>{label}
        <input className="mt-1 block min-h-12 w-full rounded-md border border-emerald-900/30 bg-white px-3 text-lg"
          type="number" inputMode="numeric" min={min} max="9999" value={value} onChange={e=>set(e.target.value)} />
      </label>)}
    </div>
    <div className="mt-5" aria-live="polite">
      {valid ? <>
        <p className="text-lg font-bold">必要数は{total}足（左右合わせて{total * 2}枚）</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {[5,20,50].map(size => {
            const bags = Math.ceil(total / size);
            return <div key={size} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 sm:grid">
              <span>{size}足入りなら</span>
              <strong className="text-xl text-emerald-900">{bags}袋</strong>
              <span className="text-sm">余り{bags * size - total}足</span>
            </div>;
          })}
        </div>
      </> : <p>人数と使用数は1以上、予備は0以上の整数で、それぞれ9,999まで入力してください。</p>}
    </div>
    <p className="mt-4 text-sm leading-6">同じ仕様・サイズを使える人の分をまとめて計算します。左右1組を1足とし、いずれかの袋だけでそろえる場合の試算です。</p>
  </div>;
}
