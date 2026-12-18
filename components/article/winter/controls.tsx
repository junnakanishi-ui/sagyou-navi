"use client";

import { useEffect, useRef, useState } from "react";
import { snowLinks, winterGuides, type WinterTopic } from "@/lib/winter-guides";
import { SafetyGuideLink } from "../safety-guide-link";
import type { Tool } from "./products";

export function WinterBar({ topic }: { topic: WinterTopic }) {
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      el.hidden = visible.size > 0;
    });
    document.querySelectorAll("[data-winter-links]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [topic]);
  const poles = topic === "poles";
  return <nav ref={bar} hidden aria-label="除雪用品を探す" className="fixed inset-x-0 bottom-0 z-50 bg-[#102f47] pb-[env(safe-area-inset-bottom)]">
    <div className="mx-auto flex max-w-[890px] justify-center gap-2 p-2 text-center text-xs font-bold text-white sm:text-base">
      <a className="flex min-h-12 flex-1 items-center justify-center rounded-lg border border-white/60" href="#products">{poles ? "商品を比較" : "ダンプ8点"} ↓</a>
      {poles ? <SafetyGuideLink destination={snowLinks.poles} article={winterGuides.poles.slug} placement="sticky-poles" className="flex flex-1 items-center justify-center rounded-lg bg-white text-sky-950">ポール一覧 ↗</SafetyGuideLink>
        : <a href="#shovels" className="flex flex-1 items-center justify-center rounded-lg bg-white text-sky-950">雪スコ4点 ↓</a>}
      <SafetyGuideLink destination={snowLinks.winter} article={winterGuides[topic].slug} placement="sticky-winter" className="flex flex-1 items-center justify-center rounded-lg bg-amber-300 text-sky-950">防寒対策品 ↗</SafetyGuideLink>
    </div>
  </nav>;
}

export function PackCounter() {
  const [count, setCount] = useState("13");
  const value = count.normalize("NFKC").trim();
  const n = Number(value);
  return <div className="winter-widget" data-winter-links="">
    <label>予備を含む必要本数 <input type="text" inputMode="numeric" value={count} onChange={e => setCount(e.target.value)} /> 本</label>
    <output aria-live="polite">
      {/^[0-9]+$/.test(value) && n > 0 && n <= 9999 ? [1, 5, 10].map(unit => {
        const packs = Math.ceil(n / unit);
        return <span key={unit}>{unit === 1 ? "単品" : unit + "本組"}<strong>{packs}{unit === 1 ? "本" : "組"}</strong>計{packs * unit}本<br />余り{packs * unit - n}本</span>;
      }) : "1〜9999の整数を入力してください。"}
    </output>
  </div>;
}

export function ToolCompare({ tools }: { tools: Tool[] }) {
  const [ids, setIds] = useState(["187084", "187085"]);
  const pair = ids.map(id => tools.find(t => t.id === id)!);
  const rows = [["刃先幅", "width"], ["刃先長", "blade"], ["全長", "length"], ["重量", "weight"]] as const;
  return <div className="winter-widget" data-winter-links="">
    <div className="winter-pair">
      {ids.map((id,i) => <label key={i}>商品 {i+1}
        <select value={id} onChange={e => setIds(ids.map((old,j) => i === j ? e.target.value : old))}>
          {tools.map(t => <option key={t.id} value={t.id}>{t.model}　{t.name}</option>)}
        </select>
      </label>)}
    </div>
    <table aria-label="選んだ2商品の寸法と本体重量">
      <thead><tr><th>比較項目</th>{pair.map((t,i) => <th key={i}>{t.model}</th>)}<th>差</th></tr></thead>
      <tbody>{rows.map(([name,key]) => <tr key={key}><th scope="row">{name}<br />({key === "weight" ? "kg" : "mm"})</th>
        {pair.map((t,i) => <td key={i}>{t[key]}</td>)}<td>{Math.round(Math.abs(pair[0][key]-pair[1][key])*10)/10}</td></tr>)}</tbody>
    </table>
    <div className="winter-pair">{pair.map((t,i) => <a key={i} href={"#item-" + t.id}>{t.model}の写真へ</a>)}</div>
  </div>;
}
