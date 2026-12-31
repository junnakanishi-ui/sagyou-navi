"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { mistGuide } from "@/lib/mist-fan";
import { frequencies, mistRates, tankLitres, waterForDay } from "./water";

export function WaterPlanner() {
  const [units, setUnits] = useState(2);
  const [hours, setHours] = useState(6);
  const [power, setPower] = useState("未確認");
  const count = units || 1;
  const estimates = frequencies
    .filter(f => power === "未確認" || power === f)
    .map(f => waterForDay(f, hours * 60, count));

  return <div className="mist-planner">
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
    <SafetyGuideLink article={mistGuide.slug} destination={mistGuide.destination} placement="quote-rental" className="rental-button">ミストファンと暑さ対策用品を見る ↗</SafetyGuideLink>
  </div>;
}
