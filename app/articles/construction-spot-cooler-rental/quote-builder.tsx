"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { spotGuide, spotUrl } from "@/lib/spot-cooler";

const plans = [
  { site: "屋内の作業場", request: "固定位置に冷風が届くよう、吹出口の向きと必要台数をご提案ください。" },
  { site: "仮設休憩室", request: "同時に休む全員の席を冷やしたいので、部屋全体を冷やす空調も含めて比較をお願いします。" },
  { site: "屋外・半屋外のテント", request: "屋外で使える機器を希望します。雨や粉じんの条件に合う機種と、日よけやミストの選択肢も教えてください。" },
  { site: "作業場と休憩室の両方", request: "作業台の局所冷房と休憩室の空調を分けて、それぞれの台数と費用をご提案ください。" },
];
const extras = ["暑さ指数計", "日よけテント", "ミストファン", "冷却ベスト・保冷剤", "工事看板・コーン"];

export function QuoteBuilder() {
  const [plan, setPlan] = useState(0);
  const [place, setPlace] = useState("");
  const [dates, setDates] = useState("");
  const [positions, setPositions] = useState("");
  const [power, setPower] = useState("未確認");
  const [route, setRoute] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const text = [
    "工事現場のスポットクーラーのレンタルについて、貸出可能な機種とお見積もりをお願いします。",
    "【納品先】" + (place.trim() || "市区町村を確認中"),
    "【納品・使用・回収の希望日】" + (dates.trim() || "日程を調整中"),
    "【設置場所】" + plans[plan].site,
    "【作業位置・人数など】" + (positions.trim() || "確認中"),
    "【電源】" + power,
    "【排熱・排水・搬入経路】" + (route.trim() || "現地下見で確認予定"),
    plans[plan].request,
    power === "電源なし" ? "電源の確保が難しいため、使える代替機器や必要な電源設備も教えてください。" : "必要な回路容量・始動電流・接地条件と、付属のダクトや排水ホースの仕様を教えてください。",
    items.length && "併せて、" + items.join("、") + "の手配も相談したいです。",
    "本体料、付属品、納品・回収費、延長時の料金を分けて、税込総額と手配可能な日程をご案内ください。",
  ].filter(Boolean).join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("コピーしました。相談先のフォームに貼り付けてください。");
    } catch {
      preview.current?.select();
      setStatus("依頼文を選択しました。端末のコピー機能を使ってください。");
    }
  }

  return <div className="spot-builder">
    <div className="spot-fields" onChange={() => setStatus("")}>
      <label>納品先の市区町村<input value={place} onChange={e => setPlace(e.target.value)} placeholder="例　福岡県久留米市" /></label>
      <label>希望日・工期<input value={dates} onChange={e => setDates(e.target.value)} placeholder="例　6月30日納品、7月中使用、8月1日回収" /></label>
      <div><label htmlFor="spot-place">設置場所</label><select id="spot-place" value={plan} onChange={e => setPlan(Number(e.target.value))}>
        {plans.map(({ site }, i) => <option key={site} value={i}>{site}</option>)}
      </select></div>
      <label>冷やしたい位置・人数<input value={positions} onChange={e => setPositions(e.target.value)} placeholder="例　1階と2階に作業台各1か所、休憩は6人" /></label>
      <div><label htmlFor="spot-power">仮設電源</label><select id="spot-power" value={power} onChange={e => setPower(e.target.value)}>
        {["未確認", "単相100V", "単相200V", "三相200V", "電源なし"].map(option => <option key={option}>{option}</option>)}
      </select></div>
      <label>排熱・排水・搬入の条件<input value={route} onChange={e => setRoute(e.target.value)} placeholder="例　窓まで1m、排水口なし、2階は階段" /></label>
      <fieldset>
        <legend>同時に相談したい用品（複数選択可）</legend>
        {extras.map(item => <label key={item}>
          <input type="checkbox" checked={items.includes(item)} onChange={e => setItems(e.target.checked ? [...items, item] : items.filter(x => x !== item))} />{item}
        </label>)}
      </fieldset>
    </div>
    <div className="spot-preview">
      <label htmlFor="spot-text">見積もり依頼文</label>
      <p>入力内容はこの画面でのみ使います。自動送信はされません。</p>
      <textarea id="spot-text" ref={preview} readOnly value={text} rows={12} />
      <button type="button" className="rental-button rental-button-dark" onClick={copy}>依頼文をコピー</button>
      <p role="status">{status}</p>
      <SafetyGuideLink article={spotGuide.slug} destination={spotUrl} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
    </div>
  </div>;
}
