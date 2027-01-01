import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
import { StandFootprint } from "@/components/article/stand-footprint";

const slug = "poster-stand-a1-b1-depth";
export const metadata = planningMetadata(slug);
const guide = "https://gc-sign.com/guide/poster-stand-size";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="片面・両面の奥行き比較" heroAlt="A1とB1のポスタースタンドを同じ縮尺で比べた図"
    lead={<><strong>幅80cm、奥行き55cmの店先に置くなら、A1両面よりB1片面のほうが収まりやすい場合があります。</strong> ポスターグリップスタンド看板の標準型では、A1両面の奥行きが575mm、B1片面が480mm。紙の大きさだけでは、脚を開いたときの寸法はわかりません。</>}
    action={{href:guide+"#tool",label:"店先の寸法を入れて片面の配置図を見る",contain:true}}
    sections={[
      {id:"fit",heading:"A型看板を開くと置ける？ 幅と奥行きから8機種を比較",body:<>
        <p>店先で使える場所を正面から見て、左右を「幅」、手前から奥を「奥行き」として測ります。入り口のドアが描く弧、並んで待つ人の足元、商品を搬入する場所を先に除いてください。次の計算では縦型の屋外用PGSKシリーズを比較できます。</p>
        <StandFootprint slug={slug}/>
        <Example><strong>幅800×奥行550mmのときの読み方</strong>
          <p>A1の標準両面は幅に156mmの余りがあっても、奥行きが25mm不足。B1の標準片面は幅が22mm、奥行きが70mm余ります。A1のロウ両面なら、幅が156mm、奥行きが40mm余る計算です。</p>
        </Example>
        <p>余りは左右や前後を合わせた寸法です。B1を中央に置けば左右それぞれ11mmしかありません。脚元に置くウエイトや、前枠を開く作業に必要な場所は別に確認します。</p>
      </>},
      {id:"sides",heading:"片面と両面の違い。お客様が歩いてくる方向から選ぶ",body:<>
        <p>壁を背にしてメニューを見せる場合、裏面を読む人はほとんどいません。片面にして足元を広く使える場合があります。両方向から人が来る通路では、看板の向きによって正面から読める面が変わります。先に左右から歩いて、入口や店頭の商品を隠さずに見える角度を探してください。</p>
        <h3>A1の標準型とB1片面</h3>
        <StockCards slug={slug} folder="site-kit" items={[
          ["040154","A1 片面・銀","PGSK-A1KS-G","屋外用。幅644×奥行440×高さ1,105mm。"],
          ["040153","A1 両面・銀","PGSK-A1RS-G","屋外用。幅644×奥行575×高さ1,105mm。"],
          ["040149","A1 両面・黒","PGSK-A1RB-G","屋外用。幅644×奥行575×高さ1,105mm。"],
          ["040136","B1 片面・銀","PGSK-B1KS-G","屋外用。幅778×奥行480×高さ1,300mm。"],
        ]}/>
        <h3>B1両面と黒いフレームの片面</h3>
        <StockCards slug={slug} folder="site-kit" items={[
          ["6300020343","B1 両面・銀","PGSK-B1RS-G","屋外用。幅778×奥行670×高さ1,300mm。"],
          ["6300020337","B1 両面・黒","PGSK-B1RB-G","屋外用。幅778×奥行670×高さ1,300mm。"],
          ["6300020338","B1 片面・黒","PGSK-B1KB-G","屋外用。幅778×奥行480×高さ1,300mm。"],
          ["6300020358","A1 片面・黒","PGSK-A1KB-G","屋外用。幅644×奥行440×高さ1,105mm。"],
        ]}/>
        <p>標準型の片面を両面に替えると、上の例では奥行きがA1で135mm、B1で190mm増えます。中央に立てて裏面も使う場合、裏へ回って差し替えられるかも確かめましょう。入口を指す矢印は、反対側から読むと向きが逆になることがあります。</p>
        <Call slug={slug} placement="shops" action={{href:"https://www.gc-select.com/search?q=PGSK",label:"GCセレクトでポスター看板の型番を探す",shop:true}}/>
      </>},
      {id:"low",heading:"高さ1m未満のロウタイプは、奥行きも小さくなる？",body:<>
        <p>ショーウインドーの下に看板を収めたいときは、全高の低いロウタイプが候補です。ただし、同じ紙を傾けて低く掲示すると、脚の開きが大きくなる機種があります。</p>
        <StockCards slug={slug} folder="site-kit" items={[
          ["040152","A1 ロウ片面・銀","PGSK-A1LKS-G","屋外用。幅644×奥行395×高さ980mm。"],
          ["6300020359","A1 ロウ両面・銀","PGSK-A1LRS-G","屋外用。幅644×奥行510×高さ980mm。"],
          ["040128","B1 ロウ片面・黒","PGSK-B1LKB-G","屋外用。幅778×奥行750×高さ995mm。"],
          ["6300020335","B1 ロウ両面・黒","PGSK-B1LRB-G","屋外用。幅778×奥行1,130×高さ995mm。"],
        ]}/>
        <p>B1のロウ両面は標準両面に比べ、高さが305mm低くなる一方、奥行きは460mm増えます。立てたときの地面の占有範囲を、折りたたんだ厚みと混同しないようにします。</p>
      </>},
      {id:"frame",heading:"ポスターの端が隠れるのはなぜ？ 紙と有効表示サイズの差",body:<>
        <Compare columns={["用紙","紙の幅×高さ","枠の内側で見える寸法例"]} rows={[
          ["A1","594×841mm","581×828mm"],
          ["B1（国内規格）","728×1,030mm","715×1,017mm"],
        ]}/>
        <p>上の縦型では、紙と見える部分の差は縦横それぞれ13mm。紙を中央に合わせても、片側約6.5mmが隠れる計算です。原稿の端から5mmに置いた価格やQRコードは一部が隠れる可能性があります。原寸の角を一枚印刷し、枠を閉じて読める範囲やコード周囲の空白を確認します。</p>
        <Options slug={slug} items={[
          {code:"frame",image:"/images/site-kit/frame.webp",name:"枠の内側を確認",detail:"有効表示サイズと紙の大きさを区別し、原稿の余白を決める。",path:guide+"#frame",label:"枠と余白の例を見る"},
          {code:"change",image:"/images/site-kit/exchange.webp",name:"掲示面を交換",detail:"前枠を開いてカバーを外すとき、手前に必要な場所を確認。",path:guide+"#sides",label:"掲示面の使い分け"},
        ]}/>
      </>},
      {id:"inside",heading:"屋内用を選ぶ場合と、屋外用で雨に備える場合",body:<>
        <p>商業施設の館内や展示会場のブースでは、設営できる範囲と高さの指定があるかを確認します。以下の屋内用は、上に掲載した屋外用と品番の末尾が違います。</p>
        <StockCards slug={slug} folder="site-kit" items={[
          ["040112","A1 片面・銀","PGSK-A1KS","屋内用。幅644×奥行440×高さ1,105mm。"],
          ["040111","A1 両面・銀","PGSK-A1RS","屋内用。幅644×奥行575×高さ1,105mm。"],
          ["040096","B1 片面・銀","PGSK-B1KS","屋内用。幅778×奥行480×高さ1,300mm。"],
          ["040110","A1 ロウ片面・銀","PGSK-A1LKS","屋内用。幅644×奥行395×高さ980mm。"],
        ]}/>
        <p>屋外用でも枠の隙間から水が入ることがあります。掲載の屋外用品はポスター側にも耐水加工が必要です。重りの種類や設置方法は各製品の指示に従い、強風時は早めに屋内へ撤収します。道路にはみ出す位置を避け、敷地や施設の管理者に設置条件を確認してください。</p>
        <h3>脚を広げる場所がない店先なら、壁や軒も候補に</h3>
        <p>店先の奥行きが40cmでも、奥行き395mmのロウタイプを置いたときの余りは5mmです。扉の動きや重りを考えると、寸法が収まるだけで置けるとは限りません。毎日変える価格は窓面に、長く使う店名は壁に掲げる幕に、と分ける方法もあります。</p>
        <p>日除け幕を斜めに張ると、ひもや重石が足元の場所を使います。奥行きが限られるなら、垂直に下げる場合も含めて、横から見た出幅を比べてください。</p>
        <Call slug={slug} placement="banner" action={{href:"https://gc-sign.com/guide/storefront-banner#what",label:"店先に合わせて幕の取り付け例を見る"}}/>
        <NextGuide slug="store-sunshade-banner-length">日除け幕の出幅から丈を求める方法と、既存の幕の交換</NextGuide>
        <NextGuide slug="reception-sign-stand">受付に置く小さな案内板ならA3とA4の高さを比較する</NextGuide>
        <Call slug={slug} placement="install" action={{href:guide+"#contact",label:"店頭と壁面を合わせた案内看板の製作・施工を相談する"}}/>
      </>},
    ]}
    faq={[
      {q:"B1はA1の何倍の大きさ？",a:"国内のB1用紙の面積はA1の約1.5倍です。スタンドの奥行きは面積の比からは求められないので、開いたときの寸法図を確認します。"},
      {q:"両面を使うにはポスターが何枚必要？",a:"表裏に1枚ずつ掲示するタイプなら1台に2枚です。3店舗に2台ずつ置くと計12枚。方向案内が入る場合は、左右の原稿を分けて数えます。"},
      {q:"奥行きが足りないので脚を途中まで開いて使える？",a:"規定の開き方やロック位置を変えずに使います。収まらない場合は小さい機種や片面式、設置場所の変更を検討してください。"},
    ]}
    sources={[{href:guide,label:"全国看板施工・点検ナビ　片面2機種の図面と有効表示寸法"},{href:"https://kankinss.co.jp/size/2024/catalog-039-042.pdf",label:"常磐精工　ポスターグリップスタンド看板のカタログ（PDF）"}]}/>;
}
