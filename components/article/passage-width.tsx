"use client";

import { useState } from "react";
import { Memo } from "./field-planners";

const example = ["1800", "240", "160"];
const labels = ["基準線の間隔", "左からの張り出し", "右からの張り出し"];

export function PassageWidth() {
  const [values, setValues] = useState(example);
  const [width, left, right] = values.map(value => {
    const s = value.normalize("NFKC").trim();
    return /^\d{1,5}$/.test(s) ? Number(s) : NaN;
  });
  const clear = width - left - right;
  const valid = width > 0 && Number.isFinite(clear) && clear >= 0;
  const result = width + " − " + left + " − " + right + " ＝ " + clear + "mm";

  return <div className="rounded-xl bg-emerald-50 p-4 sm:p-6" data-field-panel="">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <strong>同じ断面で測った幅を入力（mm）</strong>
      <button type="button" className="min-h-11 cursor-pointer text-sm underline" onClick={() => setValues(example)}>記入例に戻す</button>
    </div>
    <div className="my-4 grid gap-3 sm:grid-cols-3">
      {labels.map((label,i) => <label key={label} className="text-sm font-bold">{label}
        <input inputMode="numeric" className="mt-1 block w-full rounded-lg border border-emerald-800/40 bg-white px-3 py-2 text-lg"
          value={values[i]} onChange={e=>setValues(values.map((v,j)=>i===j ? e.target.value : v))}/>
      </label>)}
    </div>
    <div aria-live="polite">
      {valid ? <>
        <div className="flex h-9 overflow-hidden rounded-md bg-emerald-700" aria-hidden="true">
          <div className="bg-amber-400" style={{width:left/width*100+"%"}}/>
          <div className="flex-1"/>
          <div className="bg-amber-400" style={{width:right/width*100+"%"}}/>
        </div>
        <p className="mt-2 text-sm">黄は左右の張り出し、緑はその間に残る幅です。</p>
        <p className="text-lg font-bold text-emerald-950">{result}</p>
      </> : <p>各欄に0〜99999の整数を入力してください。基準線の間隔は1mm以上で、左右の張り出しの合計以上にしてください。</p>}
    </div>
    <p className="text-sm leading-6">張り出しがない側は0です。結果は寸法の差で、通行の可否や基準への適合を判定するものではありません。</p>
    {valid && <Memo text={[
      "仮通路の柵のレンタルについて相談します。",
      "現場・使用期間（　）／図面の名称と種別（　）",
      "区間別の長さ（　）／開口・端部の位置（　）",
      "最も狭い箇所の試算（基準線間隔 − 左 − 右） " + result,
      "計画で必要な幅（　）／設置面と既設物（　）",
      "脚・基礎・連結材を含む寸法図と、搬入・回収条件をお願いします。",
    ].join("\n")}/>}
  </div>;
}
