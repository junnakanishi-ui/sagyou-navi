"use client";

import { useState } from "react";
import { SafetyGuideLink } from "./safety-guide-link";

const stands = [
  ["A1 片面",644,440,"040154","PGSK-A1KS-G"],
  ["A1 両面",644,575,"040153","PGSK-A1RS-G"],
  ["B1 片面",778,480,"040136","PGSK-B1KS-G"],
  ["B1 両面",778,670,"6300020343","PGSK-B1RS-G"],
  ["A1 ロウ片面",644,395,"040152","PGSK-A1LKS-G"],
  ["A1 ロウ両面",644,510,"6300020359","PGSK-A1LRS-G"],
  ["B1 ロウ片面",778,750,"040128","PGSK-B1LKB-G"],
  ["B1 ロウ両面",778,1130,"6300020335","PGSK-B1LRB-G"],
] as const;

function difference(mm: number) {
  return mm === 0 ? "余りなし" : Math.abs(mm) + "mm" + (mm > 0 ? "余り" : "不足");
}

export function StandFootprint({ slug }: { slug: string }) {
  const [width, setWidth] = useState("800");
  const [depth, setDepth] = useState("550");
  const valid = [width, depth].every(value => Number.isInteger(+value) && +value > 0 && +value <= 99999);
  return <div data-field-panel="" className="rounded-2xl bg-emerald-950/5 p-4 text-base sm:p-6">
    <p className="mb-3 text-sm">通路・ドアの動き・必要な余白を除いた長方形を測ります。1cmは10mmです。</p>
    <div className="grid gap-3 sm:grid-cols-2">
      {[{ label: "使える幅（mm）", value: width, set: setWidth },{ label: "使える奥行き（mm）", value: depth, set: setDepth }].map(({label,value,set}) =>
        <label key={label} className="font-bold">{label}
          <input className="mt-1 block min-h-12 w-full rounded-lg border border-emerald-900/40 bg-white px-3 text-lg"
            type="number" inputMode="numeric" min="1" max="99999" value={value} onChange={event=>set(event.target.value)} />
        </label>)}
    </div>
    <div className="mt-5" aria-live="polite">
      {valid ? <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stands.map(([name,w,d,id,model])=>{
          const x = +width - w, y = +depth - d;
          const inside = x >= 0 && y >= 0;
          const gc = id.length === 10;
          return <div key={id} className="flex flex-col rounded-lg bg-white p-3 text-[15px] leading-7">
            <div className="flex flex-wrap items-center justify-between gap-x-2 font-bold">
              <span>{name}</span>
              <span className={inside ? "text-emerald-800" : "text-red-800"}>{inside ? "寸法内" : "不足あり"}</span>
            </div>
            <p className="text-sm text-gray-600">幅{w} × 奥行{d}mm</p>
            <p className="mt-2">幅は{difference(x)}<br/>奥行は{difference(y)}</p>
            <p className="text-sm font-semibold">{model}</p>
            <SafetyGuideLink article={slug} placement={"fit-"+(gc ? "gc" : "yahoo")+"-"+id} sponsored
              destination={gc ? "https://www.gc-select.com/products/"+id : "https://store.shopping.yahoo.co.jp/signcity-yshop/"+id+".html"}
              className="mt-3 grid min-h-11 place-items-center rounded-md bg-emerald-900 p-2 text-center text-sm font-semibold text-white">
              {gc ? "GCセレクト" : "Yahoo!店"}で見る ↗
            </SafetyGuideLink>
          </div>;
        })}
      </div> : <p>幅と奥行きを1〜99,999の整数で入力してください。</p>}
    </div>
    <p className="mt-4 text-sm leading-6">掲載8品番の本体外寸だけを比較します。寸法内でも余りがない場合は、採寸の誤差や付属品により収まらないことがあります。</p>
  </div>;
}
