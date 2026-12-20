"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { fanGuide } from "@/lib/industrial-fan";

const scenes = [
  ["工事現場", "仮設休憩所", "作業区画", "工期延長や工区の移動、粉じんの影響も相談したいです。"],
  ["工場・倉庫", "梱包台", "入出荷口", "棚の配置や搬送車両の通路を考慮した機種と置き方を相談したいです。"],
  ["屋外イベント", "受付", "待機列", "屋外で使える機種、雨天時の対応、搬入・回収時刻と中止料を確認したいです。"],
];
const conditions = ["使用環境を確認中", "屋内", "屋根付き・雨の吹き込みあり", "屋外・屋根なし", "屋内と屋外の両方"];
const extras = ["日よけテント", "ミストファン", "スポットクーラー", "WBGT測定器", "給水・保冷用品", "区画・案内用品"];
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
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");
  const [conditionsText, setConditionsText] = useState(conditions[0]);
  const [notes, setNotes] = useState("");
  const [supplies, setSupplies] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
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
  const message = [
    scenes[scene][0] + "で使う工場扇・大型扇風機のレンタルを検討しています。",
    "【納品先】" + (place.trim() || "確認中"),
    "【搬入・利用・回収】" + (date.trim() || "調整中"),
    "【使用環境】" + conditionsText,
    ...active.map(r => "・" + r.label + "　" + (r.count ? r.count + "台" : "台数未定") + (r.power ? "（1台" + r.power + "Wを想定）" : "")),
    allCounts ? "【同時使用の想定】計" + total + (allWatts ? "、消費電力の合計は" + power : "") : "必要な台数から相談したいです。",
    time && "【運転時間】1日" + time + "時間" + (allWatts ? "（試算で約" + energy + "）" : ""),
    supplies.length > 0 && "【あわせて相談】" + supplies.join("、"),
    notes.trim() && "【現地の条件】" + notes.trim(),
    scenes[scene][3],
    "この場所で使用できる機種の貸出可否と在庫、必要な電源・付属品を教えてください。",
    "本体と付属品、配送・回収、設置対応の費用を分けて、税込総額と延長料金の見積もりをお願いします。",
  ].filter(Boolean).join("\n");

  function update(index: number, changes: Partial<Row>) {
    setRows(rows.map((row, i) => i === index ? { ...row, ...changes } : row));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("コピーしました。相談フォームに貼り付けてください。");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setStatus("依頼文を選択しました。端末のコピー機能をご利用ください。");
    }
  }

  return <div className="fan-form" onChange={() => setStatus("")}>
    <div>
      <label>利用する現場
        <select value={scene} onChange={e => setScene(Number(e.target.value))}>
          {scenes.map(([label], i) => <option key={label} value={i}>{label}</option>)}
        </select>
      </label>
      <button type="button" className="fan-example" onClick={() => {
        setRows([{ area: scenes[scene][1], units: "2", watts: "82" }, { area: scenes[scene][2], units: "1", watts: "342" }]);
        setHours("6");
        setStatus("");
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
        {i > 1 && <button type="button" onClick={() => { setRows(rows.filter((_, j) => j !== i)); setStatus(""); }}>場所{i+1}を削除</button>}
      </fieldset>)}
      <button type="button" className="fan-add" onClick={() => { setRows([...rows, empty]); setStatus(""); }}>＋ 設置場所を追加</button>
      <label>1台あたりの運転時間（時間／日）
        <input inputMode="decimal" placeholder="例　6.5" value={hours} onChange={e => setHours(e.target.value)} aria-invalid={Number.isNaN(time)} />
      </label>
      <div className="fan-total" role="status">
        {invalid ? "台数とW数は正の整数、時間は0より大きく24以下の数字で入力してください。" :
          <><span>同時に使う台数<b>{total}</b></span><span>消費電力の合計<b>{power}</b></span><span>1日分の電力量<b>{energy}</b></span></>}
      </div>
      <p>空の行は集計しません。台数やW数が未定の場所があれば、分かっている分だけを依頼文に記載します。</p>
    </div>
    <div>
      <label>使用環境
        <select value={conditionsText} onChange={e => setConditionsText(e.target.value)}>
          {conditions.map(option => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label>納品先の市区町村<input type="text" value={place} placeholder="例　福岡市東区" onChange={e => setPlace(e.target.value)} /></label>
      <label>搬入・利用・回収の希望日<input type="text" value={date} placeholder="例　7月末に搬入、8月中使用、9月1日回収" onChange={e => setDate(e.target.value)} /></label>
      <fieldset className="fan-gear">
        <legend>一緒に相談したいもの</legend>
        {extras.map(item => <label key={item}><input type="checkbox" checked={supplies.includes(item)}
          onChange={e => setSupplies(e.target.checked ? [...supplies, item] : supplies.filter(v => v !== item))} />{item}</label>)}
      </fieldset>
      <label>電源・距離・障害物など<textarea rows={2} value={notes} onChange={e => setNotes(e.target.value)} placeholder="例　単相100V、60Hz。梱包台まで棚があり、荷札が飛びやすい。" /></label>
      <label>見積もり依頼文<textarea id="fan-brief" readOnly rows={8} ref={preview} value={invalid ? "" : message} /></label>
      <button className="rental-button rental-button-dark" type="button" onClick={copy} disabled={invalid}>依頼文をコピー</button>
      <p className="fan-feedback" role="status">{status}</p>
      <SafetyGuideLink article={fanGuide.slug} destination={fanGuide.destination} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
      <p>移動先で「現場に合う対策を相談する」を選び、依頼文を貼り付けてください。入力内容は自動送信されません。</p>
    </div>
  </div>;
}
