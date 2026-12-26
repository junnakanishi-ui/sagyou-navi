"use client";

import { useState } from "react";

export function Memo({ text }: { text: string }) {
  const [copied, setCopied] = useState("");
  const [failed, setFailed] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(text);
    } catch {
      setFailed(true);
      setCopied("");
    }
  }
  return <div className="mt-5 border-t border-emerald-900/20 pt-4">
    <p className="mb-2 text-sm font-bold">相談用メモ</p>
    <p className="select-all whitespace-pre-line rounded-lg bg-white p-4 text-[15px] leading-7">{text}</p>
    <button type="button" onClick={copy} className="mt-3 min-h-11 cursor-pointer rounded-lg border border-emerald-900 px-4 text-sm font-bold text-emerald-950 hover:bg-white">
      メモをコピー
    </button>
    <span className="ml-2 text-sm" role="status">{failed ? "メモの文字を選択してコピーしてください。" : copied === text ? "コピーしました" : ""}</span>
    <p className="mt-2 text-xs leading-5">入力内容は自動送信されません。相談先でメモを貼り付けてお使いください。</p>
  </div>;
}

const initialBars = [true, true, false, true, false, false];
const panel = "rounded-2xl bg-[#edf5f0] p-4 text-emerald-950 sm:p-7";
const reset = "min-h-11 cursor-pointer text-sm underline underline-offset-4";

export function ConePlanner() {
  const [bars, setBars] = useState(initialBars);
  const total = bars.filter(Boolean).length;
  const groups: number[] = [];
  bars.forEach((on, i) => {
    if (on && !bars[i - 1]) groups.push(1);
    else if (on) groups[groups.length - 1]++;
  });
  const runs = groups.length;
  const cones = total + runs;
  return <div className={panel} data-field-panel="">
    <p className="font-bold">バーを掛けたい区間を選んでください</p>
    <p className="mt-1 text-sm leading-6">1区間はバー1本分です。駐車枠の幅とは異なります。隣り合うバーは中央のコーンを共有します。</p>
    <div className="mt-5 grid grid-cols-6 px-2">
      {bars.map((on, i) => <button type="button" key={i} aria-pressed={on} aria-label={"区間" + (i + 1) + "のバー"}
        className="relative min-h-24 cursor-pointer border-x border-dashed border-emerald-900/25 pt-1 text-sm hover:bg-emerald-100 focus-visible:z-10"
        onClick={() => setBars(prev => prev.map((b, n) => n === i ? !b : b))}>
        {i + 1}
        <span className="relative my-4 block h-2">
          <span className={"absolute inset-0 " + (on ? "bg-[repeating-linear-gradient(120deg,#243b34_0_8px,#facb26_8px_16px)]" : "border-t border-dashed border-gray-400")} />
          {on && !bars[i - 1] && <span className="absolute -left-2 -top-1 z-10 size-4 rounded-full border-2 border-white bg-orange-600 ring-1 ring-orange-700" />}
          {on && <span className="absolute -right-2 -top-1 z-10 size-4 rounded-full border-2 border-white bg-orange-600 ring-1 ring-orange-700" />}
        </span>
        <span className={"text-xs sm:text-sm " + (on ? "font-bold" : "text-gray-600")}>{on ? "あり" : "空き"}</span>
      </button>)}
    </div>
    <div className="flex items-center justify-between gap-2 text-xs">
      <span>● オレンジの丸がコーン</span>
      <button type="button" className={reset} onClick={() => setBars(initialBars)}>例に戻す</button>
    </div>
    <p aria-live="polite" className="mt-3 text-lg font-bold sm:text-2xl">コーン {cones}本　バー {total}本　列数 {runs}列</p>
    <p className="text-sm leading-6">本体ごとに重りを1枚ずつ使う場合は{cones}枚。独立した目印や予備品は別に足します。</p>
    {total > 0 && <Memo text={"駐車場の区画用に、バー" + total + "本（" + runs + "列）、コーン" + cones + "本を検討中です。重りは各1枚なら" + cones + "枚です。\n列ごとのバーの内訳は" + groups.join("本、") + "本。実測した長さと手持ち品を照合し、必要数を相談したいです。"} />}
  </div>;
}

// Half-hour slots from 16:00 until 10:00 the following morning.
const ticks = Array.from({ length: 37 }, (_, i) => i);
function clock(i: number) {
  const hour = 16 + Math.floor(i / 2);
  return (hour >= 24 ? "翌" : "") + hour % 24 + (i % 2 ? ":30" : ":00");
}
function duration(slots: number) {
  return (slots >= 2 ? Math.floor(slots / 2) + "時間" : "") + (slots % 2 ? "30分" : "");
}
const initialLights = [
  { name: "搬入口", start: 3, end: 7, on: true },
  { name: "通路", start: 3, end: 23, on: true },
  { name: "作業場所", start: 6, end: 22, on: true },
];

export function LightPlanner() {
  const [zones, setZones] = useState(initialLights);
  const active = zones.filter(z => z.on);
  const counts = ticks.map(i => active.filter(z => z.start <= i && i < z.end).length);
  const peak = Math.max(...counts);
  const first = counts.indexOf(peak);
  const until = counts.findIndex((n, i) => i > first && n < peak);
  const longest = Math.max(0, ...active.map(z => z.end - z.start));
  const summary = peak ? "最初のピークは" + clock(first) + "〜" + clock(until) + "、同時に" + peak + "か所。最長の連続点灯は" + duration(longest) + "です。" : "";
  const select = "min-h-11 min-w-0 flex-1 rounded-lg border border-emerald-800/30 bg-white px-1 text-sm";
  return <div className={panel} data-field-panel="">
    <p className="font-bold">場所ごとに点灯と消灯の時刻を選択</p>
    <p className="mt-1 text-sm leading-6">16時から翌10時まで、30分単位で設定できます。点灯を元の消灯時刻以降に変えると、消灯は点灯の30分後になります。不要な場所はチェックを外してください。</p>
    <div className="mt-5 flex justify-between text-xs"><span>16時</span><span>22時</span><span>翌4時</span><span>翌10時</span></div>
    {zones.map(({ name, start, end, on }, i) => {
      function update(patch: Partial<typeof initialLights[number]>) {
        setZones(prev => prev.map((item, j) => i === j ? { ...item, ...patch } : item));
      }
      return <div key={name} className="mb-5 mt-2">
        <div className="h-3 overflow-hidden rounded-md bg-emerald-900/10" aria-hidden="true">
          {on && <div className="h-full rounded-md bg-emerald-700" style={{ marginLeft: start / 36 * 100 + "%", width: (end - start) / 36 * 100 + "%" }} />}
        </div>
        <div className="mt-2 items-center gap-4 sm:flex">
          <label className="flex min-h-10 items-center gap-2 text-base font-bold sm:w-32">
            <input type="checkbox" className="size-5 accent-emerald-800" checked={on} onChange={e => update({ on: e.target.checked })} />
            {name}
          </label>
          {on && <>
            <div className="flex max-w-sm flex-1 items-center gap-1">
              <select className={select} aria-label={name + "の点灯時刻"} value={start}
                onChange={e => { const next = Number(e.target.value); update({ start: next, end: Math.max(next + 1, end) }); }}>
                {ticks.slice(0, -1).map(t => <option key={t} value={t}>{clock(t)}</option>)}
              </select>〜
              <select className={select} aria-label={name + "の消灯時刻"} value={end}
                onChange={e => update({ end: Number(e.target.value) })}>
                {ticks.slice(start + 1).map(t => <option key={t} value={t}>{clock(t)}</option>)}
              </select>
            </div>
            <p className="text-right text-sm">{duration(end - start)}</p>
          </>}
        </div>
      </div>;
    })}
    <button type="button" className={reset} onClick={() => setZones(initialLights)}>例に戻す</button>
    <p aria-live="polite" className="text-lg font-bold sm:text-xl">{summary || "点灯する場所を選択してください。"}</p>
    <p className="mt-2 text-sm leading-6">照明の移動時間や必要な照度は計算に含みません。場所の数から必要台数を確定することはできません。</p>
    {peak > 0 && <Memo text={active.map(z => z.name + " " + clock(z.start) + "〜" + clock(z.end)).join("、") + "。\n" + summary + "\n現場の広さと作業内容に合う機種・台数、予備機と充電方法を相談したいです。"} />}
  </div>;
}
