import Image from "next/image";
import { GuideSection, GuideTable, SafetyGuide, safetyGuideMetadata } from "@/components/article/safety-guide";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SAFETY_GUIDES } from "@/lib/safety-guides";
import { InspectionSheet } from "./inspection-sheet";
import "./inspection.css";

export const metadata = safetyGuideMetadata("flood");
const guide = SAFETY_GUIDES.flood;
const sections = [
  ["sheet", "記入・印刷できる点検表"], ["example", "開封した箱の数え方と記入例"],
  ["items", "写真で見る水防資材一覧"], ["sites", "倉庫・工事現場ごとの確認"],
  ["order", "補充を依頼するときの文例"], ["faq", "棚卸しでよくある疑問"],
] as const;
const sources = [
  { title: "福島県「管理団体水防倉庫備蓄資材一覧表」（PDF）", url: "https://www.pref.fukushima.lg.jp/uploaded/attachment/645965.pdf#page=16" },
  { title: "鳥取県 包括外部監査報告書「水防資器材の受払の管理について」（PDF）", url: "https://www.pref.tottori.lg.jp/secure/1277464/R3houkatugaibuhoukokusho2.pdf#page=42" },
  { title: "モリリン 産業資材総合カタログ「吸水土のう 水ピタ」（PDF）", url: "https://www.moririn.co.jp/images/pdf/industrial/moririn_sangyoshizai_sougoucatalogu.pdf#page=9" },
  { title: "萩原工業「ブルーシートについて」（PDF）", url: "https://www.hagihara.co.jp/cms/wp-content/uploads/revalue-1.pdf#page=8" },
];
const items = [
  {
    name: "土のう袋", file: "road", alt: "道路に並べた土のうの使用イメージ",
    label: "空袋か、中身入りか",
    check: "「土のう100」とだけ書かれていたら、空袋100枚と製作済み100袋のどちらが必要か、数量表に戻って確かめます。空袋は寸法、形状、ラインや品番を照合します。",
    next: "空袋を備える場合は、中詰め材とスコップ、袋詰めする場所と担当者も確認します。",
  },
  {
    name: "吸水土のう", file: "box", alt: "ひも付きの吸水土のうが膨らんだ状態",
    label: "水質・包装・吸水後の重さ",
    check: "同じシリーズでも型式で使える水が変わります。例えば水ピタの52Nは真水用、52Hは海水・真水対応です。包装の傷みや保管条件が気になる分は確認待ちにします。",
    next: "吸水する場所と容器、膨らんだ後の重さ、使う場所まで運ぶ人員を確認します。",
  },
  {
    name: "ブルーシート", file: "sheet", alt: "束ねて保管されたブルーシート",
    label: "番手・寸法・枚数",
    check: "「2間×3間」は約3.6×5.4mの呼び寸法です。同じ大きさでも、#2000と#3000は分けて数えます。覆いたい範囲に余裕がない場合は製品の仕上がり寸法も確認します。",
    next: "破れやハトメの傷みを点検。ロール状の原反は幅と残りの長さで別に管理します。",
  },
];

export default function Page() {
  return (
    <SafetyGuide guideKey="flood" sections={sections} sources={sources}
      summary={[
        "棚卸しは「倉庫・品番・単位」をそろえて行います。空袋は枚、吸水土のうは袋など、購買担当と単位を合わせます。",
        "現物を数えたら、状態の確認が必要な分と使えない分を分けます。点検表で使用可能数を計算できます。",
        "拠点ごとの目標数と使用可能数が分かれば、グリーンクロスの備蓄リストで不足数の計算と見積もり相談ができます。",
      ]}
      faq={[
        { q: "水防資材は何袋、何枚備えればよいですか？", a: "工事は特記仕様書や現場の資材計画、施設は浸水想定や既設設備、防災計画から目標を決めます。目標が未定なら、対象の入口や資材の用途、保管スペース、人員をまとめて相談してください。自治体の水防倉庫の数量は、企業の一律の基準には使えません。" },
        { q: "未開封なら古い吸水土のうも在庫に入れられますか？", a: "現物総数には入れます。保管期限や条件は製品によって違うため、型式・購入時期・包装状態を確認し、判断できないものは確認待ちにします。購入記録やラベルの写真を添えてメーカーや販売元に確認してください。" },
        { q: "点検はいつ行うとよいですか？", a: "雨の多い時期に入る前に、納期と社内決裁にかかる日数を見込んで予定を立てます。訓練や実際の使用、移動の直後にも受払記録を更新します。浸水の危険があるときは避難を優先し、点検や資材回収のために倉庫へ戻らないでください。" },
      ]}
      related={[
        { title: "普通土のう・吸水土のう・大型土のうの違いを確認する", href: "/articles/company-flood-stockpile-sandbag-guide" },
        { title: "工場や倉庫の搬入口に使う止水用品を選ぶ", href: "/articles/factory-warehouse-flood-entry-protection-guide" },
      ]}>
      <GuideSection id="sheet" number="倉庫での棚卸し" title="水防資材の点検表｜今使える在庫を数える">
        <p>点検表は倉庫ごとに1枚、各行に1つの品番を記入します。同じ倉庫に複数の規格がある場合は、用紙を分けてください。空欄で印刷すれば通信環境のない資材置き場でも使えます。</p>
        <InspectionSheet />
        <p>点検後は、下のリンク先で「品目・拠点を追加」を選びます。この表の「使用可能」を在庫欄に転記し、社内で決めた目標数を入れると、拠点別に不足分を確認できます。</p>
        <SafetyGuideLink destination={guide.destination + "#planner"} article={guide.slug} placement="after-inspection" className="rental-button">
          グリーンクロスで拠点別の不足数を計算する ↗
        </SafetyGuideLink>
      </GuideSection>

      <GuideSection id="example" number="棚卸しの記入例" title="50袋入りの箱に42袋残っていたら、何袋と報告する？">
        <p>東工場の例で考えます。入荷時は50袋。訓練で8袋を使い、箱の中には42袋が残っていました。そのうち包装の傷みで確認が必要なものが3袋、使用不可と判定済みのものが2袋あります。</p>
        <figure className="stock-example">
          <figcaption>吸水土のうの内訳（架空の例）</figcaption>
          <div className="stock-bar" aria-hidden="true"><i /><i /><i /><i /></div>
          <ul><li>使用可能 <b>37袋</b></li><li>確認待ち <b>3袋</b></li><li>使用不可 <b>2袋</b></li><li>訓練で使用済み <b>8袋</b></li></ul>
        </figure>
        <p><strong>点検表に入れる現物総数は42袋。使用可能数は42 − 3 − 2 ＝ 37袋です。</strong>訓練で使った8袋は箱から出ているため、もう一度引くと在庫を少なく報告してしまいます。目標が50袋なら、点検時点で不足するのは13袋です。</p>
        <p>後日、確認待ちの3袋をすべて使えると判断できたら、在庫を40袋に更新します。発注前に見積もりの対象を10袋へ修正し、販売単位が箱の場合は、ばらでの手配や他拠点との一括購入ができるかを確認します。</p>
      </GuideSection>

      <GuideSection id="items" number="現物と仕様書の照合" title="水防資材一覧｜土のう袋・吸水土のう・ブルーシートの見分け方">
        <p>倉庫では、外装の品名・型式・寸法・入数を一緒に撮っておくと、事務所に戻って前回の納品書と照合できます。写真を選ぶとグリーンクロスの品目一覧が開きます。該当する資材を選んで現物と比べてください。</p>
        <div className="rental-product-grid">
          {items.map(item => (
            <SafetyGuideLink key={item.file} article={guide.slug} placement={"photo-" + item.file} destination={guide.destination + "#categories"} className="rental-product">
              <span className="rental-product-image">
                <Image src={"/images/articles/" + guide.slug + "/" + item.file + ".webp"} alt={item.alt} fill sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 360px" />
              </span>
              <div className="rental-product-copy">
                <h3>{item.name}</h3>
                <p><strong>{item.label}</strong></p>
                <p>{item.check}</p>
                <p className="rental-product-check">{item.next}</p>
                <span className="rental-product-link">公式一覧で規格を照合する ↗</span>
              </div>
            </SafetyGuideLink>
          ))}
        </div>
        <p className="rental-note">写真はグリーンクロス総合カタログの掲載例です。型式や入数は手元のラベルと現行の仕様書でご確認ください。</p>
      </GuideSection>

      <GuideSection id="sites" number="拠点間の引き継ぎ" title="工場・倉庫・工事現場で、購買担当に渡す情報はどう変わる？">
        <GuideTable caption="点検表に添える情報の例" headers={["担当", "点検で気づいたこと", "依頼する前に確かめること"]} rows={[
          ["現場代理人", "特記仕様書に土のう袋620×480mmとあるが、倉庫の表示は「土のう」のみ。", "前回の品番、空袋か製作済みか、同等品の承認条件を照合。提出資料と見積回答の期限も伝える。"],
          ["工場の施設管理", "荷受け口と通用口の両方で、同じ棚の吸水土のうを使用する計画になっている。", "両方で同時に必要になる数量と、各入口への割り当てを確認。共用在庫は一度だけ計上する。"],
          ["本社の防災担当", "別の物流拠点に同じ規格の余剰品がある。", "移送を担当する人、受け取れる日、移送元に残す数を確認。移送完了後に両拠点の台帳を更新する。"],
        ]} />
        <p>例えば、工事で使う養生シートを水防用にも数えていると、着工後に防災倉庫の分が減ります。用途が重なる場合は、どの現場に何枚を割り当てたかを記録し、ほかの用途に確保した数量を水防用の在庫から外して集計します。</p>
        <p>点検後も、購入・持ち出し・返却・廃棄の日付と数量、担当を残します。帳簿との差が出たときに、どの訓練や工事で動いたのかをたどれるようになります。</p>
      </GuideSection>

      <GuideSection id="order" number="見積もりの準備" title="不足分の手配を頼むときは、回答希望日と納品日を分ける">
        <p>予算申請で先に金額が必要なら、見積もりの回答期限を伝えます。現物が必要な日は、出水期前の訓練や着工日から逆算します。倉庫ごとに受け取り時間が違う場合は、荷受け担当と時間帯も添えておきましょう。</p>
        <div className="rental-note-box">
          <h3>見積もり依頼の文例</h3>
          <p>「東工場の防災備蓄を点検しました。真水用の吸水土のうが目標50袋に対し、使用可能37袋で13袋不足しています。現物のラベル写真があります。13袋での手配可否と、箱単位の場合の入数・送料を教えてください。予算申請のため5月10日までに見積もりを希望します。納品希望日は5月末、荷受けは平日午前です」</p>
        </div>
        <p>グリーンクロスの水防資材ページでは、土のう袋・吸水土のう・ブルーシートを同じタブで順に選ぶと、見積もりの明細をまとめられます。型式が読めない場合は、分かる寸法や前回の品名を備考に書き、候補の確認から依頼できます。</p>
        <SafetyGuideLink destination={guide.destination + "#planner"} article={guide.slug} placement="request" className="rental-button">
          水防資材の明細をまとめて見積もりを相談する ↗
        </SafetyGuideLink>
      </GuideSection>
    </SafetyGuide>
  );
}
