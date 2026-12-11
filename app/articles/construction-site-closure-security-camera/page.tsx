import Image from "next/image";
import { ConsultationBrief } from "@/components/article/consultation-brief";
import { GuideSection, SafetyGuide, safetyGuideMetadata } from "@/components/article/safety-guide";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SAFETY_GUIDES } from "@/lib/safety-guides";
import { RetentionCalculator } from "./retention-calculator";
import "./camera.css";

const guide = SAFETY_GUIDES.camera;
export const metadata = safetyGuideMetadata("camera");

const sections = [
  ["before", "休工前の防犯チェックリスト"], ["retention", "録画の保存日数を計算"],
  ["choice", "電源・通信と機種の選び方"], ["handover", "夜間テストと当番の引き継ぎ"],
  ["estimate", "短期レンタルの見積もりメモ"], ["faq", "よくある質問"],
] as const;
const sources = [
  { title: "国土交通省 関東地方整備局「工事現場等の盗難対策」", url: "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000012.html" },
  { title: "横須賀市「連休中の窃盗被害にご注意を！」", url: "https://www.city.yokosuka.kanagawa.jp/2710/anzen/bouhan/settouhigai.html" },
  { title: "個人情報保護委員会「カメラに関するQ＆A」（PDF）", url: "https://www.ppc.go.jp/files/pdf/camera_QA.pdf" },
];
const models = [
  { file: "gk-sp241-sakutto", condition: "休工中にコンセントを使えない", name: "さくっとSP24（GK-SP241）",
    alt: "太陽光パネルとカメラを組み合わせた、さくっとSP24の製品写真",
    detail: "ソーラーとバッテリーを使い、現場で常時録画する候補です。公式の録画目安は約10日分。9日16時間後に初日の映像を確認する計画なら、設定や確認の遅れで余裕が小さくなります。",
    check: "冬季の日照、無日照時の稼働、実際の記録設定、上書き前に映像を取り出す方法。" },
  { file: "safie-go-ptz-plus", condition: "電源が残り、事務所から見返したい", name: "Safie GO PTZ PLUS",
    alt: "取付金具に装着したドーム型のSafie GO PTZ PLUS",
    detail: "コンセントと携帯回線を使うクラウド録画型です。向きやズームを遠隔で変えられます。門扉を見続けたい時間帯に別の方向を映す予定があるなら、撮影範囲と台数を相談します。",
    check: "休工中の通電、取付位置のLTE受信、契約の保存日数、当番の端末からの再生と書き出し。" },
] as const;

const memo = `工事現場が休工になるため、資材置き場の監視カメラを相談したいです。
・現場の市区町村／工事の種類：
・受け取り希望日／設置テスト日／回収希望日：
・無人になる日時／録画を確認し終える日時：
・確認したい場所と目的（門扉の出入り・資材の搬出入など）：
・休工中も使える電源／日照／携帯回線の状況：
・常時録画／通知の要否／保存希望日数：
・台数または未確定の範囲／取付場所の写真の有無：
・年末年始など休業中の故障連絡・対応条件：
本体・電源・通信録画・取付部材・配送回収を含む総額と、工期延長時の費用を確認したいです。`;

export default function Page() {
  return <SafetyGuide guideKey="camera" sections={sections} sources={sources}
    summary={[
      "持ち帰る資材と現場に残す資材を分け、施錠後に映像で確かめたい場所を図面に記す。",
      "カメラを借りる日数と、最初の映像を残す日数を別々に決める。録画の確認が翌営業日になる場合はその時間も含める。",
      "最終退場前に、本番と同じ電源・照明・当番端末で、過去の映像を再生する。",
    ]}
    faq={[
      { q: "年末年始の数日間だけでも、カメラのレンタルを相談できますか？", a: "休工前のテスト日と休み明けの返却希望日を伝えて相談できます。課金の単位、最低利用期間、年内最終出荷日、回収可能日は機種・地域によって確認が必要です。休日中の故障対応の連絡先も契約時に控えてください。" },
      { q: "現場にWi-Fiがありません。スマートフォンから映像を見られますか？", a: "設置場所で契約回線が使えるLTE対応構成なら候補になります。現場に電源が残るか、使用する通信会社の電波がその取付位置で届くかを別々に確かめます。圏外で本体に録画できるか、復旧後に何を見返せるかは機種ごとに確認してください。" },
      { q: "防犯カメラがあれば、連休中の巡回は省けますか？", a: "発注者との取り決めや現場の管理計画、警備契約を確認してください。カメラで確認できるのは撮影範囲の状況です。施錠、資材の数量確認、異常時の現地対応には、それぞれ担当者が必要です。" },
    ]}
    related={[
      { title: "センサーや遠隔監視など、工事期間中に使う安全機材を比較する", href: "/articles/netis-safety-dx-rental" },
      { title: "工事現場の保安用品を一式で手配する準備", href: "/articles/construction-safety-supplies-order-checklist" },
    ]}>
    <GuideSection id="before" number="休工前の段取り" title="工事現場の防犯チェックリスト｜何を残し、誰が確認するか">
      <p>最初に職長と資材担当で現場を一周します。門を閉めたあとも屋外に残る物、別の倉庫へ移せる物、休工中に正規の搬出入がある物を分けます。カメラの台数は、何を持ち帰れるかが決まってから数えると見積もりやすくなります。</p>
      <ul className="camera-checks">
        <li><strong>資材・工具</strong><span>持ち帰る工具と残置資材の数量を照合し、保管担当を決める。移せる物は施錠できる場所へ。予定済みの搬出入は日時と担当者を控える。</span></li>
        <li><strong>門扉・資材庫</strong><span>閉鎖する入口、休工中も使用する入口、鍵の引渡先を確認。車両や資材が最終配置になった状態で、門扉と保管場所がどう映るかを見る。</span></li>
        <li><strong>電源・通信</strong><span>休工中に通電する回路を電源管理者に確認し、照明・ルーター・カメラの給電先を区別する。日中の詰所で映るだけで判断しない。</span></li>
        <li><strong>録画・当番</strong><span>退場から再開後の確認まで映像が残るかを計算。当番と代理者が、それぞれ自分の端末で再生できるところまで試す。</span></li>
      </ul>
      <p>関東地方整備局も、資材置き場の盗難対策として、長期休業前の保管量の見直しや門扉等を備えた保管場所の選定を例示しています。現場に残す物を減らせば、休み明けに確認する範囲も絞れます。 <a href={sources[0].url}>関東地方整備局の対策例</a></p>
    </GuideSection>

    <GuideSection id="retention" number="録画の保存期間" title="8日間の休工でも、8日分の録画では足りないことがある">
      <p>例えば、12月26日17時に最終退場し、翌年1月5日9時に録画を確認する現場では、経過時間は<strong>9日16時間</strong>です。12月28日から1月4日までの休業日だけを数えると8日ですが、その前の週末と確認日の朝も時間は進みます。</p>
      <RetentionCalculator />
      <p>「10日分」が設定どおり常に残ると仮定しても、この例で初日の17時の映像を見返せる余裕は8時間です。棚卸しが翌日にずれれば間に合いません。現場では上書きの条件、画質や録画モード、契約上の保持期間を確かめ、確認が遅れうる時間を足して相談します。</p>
      <div className="rental-note-box"><h3>レンタル期間には設置テストと回収日も入れる</h3>
        <p>休工初日に借りると、設置担当が不在で夜間テストもできないことがあります。使い始めは担当者がいる日へ前倒しし、返却は必要な映像の書き出し・再生を終えた後にします。保存日数を延ばす費用と、機器を長く借りる費用は分けて見積もります。</p></div>
    </GuideSection>

    <GuideSection id="choice" number="現場条件と取扱機種" title="資材置き場の防犯カメラは、休工中の電源と録画の使い方で選ぶ">
      <p><strong>連休明けに搬出入を順に追いたい</strong>なら常時録画と保存期間を、<strong>休日当番がその場で気づきたい</strong>なら通知先と対応時間を優先します。ライブ映像、過去の録画、侵入通知は別の機能です。必要なものに丸を付けてから機種を比べます。</p>
      <div className="camera-models">{models.map(model =>
        <SafetyGuideLink key={model.file} destination={guide.destination + "#featured"} article={guide.slug} placement={"model-" + model.file} className="camera-model">
          <Image src={"/images/articles/" + guide.slug + "/" + model.file + ".jpg"} alt={model.alt} width={500} height={375} sizes="(max-width: 700px) 85vw, 460px" />
          <div><p className="rental-eyebrow">{model.condition}</p><h3>{model.name}</h3><p>{model.detail}</p>
            <p><b>手配前の確認</b>　{model.check}</p><strong>公式ページで代表機種を比較する ↗</strong></div>
        </SafetyGuideLink>)}</div>
      <p className="rental-note">商品写真・取扱仕様はグリーンクロスの代表機種紹介によります。写真は本体の外観例です。貸出一式の内訳、費用、保存期間は見積もりで確認してください。</p>
      <h3>当番への通知を優先するとき</h3>
      <p>グリーンクロスでは、人物の侵入検知と管理者へのメール通知に対応する「GENBA-Guardian」も案内しています。休工中に正規の納品があるなら、通知を受けた当番が予定表と照合できるようにします。音声で警告する機能を使う場合は、近隣への影響を含めて利用時間を決めましょう。</p>
      <aside className="rental-cta"><div><h2>その資材置き場で、連休中も録画できるか相談する</h2><p>設置場所の写真、休工日程、停電予定の有無があれば、電源と通信を含めた候補を絞れます。グリーンクロスが機種・貸出構成・納期を案内しています。</p></div>
        <SafetyGuideLink article={guide.slug} destination={guide.destination} placement="conditions" className="rental-button">現場条件に合うカメラを相談する ↗</SafetyGuideLink></aside>
    </GuideSection>

    <GuideSection id="handover" number="夜間テストと引き継ぎ" title="最終退場前に、当番のスマホで「少し前の映像」を見る">
      <ol className="camera-steps">
        <li><strong>片付けが終わったら撮影範囲を確認</strong><p>実際に門を閉じ、担当者が正規の搬入口を通って試します。資材の積み替え後も必要な範囲が映り、近隣住宅の窓などが必要以上に映り込まない画角に調整します。</p></li>
        <li><strong>夜間の条件で、録画を再生</strong><p>休工中と同じ照明にして、当番が現場のWi-Fiから離れた端末で少し前の時刻を指定します。映像の時刻が合い、人や車の出入りが目的に合った大きさで見えるか確認。通知を使う場合は代理者への連絡も試します。</p></li>
        <li><strong>異常・通信断の連絡先を引き継ぐ</strong><p>現場名、確認時刻、折り返し先、発注者・警備会社の連絡順を当番表へ。通信が途切れた場合の確認担当も決めます。侵入が疑われるときは一人で現地へ向かわず、差し迫った危険は安全な場所から警察に通報します。</p></li>
      </ol>
      <p>入口には防犯カメラが作動していることを表示し、録画を閲覧・書き出しできる人と削除の手順を決めておきます。休み明けは在庫・入出庫記録を照合し、確認が必要な時間帯は上書き前に保存します。返却前には貸出元とデータやアカウントの処理を確認します。 <a href={sources[2].url}>個人情報保護委員会のカメラに関するQ＆A</a></p>
    </GuideSection>

    <GuideSection id="estimate" number="見積もりの準備" title="短期レンタルで聞いておく費用と、コピーして使える相談メモ">
      <p>同じ1台でも、電源を借りるか、回線やクラウド録画が付くかで総額は変わります。本体・電源・通信と保存・取付部材・配送回収に分け、設置作業と年末年始のサポートの範囲も確認します。貸出期間が延びた場合の追加料金、録画データを取り出せる期限が分かると、工程変更にも対応しやすくなります。</p>
      <div className="rental-note-box"><h3>台数が未定でも伝わる相談の例</h3><p>「土木工事で使う仮設の資材置き場です。休工中は詰所の電源を落とします。門扉を通る搬出入を記録し、休み明けの棚卸し後に映像を確認したいです。現地写真を送れます。ソーラーの可否と、必要な保存期間を含めて見積もりをお願いします」</p></div>
      <ConsultationBrief template={memo} />
      <SafetyGuideLink destination={guide.destination} article={guide.slug} placement="brief" className="rental-button">グリーンクロスで料金・在庫・納期を相談する ↗</SafetyGuideLink>
    </GuideSection>
  </SafetyGuide>;
}
