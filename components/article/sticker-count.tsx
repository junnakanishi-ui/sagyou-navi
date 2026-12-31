"use client";

import { useState } from "react";

export function StickerCount() {
  const [bays, setBays] = useState("7");
  const [sides, setSides] = useState(2);
  const value = bays.trim().normalize("NFKC");
  const count = Number(value);
  const valid = /^\d+$/.test(value) && count >= 1 && count <= 9999;
  const total = count * sides;
  const packs = Math.ceil(total / 4);
  const rest = packs % 3;
  const combination = [Math.floor(packs / 3) && "12枚入り×" + Math.floor(packs / 3), rest && (rest * 4) + "枚入り×1"].filter(Boolean).join(" ＋ ");

  return <div data-field-panel="" className="space-y-4 rounded-2xl bg-[#eef5f1] p-4 sm:p-6">
    <div className="flex flex-wrap items-end gap-4 text-base font-bold">
      <label>同じ表示の区画数
        <input className="mt-2 block w-36 rounded-md border border-emerald-900/50 bg-white p-3" inputMode="numeric" value={bays} onChange={e=>setBays(e.target.value)} aria-invalid={!valid}/>
      </label>
      <label>1区画に貼る枚数
        <select className="mt-2 block rounded-md border border-emerald-900/50 bg-white p-3" value={sides} onChange={e=>setSides(Number(e.target.value))}>
          <option value={1}>片側に1枚</option><option value={2}>左右に計2枚</option>
        </select>
      </label>
    </div>
    <div role="status" aria-atomic="true" className="rounded-xl bg-white p-4">
      {valid ? <>
        <strong className="text-xl text-emerald-950">{count}区画 × {sides}枚 ＝ {total}枚</strong>
        <p className="mt-1 font-bold">{combination}</p>
        <p>合計{packs*4}枚を購入すると、余りは{packs*4-total}枚です。</p>
      </> : <p>区画数を1〜9,999の整数で入力してください。</p>}
    </div>
    <p className="text-sm leading-6">同じ文言の4・8・12枚入りを組み合わせ、余りが最少の中から袋数の少ない例を表示します。価格や送料は計算に含みません。</p>
  </div>;
}
