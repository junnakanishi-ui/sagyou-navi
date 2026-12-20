"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { mistGuide } from "@/lib/mist-fan";
import { frequencies, mistRates, tankLitres, waterForDay } from "./water";

const scenes = [
  { name: "工事現場の休憩所", request: "休憩テントの日陰と、各班が同時に休む人数に合う配置を相談したいです。工期が延びた場合の追加料金も教えてください。" },
  { name: "屋外イベントの待機列", request: "入場待ちの列を冷やし、受付機器や通路に霧が流れにくい配置を相談したいです。前日搬入と終了後の回収条件も教えてください。" },
  { name: "夏祭り・スポーツ大会の休憩所", request: "休憩テントと給水所の位置に合わせ、来場者が霧を避けて通れる配置を相談したいです。設営と撤収の分担も教えてください。" },
];
const waterOptions = ["給水方法は未確認", "近くに水道がなく、タンクへ運搬予定", "水道直結を希望", "給水元の確保から相談"];

export function WaterPlanner() {
  const [units, setUnits] = useState(2);
  const [hours, setHours] = useState(6);
  const [power, setPower] = useState("未確認");
  const [scene, setScene] = useState(0);
  const [water, setWater] = useState(waterOptions[0]);
  const [location, setLocation] = useState("");
  const [dates, setDates] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const memo = useRef<HTMLTextAreaElement>(null);
  const count = units || 1;
  const estimates = frequencies
    .filter(f => power === "未確認" || power === f)
    .map(f => waterForDay(f, hours * 60, count));

  const message = [
    scenes[scene].name + "で使うミストファンのレンタルを検討しています。",
    "【納品先】" + (location.trim() || "市区町村を確認中"),
    "【希望日程】" + (dates.trim() || "調整中"),
    "【希望台数】" + (units ? units + "台を想定。必要台数は応相談" : "未定。配置と台数のご提案を希望"),
    "【噴霧時間】1日合計" + hours + "時間",
    "【電源周波数】" + power + "　【給水】" + water,
    "【配置・設備・同時に必要な用品】" + (notes.trim() || "確認中"),
    "SFC-114を" + count + "台、最大噴霧量で使う場合の試算は" +
      estimates.map(e => e.frequency + "で" + e.total + "L").join("、") + "です。実際に借りられる機種の電源・給水条件を教えてください。",
    scenes[scene].request,
    "本体料・接続部材・納品回収費を含む税込総額と、貸出可能な日程をお願いします。",
  ].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("コピーしました。グリーンクロスの相談フォームに貼り付けてください。");
    } catch {
      memo.current?.select();
      setStatus("依頼文を選択しました。端末のコピー機能をお使いください。");
    }
  }

  return <div className="mist-planner" onChange={() => setStatus("")}>
    <div className="mist-controls">
      <div>
        <label htmlFor="mist-units">使用台数</label>
        <select id="mist-units" value={units} onChange={e => setUnits(Number(e.target.value))}>
          <option value={0}>未定（1台で試算）</option>
          {Array.from({ length: 20 }, (_, i) => <option key={i} value={i + 1}>{i + 1}台</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="mist-hours">1日の噴霧時間</label>
        <select id="mist-hours" value={hours} onChange={e => setHours(Number(e.target.value))}>
          {Array.from({ length: 48 }, (_, i) => (i + 1) / 2).map(h =>
            <option key={h} value={h}>{h}時間</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="mist-hz">電源周波数</label>
        <select id="mist-hz" value={power} onChange={e => setPower(e.target.value)}>
          <option value="未確認">未確認（両方表示）</option>
          {frequencies.map(f => <option key={f}>{f}</option>)}
        </select>
      </div>
    </div>
    <div className="mist-results" aria-live="polite" aria-atomic="true">
      {estimates.map(e => <div key={e.frequency} data-estimate={e.frequency}>
        <h3>{e.frequency}仕様 <span>最大{mistRates[e.frequency]}mL/分</span></h3>
        <p>{count}台分の噴霧量 <strong>{e.total} L</strong></p>
        <p>1台あたり {e.perUnit} L</p>
        <p>満水で始めた場合の不足分は計 <b>{e.extra} L</b></p>
      </div>)}
    </div>
    <p className="mist-haul"><b>最初に満水にする場合</b>　{count}台で計{count * tankLitres}L。1回に10L運ぶなら、給水元から{Math.ceil(count * tankLitres / 10)}回運ぶ計算です。</p>
    <p className="mist-calc-note">不足分は、噴霧量からタンク容量（{tankLitres}L × {count}台）を引いて計算しています。0Lと表示されても、試運転や使い切れない残水を考慮し、補給用の水を用意してください。カタログの運転時間は概数です。例えば50Hzで8時間の試算は、1台で117mL × 480分 ＝ 56.16Lとなります。</p>
    <h3>試算を見積もり依頼文に入れる</h3>
    <p>次の項目は分かる範囲で入力できます。入力内容はこの画面でのみ使い、自動で送信しません。</p>
    <div className="mist-brief">
      <div>
        <label htmlFor="mist-place">使用場所</label>
        <select id="mist-place" value={scene} onChange={e => setScene(Number(e.target.value))}>
          {scenes.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}
        </select>
        <label htmlFor="mist-water">水道・給水方法</label>
        <select id="mist-water" value={water} onChange={e => setWater(e.target.value)}>
          {waterOptions.map(option => <option key={option}>{option}</option>)}
        </select>
        <label>納品先の市区町村<input value={location} onChange={e => setLocation(e.target.value)} placeholder="例　福岡県久留米市" /></label>
        <label>搬入・使用・回収の希望日<input value={dates} onChange={e => setDates(e.target.value)} placeholder="例　8月1日搬入、2日使用、3日回収" /></label>
        <label>配置・設備・同時に必要な用品<textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="例　待機列は最長30m。受付横に100V電源あり。日よけテントも希望。" /></label>
      </div>
      <div>
        <label htmlFor="mist-text">見積もり依頼文</label>
        <textarea id="mist-text" ref={memo} readOnly value={message} rows={10} />
        <button type="button" className="rental-button rental-button-dark" onClick={copy}>依頼文をコピー</button>
        <p role="status">{status}</p>
        <SafetyGuideLink article={mistGuide.slug} destination={mistGuide.destination} placement="quote-rental" className="rental-button">
          グリーンクロスの相談ページを開く ↗
        </SafetyGuideLink>
        <p>「現場に合う対策を相談する」を選び、コピーした依頼文を貼り付けてください。</p>
      </div>
    </div>
  </div>;
}
