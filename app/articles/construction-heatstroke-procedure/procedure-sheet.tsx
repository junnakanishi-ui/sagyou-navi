"use client";

import { useState } from "react";

const fields = [
  ["工事名・工区・適用日／改訂日", "現場と、この手順を使う日"],
  ["報告先・代理者", "氏名、電話番号・無線番号、つながらない時の連絡先"],
  ["測定場所・時刻・担当", "作業位置、再測定するタイミング、記録先"],
  ["作業を変更・中止する判断", "判断者、作業強度・服装に応じた基準と対応"],
  ["休憩所・冷却用品・飲料", "場所、最寄りの行き方、補充担当"],
  ["119番で伝える住所・目印", "住所、工区、進入口、折り返し電話番号"],
  ["通報・付き添い・入口誘導", "各担当と不在時の代役"],
  ["搬送先候補・連絡先", "医療機関名、所在地、電話番号、夜間の連絡先"],
  ["周知・引き継ぎ", "朝礼・途中入場・夜勤の説明担当、周知日と対象班"],
] as const;

export const emergencySteps = [
  ["作業を止め、応援を呼ぶ", "本人も発見者もすぐに報告する。涼しい場所に移し、付き添う人を決める。自力で歩けない人を無理に歩かせない。"],
  ["異常があれば、すぐ119番", "返事がおかしい、意識がない、自分で飲めない、けいれんがあるなどの場合は直ちに119番。判断に迷う場合も通報し、責任者の到着を待たない。"],
  ["救急隊を待つ間も冷やす", "衣服をゆるめ、皮膚を水でぬらして風を当てる。意識がはっきりして自分で飲み込める場合だけ、水分・塩分を補う。飲めるか分からない人には何も飲ませない。"],
  ["付き添って引き継ぐ", "通報者は指令員の指示に従い、別の人が入口で誘導する。症状、発見時刻、行った処置を伝える。冷却しても症状が残る、悪化する場合は速やかに医療につなぐ。"],
] as const;

export function EmergencyFlow() {
  return <ol className="heat-flow">{emergencySteps.map(([title, body]) =>
    <li key={title}><strong>{title}</strong><p>{body}</p></li>
  )}</ol>;
}

export function ProcedureSheet() {
  const [values, setValues] = useState<Record<string, string>>({});
  function downloadSheet() {
    const lines = [
      "建設現場の熱中症対策手順書",
      ...fields.map(([label]) => label + "：" + (values[label] || "＿＿＿＿＿＿＿＿")),
      "【熱中症が疑われるとき】",
      ...emergencySteps.map(([title, body], i) => (i + 1) + ". " + title + "　" + body),
      "参考：厚生労働省「職場における熱中症防止のためのガイドライン」",
    ];
    const url = URL.createObjectURL(new Blob(["\uFEFF", lines.join("\r\n\r\n")], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "建設現場の熱中症対策手順書.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="heat-sheet">
    <h3>建設現場の熱中症対策手順書</h3>
    <p className="heat-screen">現場の情報を入力するか、空欄のまま印刷して手書きしてください。入力した内容はこの画面でのみ使用します。ページを閉じる前に保存してください。</p>
    <div className="heat-fields">{fields.map(([label, hint]) => <label key={label}>
      <span>{label}</span><textarea rows={2} placeholder={hint} value={values[label] ?? ""}
        onChange={event => setValues({ ...values, [label]: event.target.value })} />
      <span className="heat-paper-value">{values[label] || "　"}</span>
    </label>)}</div>
    <div className="heat-paper-flow"><h4>熱中症が疑われるとき</h4><EmergencyFlow /></div>
    <div className="heat-actions heat-screen">
      <button type="button" className="rental-button rental-button-dark" onClick={() => window.print()}>手順書を印刷・PDF保存</button>
      <button type="button" className="heat-secondary" onClick={downloadSheet}>編集用テキストを保存</button>
    </div>
  </div>;
}
