"use client";

import { useRef, useState } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { pitaringGuide, pitaringStores } from "@/lib/pitaring";

const sample = `ピタリング（1118-0303-01、φ600×9輪）の購入とレンタルを比較したいです。
現場所在地・納品先　【市区町村・受け取り場所】
納品希望日・使用期間　【納品日、使用開始日～終了日】
規制内容・時間帯　【片側交互通行、夜間など】
必要数　【同時に使う組数、または未定】
一緒に手配したい資材　【反射材などの品名・数量】
在庫と納期、往復の運賃、回収条件、延長時の料金を教えてください。`;

export function QuoteMemo() {
  const memo = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  async function copy() {
    const field = memo.current;
    if (!field) return;
    try {
      await navigator.clipboard.writeText(field.value);
      setMessage("コピーしました。見積もり依頼の際に貼り付けてください。");
    } catch {
      field.focus();
      field.select();
      setMessage("選択した文章を端末のコピー機能でコピーしてください。");
    }
  }
  return <div className="rental-note-box ring-memo" data-pitaring-links="">
    <h3><label htmlFor="request-memo">見積もりを依頼するときの文例</label></h3>
    <p id="memo-help">【 】の部分を書き換えて使えます。ここで入力した内容は相談先に自動送信されません。ページを移動する前にコピーしてください。</p>
    <textarea ref={memo} defaultValue={sample} id="request-memo" aria-describedby="memo-help" rows={9} onChange={() => setMessage("")} />
    <div className="flex flex-wrap gap-3">
      <button type="button" className="rental-button rental-button-dark" onClick={copy}>依頼文をコピー</button>
      <SafetyGuideLink article={pitaringGuide.slug} destination={pitaringStores[2].url + "#code-1118-0303-01"}
        placement="memo-1118030301" className="rental-button">ピタリングの見積もりへ ↗</SafetyGuideLink>
    </div>
    <p role="status">{message}</p>
  </div>;
}
