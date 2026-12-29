"use client";

import { useState } from "react";
import { Memo } from "./field-planners";

const rows = [
  {label:"GC型・GL型など", cells:2},
  {label:"G&R・G&Rロング", cells:3},
];
const example = ["4","1","2","1"];

export function BatonBatteries() {
  const [values, setValues] = useState(example);
  const quantities = values.map(v => v.normalize("NFKC").trim());
  const valid = quantities.every(v => /^\d{1,4}$/.test(v)) && quantities.some(v => Number(v) > 0);
  const [two, spareTwo, three, spareThree] = quantities.map(Number);
  const initial = two * 2 + three * 3;
  const spare = spareTwo * 2 + spareThree * 3;
  const sets = [
    "単2形2本の機種　初回" + two + "台分・交換用" + spareTwo + "組",
    "単2形3本の機種　初回" + three + "台分・交換用" + spareThree + "組",
  ];
  const result = "初回" + initial + "本 ＋ 交換用" + spare + "本 ＝ 単2形 計" + (initial + spare) + "本";

  return <div data-field-panel="" className="rounded-2xl bg-emerald-50 p-4 sm:p-7">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="font-bold">単2形乾電池の準備数</p>
      <button className="min-h-11 cursor-pointer text-sm underline underline-offset-4" type="button" onClick={() => setValues(example)}>記入例に戻す</button>
    </div>
    <p className="mb-3 text-sm leading-6">交換用1組は誘導棒1本の電池を全部替える分です。不要な欄には0を入力します。</p>
    {rows.map(({label,cells},i) =>
      <fieldset className="mb-4" key={cells}>
        <legend className="font-bold text-emerald-950">単2形 × {cells}本<span className="ml-2 inline-block text-sm font-normal">{label}</span></legend>
        <div className="grid grid-cols-2 gap-3">
          {["初回（台）","交換用（組）"].map((title,j) => {
            const index = i * 2 + j;
            return <label key={title} className="text-sm">{title}
              <input inputMode="numeric" className="mt-1 block w-full rounded-lg border border-emerald-800/40 bg-white p-2 text-lg"
                value={values[index]} onChange={e => setValues(values.map((v,k) => k === index ? e.target.value : v))}/>
            </label>;
          })}
        </div>
      </fieldset>)}
    <div aria-live="polite" className="rounded-xl bg-emerald-950 p-4 text-white">
      {valid ? <><p className="font-bold text-yellow-300">{result}</p>
        <p className="mt-1 text-sm leading-6">2本組が{two + spareTwo}組、3本組が{three + spareThree}組。種類・銘柄の指定は機種ごとに確認してください。</p></> :
        <p>各欄を0〜9999の整数で入力し、少なくとも1台分または1組を指定してください。</p>}
    </div>
    {valid && <Memo text={[
      "交通誘導棒の電池について、下記の準備を予定しています。", ...sets, result,
      "本体の品番・借りたい本数（　）／場所・納品日・回収日（　）",
      "貸出品に含まれる電池の有無と種類、追加で必要な電池の費用を教えてください。",
    ].join("\n")}/>}
  </div>;
}
