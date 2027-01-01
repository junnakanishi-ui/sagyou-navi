import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "flecon-stand-selection";
export const metadata = planningMetadata(slug);
const stand = "/products/kogu-kanamono/flecon-stand";
const shop = "https://www.gc-select.com/search?q=フレコンスタンド";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="折りたたみ式の選び方" heroAlt="フレコンバッグの口を開いた状態に保つ円形のフレコンキーパー"
    lead={<><strong>空のトン袋が倒れて、片手で口を押さえながら分別しているなら、袋を自立させる「フレコンスタンド」が候補です。</strong> 敷地に置ける幅に加えて、いっぱいになった袋をどちらから取り出せるかまで確認しましょう。</>}
    action={{href:stand+"#specs",label:"グリーンクロスの保持枠4種を写真で比べる",contain:true}}
    sections={[
      {id:"frames",heading:"トン袋の口を開いておく枠と、大型土のうを作る枠の違い",body:<>
        <p>工場で端材が出るたびに投入する場所と、土木現場で袋を次々に交換する場所では、使いやすい枠の形が違います。「フレコンホルダー」「トン袋スタンド」といった名前で探すときも、最初に投入と交換のどちらに時間がかかっているかを考えます。</p>
        <Options slug={slug} items={[
          {code:"keeper",image:"/images/site-fit/5577.jpg",name:"フレコンキーパー φ16",detail:"直径1,100×高さ1,050mm。口を開く円形枠。",path:stand+"#supply-5577",label:"円形枠の仕様"},
          {code:"standy",image:"/images/site-fit/5578.jpg",name:"STANDY",detail:"鉄製。幅・奥行各1,100×高さ1,000mm。",path:stand+"#supply-5578",label:"土のう製作用"},
          {code:"sheet",image:"/images/site-fit/11245.jpg",name:"土木用シートタイプ",detail:"幅・奥行各830×高さ1,100mm。シートと支柱で支持。",path:stand+"#supply-11245",label:"支柱と材質"},
          {code:"tex",image:"/images/site-fit/waste-tex.jpg",name:"テクセル製 土木用",detail:"幅・奥行各830×高さ1,100mm。面で囲む形。",path:stand+"#supply-waste-tex",label:"側面の形状"},
        ]}/>
        <p>フレコンキーパーの商品名にある「φ16」は、袋を入れる円の直径ではありません。品番1137-0190-01の本体直径は1,100mmです。STANDYは折りたためる鉄製で、メーカー資料の本体重量は約20kg。設置場所を頻繁に替えるなら、収納場所から運ぶ経路も確認します。</p>
        <Call slug={slug} placement="frames" action={{href:stand+"#order",label:"保持枠の品番と手配方法を見る"}}/>
      </>},
      {id:"fit",heading:"「1トン袋用」だけで選べない理由。合わせるのは袋の胴・口・高さ",body:<>
        <p>同じ呼び名でも、丸形と角形、上が全開になる袋と投入用の筒が付いた袋があります。使っている袋のタグや仕様書を見ながら、次の3か所を別々に確認します。</p>
        <Compare columns={["合わせる場所","袋で見る寸法・形状","枠で見ること"]} rows={[
          ["胴と底","丸形なら直径、角形なら縦・横。底の排出口の有無","内側に収まる形か。底が指定どおりに接地するか"],
          ["開口部","吊りベルトの本数・間隔、上ぶた、投入口","指定された位置に掛けられるか。口を十分に開けるか"],
          ["高さ","袋の胴の高さと、上部の筒・ベルトの長さを分ける","保持位置と投入時の手元の高さが合うか"],
        ]}/>
        <Example><strong>平らにたたんだときの横幅を、丸い袋の直径と間違えない</strong>
          <p>直径1,100mmの円の周囲は約3,456mm。単純な筒を平らにすると、片面の幅はその半分の約1,728mmです。マチや縫い代、折り込みのある製品では寸法が変わります。平置き幅が1,100mmだから直径も1,100mmとは判断できません。</p>
        </Example>
        <p>袋の最大充塡質量と、枠の寸法・本体重量は別の仕様です。「1トン袋」という名前を根拠に、保持枠ごとつり上げたり、荷重を枠に預けたりしないでください。袋と枠の適合や使用方法は双方の取扱説明書で確認します。</p>
        <h3>枠と一緒に袋を補充する場合</h3>
        <p>次の2品はともに直径1,100×高さ1,050mmの耐候性フレコンバッグです。底から中身を出すかどうかで仕様が分かれます。上の枠の付属品や適合保証品ではありません。袋の交換方法と使用中の枠の仕様を確認してください。</p>
        <StockCards slug={slug} folder="site-fit" items={[
          ["225638","底に排出口なし","TWFG-002A","丸形。直径1,100mm。"],
          ["225639","底に排出口あり","TWFG-005A","丸形。排出口径500mm。"],
        ]}/>
        <NextGuide slug="flexible-container-bag-selection">袋を選び直すときの排出口・内袋・耐候性の違い</NextGuide>
      </>},
      {id:"fold",heading:"折りたたみ式を買うなら、側面の開き方と蓋を比較",body:<>
        <p>下の4点はグリーンクロスセレクトで販売されている、幅83×奥行83×高さ110cmの製品です。袋は別売りで、いずれも1台単位です。同じ大きさでも、側面を開くときの操作や、閉じておける場所が異なります。</p>
        <StockCards slug={slug} folder="site-fit" items={[
          ["6300035980","工場用シート","6300035980","側面は面ファスナー。2.3kg。"],
          ["6300035981","土木用シート","6300035981","側面はロープ。3.4kg。"],
          ["6300035983","テクセル製 土木用","6300035983","側面は面ファスナーとロープ。5kg。"],
          ["6300035984","テクセル製 産廃用","6300035984","蓋と袋掛けフック付き。7kg。"],
        ]}/>
        <p>たとえば、分別場所を毎回片付けるならシートタイプの開閉方法を、作業終了後に上を覆いたいなら産廃用の蓋を確認します。似た名称でも販売先の品番が違う場合があります。ここでの重量は各通販品番の表示です。</p>
        <Call slug={slug} placement="list" action={{href:shop,label:"GCセレクトで折りたたみ式の仕様を見る",shop:true}}/>
      </>},
      {id:"space",heading:"3分別なら枠も3台？ 交換する袋と置き場所を数える",body:<>
        <p>木くず、梱包材、端材を別々に受け入れる例で考えます。3種類を同時に投入する場合は、まず投入口が3か所。木くずだけ午前中に1回袋を替えるなら、その日に使う袋は4枚、交換中に投入を止められるなら枠は3台です。実際の分別方法は回収先と合わせます。</p>
        <p>幅3mの置き場に830mmの枠を3台並べると、残るのは510mmです。両端と枠の間の計4か所に均等に分けると、1か所約128mm。これで側面を開けられるか、前から取り出せるかを検討します。袋が膨らむ分や人が作業する余地も別に必要です。</p>
        <Call slug={slug} placement="yards" action={{href:stand+"#planner",label:"分別場所ごとに枠・袋・表示板の数を確認する"}}/>
        <NextGuide slug="large-bag-for-construction-waste">廃材用のガラ袋とフレコンバッグを使い分ける</NextGuide>
      </>},
    ]}
    faq={[
      {q:"トン袋を自立させる道具の名前は？",a:"フレコンスタンド、フレコンキーパー、コンテナバッグスタンドなどです。分別用の保持枠と、大型土のうの製作用があるので用途も添えて探します。"},
      {q:"折りたためるスタンドなら軽いですか？",a:"折りたためる鉄製もあります。収納時の寸法と持ち運び時の重量を分けて確認してください。"},
      {q:"スタンドにフレコンバッグも付いてきますか？",a:"この記事の通販4品番は袋が別売りです。初回分に加えて、回収までに何回袋を交換するかを数えて用意します。"},
    ]}
    sources={[{href:stand,label:"グリーンクロス　フレコンスタンド4種の寸法と適合確認"},{href:"https://www.moririn.co.jp/images/pdf/industrial/standy.pdf",label:"モリリン　STANDYの仕様と使用上の注意（PDF）"}]}/>;
}
