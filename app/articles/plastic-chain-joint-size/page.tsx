import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "plastic-chain-joint-size";
export const metadata = planningMetadata(slug);
const reel = "/products/color-cone/cone-chain-reel";
const search = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=チェーンジョイント";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="6mm・8mmの選び方" heroAlt="鎖同士をつなぐ黄色いプラチェーンジョイント TCJ6Y"
    lead={<><strong>鎖と鎖をつなぐのがジョイント、カラーコーンの上から掛けるのがコーンリングです。</strong> ジョイントの6mm・8mmを選ぶときは、輪の外側の幅ではなく、輪を作る樹脂の太さを測ります。初めて駐車場を区切るなら、両端にリングが付いた製品も候補です。</>}
    action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/162986.html",label:"6mmのジョイントを写真で見る",shop:true}}
    sections={[
      {id:"measure",heading:"プラチェーンの太さはどこを測る？ 外径・内寸・線径の違い",body:<>
        <p>切れ端を持ってきて「この輪は横が4cmくらい」と伝えても、同じジョイントが選べるとは限りません。例えばトラスコのTCJ6Yは部品全体の横が40mmで、径は6mm。どの場所を測った値かで意味が変わります。</p>
        <Example><strong>鎖の輪を一つだけ取り出して見た図</strong>
          <svg viewBox="0 0 360 166" className="mx-auto w-full max-w-lg" role="img" aria-label="輪全体の横幅と、中央の穴の内寸と、下側の樹脂だけの太さを分ける模式図">
            <rect x="40" y="50" width="204" height="82" rx="41" fill="none" stroke="#19564b" strokeWidth="20"/>
            <path d="M30 28H254 M30 22V34 M254 22V34 M50 91H234 M50 85V97 M234 85V97" stroke="#164638" strokeWidth="2"/>
            <path d="M160 122H274 M160 142H274 M269 122V142" stroke="#b44614" strokeWidth="2"/>
            <g fill="#153f35" fontSize="15" fontWeight="700" textAnchor="middle"><text x="142" y="18">輪の外寸</text><text x="142" y="82">穴の内寸</text><text x="309" y="137" fill="#943702">線径</text></g>
          </svg>
          <p>直線部分で樹脂一本分を測ります。擦れて薄くなった所や継ぎ目を避け、手持ちの袋や納品書の型番とも照合してください。</p>
        </Example>
        <Compare columns={["測る場所","わかること","注文前に見るところ"]} rows={[
          ["樹脂の太さ","6mmや8mmなどの線径","同じシリーズのジョイントの対応径"],
          ["輪の内側の穴","接続部を通す余地","開口部を通るか、つないだ後に無理な力が掛からないか"],
          ["輪の外側","リンク1個の大きさ","隣の部品と干渉しないか。線径とは別の値"],
        ]}/>
        <p>異なるメーカーの製品や形の違うチェーンでは、表示径が同じでも合わない場合があります。線径が違う2本をつなぐときも「太い方に合わせれば通る」と決めず、両方に適合する部材があるか確認します。</p>
      </>},
      {id:"joints",heading:"6mm用と8mm用のプラチェーンジョイントを色と品番で比較",body:<>
        <p>同じ色で自然につなぎたい場合は鎖の色に合わせます。片付けるときに外す場所を探すなら、接続部だけ色を変える方法もあります。色で決める前に型番の数字を確かめましょう。</p>
        <h3>6mmのチェーンをつなぐ場合</h3>
        <StockCards slug={slug} folder="site-kit" items={[
          ["162986","黄・径6mm","TCJ6Y","黄のチェーン同士をつなぐときの候補。"],
          ["162988","白・径6mm","TCJ6W","白いチェーンに合わせる場合に。"],
          ["162989","黒・径6mm","TCJ6BK","黒のチェーンや黄黒の区間に。"],
          ["162990","赤・径6mm","TCJ6R","外す位置を色で見分ける例。"],
        ]}/>
        <h3>8mmのチェーンをつなぐ場合</h3>
        <StockCards slug={slug} folder="site-kit" items={[
          ["162991","黄・径8mm","TCJ8Y","末尾が同じYの6mm用と区別。"],
          ["236000","白・径8mm","TCJ8W","横56×縦30mm。2個入り。"],
          ["235997","黒・径8mm","TCJ8BK","横56×縦30mm。2個入り。"],
          ["235999","赤・径8mm","TCJ8R","横56×縦30mm。2個入り。"],
        ]}/>
        <Call slug={slug} placement="joints" action={{href:search,label:"Yahoo!店で接続パーツの品番を探す",shop:true}}/>
      </>},
      {id:"count",heading:"ジョイントは何個必要？ つなぎ目とコーンに掛ける端を別に数える",body:<>
        <p>1本の線に3本の鎖を並べると、途中にできるつなぎ目は2か所です。2列に分ければ、それぞれの列に始まりと終わりができます。車両が出入りするために空けておく場所はつなぎません。</p>
        <Example><strong>駐車場に独立した3区間を作る例</strong>
          <p>左は鎖3本でつなぎ目2か所。中央は鎖2本で1か所。右は鎖1本だけなので0か所。途中の接続に1か所1個使うなら計3個、2個入りなら2袋で1個余ります。</p>
          <p>各区間の両端を別々のコーンに掛けると、端は合計6か所です。端に使うリングと、そのリングを鎖に取り付けるための部材は、途中の3個に含んでいません。</p>
        </Example>
        <p>ここまでの数え方は、まっすぐつなぐ場合の例です。途中にも支えが要る場合や、開閉位置だけフックを使う場合は、その箇所を図に書き足します。チェーンが通路へ垂れ下がったり、引っ張られてコーンが傾いたりしないことも現物で確かめてください。</p>
        <NextGuide slug="color-cone-selection">カラーコーンの種類、重り、取り付ける表示の選び方</NextGuide>
      </>},
      {id:"ring",heading:"コーンとチェーンのつなぎ方。リング単体とリング付きの違い",body:<>
        <p>手元に鎖があれば、コーンへの取り付け部だけを追加できる場合があります。毎日開閉する場所では、リングごと持ち上げるか、掛けた鎖だけを外したいかで選ぶ形も変わります。コーンの頭に看板や点滅灯があると、リングを上から通せないことがあります。</p>
        <StockCards slug={slug} folder="site-kit" items={[
          ["162998","リング単体・黄","TCRY","コーンに掛ける輪。鎖は別に用意。"],
          ["163003","フック付き・黄","TCHRY","掛け外しする部分の形を確認。"],
          ["162972","リング付き・黄","TPCC6-2Y","径6mm、長さ2m。リング付きの一式。"],
          ["162975","リング付き・蛍光黄","TPCC6-3LY","径6mm、長さ3m。色と全長を確認。"],
        ]}/>
        <p>長さ2mのチェーンを持っていても、コーンを2m間隔にする決まりではありません。リングが落ち着く高さ、取り付け部分の長さ、たるみ、風の影響を見て、実際の配置を確認します。人や車両を物理的に止める必要がある場所は別の対策が必要です。</p>
        <Call slug={slug} placement="reel" action={{href:reel,label:"繰り返し開閉するなら、巻き取り式のコーン用チェーンを見る"}}/>
      </>},
      {id:"size-note",heading:"コーン用のチェーンリングで、折れたバーの輪も交換できる？",body:<>
        <p>どちらもカラーコーンに掛ける輪ですが、反対側の形が違います。チェーン用には鎖を掛けるフックや穴があり、棒のコーンバー用には棒を差し込んで固定する部分があります。</p>
        <p>チェーンの「6mm」、コーンバーの「34mm」、交換用リングの「内径80mm」は、それぞれ鎖の線径、棒の太さ、コーンを通す穴の大きさを指す例です。壊れたのが輪か、チェーン側のジョイントかを確かめてから交換品を探します。</p>
        <Call slug={slug} placement="read-13" action={{href:"/products/color-cone/cone-bar#specs",label:"棒のコーンバーを長さ・品番別に見る"}}/>
        <NextGuide slug="cone-bar-length-ring">コーンバーの差込口と吊り輪の内径を写真で比較</NextGuide>
      </>},
      {id:"length",heading:"チェーンも買い足すなら、6mの短尺と30m巻を比較",body:<>
        <p>入口ごとに分けて保管するなら、初めから短く分かれた品が便利です。長さの違う区間が多ければ、長い巻き物から必要分を取る方法もあります。切断できる製品か、短くするときにリンクをいくつ失うかを確認します。</p>
        <StockCards slug={slug} folder="site-kit" items={[
          ["237033","黄・6m","TPCB6-6Y","径6mm。短尺1本。"],
          ["237034","黄黒・6m","TPCB6-6YB","径6mm。短尺1本。"],
          ["237048","黄・6m","TPCB8-6Y","径8mm。短尺1本。"],
          ["237049","黄黒・6m","TPCB8-6YB","径8mm。短尺1本。"],
        ]}/>
        <StockCards slug={slug} folder="site-kit" items={[
          ["162954","白・30m","TPC-6W","径6mm。6m品とは販売長が違います。"],
          ["237023","白・30m","TPC-8W","径8mm。白の長尺。"],
          ["237024","黄・30m","TPC-8Y","径8mm。黄の長尺。"],
          ["237025","黄黒・30m","TPC-8YB","径8mm。黄黒の長尺。"],
        ]}/>
        <NextGuide slug="plastic-chain-vs-cone-bar">鎖とコーンバーを開閉のしやすさで比べる</NextGuide>
        <Call slug={slug} placement="cone" action={{href:"/products/color-cone",label:"コーン・重り・区画用品をグリーンクロスでまとめて見る"}}/>
      </>},
    ]}
    faq={[
      {q:"コーンバーとプラチェーンを同じコーンに取り付けられますか？",a:"双方の輪が掛かる高さと固定方法を照合します。重ねたときに片方が外れたり、開閉時に引っ掛かったりしないか、現物で確認してください。"},
      {q:"プラチェーンを延長するときに結束バンドで代用できる？",a:"専用ジョイントの適合を確認します。結束バンドでは端が飛び出したり、取り外しのたびに切断が必要になったりします。製品が指定する連結方法を使ってください。"},
      {q:"チェーンが割れたところだけつなぎ直せばよい？",a:"ほかの輪にもひびや変形、劣化がないか調べます。傷んだ部分が残っている場合は使わず、区間ごとの交換も検討します。"},
      {q:"荷物を固定するためにも使える？",a:"ここで紹介した製品は区画や誘導用です。荷締めや吊り上げ、転落防止には使いません。"},
    ]}
    sources={[{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TPCB66Y+++++++++++++++++++++++3100&route=1",label:"トラスコ中山　6mm×6mのプラチェーンと延長方法"},{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TPCC62YB++++++++++++++++++++++3100",label:"トラスコ中山　コーンリング付きチェーンの仕様例（黄黒）"},{href:reel,label:"グリーンクロス　コーン用チェーンリール"}]}/>;
}
