"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { wbgtGuide } from "@/lib/wbgt-rental";

const environments = [
  ["舗装・道路工事", "日なたの舗装面と、作業区間の移動に合わせた設置・固定方法を相談したいです。"],
  ["建築・改修工事", "階や日当たりの違いを考慮し、各班に測定値を知らせる方法を相談したいです。"],
  ["屋内の設備工事", "熱源の近くや風通しの悪い作業場所で使える構成を教えてください。"],
  ["その他・未定", "作業範囲に合う測定場所と設置方法から相談したいです。"],
];
const logs = [
  "記録方法から相談",
  "担当者が記録表に手書き・転記",
  "自動記録とCSV出力を希望",
  "遠隔確認・通知とデータ保存を希望",
];
const options = ["三脚・固定金具", "電源・予備電池", "校正証明書", "検査成績書", "暑さ対策の掲示用品", "休憩所の冷房・日よけ"];

function Count({ id, label, value, setValue }: {
  id: string;
  label: string;
  value: string;
  setValue: (value: string) => void;
}) {
  return <div>
    <label htmlFor={id}>{label}</label>
    <select id={id} value={value} onChange={e => setValue(e.target.value)}>
      <option>未定</option>
      {id === "display-points" && <option>大型表示は不要</option>}
      {Array.from({ length: 10 }, (_, i) => <option key={i}>{i + 1}か所</option>)}
      <option>11か所以上</option>
    </select>
  </div>;
}

export function RentalBrief() {
  const [scene, setScene] = useState(0);
  const [points, setPoints] = useState("未定");
  const [displays, setDisplays] = useState("未定");
  const [record, setRecord] = useState(logs[0]);
  const [extras, setExtras] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [period, setPeriod] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const message = [
    "工事現場で使うWBGT測定器（暑さ指数計）のレンタルを希望します。",
    "【現場】" + environments[scene][0] + "　" + (location.trim() || "納品先を確認中"),
    "【納品・使用・回収日】" + (period.trim() || "日程調整中"),
    "【同時に実測する地点】" + points,
    "【大型表示が必要な場所】" + displays,
    "【測定記録】" + record,
    extras.length > 0 && "【併せて見積もりを希望】" + extras.join("、"),
    notes.trim() && "【現場の条件や指定】" + notes.trim(),
    environments[scene][1],
    "貸出可能な型式、適合するJISの規格・年版、必要なセンサーの数を教えてください。",
    (record === logs[2] || record === logs[3]) && "記録間隔と保存期間、データの取り出し方、通信費や契約の要否も確認したいです。",
    extras.includes("校正証明書") && "貸出機の製造番号と校正日を確認できる書類の発行可否、納期と費用を教えてください。",
    "本体と付属品、納品・回収費を含む税込総額、延長料金、最短納期のお見積もりをお願いします。",
  ].filter(Boolean).join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("コピーしました。相談フォームに貼り付けてお使いください。");
    } catch {
      preview.current?.select();
      setStatus("依頼文を選択しました。端末のコピー機能をお使いください。");
    }
  }

  return <div className="wb-brief" onChange={() => setStatus("")}>
    <div>
      <label htmlFor="wb-scene">現場の種類</label>
      <select id="wb-scene" value={scene} onChange={e => setScene(Number(e.target.value))}>
        {environments.map(([name], i) => <option key={name} value={i}>{name}</option>)}
      </select>
      <label>納品先の市区町村<input placeholder="例　福岡市東区" value={location} onChange={e => setLocation(e.target.value)} /></label>
      <label>納品・使用・回収の希望日<input placeholder="例　6月末に納品、7月中使用、8月1日に回収" value={period} onChange={e => setPeriod(e.target.value)} /></label>
      <div className="wb-points">
        <Count id="measure-points" label="同時に実測する地点" value={points} setValue={setPoints} />
        <Count id="display-points" label="大型表示を置く場所" value={displays} setValue={setDisplays} />
      </div>
      <label htmlFor="wb-record">測定記録の残し方</label>
      <select id="wb-record" value={record} onChange={e => setRecord(e.target.value)}>
        {logs.map(log => <option key={log}>{log}</option>)}
      </select>
      <fieldset>
        <legend>一緒に相談したいもの</legend>
        {options.map(option => <label key={option}>
          <input type="checkbox" checked={extras.includes(option)}
            onChange={e => setExtras(e.target.checked ? [...extras, option] : extras.filter(v => v !== option))} />{option}
        </label>)}
      </fieldset>
      <label>作業場所・電源・発注者の指定など<textarea rows={2} placeholder="例　東西の工区で同時に測定。朝礼場に100Vあり。" value={notes} onChange={e => setNotes(e.target.value)} /></label>
    </div>
    <div>
      <label htmlFor="wb-message">見積もり依頼文</label>
      <textarea id="wb-message" ref={preview} rows={13} value={message} readOnly />
      <button type="button" className="rental-button rental-button-dark" onClick={copy}>依頼文をコピー</button>
      <p role="status">{status}</p>
      <SafetyGuideLink article={wbgtGuide.slug} destination={wbgtGuide.destination} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
      <p>「現場に合う対策を相談する」を選び、依頼文を貼り付けてください。入力した内容は自動送信されません。</p>
    </div>
  </div>;
}
