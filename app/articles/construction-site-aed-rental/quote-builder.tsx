"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { aedGuide, aedRental } from "@/lib/aed";

const options = [
  "AED設置看板・案内標識", "カラーコーン・バー", "フェンス・区画用品", "工事看板・誘導灯",
  "日よけテント", "スポットクーラー", "ミストファン", "暑さ指数計（WBGT計）",
];

export function QuoteBuilder() {
  const [scene, setScene] = useState("建築工事");
  const [location, setLocation] = useState("");
  const [period, setPeriod] = useState("");
  const [count, setCount] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");
  const message = [
    scene + "で使うAED（ZOLL AED Plus 標準セット、4134-0510-01）のレンタルを希望します。",
    "納品先　" + (location.trim() || "未定"),
    "希望期間　" + (period.trim() || "日程調整中"),
    "希望台数　" + (count || "設置場所を含めて相談したいです。"),
    ...(extras.length ? ["一緒に手配したい用品　" + extras.join("、"), "用品ごとに購入・レンタルの可否と費用の内訳も教えてください。"] : []),
    ...(notes.trim() ? ["補足　" + notes.trim()] : []),
    "納期、配送・回収費、延長料金、消耗品の交換条件、使用後や異常時の対応を含めた見積もりをお願いします。",
  ].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("コピーしました。相談先のお問い合わせ欄に貼り付けてください。");
    } catch {
      setFeedback("自動コピーできませんでした。上の依頼文を選択してコピーしてください。");
    }
  }

  return <div className="aed-builder" data-aed-links="" onChange={() => setFeedback("")}>
    <div className="aed-fields">
      <label>現場の種類
        <select value={scene} onChange={e => setScene(e.target.value)}>
          {["建築工事", "道路・土木工事", "工場の定期修繕", "イベント・大会", "その他の現場"].map(s => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>納品先の市区町村
        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="例　福岡市東区" maxLength={80} />
      </label>
      <label>納品希望日と返却予定日
        <input value={period} onChange={e => setPeriod(e.target.value)} placeholder="例　4月1日納品、9月末返却" maxLength={110} />
      </label>
      <label>AEDの希望台数
        <select value={count} onChange={e => setCount(e.target.value)}>
          <option value="">台数から相談</option>
          {["1台", "2台", "3台", "4台", "5台以上"].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
    </div>
    <fieldset>
      <legend>一緒に相談したい用品（複数選択可）</legend>
      <div>{options.map(name => <label key={name}>
        <input type="checkbox" checked={extras.includes(name)}
          onChange={e => setExtras(e.target.checked ? [...extras, name] : extras.filter(v => v !== name))} />
        {name}
      </label>)}</div>
    </fieldset>
    <label>夜間作業や、用品ごとの希望時期など
      <textarea value={notes} rows={2} maxLength={500} onChange={e => setNotes(e.target.value)}
        placeholder="例　夜間作業あり。スポットクーラーは7〜9月のみ希望。" />
    </label>
    <h3>見積もり依頼文</h3>
    <p className="aed-message">{message}</p>
    <div className="aed-actions">
      <button type="button" onClick={copy} className="rental-button rental-button-dark">依頼文をコピー</button>
      <SafetyGuideLink article={aedGuide.slug} destination={aedRental} placement="memo-product" className="rental-button">AEDの商品ページから相談する ↗</SafetyGuideLink>
    </div>
    <p role="status">{feedback}</p>
    <small>ここでの入力内容は自動送信されません。コピーしてから商品ページの「この商品を問い合わせる」に進み、依頼文を貼り付けてください。</small>
  </div>;
}
