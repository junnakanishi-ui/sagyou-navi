import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
const slug = "store-sunshade-banner-length";
export const metadata = planningMetadata(slug);
const banner = "https://gc-sign.com/guide/storefront-banner";
const pocket = "https://gc-sign.com/guide/curtain-measure";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="ハトメと棒袋の違い" heroAlt="そば店の軒先から足元へ斜めに張った縦長の日除け幕"
    lead={<><strong>日除け幕を斜めに張るときは、上の取付点から下の取付点までの高低差と、手前に出す距離を測ります。</strong> たとえば高低差2m、出幅1.5mなら斜めの距離は2.5m。ここから金具やひもの分をどう取るかで、注文する幕の丈が変わります。</>}
    action={{href:banner+"#tool",label:"お店の寸法で斜めの長さを図にしてみる",contain:true}}
    sections={[
      {id:"styles",heading:"店先の縦長の幕は、日除け幕・店頭幕・タペストリーのどれ？",body:<>
        <p>入口の横に掛かる「ランチ営業中」の幕を取り替えたい。製作会社を探すときは、幕の名前を覚えるより、上と下がどこに留まっているかを説明できるほうが役に立ちます。</p>
        <Options slug={slug} items={[
          {code:"shade",image:"/images/site-fit/sunshade-curtain.jpg",name:"日除け幕",detail:"上は軒先、下は手前。横から見ると斜めになる形。",path:banner+"#diagonal",label:"寸法例を見る"},
          {code:"front",image:"/images/site-fit/store-front.webp",name:"横長の店頭幕",detail:"入口の上に掲示。左右の幅と金具の間隔に注目。",path:banner+"#size",label:"採寸箇所を見る"},
          {code:"wall",image:"/images/site-fit/store-wall.webp",name:"壁面の幕",detail:"窓・照明・扉を避けて使える範囲を確認。",path:banner+"#mount",label:"取り付け例"},
          {code:"wallbar",image:"/images/site-fit/tapestry-sign.jpg",name:"タペストリー",detail:"棒を通した幕を垂直に下げる形。",path:banner+"#what",label:"形を見比べる"},
        ]}/>
        <p>「店頭幕」は店先で使う幕の総称としても使われます。注文では、正面から見た幅と丈に、横から見た取り付け方を添えると、真下に垂らす形と斜めに張る形を区別できます。</p>
      </>},
      {id:"length",heading:"斜めの長さの求め方。軒の高さから引くのはどの寸法？",body:<>
        <p>上の取付点が地面から230cm、下のロープを留める位置が地面から30cmなら、高低差は200cmです。横から見て、上の取付点の真下から下の取付点までの水平距離が出幅です。壁と上の金具が離れていれば、壁から測った寸法と出幅は一致しません。</p>
        <Example><strong>取付点の間の距離 ＝ √（高低差² ＋ 出幅²）</strong>
          <p>高低差200cm、出幅150cmなら、200×200と150×150の合計は62,500。平方根を取ると250cmです。下の金具が地面より高い分を引き忘れると、約275cmになり、25cmもずれてしまいます。</p>
        </Example>
        <Compare columns={["出幅の例","取付点どうしの距離","垂直に下げる場合との差"]} rows={[
          ["0cm","200cm","0cm"],["50cm","約206.2cm","約6.2cm"],["100cm","約223.6cm","約23.6cm"],["150cm","250cm","50cm"],
        ]}/>
        <p>表は上下の金具が正面から見て同じ縦線上にある例です。坂道の店舗や左右で金具の高さが違う場所では、左右を別々に確認します。軒下の高い位置は無理に測らず、既存の図面や施工業者の現地採寸を使ってください。</p>
        <Call slug={slug} placement="side" action={{href:banner+"#tool",label:"高低差と出幅を変えて、取付点の間の距離を比べる"}}/>
      </>},
      {id:"finish",heading:"ハトメと棒袋の違い。今ある金具やパイプを使う場合",body:<>
        <p>幕の端に金属の輪が並び、そこにロープを通してあればハトメ加工です。端が筒になっていて、その中を棒が通っていれば棒袋加工です。上下で加工が違う幕もあるので、それぞれの端を見てください。</p>
        <Options slug={slug} items={[
          {code:"pocket",image:"/images/site-fit/curtain-pocket.webp",name:"棒袋の加工例",detail:"棒の太さと、布を平らにしたときの袋幅を分けて測る。",path:pocket+"#diameter",label:"棒と袋の図解"},
          {code:"panel",image:"/images/site-fit/store-curtain.webp",name:"幕だけ交換する例",detail:"表のデザインと裏の留め方がわかる写真を確認。",path:pocket+"#photos",label:"写真の撮り方"},
        ]}/>
        <h3>ハトメは個数に加えて端から中心まで測る</h3>
        <p>幅120cmで穴が5個でも、最初と最後の穴の中心が両端から各4cm内側なら、端の穴同士は112cm離れています。等間隔であれば間隔は112÷4で28cmです。既存の金具を使うときは、穴の内径と実際の中心間隔を一つずつ確かめます。</p>
        <h3>棒袋はパイプの直径と同じ幅では通らない</h3>
        <p>直径40mmの丸い棒を囲むには円周が約126mm、平らにした半周だけで約63mmあります。これは布の厚み、縫い代、出し入れの余裕を含まない数値です。注文する袋幅を63mmに決めず、棒の外径と既存の袋の内側の幅を製作先に確認してもらいましょう。</p>
        <Call slug={slug} placement="hem" action={{href:pocket+"#part",label:"今の幕を交換するための採寸箇所を写真で確認する"}}/>
      </>},
      {id:"supplement",heading:"日除け幕とのぼり旗、同じ幅600mmでも必要な場所は違う",body:<>
        <p>店の正面に商品名を大きく見せたいときと、通りの先から店を見つけてほしいときでは、読んでもらう方向が変わります。壁に沿って見せる幕は正面から、通りに対して向きを変えられるのぼりは左右の進行方向から確かめます。</p>
        <p>日除け幕は上の取付点から下の固定先までの張り出しが必要です。のぼりは壁に金具を付けずに済む一方、台の面積に加え、風で竿のまわりを動く布や横棒の範囲まで見ます。どちらも店内から扉を開き、配達の台車が入る状態で比べてください。</p>
        <p>すでに店頭幕があるなら、通年の店名は幕に残し、季節ごとに替える商品名だけをのぼりにする方法もあります。毎回同じ竿を使えるよう、縦の輪と横棒の寸法をそろえておきましょう。</p>
        <NextGuide slug="nobori-pole-size">2.4mと3mの竿、左チチ・右チチの図を見る</NextGuide>
        <Call slug={slug} placement="banner-flag" action={{href:"https://gc-sign.com/guide/nobori-flag#show",label:"店先で読ませる向きと、のぼりの製作例を見る"}}/>
      </>},
      {id:"order",heading:"幕を発注する前に、営業中の店先で確かめたいこと",body:<>
        <p>開店前は空いていても、営業中は入口横にお客様が並び、配達の台車が通ります。扉を開けた状態で下の固定位置がぶつからないか、ひもや重石まで敷地内に収まるかを確認します。風を受ける面積や下地で必要な固定方法は変わります。固定金具の再利用や強風時の扱いは施工先に確認してください。</p>
        <p>通りの向こうから見せたい店名や商品写真は、端の折り返しやハトメを避けて配置します。価格などを頻繁に変えるなら、幕に定番メニューの写真、足元の差し替え看板に今日の価格、と役割を分ける方法もあります。</p>
        <Call slug={slug} placement="make" action={{href:banner+"#contact",label:"店頭幕の製作・既存幕の交換・取り付けを相談する"}}/>
        <NextGuide slug="poster-stand-a1-b1-depth">毎日変えるメニューに使うA型看板の設置寸法</NextGuide>
      </>},
    ]}
    faq={[
      {q:"日除け幕の丈は斜めの実測値で注文できますか？",a:"実測値がどこからどこまでかを確認してください。取付点同士の距離には金具やひもの長さが入ります。幕の仕上がり丈と棒袋を含む範囲を製作先の図面で確認します。"},
      {q:"既存の幕だけ作り直せますか？",a:"取り付け部材が再利用できる場合は候補になります。古い布は伸びていることがあるので、布の実寸と、今の金具の位置や棒の直径を照らし合わせます。"},
      {q:"出幅は店頭幕の横幅ですか？",a:"横幅は店を正面から見た左右の長さです。出幅は横から見て、上の取付点の真下から下の取付点までの水平距離です。"},
    ]}
    sources={[{href:banner,label:"全国看板施工・点検ナビ　日除け幕の取り付け方と寸法"},{href:pocket,label:"全国看板施工・点検ナビ　棒袋の平置き寸法とパイプ径"}]}/>;
}
