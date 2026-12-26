"use client";

import { useState } from "react";
import { Memo } from "./field-planners";

const panel = "rounded-2xl bg-[#edf5f0] p-4 text-emerald-950 sm:p-7";
const reset = "min-h-11 cursor-pointer text-sm font-semibold underline underline-offset-4";
const field = "mt-1 min-h-12 w-full rounded-lg border border-emerald-900/30 bg-white px-3 text-base font-medium";
const initial = { length: "5", slope: "2", reading: "1250", direction: "down", count: "5" };

function numberOf(value: string) {
  const normalized = value.normalize("NFKC").trim();
  return /^\d{1,6}(?:\.\d{1,3})?$/.test(normalized) ? Number(normalized) : NaN;
}

function format(n: number) {
  return String(Math.round(n * 1000) / 1000);
}

export function SlopePlanner() {
  const [values, set] = useState(initial);
  const length = numberOf(values.length);
  const slope = numberOf(values.slope);
  const reading = numberOf(values.reading);
  const count = Number(values.count);
  const down = values.direction === "down";
  const diff = length * slope * 10;
  const end = reading + (down ? diff : -diff);
  const valid = length > 0 && slope >= 0 && reading > 0;
  const rows = Array.from({ length: count + 1 }, (_, i) => {
    const delta = (down ? -1 : 1) * diff * i / count;
    return [format(length * i / count), (delta > 0 ? "+" : "") + format(delta), format(reading - delta)];
  });
  return <div className={panel} data-field-panel="">
    <p className="font-bold">水平に据えた回転レーザー用</p>
    <p className="mb-5 text-sm leading-6">始点から終点へ一定の勾配で計算します。整数は6桁、小数は3桁まで、向きは「上り・下り」で選びます。</p>
    <div className="grid gap-4 text-sm font-bold sm:grid-cols-3">
      {([["length", "水平距離（m）"], ["slope", "勾配（％）"], ["reading", "始点のスタッフ読み（mm）"]] as const).map(([key, label]) =>
        <label key={key}>{label}<input className={field} inputMode="decimal" value={values[key]}
          onChange={e => set({ ...values, [key]: e.target.value })} /></label>)}
      <label>始点から見た向き<select className={field} value={values.direction} onChange={e => set({ ...values, direction: e.target.value })}>
        <option value="down">下り</option><option value="up">上り</option>
      </select></label>
      <label>区間の分け方<select className={field} value={values.count} onChange={e => set({ ...values, count: e.target.value })}>
        {[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n === 1 ? "始点と終点だけ" : n + "等分"}</option>)}
      </select></label>
      <button type="button" className={reset + " self-end"} onClick={() => set(initial)}>例に戻す</button>
    </div>
    <div aria-live="polite" className="mt-5 text-lg font-bold">
      {!valid ? "距離と読みに正の数を、勾配には0以上の数を入力してください。単位や記号は不要です。" :
        end <= 0 ? "終点の目標読みが0以下になります。始点の読みと勾配の向き、機器の設置高さを見直してください。" :
        <p className="flex flex-wrap gap-x-5"><span>高低差 {format(diff)}mm</span><span>終点の目標読み {format(end)}mm</span></p>}
    </div>
    {valid && end > 0 && <>
      <table className="mt-4 w-full table-fixed bg-white text-right text-[13px] tabular-nums [overflow-wrap:anywhere] sm:text-base">
        <thead className="bg-emerald-900 text-white"><tr>{["始点から（m）", "高低差（mm）", "目標読み（mm）"].map(label => <th className="p-2 leading-5" key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(([x, delta, target], i) => <tr key={i} className="border-b border-emerald-900/10">
          <th scope="row" className="p-2">{x}</th><td className="p-2">{delta}</td><td className="p-2 font-bold">{target}</td>
        </tr>)}</tbody>
      </table>
      <p className="mt-3 text-sm leading-6">表は小数第3位までの表示です。機器の精度や施工の許容差とは別です。すべての読みがスタッフと受光器の可動範囲内か確認してください。</p>
      <Memo text={"水平距離" + length + "m、" + (slope === 0 ? "水平" : (down ? "下り" : "上り") + slope + "％") + "、高低差" + format(diff) + "mm。水平なレーザー面で始点の読み" + reading + "mm、終点の読み" + format(end) + "mmを想定しています。\nこの範囲で使えるスタッフと受光器、ホルダー、三脚を含む測量器具の手配について相談したいです。"} />
    </>}
  </div>;
}

const locations = [
  ["人が通る側に飛ぶ", "通路側の区画と火花用衝立。幅・高さ、脚の出幅、固定方法"],
  ["床や設備の下へ落ちる", "床で火花を受けられる製品の適否。跳ね返りと端部の処理"],
  ["開口部・配管の貫通部がある", "隙間からの回り込み、裏側・下階での確認、養生方法"],
  ["周囲の設備を動かせない", "設備の材質と耐熱性、養生できない箇所、別の工法の検討"],
  ["屋外で風の影響がある", "風向きの変化、衝立の転倒防止、使用制限と作業中止条件"],
];

export function SparkMemo() {
  const [selected, set] = useState<number[]>([0, 1]);
  return <div className={panel} data-field-panel="">
    <fieldset>
      <legend className="font-bold">作業場所で気になる点を選択</legend>
      <p className="mb-3 mt-1 text-sm leading-6">初期表示は通路に面した工場の例です。選んだ項目を問い合わせ用の文章にします。作業の可否や安全な距離は判定しません。</p>
      {locations.map(([label], i) => <label className="flex min-h-12 cursor-pointer items-center gap-3 border-t border-emerald-900/15 py-2 text-base font-semibold" key={label}>
        <input type="checkbox" checked={selected.includes(i)} className="size-5 shrink-0 accent-emerald-800"
          onChange={e => set(e.target.checked ? [...selected, i] : selected.filter(n => n !== i))} />
        {label}
      </label>)}
    </fieldset>
    <button className={reset} type="button" onClick={() => set([])}>選択をクリア</button>
    {selected.length > 0 ? <Memo text={"金属をディスクグラインダーで研削します。次の条件で、使用できる養生用品や手配の可否を相談したいです。\n" +
      locations.filter((_, i) => selected.includes(i)).map(([name, request]) => "・" + name + "場合の確認事項　" + request).join("\n") +
      "\n作業場所の写真・寸法、作業日、必要数は別途お伝えします。"} /> :
      <p role="status" className="text-sm">該当する条件を選ぶとメモが表示されます。</p>}
  </div>;
}
