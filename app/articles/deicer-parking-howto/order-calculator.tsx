"use client";

import { useRef, useState } from "react";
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
  const [copied, setCopied] = useState("");
  const memo = useRef<HTMLTextAreaElement>(null);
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
  const brief = [
    "駐車場の凍結防止剤について、使用できる製品と送料込みの見積もりをお願いします。",
    "想定する散布量　" + (rate ? rate + "g/㎡（製品の指定条件をご確認ください）" : "未定のため相談希望"),
    "希望荷姿　" + (kg ? kg + "kg袋" : "未定"),
    ...results.map(r => r.label + "　" + (r.area ? r.area + "㎡" : "面積未定") +
      "、" + (r.times ? r.times + "回分" : "回数未定") + "、在庫" + (r.stock === null ? "確認中" : r.stock + "kg") +
      (ready ? "、追加" + r.bags + "袋" : "")),
    ready && "発注予定　計" + total + "袋（内容量計" + format(total * perBag / 1e7) + "kg）",
    "納品先ごとの市区町村・希望日・荷下ろし方法　［ご記入ください］",
    "路面の材質・付近の設備・用途　［ご記入ください］",
    "納期、分納の可否、最低注文数、保管の注意点もお知らせください。",
  ].filter(Boolean).join("\n");

  function change(index: number, field: keyof Site, value: string) {
    setSites(sites.map((site, i) => i === index ? { ...site, [field]: value } : site));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied("コピーしました。納品先や使用条件を追記してご利用ください。");
    } catch {
      memo.current?.select();
      setCopied("依頼文を選択しました。端末のコピー機能をご利用ください。");
    }
  }

  return <div className="ice-order" data-field-panel="" onChange={() => setCopied("")}>
    <div>
      <div className="ice-row">
        <label>指定量（g/㎡）<input inputMode="decimal" placeholder="表示を確認" value={dose} onChange={e => setDose(e.target.value)} /></label>
        <label>1袋の重さ（kg）<input inputMode="decimal" value={size} onChange={e => setSize(e.target.value)} /></label>
      </div>
      <button className="ice-edit" type="button" onClick={() => {
        setDose("100"); setSize("25"); setCopied("");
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
          setSites(sites.filter((_, j) => j !== i)); setCopied("");
        }}>納品先{i + 1}を削除</button>}
      </fieldset>)}
      <button className="ice-edit" type="button" onClick={() => { setSites([...sites, blank]); setCopied(""); }}>＋ 納品先を追加</button>
      <p>在庫はその場所で使える同じ製品の重量です。未確認のときは空欄にしてください。液体には使えません。</p>
    </div>
    <div>
      <div className="ice-result" role="status">
        {invalid ? "在庫は0以上、その他は0より大きい数値を入力してください。回数は整数、ほかは小数第2位までです。桁数もご確認ください。" :
          ready ? <>
            <span>追加する袋数</span><strong>{format(total)}袋 ／ {format(total * perBag / 1e7)}kg</strong>
            {results.map(r => <p key={r.label}>{r.label}　必要量{format(r.used / 1e7)}kg・在庫{r.stock}kg → 追加{format(r.bags)}袋</p>)}
          </> : "指定量・袋の重さ・各納品先の面積・回数・在庫を入れると、追加の袋数が分かります。未定のままでも相談文を作れます。"}
      </div>
      <label>見積もり依頼文<textarea rows={6} ref={memo} readOnly value={invalid ? "" : brief} /></label>
      <button type="button" disabled={invalid} className="ice-copy" onClick={copy}>依頼文をコピー</button>
      <p role="status">{copied}</p>
      <SafetyGuideLink article="deicer-parking-howto" destination={winterBulk} placement="calculator-bulk" className="ice-link">
        グリーンクロスに分納・送料を相談 ↗
      </SafetyGuideLink>
      <p>移動先の「選定・見積りを相談する」からご利用ください。入力値は自動送信されません。</p>
    </div>
  </div>;
}
