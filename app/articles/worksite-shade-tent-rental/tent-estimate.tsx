"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { tentGuide } from "@/lib/shade-tent";

const scenes = [
  { name: "工事現場", labels: ["主な休憩所", "別の工区の休憩所"], example: ["6", ""] },
  { name: "屋外イベント", labels: ["来場者の休憩所", "スタッフの休憩所"], example: ["9", "3"] },
];

function readCount(raw: string) {
  const value = raw.normalize("NFKC").trim();
  if (!value) return null;
  const n = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(n) && n > 0 ? n : NaN;
}

export function TentEstimate() {
  const [scene, setScene] = useState(0);
  const [people, setPeople] = useState(["", ""]);
  const [seats, setSeats] = useState("");
  const current = scenes[scene];
  const perTent = readCount(seats);
  const counts = people.map(readCount);
  const invalid = [perTent, ...counts].some(n => Number.isNaN(n));
  const result = !invalid && perTent && counts.some(Boolean)
    ? counts.map(n => n ? Math.ceil(n / perTent) : 0)
    : null;
  const rows = counts.map((n, i) => n && !invalid
    ? current.labels[i] + "　" + n + "人" + (result ? " → " + result[i] + "張" : "")
    : "").filter(Boolean);
  const total = result && result[0] + result[1];
  function changeScene(i: number) {
    if (scene !== i) {
      setScene(i);
      setPeople(["", ""]);
      setSeats("");
    }
  }
  return <div className="shade-calculator">
    <div>
      <fieldset className="shade-tabs">
        <legend>使う場所</legend>
        {scenes.map((item, i) => <label key={item.name}>
          <input type="radio" name="tent-scene" checked={scene === i} onChange={() => changeScene(i)} />{item.name}
        </label>)}
      </fieldset>
      <button className="shade-example" type="button" onClick={() => {
        setPeople(current.example);
        setSeats("4");
      }}>{scene === 0 ? "工事現場の例で試す（6人）" : "イベントの例で試す（9人と3人）"}</button>
      <div className="shade-people">
        {current.labels.map((label, i) => <label key={label}>{label}
          <input inputMode="numeric" value={people[i]} onChange={e => setPeople(people.map((v,k) => k === i ? e.target.value : v))}
            placeholder={i === 0 ? "人数" : "人数・任意"} aria-invalid={Number.isNaN(counts[i])} />
        </label>)}
        <label>1張あたりの予定席数
          <input inputMode="numeric" value={seats} onChange={e => setSeats(e.target.value)} placeholder="配置図で確認した席数" aria-invalid={Number.isNaN(perTent)} />
        </label>
      </div>
      <div className="shade-result" role="status">
        {invalid ? "人数と席数は1以上の整数で入力してください。使わない欄は空欄にします。" :
          total ? <><b>休憩席用に計 {total} 張</b>{rows.map(row => <span key={row}>{row}</span>)}</> :
          "人数と予定席数を入れると、場所ごとの張数が分かります。未定のままでも相談できます。"}
      </div>
      <p>入力した区画だけを集計します。給水所や受付、横になって休める場所は含みません。用途を切り替えると人数と席数をリセットします。</p>
    </div>
    <div>
      <h3>休憩席のほかに必要なスペース</h3>
      <p>張数が決まったら、出入口・通路・固定用のおもりの位置を図面に重ねましょう。日陰の範囲や設営条件が合わないときは、サイズや場所も見直します。</p>
      <SafetyGuideLink article={tentGuide.slug} destination={tentGuide.destination} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
    </div>
  </div>;
}
