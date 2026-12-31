"use client";

import { useState } from "react";

export function ShelfMap() {
  const [reverse, setReverse] = useState(false);
  const order = reverse ? ["03", "02", "01"] : ["01", "02", "03"];
  const [left, right] = reverse ? ["B", "A"] : ["A", "B"];
  function rack(row: string, bay: string) {
    const code = row + "-" + bay;
    return <span className={"rounded-lg p-3 text-center font-bold " + (code === "B-02" ? "bg-yellow-300 text-emerald-950" : "bg-white")} key={code}>{code}</span>;
  }
  return <figure data-field-panel="" className="rounded-2xl bg-emerald-950/5 p-4 sm:p-7">
    <figcaption className="text-center font-bold">B-02-03 を探すなら、どちら側？</figcaption>
    <div className="mx-auto my-4 grid max-w-md grid-cols-2 gap-2">
      {["入口から入る", "奥から戻る"].map((label, index) =>
        <button type="button" key={label} aria-pressed={reverse === !!index} onClick={() => setReverse(!!index)}
          className="min-h-12 rounded-lg border border-emerald-900 bg-white text-base font-bold text-emerald-950 aria-pressed:bg-emerald-900 aria-pressed:text-white">{label}</button>)}
    </div>
    <div className="mx-auto max-w-md text-center text-base text-emerald-950" aria-live="polite">
      <p>{reverse ? "入口" : "奥"}</p>
      {[...order].reverse().map(bay => <div key={bay} className="my-2 grid grid-cols-[1fr_3rem_1fr] items-center">
        {rack(left, bay)}<span aria-hidden="true">↑</span>{rack(right, bay)}
      </div>)}
      <p>現在地（{reverse ? "奥" : "入口"}）</p>
      <p className="mt-4 font-bold">{reverse ? "左" : "右"}の列、黄色の B-02 の下から3段目です。</p>
    </div>
  </figure>;
}
