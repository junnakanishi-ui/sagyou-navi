import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SAFETY_GUIDES } from "@/lib/safety-guides";
import Link from "next/link";
import { SafetyGuide, GuideSection, GuideTable, GuideCta, safetyGuideMetadata } from "@/components/article/safety-guide";

export const metadata = safetyGuideMetadata("parking");
const guide = SAFETY_GUIDES.parking;
const products = [
  { code:"1106-0103-10", name:"2WAYアロー", image:"1106-0103-10.jpg", size:"本体幅770mm", desc:"ソーラーと乾電池に対応。進行方向を示す矢印板です。", path:"kouji-kanban/yajirushi#code-1106-0103-10" },
  { code:"1105-2101-12", name:"ヘビーコーン", image:"1105-2101-12.jpg", size:"高さ700mm", desc:"白い反射帯のある赤色。どこから区画が始まるかを示します。", path:"color-cone#code-1105-2101-12" },
  { code:"1105-0507-10", name:"アルミグリーンバー", image:"1105-0507-10.jpg", size:"長さ2m・径34mm", desc:"コーンをつないで区画を示します。通行口を除いて数えます。", path:"color-cone#code-1105-0507-10" },
  { code:"1128-0105-01", name:"交通整理灯 G&R", image:"4966.jpg", size:"全長600mm", desc:"係員が持つ誘導棒。単2形3本。短期の貸出も相談できます。", path:"hoan-light/traffic-baton#item-1128-0105-01" },
];
const roadSource = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kotsu/road_permission.html";
const sections = [["rental", "案内板の台数と表示面数"], ["routes", "車と歩行者の経路"], ["signs", "場所別に必要な看板"], ["equipment", "コーン・矢印板・照明"], ["changes", "満車・雨天・搬入の切替"], ["brief", "開場前の確認"], ["faq", "よくある質問"]] as const;

export default function Page() {
  return <SafetyGuide guideKey="parking" sections={sections}
    summary={["来場車、車を降りた歩行者、搬入車の経路を分けて確認する。", "入口だけでなく、満車時・出口・会場への徒歩案内も同じ計画で用意する。", "公道への看板・用品設置や交通規制は、管理者・警察との確認を先に進める。"]}
    sources={[
      { title: "グリーンクロス：イベント・商業施設の駐車場誘導用品", url: "https://gc-anzen.com/events/parking" },
      { title: "グリーンクロス｜イベント案内看板の原稿作成と印刷", url: "https://gc-anzen.com/events/sign-builder" },
      { title: "グリーンクロス｜交通誘導棒の品番・電池", url: "https://gc-anzen.com/products/hoan-light/traffic-baton" },
      { title: "グリーンクロス：イベント用品の一括手配", url: "https://gc-anzen.com/events" },
      { title: "警視庁：道路使用許可申請手続きについて", url: roadSource },
      { title: "東京都建設局：道路占用についてのご案内", url: "https://www.kensetsu.metro.tokyo.lg.jp/jimusho/ichiken/doro-kasen-kanri/senyo" },
    ]}
    faq={[
      { q: "パーキング案内板は1日だけレンタルできますか？", a: "開催日と会場所在地、受取日と返却日を伝え、短期貸出の可否と最低料金を確認します。既製の矢印板を借りられる場合でも、イベント名や第2駐車場の名称を入れる面は別途製作が必要なことがあります。" },
      { q: "両面の案内板なら矢印は同じ向きでよいですか？", a: "同じ場所に立てた両面看板でも、反対側から近づく人には目的地が左右逆に見えることがあります。表と裏で原稿を分け、各方向から撮った写真に矢印を書いて確認します。" },
      { q: "入口に『駐車場』の看板を置くだけでは足りませんか？", a: "入口を知らせる役割はありますが、満車時の案内、場内の進行方向、出口、駐車後に会場へ歩く経路も確認が必要です。初めて来る人が迷う分岐を会場図で拾い、その場所ごとに表示を考えます。" },
      { q: "一般道路にイベントの案内看板を置いてもよいですか？", a: "主催者の判断だけで設置しないでください。道路の使用や占用に関する手続き、設置可能な場所・条件の確認が必要になる場合があります。所轄警察署と道路管理者へ事前に相談し、許可や承認の内容に沿って準備します。" },
      { q: "コーンやバーで車の侵入を防げますか？", a: "一般的なコーン・バーは境界や進行方向を示す用品で、車両の突入を止める設備ではありません。車両の進入リスクへの対策が必要な場所は、会場・警備担当と必要な設備や運用を別途確認してください。" },
    ]}
    related={[
      { href: "/articles/cone-sign-installation-guide", title: "コーンに取り付ける看板・カバー・専用部品を写真で比較する" },
      { title: "入場待機列と受付の案内を準備する", href: "/articles/event-queue-guidance-equipment" },
      { title: "通路・会場を区切るフェンスを選ぶ", href: "/articles/event-fence-rental-planning" },
      { title: "カラーコーンの種類・高さ・反射仕様を確認する", href: "/articles/color-cone-types-sizes" },
      { title: "特注看板の原稿と矢印の確認方法", href: "/articles/custom-construction-sign-order-guide" },
    ]}>
    <GuideSection id="rental" number="01 / レンタル" title="駐車場案内板のレンタルは何台？ 満車に切り替える場合の数え方">
      <p>パーキング案内板を探すときは、まず「P」の表示や矢印だけで伝わる場所と、「○○祭り 第2駐車場」のように固有名が必要な場所を分けます。前者は既製品を借りられるか、後者は表示面だけ製作し、枠やスタンドを借りられるかを確認しましょう。</p>
      <h3>会場の敷地内にある分岐と入口、出口の3か所を例に</h3>
      <p>来場車は分岐を左に進むと第1駐車場、右に進むと第2駐車場に着きます。第1が満車になったら、分岐と第1入口の2か所だけ表示を替えます。ここでは片面の板を1台に1枚取り付ける想定です。</p>
      <GuideTable caption="第1駐車場まわりの表示例（第2駐車場側や徒歩案内は別に集計）" headers={["設置場所", "開場時の原稿", "第1が満車のとき"]} rows={[
        ["P-01　敷地内の分岐", "← 第1駐車場", "第1満車　第2駐車場 →"],
        ["P-02　第1入口", "第1駐車場 入口", "満車　係員の案内に従ってください"],
        ["P-03　第1出口", "出口 →", "同じ表示を継続"],
      ]}/>
      <div className="safety-guide-example"><h3>枠は3台、原稿は5面</h3>
        <p>開場時の3面に、分岐と入口の差し替え用を2面追加します。差し替え式で同じ枠を使える場合に限り、枠は3台で済みます。完成品を入れ替える方式なら、予備を含めて5台分の保管場所や運搬費を見込みます。</p>
      </div>
      <p>「片面スタンド3台、原稿5面。うち2面を当日差し替えたい」と伝えると、板面の製作費、枠の賃料、重しや固定部材、配送・回収費を分けて比較できます。貸出対象と設置方法は会場条件に応じて確認してください。</p>
      <p>改装に伴う変更なら、車を降りた後も仮入口まで誘導が必要です。<Link href="/articles/shop-entrance-change-sign">営業中の店舗で入口が変わる場合の文例と矢印の向き</Link>も確認できます。</p>
      <p>打ち合わせの前に、<SafetyGuideLink article={guide.slug} placement="sign-builder" destination="https://gc-anzen.com/events/sign-builder#sign-tool">グリーンクロスの無料案内看板テンプレート</SafetyGuideLink>で矢印の向きを変えた見本を作れます。A4の見本で内容を確かめたら、屋外で運転者が読む位置から文字が見えるか、どの大きさや材質で製作するかを相談します。</p>
      <GuideCta guideKey="parking" placement="sign-count" title="この図なら何台必要？ 駐車場の案内板を相談する">会場図に入口・分岐・出口の番号を書き込み、開催日と満車時の案内先を添えます。既製品で借りられる物と、表示の製作が必要な物をまとめて確認できます。</GuideCta>
    </GuideSection>
    <GuideSection id="routes" number="02 / 経路の整理" title="駐車する車と、車を降りた人を別々にたどる">
      <p>臨時駐車場を準備するときは、駐車区画を何台分作れるかだけでなく、車の入口から出口までと、駐車した人が会場へ歩く経路を確認します。店舗の駐車場の一部を借りる場合は、通常営業の利用者が通る道も残す必要があります。</p>
      <div className="safety-guide-grid"><div className="safety-guide-card"><span>来場車</span><h3>入口 → 駐車区画 → 出口</h3><p>入口を選ぶ手前、場内の分岐、出口で何を判断するかを書き出します。満車時に案内する先も、同じ図に入れます。</p></div><div className="safety-guide-card"><span>歩行者</span><h3>車を降りる → 会場 → 駐車場へ戻る</h3><p>往路だけでなく、帰るときにどの駐車場へ戻るかまで案内します。車路と交差する場所や段差も確認します。</p></div></div>
      <p>搬入車が出入りする催事では、来場者を受け入れる時間と荷下ろしの時間を照合します。時間をずらせない場合も、現場担当だけで調整せず、会場管理者・警備担当と動線や運用を決めてから用品を手配しましょう。</p>
      <div className="rental-note-box"><h3>道路や歩道に、勝手に案内を置かない</h3><p><a href={roadSource}>警視庁の道路使用許可の案内</a>では、工事・イベントなど通行以外の目的で道路を使用する場合の手続きが説明されています。また、継続的に物を置く場合は道路占用の確認も関係します。看板を置きたい位置が敷地内か公道かを確認し、所轄警察署・道路管理者へ事前に相談してください。相談すれば必ず設置できる、という意味ではありません。</p></div>
    </GuideSection>
    <GuideSection id="signs" number="03 / 看板リスト" title="入口・満車・出口・会場案内をひと続きにする">
      <p>看板の数量は、駐車台数に比例して決まるものではありません。入口が複数ある、曲がり角がある、会場まで離れているなど、案内が必要な分岐ごとに拾います。下表の文例は、現地条件に合わせて変更してください。</p>
      <GuideTable caption="臨時駐車場の案内看板の例" headers={["案内する場面", "表示の例", "原稿と設置の確認点"]} rows={[
        ["どの入口か知らせる", "○○イベント 臨時駐車場入口 →", "イベント名、入口の位置、見る方向、設置の可否"],
        ["場内を進む", "受付はこちら／出口 →", "来場車と搬入車の経路が混ざらないか"],
        ["満車時に切り替える", "第1駐車場 満車／第2駐車場の案内はこちら", "代替先が使えることを確認してから掲示する"],
        ["車を降りて歩く", "会場・受付 →", "車路との交差、歩行者が見える位置、夜間の見え方"],
        ["帰る人を案内する", "第1駐車場 → ／ 第2駐車場 ←", "入口で使った駐車場名と表記を統一する"],
        ["関係者と区別する", "搬入口／関係者駐車場", "一般来場者の案内と混同しない文言"],
      ]} />
      <h3>看板に番号を付け、矢印を現場で照合する</h3>
      <p>会場図にP-01、P-02などの番号を付け、同じ番号を原稿の管理表に記します。「どこに置く、どちらから見る、何を表示する」が一組になると、印刷の承認や設営の引き継ぎがしやすくなります。</p>
      <p>例えば、同じ第2駐車場を案内する看板でも、立つ位置が変われば矢印は変わります。複数枚を同じデータで作る前に、表示面ごとに確認しましょう。来場案内の地図・Webページ・スタッフの説明でも、駐車場名をそろえます。</p>
    </GuideSection>
    <GuideSection id="equipment" number="04 / 誘導用品" title="コーン、矢印板、照明は役割を分ける">
      <p>コーンやバーは区画の目印、矢印板は進む方向の表示、照明は通路や作業場所を照らすためのものです。何を知らせたいかを先に決め、同じ場所へむやみに用品を増やさないようにします。</p>
      <GuideTable caption="誘導用品を選ぶときの確認点" headers={["用品", "主に整理する役割", "一緒に確認すること"]} rows={[
        ["コーン・コーンバー", "車路・駐車区画・歩行ルートの境界", "本体とバーの構成、重し、通行口、視認性"],
        ["フェンス・バリケード", "使える場所と作業・関係者エリアの区分", "ベース、連結、支持方法、脚の張り出し"],
        ["矢印板・方向表示", "進行方向を知らせる", "向き、昼夜の見え方、設置面、電源・稼働時間"],
        ["看板・案内サイン", "入口、満車、会場名などを伝える", "文字量、板面と枠、重し・固定、更新方法"],
        ["必要な照明", "歩く先や足元を確認しやすくする", "照らす範囲、眩しさ、電源、配線、支持・固定"],
      ]} />
      <p>反射材が付いた用品と、自ら光る機器では見え方が異なります。夜間まで使うときは、現地の明るさ、照射方向、機器の連続使用時間を確認してください。ソーラー式でも、日照条件や充電状態を確認する必要があります。</p>
      <p>また、コーン・バーは車両の突入を止める設備ではありません。来場者と車両の接触リスクがある場所では、用品の種類だけで判断せず、経路と運用、必要な設備性能を関係者で検討します。</p>
      <h3>のぼりを見て来る車に、満車をどこで知らせる？</h3>
      <p>イベント名の入った旗は会場の目印になりますが、空きがあるかは伝わりません。第1駐車場の入口まで来てから「満車」と分かる配置では、狭い道を戻る車が出ます。最後に進路を変えられる分岐に、次の駐車場名と矢印を一緒に表示します。</p>
      <p>案内を切り替えるときは、前の矢印や「入口」の旗が残っていないかを運転者側から確認します。風で旗が向きを変えても固定看板を隠さず、歩道に張り出さない位置が必要です。立て台まで含めた寸法は<Link href="/articles/nobori-pole-size">のぼり旗のポールと注水台の比較</Link>で確認できます。</p>
      <p><SafetyGuideLink article={guide.slug} destination="https://gc-sign.com/guide/nobori-flag#place" placement="field-parking-flag" className="rental-product-link">グリーンクロスで旗の設置場所と製作条件を確認する ↗</SafetyGuideLink></p>
      <h3>駐車場の誘導用品を写真と品番で確認する</h3>
      <p>グリーンクロスの取扱例です。矢印板や誘導棒は案内する人の位置に合わせて選び、コーンやバーは区画する長さから数えます。写真から仕様を確認できます。貸出の可否・付属品は品番ごとにお問い合わせください。</p>
      <div className="rental-product-grid">{products.map(product => {
        const url = "https://gc-anzen.com/products/" + product.path;
        return <div className="rental-product" key={product.code}>
          <div className="rental-product-image">
            <SafetyGuideLink destination={url} article={guide.slug} placement={"image-" + product.code}>
              <Image src={"/images/field-planning/" + product.image} alt={product.name + "の仕様を見る"} fill sizes="(max-width: 1023px) 45vw, 250px" />
            </SafetyGuideLink>
          </div>
          <div className="rental-product-copy">
            <h3>{product.name}</h3><p>{product.code}</p><p><strong>{product.size}</strong></p><p>{product.desc}</p>
            <SafetyGuideLink destination={url} article={guide.slug} placement={"button-" + product.code} className="rental-product-link">仕様・見積もりへ ↗</SafetyGuideLink>
          </div>
        </div>;
      })}</div>
      <p>夜間に交代で担当する場合は、<Link href="/articles/traffic-baton-battery-guide">誘導棒の機種別に必要な電池と交換用の本数</Link>も確認しておきましょう。</p>
      <GuideCta guideKey="parking" placement="equipment" title="看板と区画用品を、駐車場図から相談する">入口・出口・歩行ルート・満車時の案内をまとめると、必要な用品と表示を一度に確認できます。</GuideCta>
    </GuideSection>
    <GuideSection id="changes" number="05 / 状況の切替" title="満車・雨天・搬入のとき、誰が表示を変えるか">
      <p>駐車場は一日中同じ状態とは限りません。開場前の搬入、来場が集中する時間、閉場後の出庫では、必要な案内が変わります。場面ごとに、使う看板としまう看板を分けて準備しましょう。</p>
      <div className="safety-guide-example"><h3>例：第1駐車場から第2駐車場へ案内する場合</h3><p>第1駐車場の担当が満車を伝え、第2駐車場の担当が受入状況を確認し、責任者の判断で案内を切り替える。こうした連絡の順序を決めます。満車の看板だけを出し、次にどこへ進めばよいかが伝わらない状態を避けるためです。</p></div>
      <p>雨でぬかるむ場所や、暗くなって使いにくくなる区画は、利用できるかを事前に会場側と確認します。使わない区画を決めたら、駐車可能台数の案内と現地表示も合わせて更新してください。使えない場所を当日だけ用品で囲えばよい、とは考えないようにします。</p>
      <p>設営・撤収中は、来場者が残っていないかを確認したうえで運用を切り替えます。看板やコーンを回収する担当と、車両の誘導担当の連絡方法も決めておきましょう。</p>
    </GuideSection>
    <GuideSection id="brief" number="06 / 手配の確認点" title="車の目線と、歩く人の目線で最終確認する">
      <p>設営後は、主催者・会場・警備担当で案内の連続性を確認します。運転者から文字や矢印が見えるか、歩く人が車路へ迷い込まないか、脚やケーブルが通行を妨げていないか。夜間も使う場合は、その時間帯の見え方を確認する段取りも必要です。</p>
      <p>入場後に受付の列ができる場合は、<Link href="/articles/event-queue-guidance-equipment">待機列の準備</Link>とつなげて考えます。駐車場から受付まで、同じ名称と案内の向きが続くように確認してください。</p>
    </GuideSection>
  </SafetyGuide>;
}
