import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "grass-cutting-parking-stones";
export const metadata = planningMetadata(slug);
const cut = "/products/kogu-kanamono/super-calmer-pro";
const stone = "/articles/kusakari-tobiishi-taisaku";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="判断と防護用品" heroAlt="手押し式グラウンドトリマの車輪と刈り取り部"
    lead={<> <strong>車を移せず、安全な距離や防護も確保できない場所は、刈払機での作業をいったん見送ります。</strong> 車が出る時間に回すか、手取りに切り替えられるかを先に検討しましょう。看板や刃を替えるだけでは、周囲の人や車を守れません。</>}
    action={{href:cut+"#specs",label:"機材と取付条件を見る",contain:true}}
    sections={[
      {id:"limit",heading:"車が残っている駐車場で、どこまで草を刈れる？",body:<>
        <p>朝8時、10台分の駐車枠のうち2台がまだ残り、建物側にはガラス扉があります。空いた8台分だけ先に刈ってよいかは、空車の台数では決まりません。刈る人が移動したとき、残った車や通行人に最も近づく地点を探します。</p>
        <Example><strong>4枠空いているから十分離れている？</strong>
        <p>1枠の幅を仮に2.5mとすると、4枠分は10m。農研機構が刈払機の作業で周囲の人や車と取るよう案内している15m以上に届きません。車の移動や時間の変更ができるまで、その近くの機械作業は見合わせます。</p></Example>
        <p>15mは石の飛距離の上限ではありません。現場の傾斜、車の張り出し、利用者が突然出てくる出入口、窓や設備も別々に確認します。作業計画、発注者の防護条件、機械の取扱説明書に従い、必要な離隔と防護が確保できない区間を先に外してください。</p>
        <Compare columns={["場所","見落としやすい点","先に決めること"]} rows={[
          ["月極の端","作業中に車が戻ってくる","駐車を止められる時間と再開の合図"],
          ["店舗の窓際","車を移してもガラスが残る","対象面の防護と、手作業へ切り替える範囲"],
          ["駐輪場の裏","自転車を押して人が出てくる","通路の切替と、作業を止める人・合図"],
        ]}/>
        <Call slug={slug} placement="place" action={{href:stone+"#sec-2",label:"駐車場・公園・道路で準備する用品の違いを見る"}}/>
      </>},
      {id:"screen",heading:"飛石防護板・飛散防止ネットと、立入禁止表示の役割",body:<>
        <p>「草刈り用ネット」を探すと、作業者の顔を覆う網、風よけの網、作業範囲の外に置く防護用の設備が一緒に出てきます。駐車車両や窓への飛散が心配なら、まず製品の使用目的に刈払作業時の飛石防護が含まれるかを見ます。</p>
        <h3>防護する面は幅と高さだけで決めない</h3>
        <p>正面の窓だけを覆っても、斜めの位置から作業すると端の先に車が見える場合があります。作業場所が移ったときの側面、地面とのすき間、つなぎ目、固定方法も含めて仕様を照合します。網目寸法だけから石を受け止められるとは判断できません。</p>
        <p>コーンやバーは人が入らないよう範囲を知らせるもの、看板は作業内容や迂回先を知らせるものです。どちらも石を止める設備の代わりにはなりません。防護板を使っていても、人を近づけてよい理由にはなりません。</p>
        <Options slug={slug} items={[
          {code:"notice",image:"/images/field-supplies/joso-boards.jpg",name:"進入前の予告",detail:"「この先」と「作業中」をどこから読むかで選ぶ。",path:stone+"#sec-5",label:"看板の表示例を見る"},
          {code:"zone",image:"/images/field-supplies/joso-cone.jpg",name:"入口の表示",detail:"作業範囲の入口に置くコーン表示。",path:stone+"#sec-3",label:"防護と表示を比べる"},
        ]}/>
        <NextGuide slug="work-zone-demarcation">通路を閉じる作業区画で、入口と迂回先を決める</NextGuide>
      </>},
      {id:"machine",heading:"スーパーカルマーPROのASK-V23・ASK-V28と手押し式の違い",body:<>
        <p>見積書に「スーパーカルマー」と書いてあったら、今ある刈払機に付ける先端機材が欲しいのか、摩耗した刃だけを替えたいのかを確認します。上下の刃で草を挟み切る方式は飛び石を減らすための選択肢です。石が飛ばなくなるわけではありません。</p>
        <Options slug={slug} items={[
          {code:"ask23",image:"/images/field-supplies/5120.jpg",name:"標準刃 ASK-V23",detail:"先端機材。標準刃径230mm、本体1.8kg。",path:cut+"#supply-5120",label:"標準刃の仕様"},
          {code:"ask28",image:"/images/field-supplies/5121.jpg",name:"ワイド刃 ASK-V28",detail:"旧資料の指定型式。供給可否は要照会。",path:cut+"#supply-5121",label:"指定型式を確認"},
          {code:"mug",image:"/images/field-supplies/mow-mug.jpg",name:"MUG001GZ",detail:"マキタの手押し式。バッテリと充電器は別売。",path:cut+"#supply-mow-mug",label:"手押し式の仕様"},
          {code:"wheels",image:"/images/field-supplies/mow-head.jpg",name:"車輪が通る場所",detail:"刈込幅500mm。通れる幅は機体寸法で確認。",path:stone+"#sec-4",label:"機材の違いを見る"},
        ]}/>
        <h3>本体・替刃・動力部の3つを区別する</h3>
        <p>ASK-V23は先端に装着する機材で、エンジンまで含む刈払機一式ではありません。標準替刃はSK-1815N、ワイド替刃はSK-2118Vです。古い仕様書にあるASK-V28はワイド刃仕様の機材を指します。替刃の品番を指定しても機材一式にはなりません。</p>
        <p>ASK-V28の供給可否はグリーンクロスへ照会できます。手元の機材に替刃を付けられるかと、指定型式の代替として発注者が認めるかは別々に確認しましょう。</p>
      </>},
      {id:"fit",heading:"手持ちの刈払機に取り付けられるかを調べる順番",body:<>
        <p>まず銘板の型式と取扱説明書で、モーターがどこにあるかを確認します。先端モーター式、ドライブシャフトがない機種、ギヤケースを外せない機種には取り付けられません。型式だけで分からないときは無理に分解せず、メーカーや販売店に確認します。</p>
        <p>次に操作かんの外径と内部の軸の形状を照合します。エンジン式の推奨排気量は標準のASK-V23が23cc以上、旧資料のASK-V28は25cc以上。数字を満たしても取付可能とは限りません。充電式では電池の電圧だけからモーターの出力や適合を判断できません。</p>
        <Call slug={slug} placement="fit" action={{href:cut+"#decide",label:"グリーンクロスで手持ちの機種との適合を確認する"}}/>
      </>},
      {id:"sign",heading:"「除草作業中」の旗を選ぶときは、通行人の向きから考える",body:<>
        <p>たとえば店舗の入口と裏の搬入口の両方から人が来るなら、表に旗を2本並べても、裏から来る人には見えません。各経路で立ち止まれる手前から見える位置を探します。迂回してほしい方向や作業時間は、別の案内板で示します。</p>
        <p>以下はいずれも幅600×高さ1800mmの旗1枚です。竿と台があるなら、布の輪を通す向きと横棒も確かめます。発注者指定の看板がある現場では、旗だけに置き換えられません。</p>
        <StockCards slug={slug} folder="field-supplies" items={[
          ["6300013766","ただ今除草作業中","GNB-2831","黄色・チチ仕立て。"],
          ["6300013767","ただ今除草作業中","GNB-2832","白・チチ仕立て。"],
          ["6300013768","お知らせ文入り","GNB-2833","黄色・除草作業中。"],
          ["6300013769","お知らせ文入り","GNB-2834","白・除草作業中。"],
        ]}/>
        <NextGuide slug="nobori-pole-size">旗を買う前に、手持ちのポールと注水台の寸法を確認する</NextGuide>
        <p>当日は小石や空き缶を取り除き、刃の損傷や飛散防護カバー、保護具を点検します。人や車が近づいたら作業を中止。刃が止まり、周囲の安全を確認してから対応します。機材や予告看板、コーンを一緒に手配する場合は、同時に動く班と出入口の数で分けると重複を減らせます。</p>
        <Call slug={slug} placement="teams" action={{href:cut+"#planner",label:"班数に合わせて除草機材・看板・区画用品をまとめて選ぶ"}}/>
      </>},
    ]}
    faq={[
      {q:"草刈りの石は何メートル飛びますか？",a:"石の形や作業条件が異なり、一定の距離で必ず止まるとはいえません。農研機構が案内する15m以上の離隔は飛距離の上限ではありません。"},
      {q:"駐車中の車にカバーを掛けたら作業できますか？",a:"汚れよけカバーの有無だけでは判断できません。車の移動や作業時間の変更を優先し、必要な防護や距離が取れなければ機械作業を見合わせます。"},
      {q:"スーパーカルマーを付ければ防護カバーを外せますか？",a:"外せません。メーカーの取扱説明書に従い、刈払機に付属する飛散防護カバーと必要な保護具を使います。"},
    ]}
    sources={[
      {href:"https://www.naro.go.jp/org/iam/anzenweb/point/point_htm/point_htm_bru.html",label:"農研機構　刈払機の離隔・点検・保護具"},
      {href:"https://www.idech.co.jp/cwp/wp-content/uploads/2023/08/3adf5bc86fea1444ba1468b281f58458.pdf",label:"アイデック　ASK-V23取扱説明書・替刃の型式（PDF）"},
      {href:"https://www.idech.co.jp/cwp/wp-content/uploads/2021/04/2220e7d09200bc445c7354fdc87701df.pdf",label:"アイデック　旧製品資料・ワイド仕様（PDF）"},
      {href:"https://www.makita.co.jp/product/files/catalog/AUTO_92.pdf",label:"マキタ　充電式グラウンドトリマ（PDF）"},
      {href:"/products/kogu-kanamono/super-calmer-pro",label:"グリーンクロス　取付条件と指定機種の供給確認"},
    ]}/>;
}
