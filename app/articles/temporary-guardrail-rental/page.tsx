import Image from "next/image";
import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { GuardrailPlanner } from "@/components/article/guardrail-planner";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { rail, RailLengths, roadSource } from "@/components/article/road-protection";

const slug = "temporary-guardrail-rental";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="リース料金" heroAlt="仮設ガードレールで工事区間と通路を分けた例"
    lead={<><strong>グリーンクロスの仮設ガードレール（H形鋼一体型・B種）は、3mが約330kg、5mが約550kgです。</strong> 呼び長さで数えると、20mの直線には5m材4基。出入口を挟んで9mと11mに分かれると、同じ20mでも計6基になります。</>}
    action={{href: rail + "#planner", label: "本数・重量の試算と貸出相談"}}
    sections={[
      {id:"purpose", heading:"「置き式」「仮設防護柵」と書かれた図面で最初に見るところ", body:<>
        <p>歩道の舗装を打ち替えるため、工事中だけ歩行者の通る位置を変える場面を考えます。平面図には通路の線、数量表には延長があっても、その二つだけではどの製品を借りるか決まりません。まず特記仕様書と標準断面図を開きます。</p>
        <Compare columns={["見る資料","確認すること","見積もりに添える情報"]} rows={[
          ["仕様書・詳細図","構造、種別、基礎の形状、端部の指定","図面の名称と記号をそのまま転記。未記載なら確認中とする"],
          ["平面図・断面図","出入口、曲がり、設置面、通路に残る幅","区間ごとの長さと、側溝や既設の柵との位置関係"],
          ["規制図・工程表","通行を切り替える日、前後の工区が重なる日","いつまでに納め、いつ別の工区に移すか、回収場所はどこか"],
        ]}/>
        <p>「置き式」は製品の性能を特定する言葉ではありません。H形鋼に支柱を組み合わせた物と、コンクリート基礎を使う物では仕様が異なります。発注者や道路管理者と確認した計画に沿って、必要な性能と接続条件を照合してください。</p>
        <Example><strong>ガードフェンスとガードレールはどう違う？</strong><p>金網のガードフェンスは、資材置き場などの境界を示す用途があります。車両の逸脱に対する防護を求められた区間に、一般のフェンスやコーンで代用することはできません。仮設ガードレールも品名だけで適合を判断せず、指定された構造や設置条件を確認します。</p></Example>
      </>},
      {id:"size",heading:"仮設ガードレールの重量は？ H形鋼一体型の3m材と5m材を比較",body:<>
        <p>グリーンクロスが掲載しているB種の例です。3m材は短い区間に組み合わせやすく、5m材は長い直線で本体同士の継ぎ目を減らせることがあります。貸出地域により仕様が変わる場合があります。</p>
        <figure className="rounded-2xl border border-emerald-900/15 p-4 sm:p-6">
          <SafetyGuideLink article={slug} placement="image-1104290001" destination={"https://gc-anzen.com"+rail+"#compare"} className="relative mx-auto block aspect-[3] max-w-2xl">
            <Image src="/images/field-planning/guardrail.webp" alt="H形鋼一体型の仮設ガードレール5m材の写真。公式の寸法・品番を見る" fill sizes="(max-width:767px) 85vw, 660px" className="object-contain" />
          </SafetyGuideLink>
          <figcaption className="mb-4 text-center text-sm text-stone-600">5mタイプの参考写真（グリーンクロス）</figcaption>
          <div className="grid gap-4 sm:grid-cols-2">
            {[[3,"1104-2900-02",330],[5,"1104-2900-01",550]].map(([length,code,weight]) =>
              <div key={code} className="rounded-lg bg-stone-50 p-4">
                <p className="text-xl font-bold">{length}m材　約{weight}kg／基</p>
                <p className="text-sm">品番 {code}</p>
                <p className="my-3 text-base">幅{length},000 × 奥行300 × 高さ780mm</p>
                <Call slug={slug} placement={"spec-"+code} action={{href:rail+"#compare",label:length+"m材の仕様を確認"}} />
              </div>)}
          </div>
        </figure>
        <p>どちらも呼び長さ1m当たりに直すと約110kgです。ただし、荷下ろしのときに扱う1基の重さは220kg違います。5mの長尺物を搬入できるか、車両の進入経路、荷役機材、仮置き場所と作業の分担を事前に相談します。</p>
      </>},
      {id:"opening",heading:"延長20mなら何基？ 乗り入れ口を残す場合の数え方",body:<>
        <p>例えば、道路沿いの25mの範囲に、工事中も開けておく出入口が5mあるとします。図面を左から読むと、手前の直線が9m、出入口が5m、奥の直線が11mです。出入口を除いた合計20mだけで手配すると、5m材4基を二つの区間に振り分けられません。</p>
        <RailLengths/>
        <p>9m側は3m材3基、11m側は3m材2基と5m材1基で、計6基です。どちらの例も本体だけなら約2,200kg。継ぎ目の候補は、4基を一列に並べた場合は3か所、3基ずつ二列なら合計4か所です。プレートやボルトの数は接続方法によって変わります。</p>
        <h3>搬入口が別々なら、同じ20mでも納品先ごとに重さを伝える</h3>
        <Compare columns={["納品先の例","本体の内訳","本体のみの概算重量"]} rows={[
          ["9m側","3m材を3基","330kg × 3 ＝ 約990kg"],
          ["11m側","3m材を2基、5m材を1基","330kg × 2 ＋ 550kg ＝ 約1,210kg"],
          ["合計","3m材を5基、5m材を1基","約2,200kg（約2.2t）"],
        ]}/>
        <p>例えば9m側は資材置き場、11m側は現場へ直接納品する場合、5m材を降ろすのは現場だけです。見積依頼に「5m材はこちら」と記した地図を付けると、長尺物を扱う場所が伝わります。表の重量に連結材や端部材は含みません。車種や荷役方法は実際の荷姿と進入条件を含めて運搬担当者と決めます。</p>
        <p>公式の試算欄にはこの例なら「9、11」と入力します。実際の施工延長には端部処理や継ぎ目が影響します。長さが余る場合は切り上げたり出入口に張り出したりせず、端数を残して図面と一緒に相談してください。</p>
        <Call slug={slug} placement="lengths" action={{href:rail+"#planner",label:"自分の現場の長さで3m・5m材を試算"}}/>
      </>},
      {id:"rental",heading:"リース料金は本体・連結材・運搬費を分けて比べる",body:<>
        <p>「1mいくらですか」と聞くときは、単価の対象も確かめます。本体だけの賃料と、往復の運搬や部材を含む一式の見積もりでは、同じ20mでも比較できません。特に夜間の歩道切り替えでは、車両が入れる時刻や納品回数も費用を左右します。</p>
        <Compare columns={["費目","伝える内容","見積書で確認する点"]} rows={[
          ["本体","規格ごとの数量と納品・返却予定日","基・m・日などの単位、最低期間、延長や一部返却の扱い"],
          ["連結材・端部","区間数、継ぎ目、既設物との接続","連結プレート、長短のボルトナット、端部材の内訳と貸出・購入の別"],
          ["納品・回収","所在地、進入路、受け渡し場所、指定時刻","往復の回数と荷下ろし・積込みの担当、待機条件"],
          ["工区の切り替え","移設日、保管場所、先行納品の有無","現場内の移動と設置撤去を誰が負担するか"],
        ]}/>
        <p>グリーンクロスの回収は、借りた側が返却品を指定場所にまとめておくのが前提です。撤去や集約に必要な時間も工程に含めて、最終の使用日と回収可能日を分けて伝えましょう。</p>
        <Call slug={slug} placement="freight" action={{href:rail+"#freight",label:"見積もりに必要な運搬・賃貸条件を見る"}}/>
      </>},
      {id:"schedule",heading:"2工区の切り替えで何基借りる？ 手配数を比べて相談メモを作る",body:<>
        <p>今度は9mと11mを別々の工区で使う例です。A工区の3m材3基を撤去する前にB工区にも設置するなら、両方の本体が必要です。Aを終えてから移せるなら、3m材のうち2基をBで使い回せる可能性があります。</p>
        <p>下の試算欄では、図面で確認した各工区の本体数を入力します。移設は同じ仕様の本体を再使用でき、必要な通路と防護を確保したうえで、移動時間と作業体制が整う場合に限って比較してください。</p>
        <GuardrailPlanner/>
        <p>試算は本体の数量比較用です。部材・保管・移設にかかる費用まで含めると、本数の少ない案が安くなるとは限りません。メモをコピーし、公式ページでレンタルを希望する旨とあわせてお伝えください。</p>
        <Call slug={slug} placement="result" action={{href:rail+"#planner",label:"仮設ガードレールのレンタルを相談する"}}/>
        <h3>看板・保安灯も同じ納品日にそろえたいとき</h3>
        <p>車両に知らせる規制内容、歩行者の案内、夜間に必要な表示を規制図に書き込みます。グリーンクロスの全国の拠点に、同じ工事で使う用品をまとめて相談できます。納品先が資材置き場と現場に分かれるなら、それぞれの受取担当と時間を添えましょう。</p>
        <NextGuide slug="roadwork-traffic-control-equipment">規制図から保安用品のレンタル明細を作る</NextGuide>
        <NextGuide slug="sl-standing-sign-board-selection-guide">SL看板の幅・表示・反射仕様を選ぶ</NextGuide>
      </>},
    ]}
    faq={[
      {q:"H鋼ガードレールの重さは、どれも1m当たり110kgですか？",a:"約110kgは掲載した2品番の本体重量を呼び長さで割った値です。別の製品の重量は基礎や支柱の仕様で変わります。図面に「H鋼」としか書かれていないときは、貸出予定品の規格図と1基の重量を取り寄せてください。"},
      {q:"3mや5mで割り切れない区間はどうしますか？",a:"例として7.4mなら、7.4mのまま、両端の位置と前後の出入口を図示して相談します。長さを丸めて手配すると通路をふさぐおそれがあります。別規格の可否と端部の納まりを施工計画の担当者と確認します。"},
      {q:"置き式なら固定や連結を省けますか？",a:"置き式という名称からは判断できません。指定の構造、連結や端部処理、設置面と製品の施工条件を照合してください。手持ちの部材を使うなら型式と接続部の写真も用意します。"},
      {q:"見積もりは図面や本数が確定してからですか？",a:"未確定でも、工事の場所、使用予定期間、区間の概算長さ、指定の有無から相談できます。概算の前提を記録しておくと、図面変更時に再見積もりする項目が分かります。"},
      {q:"短期間ならレンタル、長期間なら購入が得ですか？",a:"期間だけでは決まりません。借りる場合の回収費・延長料と、買う場合の保管、点検、次の現場への運搬にかかる費用を同じ範囲で比較します。"},
    ]}
    sources={[{href:rail,label:"グリーンクロス｜仮設ガードレールの仕様・本数試算と貸出相談"},roadSource]} />;
}
