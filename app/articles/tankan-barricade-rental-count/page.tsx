import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { BarrierCount } from "@/components/article/barrier-count";
import { StockCards } from "@/components/article/stock-cards";

const slug = "tankan-barricade-rental-count";
export const metadata = planningMetadata(slug);
const base = "/products/barricade/tankan-barricade";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="レンタルの選び方" heroAlt="単管パイプを支える人型スタンドのセフティファースト"
    lead={<> <strong>独立した柵1組にスタンドを2台使うなら、3組で6台。上下2段ならパイプも6本です。</strong> 出入口を挟むときは左右を別々に数えます。下の計算欄で、組数や段数を変えて必要数を確かめられます。</>}
    action={{href:base+"#stand",label:"スタンドの種類と貸出品番を見る",contain:true}}
    sections={[
      {id:"example",heading:"20mのうち4mを出入口にする場合、スタンドは何台？",body:<>
        <p>工事区画の正面が20mで、トラック用に4mを空けるとします。残るのは16mです。ところが、出入口を真ん中に設ければ左右8mずつ、端に寄せれば左3mと右13mにもなります。合計は同じでも、片側に長い管を使えるかどうかが違います。</p>
        <p>そこで、図面の出入口にまず斜線を引きます。そこをまたいで1本の管を描いていないか、スタンドの脚や重しが開口に出ていないかを確かめます。次に、左右それぞれの柵に番号を付けます。</p>
        <Example><p><strong>図面の例</strong>　左右に独立した柵が各2組あり、どれも上下2段の場合</p>
        <p>左はスタンド4台と管4本。右も4台と4本。合計は<strong>スタンド8台、管8本</strong>です。16mという長さから4組と決めたわけではありません。管の端がスタンドから出る分や継ぎ方も図面に合わせます。</p></Example>
        <figure className="rounded-xl bg-stone-100 p-4 text-sm sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {["独立した柵が2組", "中央のスタンドを共用する図面"].map((label, i) =>
              <div key={label} className="rounded-xl bg-white p-3 text-center">
                <p className="font-bold">{label}</p>
                <svg viewBox="0 0 280 76" aria-hidden="true" className="mx-auto max-w-80">
                  {(i ? [20,140] : [20,158]).map(x =>
                    <path key={x} d={`M${x},26h${i ? 120 : 102} M${x},49h${i ? 120 : 102}`} fill="none" stroke="#71908b" strokeWidth="5"/>)}
                  {(i ? [20,140,260] : [20,122,158,260]).map(x =>
                    <path key={x} d={`M${x},14v48 M${x-10},62h20`} stroke="#135647" strokeWidth="8"/>)}
                </svg>
                <p>スタンド<strong>{i ? 3 : 4}台</strong>、パイプ4本</p>
              </div>)}
          </div>
          <figcaption className="mt-3">図面での数え方の例。濃い緑がスタンドです。接続の可否や金具、支持間隔を示す施工図ではありません。</figcaption>
        </figure>
        <p>一方、隣とスタンドを共用する図面なら、上の数え方では重複が出ます。台数は実際の支持点を一度ずつ、管は上段と下段を別々に数えます。角で向きが変わる場所や、固定部と可動部の境目も見落としやすい箇所です。</p>
      </>},
      {id:"count",heading:"搬入口の左右と資材置き場を分けて必要数を計算",body:<>
        <p>1組を動かしても隣の柵は独立して立つ構成が対象です。初期値は左2組、右1組。段数は現場で決められた仕様を選びます。管の長さが異なるときは、同じ長さの組だけを集計してください。</p>
        <BarrierCount />
        <p>例えば2m管を使う柵が2組、3m管を使う柵が1組で、どちらも上下2段なら、2m管4本と3m管2本です。手元に2m管が5本あっても、長さの違う3m管の不足分は埋まりません。</p>
        <Call slug={slug} placement="stock" action={{href:base+"#planner",label:"グリーンクロスで長さ別に手持ち分を引く"}}/>
      </>},
      {id:"type",heading:"スタンドの幅と仕切れる長さは別。標準型とキャスター付きの違い",body:<>
        <p>カタログの「幅580mm」を見て、通路の長さを0.58mで割っていませんか。グリーンタンカンバリケードの580mmは販売品の脚の幅です。通れる幅を検討するときに使う寸法で、パイプを支える間隔を表す値ではありません。</p>
        <Options slug={slug} items={[
          {code:"reflect",image:"/images/site-layout/1104-1106-11.jpg",name:"セフティファースト",detail:"人型。貸出品番4104-1106-11。反射部や金具を確認。",path:base+"#part-1104-1106-11",label:"貸出仕様を見る"},
          {code:"fixed",image:"/images/site-layout/1104-1001-01.jpg",name:"標準型・緑",detail:"販売品は高さ750×幅580mm。クランプ2個付き。",path:base+"#standard",label:"脚の寸法を比較"},
          {code:"gate",image:"/images/site-layout/1104-1003-01.jpg",name:"キャスター付き",detail:"移動するゲート用。緑の販売品は高さ800×幅600mm。",path:base+"#wheel",label:"移動型を見る"},
          {code:"weight",image:"/images/site-layout/1104-1170-10.jpg",name:"ラバーブロック",detail:"1個約4.2kg。スタンドの取付部との適合を確認。",path:base+"#weight",label:"重しを比べる"},
        ]}/>
        <p>搬入口を頻繁に開けるなら、開けた柵を置くスペースまで確かめます。移動先が歩行者の迂回路と重なると、開けるたびに人の通り道がなくなります。傾斜や段差がある場所でキャスターのストッパーだけに頼ることはできません。</p>
      </>},
      {id:"fit-choice",heading:"夜間も残す単管に保安灯を付ける場合",body:<>
        <p>昼間に4組置いた柵のうち、夜間は出入口の両脇だけを残すとします。スタンドの総数から点滅灯の数を決めると、移動した柵まで重複して数えがちです。夜間の図面で灯具の記号が付く管をたどります。</p>
        <Example><p>上段に継ぎ手やクランプが集まっていると、同じ径の管でもバイスを挟める場所が限られます。金具が当たる直線部分の長さ、挟む向き、灯具と他の部材の干渉を確認します。バーや管を外して開口を作る場合は、灯具をどこに残す計画かも確認します。</p></Example>
        <Call slug={slug} placement="fit-5" action={{href:"/products/hoan-light#code-1107-0810-01",label:"単管を挟むマルチバイスを見る"}}/>
        <NextGuide slug="hoan-light-cone-pipe-holder">単管・コーン・看板枠ごとに不足する保安灯を計算する</NextGuide>
      </>},
      {id:"rental",heading:"レンタル料金はスタンド・管・付属品・運搬を分けて比較",body:<>
        <Compare columns={["比較するもの","見積りで見る欄","違いが出る例"]} rows={[
          ["本体","スタンドの台数とクランプの有無","1台の単価か、柵1組の単価か"],
          ["単管","長さ別の本数、外径と金具","上下2本を含むか、管は別か"],
          ["付属品","重し、端部キャップ、保安灯、表示","単管用とコーン用で取付部が違う"],
          ["貸出期間","最低期間、延長、搬入・引取の扱い","土曜に作業を終え、月曜に回収する場合"],
        ]}/>
        <p>貸出品と販売品で寸法が異なる例もあります。既設の柵に足す場合は、脚の幅に加えて上下のクランプの中心高さと適合する管径を照合します。グリーンクロスでは、全国の営業拠点に納入先や回収日、通路表示を含む手配を相談できます。</p>
        <Call slug={slug} placement="rental" action={{href:base+"#cost",label:"単管バリケードのレンタル条件と見積りを見る"}}/>
        <h3>手持ちのスタンドを買い足したい場合</h3>
        <p>下はグリーンクロスセレクトの販売品です。写真はスタンド単体で、柵一式の価格や貸出料とは異なります。</p>
        <StockCards slug={slug} folder="site-layout" items={[
          ["1104110611","人型・緑","1104110611","セフティファースト。販売品1台。"],
          ["1104110612","人型・ピンク","1104110612","レディファースト。φ48.6mm用クランプ2個付き。"],
          ["1104110604","なでしこブルー","1104110604","適合管径48.6mm。人型の色違いを比較。"],
          ["1104100301","キャスター付・緑","1104100301","販売品3.5kg。搬入口の移動用。"],
        ]}/>
        <Call slug={slug} placement="catalog" action={{href:"https://www.gc-select.com/search?q=単管バリケード",label:"GCセレクトで単管バリケードの取扱品を見る",shop:true}}/>
      </>},
      {id:"spacing",heading:"何m間隔で設置する？ 車両の衝突対策が必要な場合は",body:<>
        <p>単管の長さだけで間隔は決まりません。道路工事では発注者や道路管理者の仕様、規制図、許可条件を確認し、支持方法や夜間の視認性を現場の責任者と照合します。人がくぐり抜けるおそれがある場所では、下部の開口も比較します。</p>
        <p>一般の単管バリケードは区画を示す用品です。車両の衝突や転落を受け止める性能を前提にできません。防護が求められる場合は、必要な性能と指定構造に適合する設備を選定してください。</p>
        <Call slug={slug} placement="guard" action={{href:"/products/temporary-guardrail#compare",label:"仮設ガードレールの構造とレンタル仕様を見る"}}/>
        <NextGuide slug="work-zone-demarcation">表示やフェンスも含めて作業区画を決める</NextGuide>
      </>},
    ]}
    faq={[
      {q:"単管バリケード一式に夜間用の保安灯も入りますか？",a:"見積明細で灯具と取付バイスがそれぞれ含まれるか確認します。スタンドと単管だけの構成もあるため、夜間用の資材を分けて照合します。"},
      {q:"単管バリケードと単管パイプはセットで借りられますか？",a:"見積りの単位を確認します。スタンドは台、管は長さ別に本、重しは個で掲載される例があります。「一式」の場合も内訳とクランプの有無を確かめてください。"},
      {q:"1段にすればスタンドは半分にできますか？",a:"同じ独立柵なら段数を変えても両端の支持は残ります。必要な段数は現場の仕様に従い、数量を減らす目的で変更しないでください。"},
      {q:"工区を移す日は何組分で見積もりますか？",a:"旧区画3組を残したまま新しい区画2組を先に設けるなら、その時間は合計5組分です。移設で順番に使えるかは、区画が必要な時間帯と搬入計画を突き合わせます。"},
    ]}
    sources={[
      {href:"/products/barricade/tankan-barricade",label:"グリーンクロス｜単管バリケードの種類・品番・数量と料金"},
      {href:"/products/temporary-guardrail",label:"グリーンクロス｜仮設ガードレールの仕様と手配"},
    ]}/>;
}
