"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { fanGuide } from "@/lib/industrial-fan";

const scenes = [
  ["工事現場", "仮設休憩所", "作業区画", "工期延長や工区の移動、粉じんの影響も相談したいです。"],
  ["工場・倉庫", "梱包台", "入出荷口", "棚の配置や搬送車両の通路を考慮した機種と置き方を相談したいです。"],
  ["屋外イベント", "受付", "待機列", "屋外で使える機種、雨天時の対応、搬入・回収時刻と中止料を確認したいです。"],
];
type Row = { area: string; units: string; watts: string };
const empty: Row = { area: "", units: "", watts: "" };

function value(raw: string, hours = false) {
  const text = raw.normalize("NFKC").trim();
  if (!text) return null;
  const n = Number(text);
  const valid = hours ? /^\d+(\.\d+)?$/.test(text) && n <= 24 : /^\d+$/.test(text) && Number.isSafeInteger(n);
  return valid && n > 0 ? n : NaN;
}

export function FanEstimate() {
  const [scene, setScene] = useState(0);
  const [rows, setRows] = useState([empty, empty]);
  const [hours, setHours] = useState("");
  const active = rows.map((row, i) => ({
    label: row.area.trim() || "場所" + (i + 1),
    count: value(row.units),
    power: value(row.watts),
    named: !!row.area.trim(),
  })).filter(r => r.named || r.count !== null || r.power !== null);
  const time = value(hours, true);
  const count = active.reduce((n, r) => n + (r.count ?? 0), 0);
  const sum = active.reduce((n, r) => n + (r.count ?? 0) * (r.power ?? 0), 0);
  const invalid = !Number.isSafeInteger(sum) || !Number.isSafeInteger(count) || Number.isNaN(time) ||
    active.some(r => Number.isNaN(r.count) || Number.isNaN(r.power));
  const allCounts = active.length > 0 && active.every(r => r.count !== null);
  const allWatts = allCounts && active.every(r => r.power !== null);
  const total = allCounts ? count.toLocaleString("ja-JP") + "台" : "未定";
  const power = allWatts ? sum.toLocaleString("ja-JP") + "W" : "未定";
  const energy = allWatts && time ? (sum * time / 1000).toLocaleString("ja-JP", { maximumSignificantDigits: 6 }) + "kWh" : "未計算";
  function update(index: number, changes: Partial<Row>) {
    setRows(rows.map((row, i) => i === index ? { ...row, ...changes } : row));
  }
  return <div className="fan-form">
    <div>
      <label>利用する現場
        <select value={scene} onChange={e => setScene(Number(e.target.value))}>
          {scenes.map(([label], i) => <option key={label} value={i}>{label}</option>)}
        </select>
      </label>
      <button type="button" className="fan-example" onClick={() => {
        setRows([{ area: scenes[scene][1], units: "2", watts: "82" }, { area: scenes[scene][2], units: "1", watts: "342" }]);
        setHours("6");
      }}>{active.length || hours ? "場所・台数・電力・時間を入力例に置き換える" : "3台・6時間の入力例で試す"}</button>
      {rows.map((row, i) => <fieldset key={i} className="fan-zone">
        <legend>場所{i + 1}</legend>
        <label>設置場所
          <input type="text" placeholder={i < 2 ? "例　" + scenes[scene][i+1] : "場所の名前"} value={row.area} onChange={e => update(i, { area: e.target.value })} />
        </label>
        <label>台数
          <input inputMode="numeric" value={row.units} placeholder="未定" aria-invalid={Number.isNaN(value(row.units))} onChange={e => update(i, { units: e.target.value })} />
        </label>
        <label>1台分のW数
          <input inputMode="numeric" value={row.watts} placeholder="未定" aria-invalid={Number.isNaN(value(row.watts))} onChange={e => update(i, { watts: e.target.value })} />
        </label>
        {i > 1 && <button type="button" onClick={() => { setRows(rows.filter((_, j) => j !== i)); }}>場所{i+1}を削除</button>}
      </fieldset>)}
      <button type="button" className="fan-add" onClick={() => { setRows([...rows, empty]); }}>＋ 設置場所を追加</button>
      <label>1台あたりの運転時間（時間／日）
        <input inputMode="decimal" placeholder="例　6.5" value={hours} onChange={e => setHours(e.target.value)} aria-invalid={Number.isNaN(time)} />
      </label>
      <div className="fan-total" role="status">
        {invalid ? "台数とW数は正の整数、時間は0より大きく24以下の数字で入力してください。" :
          <><span>同時に使う台数<b>{total}</b></span><span>消費電力の合計<b>{power}</b></span><span>1日分の電力量<b>{energy}</b></span></>}
      </div>
      <p>空欄の行は集計しません。台数や消費電力がそろっていない項目は「未定」と表示します。</p>
    </div>
    <div>
      <h3>機種を比べるときは</h3>
      <p>同じ台数でも、機種や電源周波数で消費電力が変わります。貸出機の仕様と、同時に使うほかの設備も確認しましょう。</p>
      <SafetyGuideLink article={fanGuide.slug} destination={fanGuide.destination} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
    </div>
  </div>;
}
