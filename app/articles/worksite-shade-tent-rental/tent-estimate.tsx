"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { tentGuide } from "@/lib/shade-tent";

const scenes = [
  { name: "工事現場", labels: ["主な休憩所", "別の工区の休憩所"], example: ["6", ""] },
  { name: "屋外イベント", labels: ["来場者の休憩所", "スタッフの休憩所"], example: ["9", "3"] },
];
const extras = ["机と椅子", "横幕の適合確認", "給水・保冷用品", "ミストファン", "WBGT測定器", "誘導看板"];
const sites = ["設置面・杭打ちとも未確認", "舗装面・杭打ち不可", "土・芝生で杭打ち可否を確認中", "管理者に杭打ち許可を確認済み", "その他・複数の地面"];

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
  const [ground, setGround] = useState(sites[0]);
  const [place, setPlace] = useState("");
  const [dates, setDates] = useState("");
  const [notes, setNotes] = useState("");
  const [gear, setGear] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const memo = useRef<HTMLTextAreaElement>(null);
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
  const message = [
    current.name + "の熱中症対策で、休憩用の日よけテントをレンタルしたいです。",
    "【納品先】" + (place.trim() || "未定"),
    "【搬入・使用・回収】" + (dates.trim() || "日程調整中"),
    "【設置条件】" + ground,
    rows.length ? "【同時に休む人数】" + rows.join(" ／ ") : "【同時に休む人数】確認中",
    total ? "【試算】1張に" + perTent + "席と仮定し、休憩席用に計" + total + "張を想定しています。" : "【張数】配置と席数から相談希望です。",
    gear.length > 0 && "【あわせて相談】" + gear.join("、"),
    notes.trim() && "【補足】" + notes.trim(),
    scene === 0 ? "毎日の収納方法、工区移動や工期延長の費用も教えてください。" : "開場前の設営と終了後の回収に対応できるか、荒天で中止した場合の費用も教えてください。",
    "通路と日陰を確保できるサイズ・張数、適合する固定用品、風雨時の使用条件を相談したいです。",
    "本体、付属品、搬入・回収、設営・撤去をお願いできる範囲と費用を分けて、税込総額のお見積もりをお願いします。",
  ].filter(Boolean).join("\n");

  function changeScene(i: number) {
    if (scene !== i) {
      setScene(i);
      setPeople(["", ""]);
      setSeats("");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("コピーしました。相談フォームに貼り付けてください。");
    } catch {
      memo.current?.focus();
      memo.current?.select();
      setCopied("依頼文を選択しました。端末のコピー機能をお使いください。");
    }
  }

  return <div className="shade-calculator" onChange={() => setCopied("")}>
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
        setCopied("");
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
      <label>地面と杭打ちの条件
        <select value={ground} onChange={e => setGround(e.target.value)}>
          {sites.map(s => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>納品先の市区町村<input value={place} onChange={e => setPlace(e.target.value)} placeholder="例　福岡市東区" /></label>
      <label>搬入・使用・回収の希望日<input value={dates} onChange={e => setDates(e.target.value)} placeholder="例　7月末に搬入、8月中使用、9月1日に回収" /></label>
    </div>
    <div>
      <fieldset className="shade-addons">
        <legend>一緒に相談したいもの</legend>
        {extras.map(item => <label key={item}><input type="checkbox" checked={gear.includes(item)}
          onChange={e => setGear(e.target.checked ? [...gear,item] : gear.filter(v => v !== item))} />{item}</label>)}
      </fieldset>
      <label>場所の寸法・給水・電源・追加の区画など
        <textarea rows={2} value={notes} onChange={e => setNotes(e.target.value)} placeholder="例　午前中は日陰。午後は西日が差す。給水用の机も別に置きたい。" />
      </label>
      <label htmlFor="shade-brief">見積もり依頼文</label>
      <textarea id="shade-brief" readOnly rows={9} ref={memo} value={invalid ? "" : message} />
      <button className="rental-button rental-button-dark" type="button" onClick={copy} disabled={invalid}>依頼文をコピー</button>
      <p className="shade-feedback" role="status">{copied}</p>
      <SafetyGuideLink article={tentGuide.slug} destination={tentGuide.destination} placement="quote-rental" className="rental-button">
        グリーンクロスの相談ページを開く ↗
      </SafetyGuideLink>
      <p>移動先の「現場に合う対策を相談する」から、依頼文を貼り付けてください。入力内容は自動送信されません。</p>
    </div>
  </div>;
}
