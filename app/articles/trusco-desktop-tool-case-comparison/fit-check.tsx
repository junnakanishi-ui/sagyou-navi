"use client";

import { useState } from "react";
import { cases } from "./models";

const axes = ["幅", "奥行", "高さ"];
export function FitCheck() {
  const [values, setValues] = useState(["300","350","350"]);
  const normalized = values.map(v => v.normalize("NFKC").trim());
  const valid = normalized.every(v => v === "" || (/^[0-9]+$/.test(v) && Number(v) > 0 && Number(v) <= 9999));
  const matches = cases.filter(c => [c.width,c.depth,c.height].every((size, i) => !normalized[i] || size <= Number(normalized[i])));
  return <div className="case-fit" data-case-links="">
    <div className="case-fields">
      {axes.map((label,i) => <label key={label}>{label}（mm）
        <input inputMode="numeric" placeholder="指定なし" value={values[i]}
          onChange={e => setValues(values.map((v,j) => i === j ? e.target.value : v))} />
      </label>)}
    </div>
    <div className="case-count">
      <output aria-live="polite">{valid ? "外寸が収まる候補 " + matches.length + " 件" : "1〜9999の整数で入力してください"}</output>
      <button type="button" onClick={() => setValues(["","",""])}>条件をクリア</button>
    </div>
    {valid && (matches.length ? <ul>{matches.map(c => <li key={c.id}>
      <a href={"#item-" + c.id}><strong>{c.model}</strong>　{c.name}<span>写真・販売店へ →</span></a>
    </li>)}</ul> : <p>条件に合う品番がありません。設置位置を変えられる場合は、別の場所を測ってみてください。</p>)}
  </div>;
}
