import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "flat-dolly-caster-selection";
export const metadata = planningMetadata(slug);
const shop = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=平台車";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="固定輪付きの違い" heroAlt="押し手のない樹脂製平台車 MP-500Jの荷台と車輪"
    lead={<><strong>棚の下から引き出して横にずらすなら4輪自在、倉庫の通路をまっすぐ進むなら自在2輪・固定2輪が候補です。</strong> 平台車は同じ荷台サイズでも車輪の向きで動かしやすい方向が変わります。箱の底寸法と、曲がる場所の両方から選びましょう。</>}
    action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/160341.html",label:"500×370mmの4輪自在タイプを写真で見る",shop:true}}
    sections={[
      {id:"wheels",heading:"4輪自在と自在2輪・固定2輪を、同じ荷台で比べる",body:<>
        <p>平台車は、押し手のない低い台にキャスターを付けた運搬用品です。倉庫で「持ち手なしの台車」「台車の板だけ」と呼ばれているものを補充するときは、まず底面を見ます。車輪が回転するかどうかとは別に、車輪を支える金具が首を振れるかが見分けるポイントです。</p>
        <Compare columns={["動かし方","4輪自在","自在2輪・固定2輪"]} rows={[
          ["棚の下から横へ寄せる","4輪の向きがそろえば真横にも動かせる","固定輪があるので、向きを変えてから移動する"],
          ["長い直線を進む","横に流れないよう進行方向を調整する","固定輪が進む向きを保ちやすい"],
          ["角を曲がる","荷台の位置を小刻みに調整しやすい","固定輪を中心に荷物の端が描く弧を考える"],
        ]}/>
        <p>同じ500×370mm、高さ112mm、均等荷重100kgで比べられるのが下のMP-500-OとMP-500Jです。色で区別せず、キャスター構成と型番で選びます。</p>
        <StockCards slug={slug} folder="site-fit" items={[
          ["160338","固定輪あり","MP-500-O","500×370mm。自在・固定各2輪。"],
          ["160341","4輪自在","MP-500J","500×370mm。台の横移動に。"],
          ["160344","4輪自在・幅広","MP-600J","600×400mm。高さ112mm。"],
          ["160413","連結式・固定輪あり","MPB-500-B","515×385mm。高さ115mm。"],
        ]}/>
        <Call slug={slug} placement="small" action={{href:shop,label:"Yahoo!店で平台車の大きさを比較する",shop:true}}/>
      </>},
      {id:"size",heading:"600×400mmの箱が載る？ 底の大きさと棚下の高さを確認",body:<>
        <p>箱のサイズ表に書かれているのが、ふたの外寸、底の接地面、内寸のどれかを最初に見ます。台車側にも縁や滑り止め、持ち手用の穴があります。荷台の外寸ぴったりの箱を置けるとは限りません。</p>
        <Example><strong>箱の高さが320mm、棚下の開口が430mmの場合</strong>
          <p>高さ112mmの台車に載せると合計432mm。幅が足りていても2mm高く、棚下に入りません。ふたの取っ手、棚板の補強材、床の段差も含め、実際に通る箇所の最も狭いところを測りましょう。</p>
        </Example>
        <h3>長さ約70cmの4輪自在タイプを写真で比較</h3>
        <StockCards slug={slug} folder="site-fit" items={[
          ["160438","MKP・黒","MKP-165","716×436mm。緩衝ゴム付き。"],
          ["160439","MKP・青","MKP-165-B","4輪自在。置き場の色分けに。"],
          ["160518","グランカート","TP-715J","718×468mm。幅を広く取りたい場合。"],
          ["160515","ドンキーカート","115NJ","740×480mm。プレス製の荷台。"],
        ]}/>
        <p>通路を曲がるときは、荷物の上端が棚の張り出しやドアノブに当たらないかも確認します。箱の外に手を添えたまま壁際を通る必要がある場合は、持ち手のある台車や経路の変更を検討してください。</p>
        <NextGuide slug="side-handle-cart-guide">押し手を横に付けたサイドハンドル台車が向く荷物</NextGuide>
        <NextGuide slug="tape-measure-width-selection">棚下の開口や箱の底を測る直尺とコンベックスの選び方</NextGuide>
      </>},
      {id:"join",heading:"連結できる平台車は、縦と横のどちらにつなげる？",body:<>
        <p>連結式のルートバンには、縦方向に連結できるキャスター構成が限られるシリーズがあります。MPKの掲載品で縦に延ばしたい場合は、オール自在仕様の連結条件を確認してください。横に並べて使える製品でも、縦に同じようにつなげるとは限りません。</p>
        <h3>複数の売り場に配るときの6台セット</h3>
        <StockCards slug={slug} folder="site-fit" items={[
          ["216631","固定輪あり・黒","MPK-500N-BK-M6","515×385mm。自在・固定各2輪。6台。"],
          ["216635","4輪自在・黒","MPK-500NJ-BK-M6","515×385mm。6台。"],
          ["216644","4輪自在・白","MPK-500NJ-W-M6","515×385mm。6台。"],
          ["216655","固定輪あり・大","MPK-600N-BK-M6","615×415mm。自在・固定各2輪。6台。"],
        ]}/>
        <p>上の4商品は1注文単位が6台です。3売り場で各2台使うなら必要数は6台で、注文数量は1セットです。1台単位の商品と比較するときは、セットの総額と1台当たりの価格を分けて見ます。</p>
        <p>連結は荷台の面積を広げる方法です。1台の均等荷重に台数を掛けて積んでよい重さを決めることはできません。対応型番、連結方向、荷重条件を取扱説明書で確かめます。</p>
      </>},
      {id:"route",heading:"押し手なしでよいか、荷物を降ろした後の動きまで考える",body:<>
        <p>箱を載せたまま棚の下で保管し、ときどき前に引き出す用途と、品出しで空の台車を何度も戻す用途では、使い勝手が変わります。空の台車を動かすたびに腰をかがめるなら、ハンドル式も比較してみましょう。</p>
        <p>キャスターの「固定」は車輪の向きが変わらないという意味で、駐車用のストッパーとは別です。保管時の移動防止や傾斜、段差のある経路については、施設の運搬ルールと製品の使用条件を優先します。</p>
        <NextGuide slug="cart-handle-hand-pinch-prevention-guide">扉や柱の近くで台車を動かすときの手の位置</NextGuide>
        <Call slug={slug} placement="route" action={{href:shop,label:"看板のサインシティで平台車と関連用品を見る",shop:true}}/>
      </>},
      {id:"parts-11",heading:"ルートバンの交換用キャスターは75mmだけで選べる？",body:<>
        <p>メッシュタイプ用には、同じ径75mm、取付高92mmでも、自在のTYE-75EL、ストッパー付きのTYE-75ELS、固定のTYER-75ELがあります。元の台車でどの位置の車輪が傷んだか、写真で残しておくと照合しやすくなります。</p>
        <p>例えば4輪自在の台車と、自在2輪・固定2輪の台車が1台ずつある場合、車輪は合計8個でも内訳は自在6個、固定2個です。台車品番ごとの適合とストッパーの有無も分けて確認します。</p>
        <Call slug={slug} placement="parts-11" action={{"href":"https://store.shopping.yahoo.co.jp/signcity-yshop/160441.html","label":"Yahoo!店でメッシュタイプ用の自在輪を見る","shop":true}}/>
        <NextGuide slug="cart-caster-hole-pitch">75mmの交換品の品番とプレート図を見る</NextGuide>
      </>},
    ]}
    faq={[
      {q:"固定輪はストッパー付きの意味ですか？",a:"固定されているのは金具の向きです。車輪は回転するので、停止用の機能とは区別します。"},
      {q:"平台車と台車の違いは何ですか？",a:"平台車は運搬台車の一種です。ここでは常設の押し手がなく、荷台と車輪で構成される低床のタイプを取り上げました。"},
      {q:"オール自在の平台車はまっすぐ走れますか？",a:"進めますが、すべての車輪が向きを変えるので進行方向の調整が必要です。直進が中心なら固定輪を組み合わせた製品も候補です。"},
      {q:"平台車の均等荷重とは？",a:"荷台に荷重が均等にかかる条件で示された値です。細い脚などに集中して荷重がかかるものや連結時の扱いは、メーカーの条件を個別に確認します。"},
    ]}
    sources={[{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=MPK500NJBKM6++++++++++++++++++8000",label:"トラスコ中山　MPK-500NJ-BK-M6の連結方向と販売単位"},{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=MKP165++++++++++++++++++++++++8000",label:"トラスコ中山　MKP-165"},{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TP715J++++++++++++++++++++++++8000",label:"トラスコ中山　TP-715J"},{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=115NJ+++++++++++++++++++++++++8000",label:"トラスコ中山　115NJ"}]}/>;
}
