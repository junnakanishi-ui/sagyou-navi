"use client";

import { useState } from "react";

const columns = ["現物総数", "確認待ち", "使用不可"] as const;

function usableCount(values: string[], unit: string) {
  const counts = values.map(value => Number(value.normalize("NFKC")));
  if (values.some(value => value && !/^\d+$/.test(value.normalize("NFKC"))) ||
      counts.some(count => !Number.isSafeInteger(count))) {
    return "0以上の整数を入力";
  }
  if (values.includes("")) return "未確認";
  const [total, pending, rejected] = counts;
  if (pending + rejected > total) return "総数を超えています";
  return String(total - pending - rejected) + unit;
}

function StockRow({ name, unit, hint }: { name: string; unit: string; hint: string }) {
  const [values, setValues] = useState(["", "", ""]);
  const [detail, setDetail] = useState("");
  return (
    <fieldset className="stock-row">
      <legend>{name}（{unit}）</legend>
      <label className="stock-detail">品番・規格・棚番号
        <input value={detail} placeholder={hint} onChange={e => setDetail(e.target.value)} />
        <span className="stock-paper">{detail}</span>
      </label>
      {columns.map((column, index) => (
        <label key={column}>{column}
          <input inputMode="numeric" placeholder="未確認" value={values[index]}
            onChange={e => setValues(values.map((value, i) => i === index ? e.target.value : value))} />
          <span className="stock-paper">{values[index]}</span>
        </label>
      ))}
      <div className="stock-count">使用可能
        <output>{usableCount(values, unit)}</output>
        <span className="stock-paper">{values.some(Boolean) ? usableCount(values, unit) : ""}</span>
      </div>
    </fieldset>
  );
}

export function InspectionSheet() {
  const [location, setLocation] = useState("");
  return (
    <div className="stock-form">
      <h3>水防資材点検表</h3>
      <label className="stock-location">現場・倉庫名／点検日／担当者
        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="例　東工場 防災倉庫／6月1日／施設管理課" />
        <span className="stock-paper">{location}</span>
      </label>
      <p>現物総数に確認待ちと使用不可の分を含めます。該当なしは「0」、まだ調べていない欄は空欄にしてください。箱や束は中の枚数・袋数に直します。</p>
      <StockRow name="土のう袋" unit="枚" hint="寸法・形状・ライン" />
      <StockRow name="吸水土のう" unit="袋" hint="型式・対応水質" />
      <StockRow name="ブルーシート" unit="枚" hint="番手・寸法" />
      <p className="stock-paper">確認待ちの理由・次回確認日・担当者</p>
      <p className="stock-paper">使用可能数 ＝ 現物総数 − 確認待ち − 使用不可。棚卸し後は品番と使用可能数を拠点別に記録してください。</p>
      <div className="stock-controls">
        <button type="button" className="rental-button rental-button-dark" onClick={() => window.print()}>点検表を印刷・PDF保存</button>
        <p>入力内容はこの画面でのみ使用します。別の倉庫の点検やページ移動の前に、印刷または保存してください。</p>
      </div>
    </div>
  );
}
