import Link from "next/link";
import { SafetyGuide, GuideSection, GuideTable, GuideCta, safetyGuideMetadata } from "@/components/article/safety-guide";
import { ConsultationBrief } from "@/components/article/consultation-brief";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SAFETY_GUIDES } from "@/lib/safety-guides";

export const metadata = safetyGuideMetadata("construction");
const guide = SAFETY_GUIDES.construction;
const sections = [["scope", "一式手配に含める範囲"], ["list", "場所別の準備リスト"], ["quantity", "手持ち品と不足数の整理"], ["schedule", "搬入・追加・回収の段取り"], ["brief", "一括見積もりの相談メモ"], ["faq", "よくある質問"]] as const;
const sources = [
  { title: "グリーンクロス：用品の購入・一括見積り", url: "https://gc-anzen.com/quote" },
  { title: "グリーンクロス：着工前の準備チェックリスト", url: "https://gc-anzen.com/site-start" },
  { title: "グリーンクロス：現場の進行に合わせた用品提案", url: "https://gc-anzen.com/proposal" },
  { title: "国土交通省 関東地方整備局：道路工事保安施設設置基準", url: "https://www.ktr.mlit.go.jp/road/shihon/road_shihon00000054.html" },
];
const template = `工事現場の保安用品を一式で相談したいです。
・工事の種類／現場所在地：
・着工日／用品を使い始める日：
・納品希望日／回収予定日：
・図面や規制図、現場写真の有無：
・使用場所ごとの品目と予定数量：
・手持ち品の型式・数量・状態：
・不足分／数量から相談したい品目：
・看板の文言・寸法／特注の要否：
・昼夜の使用時間／電源の条件：
・購入／レンタルの希望：
・車両制限、荷下ろし場所、受入担当：
・設置・撤去で依頼したい範囲：
付属品、配送・回収、延長時の条件を分けた見積もりを希望します。`;

export default function Page() {
  return <SafetyGuide guideKey="construction" sections={sections} sources={sources}
    summary={["工事全体の安全計画と、用品の手配範囲を確認し、使う場所ごとにリストを作る。", "予定数量から手持ち数を引く前に、仕様・状態・付属部材が使えるかを確認する。", "本体代だけでなく、納品日・荷下ろし・設置・回収まで条件をそろえて見積もる。"]}
    faq={[
      { q: "品番や数量が未定でも、一式で相談できますか？", a: "グリーンクロスの一括見積りでは、品番や数量が未定の相談も案内されています。工種、現場所在地、使用日、図面の有無を伝え、未確定の区間を明示すると整理しやすくなります。見積もりの依頼時点で仕様や価格が確定するわけではありません。" },
      { q: "購入品とレンタル品を同じ相談に含めてもよいですか？", a: "含められます。繰り返し使う品と、今回の工期だけ必要な品を分けて希望を伝えてください。貸出可否、取扱い、付属品、受け渡し条件は品目ごとに確認します。" },
      { q: "何日前に頼めば間に合いますか？", a: "一律の日数では決められません。数量、製作品の有無、在庫、納品地域、搬入制限で変わります。まず使用開始日と受入可能日を伝え、原稿承認や現場確認が必要な品の締切から確認しましょう。" },
    ]}
    related={[
      { title: "着工時に土のう袋やブルーシートを点検し、補充数を調べる", href: "/articles/flood-supply-inspection-checklist" },
      { title: "夏の着工前に、熱中症対策手順書と休憩所の用品を準備する", href: "/articles/construction-heatstroke-procedure" },
      { title: "料金やレンタル期間の比較を詳しく確認する", href: "/articles/safety-supplies-rental-guide" },
      { title: "工期に合わせてAEDと安全保安用品をまとめて手配する", href: "/articles/construction-site-aed-rental" },
      { title: "搬入口や荷下ろし場で使うインカムとレンタル台数を決める", href: "/articles/construction-intercom-rental" },
      { title: "工事名入り看板の原稿・校正を準備する", href: "/articles/custom-construction-sign-order-guide" },
      { title: "現場の安全通路に使う用品を確認する", href: "/articles/safety-walkway-setup" },
      { title: "作業が始まってからの安全対策チェックリスト", href: "/articles/construction-site-safety-checklist" },
    ]}>
    <GuideSection id="scope" number="01 / 手配範囲" title="「一式」を、誰が何を用意するかまで分ける">
      <p>一式という言葉は便利ですが、担当者によって想定が違います。コーンと看板の納品だけを考えている人もいれば、設置・撤去や夜間用の電源まで含むと思っている人もいます。最初の打ち合わせでは、<strong>用品本体・付属部材・搬入出・設置撤去</strong>の4つに分けて確認しましょう。</p>
      <p>先にそろえたい資料は、最新版の現場図や規制図、工程表、現場写真です。決まっていない部分は空欄のままにせず、「数量相談」「仕様確認中」と記すと、発注済みの項目と区別できます。施工計画や交通規制の条件を決める担当と、資材を注文する担当が違う場合は、確認先も書き添えます。</p>
      <p>減速喚起用のリングを手配するときは「輪」と「組」を区別します。<Link href="/articles/pitaring-road-work-mat">ピタリング（φ600×9輪）の寸法と注文単位</Link>もご確認ください。</p>
      <div className="rental-note-box"><h3>用品の見積もりと、安全計画の承認は別に進める</h3><p>道路工事では、発注者・道路管理者等の適用基準や協議条件を確認したうえで用品を選びます。<a href={sources[3].url}>関東地方整備局の基準掲載ページ</a>にも看板・保安施設の資料がありますが、掲載内容をすべての工事にそのまま当てはめることはできません。採用する基準と図面の版を、現場責任者に確認してください。</p></div>
    </GuideSection>
    <GuideSection id="list" number="02 / 準備リスト" title="品目は「どこで使うか」から拾う">
      <p>まず現場を、出入口、作業区画、歩行者通路、夜間に使う場所、掲示場所に分けます。以下は打ち合わせ用の候補であり、すべての現場に必要な一律のセットではありません。工種や作業内容に応じた保護具・墜落防止・救護設備などは、別途計画に沿って確認します。</p>
      <GuideTable caption="保安用品の手配表に入れたい項目" headers={["使う場所", "用品の候補", "本体と一緒に確認するもの"]} rows={[
        ["現場の出入口", "工事案内、出入口表示、ゲート周辺の区画用品", "見る方向、開閉方法、搬入車の経路、固定部材"],
        ["作業範囲の境界", "フェンス、バリケード、コーン、バー", "区間ごとの長さ、開口、ベース、連結・支持部材"],
        ["歩行者の通路", "通路案内、区画用品、段差や配線の保護用品", "通れる幅、脚部の張り出し、利用者と車両の交差"],
        ["予告・方向案内", "工事看板、迂回表示、矢印板", "原稿、反射仕様、枠、向き、設置条件"],
        ["夜間の区画・作業場所", "保安灯、警告灯、必要な作業照明", "取付金具、電源、使用時間、充電・点検担当"],
        ["掲示・周知", "安全掲示板、注意標識、横幕・たれ幕", "現場指定の文言、寸法、掲示面、取付方法"],
      ]} />
      <p>同じ「コーン20本」でも、反射仕様や高さ、組み合わせるバーが異なれば手配内容は変わります。型式が分からない手持ち品は、全体と接続部の写真を用意すると相談に使えます。<Link href="/articles/color-cone-types-sizes">カラーコーンの種類とサイズ</Link>も、仕様を整理する際の参考になります。</p>
      <h3>道路工事で、昼間の作業後も仮通路が残る場合</h3>
      <p><Link href="/articles/roadwork-traffic-control-equipment">道路工事の保安用品一覧とレンタル明細例</Link>を使って、撤去する物と翌朝まで残す物を照合します。仮設ガードレールの指定があれば、規格と区間ごとの延長を控えます。<SafetyGuideLink article={guide.slug} placement="field-rail" destination="https://gc-anzen.com/products/temporary-guardrail#planner">グリーンクロスの仮設ガードレールのレンタル相談ページ</SafetyGuideLink>では、3m材と5m材の本数や重量を試算できます。</p>
      <p>看板に工事名や期間を入れる場合は、既製品の発注と分けて管理します。文言を決める人、原稿を確認する人、製作承認を出す人を先に決めると、品物はそろったのに看板だけ間に合わない、といった行き違いを防ぎやすくなります。</p>
    </GuideSection>
    <GuideSection id="quantity" number="03 / 不足数" title="手持ち数ではなく、今回使える数を差し引く">
      <p>倉庫にある数と、今回の現場で使える数は同じとは限りません。別の現場へ出る予定がある、破損している、必要な仕様に合わない、対応する部材がない。こうした品は、数量表にそのまま足さず、確認待ちとして分けます。</p>
      <div className="safety-guide-example"><h3>記入例：予定40点、倉庫には15点ある場合</h3><p>15点のうち、今回使えると確認できた品が12点なら、不足分は40−12＝28点です。残る3点は修理・仕様確認などの扱いを記録します。これは手配数の算数の例で、現場に必要な数量を示すものではありません。</p><p>別途予備を持つなら、28点に混ぜず「運用上の予備」として行を分けます。予備の要否と数量は、交換までの時間や使用条件を踏まえて現場側で決めます。</p></div>
      <GuideTable caption="数量表の記入例（必要数は現場計画に基づいて記入）" headers={["区間・場所", "予定数量", "使用可能な手持ち", "追加手配・確認事項"]} rows={[
        ["A区間／カラーコーン", "40本", "12本", "28本追加。バーと重しは別行で確認"],
        ["B区間／フェンス", "図面から相談", "型式確認中", "本体・ベース・開口の構成を確認"],
        ["入口／工事案内", "2面", "枠の再利用を検討", "板面寸法、枠の状態、原稿の承認待ち"],
      ]} />
      <p>数量がまだ読めない区間も、図面上の位置が分かれば相談を始められます。グリーンクロスの<SafetyGuideLink destination="https://gc-anzen.com/site-start" article={guide.slug} placement="preparation-tool">着工前の準備ページ</SafetyGuideLink>では、工種からの確認や手配表も案内されています。</p>
      <GuideCta guideKey="construction" placement="quantity" title="足りない品と、数量から相談したい品をまとめる">工種・図面・手持ち品の情報から、一式手配の条件を整理できます。購入とレンタルを比較したい品も同じ相談に含めましょう。</GuideCta>
    </GuideSection>
    <GuideSection id="schedule" number="04 / 搬入の段取り" title="「着工日」と「受け取れる日」を分けて伝える">
      <p>用品を使う日が決まっていても、その日に搬入できるとは限りません。ゲートの開放時間、車両の大きさ、荷下ろし場所、現場で受け取る人を確認します。荷下ろし場所から設置位置まで距離がある場合は、その移動を誰が行うかも見積もりの条件です。</p>
      <ol className="rental-steps">
        <li><strong>初回の搬入</strong><span>品目・納品場所・受入時間を指定。付属部材の不足を納品時に確認できるよう、手配表と照合する担当を決めます。</span></li>
        <li><strong>工程が変わるとき</strong><span>規制区間の移動、夜間作業への切替、作業範囲の拡大に伴う追加・入替品を確認します。</span></li>
        <li><strong>工期延長・完了時</strong><span>延長料金、回収の連絡期限、回収場所への集約、破損・紛失時の扱いを先に聞いておきます。</span></li>
      </ol>
      <p>配送、荷下ろし、現場内の運搬、設置は、それぞれ作業範囲が異なります。「納品込み」という見積もりでも、含まれる内容を文章で確認しましょう。レンタル費用の比較は、<Link href="/articles/safety-supplies-rental-guide#cost">付属品と配送回収を含めた見積もりの見方</Link>で詳しく整理しています。</p>
    </GuideSection>
    <GuideSection id="brief" number="05 / 相談メモ" title="未定の項目を残したまま、相談できる形にする">
      <p>全部を決めてから問い合わせる必要はありません。何が決まっていて、どこを一緒に検討したいかが分かると、確認の往復を減らせます。図面や現場写真の送付方法は、相談先の案内に従ってください。</p>
      <ConsultationBrief template={template} />
      <p>見積もりを受け取ったら、品名・仕様・数量に加えて、付属品、期間、納品回収、設置撤去、追加料金の条件を照合します。確認中の品が残っている場合は、手配済みと区別して管理しましょう。</p>
    </GuideSection>
  </SafetyGuide>;
}
