import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "nobori-pole-size";
export const metadata = planningMetadata(slug);
const flag = "https://gc-sign.com/guide/nobori-flag";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="チチの左右と立て台" heroAlt="パン店の店先に立てたのぼり旗と台のイメージ"
    lead={<> <strong>幅600×高さ1800mmの旗なら、2.4mと3mの竿はどちらも候補です。</strong> 旗の下端をどこまで上げたいか、ひさしまで何cmあるか、閉店後にどこにしまうかで選びます。旗だけ替えるなら、布の輪が左右どちらに付くかも確認してください。</>}
    action={{href:flag+"#base",label:"立て台と製作例を見る"}}
    sections={[
      {id:"height",heading:"高さ1800mmののぼりに、2.4mと3mのどちらを合わせる？",body:<>
        <p>開店前にのぼり竿を伸ばしたら、旗の下が植木に隠れた。伸ばしきると、今度は店のひさしに引っかかる。こうしたときは、竿の全長より先に、地面から旗の上端までの高さを測ると判断できます。</p>
        <Example><strong>店先で下端を地面から450mm上げたい場合</strong>
        <p>旗の高さが1800mmなら、上辺を取り付ける位置は地面から2250mmです。下端を750mmまで上げたい場合は2550mm。そこに横棒や回転部が収まり、向きが変わってもひさしに当たらないかを確かめます。</p></Example>
        <p>「2.4mから1.8mを引いた残り60cm」がそのまま下端の高さになるとは限りません。台に差し込む深さ、台の受けの位置、旗を留める位置が製品ごとに違うからです。使う台に竿を固定し、横棒の位置を実際に測るのが確実です。</p>
        <Compare columns={["比較項目","2.4mの例","3mの例"]} rows={[
          ["品番","GCセレクト 6300023239（No.993）","トラスコ中山 NBRP-W"],
          ["伸縮範囲","1200〜2400mm","1600〜3000mm"],
          ["横棒","850mm","850mm"],
          ["竿の径","22mm","外管22mm、内管19mm"],
          ["片付け","収納棚の内寸が1300mmなら竿の長さは収まる","最短でも1600mm。別の置き場が必要"],
        ]}/>
        <p>上表は2品番の比較です。別の2.4m製品には最短1.3mのものもあります。表と下の商品写真で3m竿のメーカーが異なるため、収納寸法は選んだ品番ごとに確認してください。</p>
      </>},
      {id:"side",heading:"左チチと右チチの見分け方。どちらを正面にする？",body:<>
        <p>のぼりの端に付いた白い布の輪が「チチ」です。文字や絵を正しく読める表面を自分に向けて広げてください。縦の輪が左なら左チチ、右なら右チチ。裏側から見ると左右が入れ替わります。</p>
        <figure data-field-panel="" className="rounded-2xl bg-stone-50 p-4">
          <div className="grid grid-cols-2 gap-3 text-center">
            {["左","右"].map(side => <div key={side}>
              <div className="mx-auto mb-3 flex w-fit" aria-hidden="true">
                <div className={"flex h-48 border-t-4 border-emerald-950 pt-1 "+(side==="左"?"border-l-4":"border-r-4 flex-row-reverse")}>
                  <div className="flex h-36 flex-col justify-around">{[1,2,3,4,5].map(n=><span key={n} className="h-2 w-3 bg-amber-500"/>)}</div>
                  <div className="flex h-36 w-16 items-center justify-center bg-emerald-800 text-xl font-black tracking-widest text-white [writing-mode:vertical-rl]">営業中</div>
                </div>
              </div>
              <strong>{side}チチ</strong><p className="text-sm">竿が{side}側</p>
            </div>)}
          </div>
          <figcaption className="mt-3 text-center text-xs leading-6">表から見た図。黄色は縦側の輪です。上辺の輪と固定具は省略しています。</figcaption>
        </figure>
        <p>たとえば、入口の左に台を置き、表を通りに向けたまま布を右に出したいなら、通りから見て竿は左です。風で回るタイプは向きが変わるので、扉や人の動線に布が入らない余地も必要です。</p>
        <Call slug={slug} placement="parts" action={{href:flag+"#parts",label:"のぼり旗の部品名を図で確かめる"}}/>
      </>},
      {id:"base",heading:"横棒が見当たらないときと、注水台に竿が入らないとき",body:<>
        <h3>横棒は「かんざし」とも呼ばれます</h3>
        <p>新しい竿の中に横棒を収納して出荷する製品があります。付属品の説明を確認してから別売品を注文します。旗幅600mm、横棒850mmなら長さの差は250mmですが、先端キャップや留め具を含んだ全長と使える幅は区別します。</p>
        <h3>立て台は、竿の下側の外径と足元の面積を確認</h3>
        <p>細い上段で測るとサイズを間違えます。下段が直径22mmなら、No.917の適合範囲19〜25mmに入ります。最後に差し込み深さ、固定方式と指定の組み合わせも確認してください。</p>
        <StockCards slug={slug} folder="field-supplies" items={[
          ["6300023239","2.4m・白","6300023239","No.993。最短1.2m、横棒850mm。"],
          ["1148600201","3m・白","1148600201","2段伸縮式のサインポール。横棒可動。"],
          ["6300023240","注水台 8L","6300023240","No.917。奥行350mm、適合径19〜25mm。"],
          ["1148600305","ヘビーベース","1148600305","幅・奥行とも400mm。対応径約22〜25mm。"],
        ]}/>
        <p>店頭の床に400mm角の紙を置き、扉を開けたときと、台車で納品するときの両方を試してみましょう。台が収まっても、上の横棒が歩道へ出る場所には置けません。</p>
        <Options slug={slug} items={[
          {code:"water",image:"/images/field-supplies/nobori-water-base.jpg",name:"置き場所に合う台",detail:"注水式、重り、タイヤで踏む型、杭の違い。",path:flag+"#base",label:"立て台の違いを見る"},
          {code:"wear",image:"/images/field-supplies/nobori-faded.jpg",name:"傷んだ旗の交換",detail:"色あせ、端のほつれ、輪の傷みを確認。",path:flag+"#care",label:"交換の目安を見る"},
        ]}/>
      </>},
      {id:"layout-choice",heading:"のぼりを置くと店名が隠れるときは、ガラス面と役割を分ける",body:<>
        <p>歩道の左右から入口へ近づいたとき、旗が風で開くと窓の営業時間を覆うことがあります。台座の位置だけを見ず、幅600mmの旗がどこに広がるか、扉が動く範囲や通る人の目線と重ねて確かめます。</p>
        <p>例えば、週末だけの特売は片付けられるのぼりへ。通年の店名や受付時間は、扉の横の固定ガラスへ。旗を撤去した閉店後も、来店した方が翌日の開店時間を確認できます。旗を増やせない狭い店先でも検討できる組み合わせです。</p>
        <Call slug={slug} placement="layout-7" action={{href:"https://gc-sign.com/guide/window-sign#design",label:"店舗のガラスに文字を入れた例を見る"}}/>
        <NextGuide slug="window-sign-inside-outside">ガラスに店名を貼るなら、内貼りと外貼りを比較</NextGuide>
      </>},
      {id:"order",heading:"旗だけを追加するか、店先に合わせて製作するか",body:<>
        <p>同じ絵柄を3か所で同時に使うなら、旗3枚に対して竿と台も各3つです。一方、1か所で「営業中」と「本日終了」を切り替えるなら、仕立てと寸法を共通にすれば旗2枚に竿と台は各1つで済みます。</p>
        <p>オリジナルで作る場合は、通りから読んでほしい一言を決め、仕上がり幅・高さ、表から見た輪の位置、使う竿を合わせます。店の敷地内でも屋外広告物の決まりは地域で異なります。自治体と施設の設置条件を確認し、強風や荒天が予想されるときは早めにしまいましょう。</p>
        <Call slug={slug} placement="make" action={{href:flag+"#order",label:"グリーンクロスでのぼりの製作と設置例を見る"}}/>
        <NextGuide slug="store-sunshade-banner-length">立て台を置けない店先なら、壁面の日除け幕に必要な長さを測る</NextGuide>
      </>},
    ]}
    faq={[
      {q:"旗の裏側から来る人にも文字を正しく見せたいときは？",a:"チチの位置を反対にするだけでは両面から正しく読めるようにはなりません。両側からの仕上がりを製作先に確認し、見落としやすい方向には別の表示を用意します。"},
      {q:"3mの竿なら幅の広い旗も使えますか？",a:"縦の竿を伸ばしても横棒は伸びません。かんざしの有効長、旗の対応幅、立て台の使用条件を確認してください。"},
      {q:"チチと棒袋の違いは？",a:"チチは間隔を空けて付けた輪です。棒袋は布端を筒状に縫った部分です。既存の部品が通るか、筒の内側寸法や輪の大きさを照合します。"},
      {q:"立て台が重ければ風の強い日も出してよいですか？",a:"重さだけで判断できません。風が強まる前に旗と竿を片付け、台も通行の妨げにならない場所で保管します。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/guide/nobori-flag",label:"グリーンクロス　のぼり旗の設置・製作と地域のルール"},
      {href:"https://nobori-print.just-shop.jp/related_tools/pole/usually_type.php",label:"のぼり屋さんドットコム　2.4m伸縮ポールの寸法と横棒"},
      {href:"https://www.i-nobori.com/column/chichi",label:"のぼりキング　チチの位置と向き"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=NBRPW+++++++++++++++++++++++++8000",label:"トラスコ中山　NBRP-Wの仕様"},
    ]}/>;
}
