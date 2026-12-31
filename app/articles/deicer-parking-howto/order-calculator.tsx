"use client";

import { useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { winterBulk } from "@/lib/field-guides";

const blank = { area: "", times: "1", stock: "0" };
type Site = typeof blank;

function number(raw: string, integer = false) {
  const s = raw.normalize("NFKC").trim();
  if (!s) return null;
  return (integer ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(s) ? Number(s) : NaN;
}

const format = (value: number) => value.toLocaleString("ja-JP", { maximumFractionDigits: 7 });

export function OrderCalculator() {
  const [dose, setDose] = useState("");
  const [size, setSize] = useState("25");
  const [sites, setSites] = useState([blank]);
  const rate = number(dose);
  const kg = number(size);
  // Integer units of 0.0001 g keep exact bag boundaries stable for decimal area and rate.
  const perBag = Math.round((kg ?? 0) * 100) * 100000;
  const results = sites.map((site, index) => {
    const area = number(site.area);
    const times = number(site.times, true);
    const stock = number(site.stock);
    const used = Math.round((area ?? 0) * 100) * Math.round((rate ?? 0) * 100) * (times ?? 0);
    const stored = Math.round((stock ?? 0) * 100) * 100000;
    const shortage = Math.max(0, used - stored);
    const bags = perBag > 0 ? Math.ceil(shortage / perBag) : 0;
    return {
      label: "納品先" + (index + 1), area, times, stock, used, bags,
      ready: area !== null && times !== null && stock !== null,
      invalid: area === 0 || times === 0 || [area, times, stock].some(Number.isNaN) ||
        ![used, stored, bags].every(Number.isSafeInteger),
    };
  });
  const total = results.reduce((n, r) => n + r.bags, 0);
  const invalid = kg === 0 || rate === 0 || Number.isNaN(rate) || Number.isNaN(kg) ||
    ![perBag, total, total * perBag].every(Number.isSafeInteger) || results.some(r => r.invalid);
  const ready = !invalid && rate !== null && kg !== null && results.every(r => r.ready);
  function change(index: number, field: keyof Site, value: string) {
    setSites(sites.map((site, i) => i === index ? { ...site, [field]: value } : site));
  }

  return <div className="ice-order" data-field-panel="">
    <div>
      <div className="ice-row">
        <label>指定量（g/㎡）<input inputMode="decimal" placeholder="表示を確認" value={dose} onChange={e => setDose(e.target.value)} /></label>
        <label>1袋の重さ（kg）<input inputMode="decimal" value={size} onChange={e => setSize(e.target.value)} /></label>
      </div>
      <button className="ice-edit" type="button" onClick={() => {
        setDose("100"); setSize("25");
        setSites([{area: "200", times: "2", stock: "10"}, {area: "80", times: "2", stock: "0"}]);
      }}>{sites.some(s => s.area) || dose ? "入力内容を2拠点の例に置き換える" : "2拠点の計算例を試す"}</button>
      {sites.map((site, i) => <fieldset key={i}>
        <legend>納品先{i + 1}</legend>
        <div className="ice-row ice-site">
          <label>面積（㎡）<input inputMode="decimal" value={site.area} onChange={e => change(i, "area", e.target.value)} /></label>
          <label>回数<input inputMode="numeric" value={site.times} onChange={e => change(i, "times", e.target.value)} /></label>
          <label>在庫（kg）<input inputMode="decimal" value={site.stock} onChange={e => change(i, "stock", e.target.value)} /></label>
        </div>
        {i > 0 && <button className="ice-edit" type="button" onClick={() => {
          setSites(sites.filter((_, j) => j !== i));
        }}>納品先{i + 1}を削除</button>}
      </fieldset>)}
      <button className="ice-edit" type="button" onClick={() => { setSites([...sites, blank]); }}>＋ 納品先を追加</button>
      <p>在庫はその場所で使える同じ製品の重量です。未確認のときは空欄にしてください。液体には使えません。</p>
    </div>
    <div>
      <div className="ice-result" role="status">
        {invalid ? "在庫は0以上、その他は0より大きい数値を入力してください。回数は整数、ほかは小数第2位までです。桁数もご確認ください。" :
          ready ? <>
            <span>追加する袋数</span><strong>{format(total)}袋 ／ {format(total * perBag / 1e7)}kg</strong>
            {results.map(r => <p key={r.label}>{r.label}　必要量{format(r.used / 1e7)}kg・在庫{r.stock}kg → 追加{format(r.bags)}袋</p>)}
          </> : "指定量・袋の重さ・各納品先の面積・回数・在庫を入れると、追加の袋数が分かります。"}
      </div>
      <SafetyGuideLink article="deicer-parking-howto" destination={winterBulk} placement="calculator-bulk" className="ice-link">
        グリーンクロスに分納・送料を相談 ↗
      </SafetyGuideLink>
    </div>
  </div>;
}
