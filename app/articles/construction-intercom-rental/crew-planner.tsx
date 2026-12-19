"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { intercomGuide, intercomRental } from "@/lib/intercom";

const roles = ["作業員", "誘導員", "監督・本部", "予備機"];
const modes = ["全員で同時通話", "班ごとに独立して通話", "一斉連絡と交互の返答"];
const environments = ["屋外・見通しあり", "建物や重機の陰あり", "地上と地下・別フロア", "未確認"];

export function CrewPlanner() {
  const [counts, setCounts] = useState(["2", "2", "1", "1"]);
  const [mode, setMode] = useState(modes[0]);
  const [site, setSite] = useState(environments[1]);
  const [status, setStatus] = useState("");
  const [workers, guides, leads, spare] = counts.map(Number);
  const people = workers + guides + leads;
  const valid = counts.every(n => /^\d{1,3}$/.test(n)) && people >= 2;
  const advice = mode === modes[2] ? "交互通話式のトランシーバーも比較しましょう。全員が同時に発言する必要があるかを伝えてください。"
    : mode === modes[1] ? "班ごとの人数と、班長同士の連絡方法を追加してください。班をまたいで話せるかは機種と構成で変わります。"
    : people > 6 ? "CS2の1グループは最大6人です。全員で話す条件を変えずに、別の構成を相談してください。"
    : "人数はCS2の1グループの範囲内です。全員が普段の位置にいる状態で通話できるかを確認しましょう。";
  const memo = [
    "工事現場用インカムのレンタルを希望します。",
    "作業員" + workers + "人、誘導員" + guides + "人、監督・本部" + leads + "人。計" + people + "人で" + mode + "を希望します。",
    "携帯用の本体は予備" + spare + "台を含め計" + (people + spare) + "台を想定しています。通話場所は「" + site + "」です。",
    ...(site === environments[2] ? ["階をまたぐため、中継用の機器や配線が必要なら別途お知らせください。"] : []),
    "必要なマイク、充電用品、配送・回収を含む見積もりと、事前の通話確認が可能か教えてください。",
  ].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(memo);
      setStatus("コピーしました。相談先の補足欄に貼り付けてください。");
    } catch {
      setStatus("上の依頼文を選択してコピーしてください。");
    }
  }

  return <div className="ic-planner" data-intercom-links="" onChange={() => setStatus("")}>
    <fieldset>
      <legend>同じ時間帯に使う人数と予備機</legend>
      <div className="ic-counts">
        {roles.map((role, i) => <label key={role}>{role}
          <span><input type="text" inputMode="numeric" value={counts[i]} aria-label={role}
            onChange={e => setCounts(counts.map((value, j) => j === i ? e.target.value : value))} />{i === 3 ? "台" : "人"}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="ic-options">
      <label>連絡の取り方<select value={mode} onChange={e => setMode(e.target.value)}>{modes.map(m => <option key={m}>{m}</option>)}</select></label>
      <label>通話する場所<select value={site} onChange={e => setSite(e.target.value)}>{environments.map(s => <option key={s}>{s}</option>)}</select></label>
    </div>
    <div aria-live="polite">
      {valid ? <>
        <p className="ic-result">使用者 <b>{people}人</b> ＋ 予備 <b>{spare}台</b> ＝ 本体 <b>{people + spare}台</b></p>
        <p>{advice}</p>
        {site === environments[2] && <p>この台数に中継用の機器は含みません。階ごとの人数と配線できる経路を伝え、有線で区間をつなぐ方式も相談しましょう。</p>}
      </> : <p>各欄に0〜999の半角整数を入力し、予備機を除く人数を合計2人以上にしてください。</p>}
    </div>
    {valid && <div className="ic-memo">
      <p>見積もり依頼文</p>
      <p className="ic-letter">{memo}</p>
      <div className="ic-actions">
        <button type="button" onClick={copy}>依頼文をコピー</button>
        <SafetyGuideLink article={intercomGuide.slug} destination={intercomRental + "#planner"} placement="crew-planner" className="rental-button">
          グリーンクロスに相談する ↗
        </SafetyGuideLink>
      </div>
      <p role="status">{status}</p>
      <small>入力内容は自動送信されません。コピーした文を相談先の「補足・ほかに必要な用品」に貼り、納品先と期間を書き添えてください。</small>
    </div>}
  </div>;
}
