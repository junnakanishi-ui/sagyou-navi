"use client";

import { useState } from "react";
import { Memo } from "./field-planners";

const example = ["3", "0", "2", "1"];
const configurations = [
  ["both", "両工区で同時に使う"],
  ["reuse", "使用期間が重ならず、移設できる"],
] as const;

export function GuardrailPlanner() {
  const [values, setValues] = useState(example);
  const [reuse, setReuse] = useState(false);
  const [a3, a5, b3, b5] = values.map(v => /^\d{1,4}$/.test(v.normalize("NFKC").trim()) ? Number(v.normalize("NFKC")) : NaN);
  const count = (a: number, b: number) => reuse ? Math.max(a, b) : a + b;
  const three = count(a3, b3);
  const five = count(a5, b5);
  const valid = Number.isFinite(three + five) && three + five > 0;
  const format = (a: number, b: number) => "3m材 " + a + "基、5m材 " + b + "基";
  const result = format(three, five);
  const weight = (a: number, b: number) => "約" + (a * 330 + b * 550).toLocaleString("ja-JP") + "kg";
  const siteWeights = "A工区 " + weight(a3, a5) + " ／ B工区 " + weight(b3, b5);
  const condition = configurations[reuse ? 1 : 0][1];

  return <div data-field-panel="" className="rounded-2xl bg-[#edf5f0] p-4 sm:p-7">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="font-bold">工区ごとの本体数（基）</p>
      <button className="min-h-11 cursor-pointer text-sm underline underline-offset-4" type="button"
        onClick={() => {setValues(example); setReuse(false);}}>記入例に戻す</button>
    </div>
    <p className="text-sm leading-6">最初はA工区9m、B工区11mの例です。使わない欄には0を入力してください。</p>
    <div className="my-4 grid grid-cols-2 gap-3 md:grid-cols-4">
      {["A工区・3m", "A工区・5m", "B工区・3m", "B工区・5m"].map((label, i) =>
        <label key={label} className="text-sm font-bold">{label}
          <input className="mt-1 block w-full rounded-lg border border-emerald-800/40 bg-white px-3 py-2 text-lg" inputMode="numeric"
            value={values[i]} onChange={e => setValues(values.map((v, j) => i === j ? e.target.value : v))} />
        </label>)}
    </div>
    <fieldset>
      <legend className="text-base font-bold">貸出期間と移設条件</legend>
      {configurations.map(([key, label]) =>
        <label key={key} className="flex min-h-11 cursor-pointer items-center gap-2 text-base leading-6">
          <input type="radio" name="rail-term" checked={reuse === (key === "reuse")} onChange={() => setReuse(key === "reuse")} className="size-5 shrink-0 accent-emerald-800" />
          {label}
        </label>)}
    </fieldset>
    <div aria-live="polite" className="mt-4 rounded-xl bg-emerald-950 p-4 text-white">
      {valid ? <>
        <p className="text-sm">手配する本体の比較例</p>
        <p className="text-xl font-bold text-yellow-300">{result}</p>
        <p className="text-base">計{three + five}基 ／ 貸出分の本体合計 {weight(three, five)}</p>
        <p className="text-sm">各工区で使う本体の重量（部材別）<br/>{siteWeights}</p>
        <p className="mt-2 text-sm leading-6">{reuse ? "規格ごとに多い方の数を借りて使い回す想定。移設と保管の費用は別途確認します。" : "各規格のA工区とB工区の本体数を合算しています。"}</p>
      </> : <p>各欄に0〜9999の整数を入力し、合計を1基以上にしてください。</p>}
    </div>
    {valid && <Memo text={[
      "仮設ガードレールのレンタル見積もりをお願いします。",
      "A工区　" + format(a3, a5) + "／期間（　）",
      "B工区　" + format(b3, b5) + "／期間（　）",
      condition + "想定で、貸出希望は" + result + "です。",
      "各工区の使用分は" + siteWeights + "、貸出希望分は計" + weight(three, five) + "（本体のみの概算）です。",
      "現場所在地（　）／納品・回収希望日（　）",
      "図面の指定・出入口・端部（　）／荷下ろし条件（　）",
      "連結部材、運搬、延長時の料金を分けてご提示ください。",
    ].join("\n")} />}
  </div>;
}
