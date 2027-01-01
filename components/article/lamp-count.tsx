"use client";

import { useId, useState } from "react";

const mounts = ["コーン", "単管", "看板枠"];
const fields = ["図面の灯数", "使える組数"];
const example = [["8", "3"], ["4", "1"], ["2", "0"]];

export function LampCount() {
  const [values, setValues] = useState(example);
  const note = useId();
  const counts = values.map(row => row.map(value => {
    const text = value.normalize("NFKC").trim();
    return /^\d{1,4}$/.test(text) ? Number(text) : NaN;
  }));
  const needed = counts.map(([plan, stock]) => Math.max(0, plan - stock));
  const total = needed.reduce((sum, value) => sum + value, 0);
  return <div data-field-panel="" className="rounded-2xl bg-emerald-50 p-3 text-sm sm:p-6 sm:text-base">
    <p id={note} className="mb-4 leading-6">同じ取付先で交換できる組み合わせだけを入力します。使える組数は灯具と必要な金具がそろった分です。各欄は0〜9999の整数です。</p>
    <div className="grid grid-cols-[1fr_1fr_1fr_.8fr] items-center gap-x-2 gap-y-3 text-center">
      {["取付先", ...fields, "不足"].map(title => <span className="font-bold" key={title}>{title}</span>)}
      {mounts.map((name, i) => <div key={name} className="contents">
        <span>{name}</span>
        {fields.map((label, j) => <input key={label} inputMode="numeric" aria-label={name + "の" + label}
          aria-invalid={Number.isNaN(counts[i][j])} aria-describedby={note}
          className="min-h-11 w-full rounded-lg border border-emerald-800/40 bg-white text-center text-base aria-invalid:border-red-700"
          value={values[i][j]} onChange={event => {
            const value = event.target.value;
            setValues(previous => previous.map((row, r) => r === i ? row.map((v, c) => c === j ? value : v) : row));
          }}/>)}
        <strong>{Number.isNaN(needed[i]) ? "—" : needed[i] + "組"}</strong>
      </div>)}
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/30 pt-3">
      <output className="font-bold" aria-live="polite">{Number.isNaN(total)
        ? "空欄や数字を確認してください"
        : "追加で必要な分は合計" + total + "組"}</output>
      <button type="button" className="min-h-11 px-2 underline underline-offset-4" onClick={() => setValues(example)}>例に戻す</button>
    </div>
  </div>;
}
