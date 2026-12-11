"use client";

import { useState } from "react";

export function RetentionCalculator() {
  const [departure, setDeparture] = useState("2026-12-26T17:00");
  const [review, setReview] = useState("2027-01-05T09:00");
  const minutes = (Date.parse(review + "+09:00") - Date.parse(departure + "+09:00")) / 60_000;
  const valid = Number.isFinite(minutes) && minutes > 0;
  const hours = Math.floor((minutes % 1440) / 60);
  const remainder = minutes % 60;
  return <div className="camera-calculator">
    <h3>録画を残す日数を計算する</h3>
    <p>日本時間で入力してください。「録画を見返す日時」には、休み明けに棚卸しを終えて映像を確認できる時刻を入れます。</p>
    <div className="camera-dates">
      <label>最終退場の日時<input type="datetime-local" value={departure} onChange={e => setDeparture(e.target.value)} /></label>
      <label>録画を見返す日時<input type="datetime-local" value={review} onChange={e => setReview(e.target.value)} /></label>
    </div>
    <output aria-live="polite">{valid ? <>
      <strong>少なくとも {Math.ceil(minutes / 1440)} 日分</strong>
      <span>最終退場から {Math.floor(minutes / 1440)} 日 {hours} 時間{remainder > 0 && " " + remainder + " 分"}。24時間単位で切り上げた計算です。</span>
    </> : <span>最終退場と、それより後の確認日時を入力してください。</span>}</output>
  </div>;
}
