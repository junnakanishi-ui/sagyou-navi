import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "caliper-bore-hole-pitch";
export const metadata = planningMetadata(slug);
const shop = "https://www.gc-select.com/products/";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="管厚・内溝用の選び方" heroAlt="デジタルノギス大文字2の150mmタイプ"
    lead={<> <strong>丸穴の内径は、小さい方の測定爪を穴の中で開き、傾けずに中心を通る位置で読みます。</strong>同じ深さで左右にずらしたとき、最も大きい値が直径の目安です。穴と穴の間隔を知りたい場合は、縁から測った距離に半径を足します。</>}
    action={{href:shop+"1120730101",label:"150mmの標準タイプを見る",shop:true,store:"グリーンクロスセレクト"}}
    sections={[
      {id:"bore",heading:"ノギスで内径を測ると、位置によって数字が変わる理由",body:<>
        <p>同じ穴を測ったのに、最初は19.8mm、次は20.0mm。円の中心を外れると、測るのは直径より短い線になります。一方、穴の軸に対してノギスを斜めにすると、逆に大きい値を拾うことがあります。</p>
        <figure className="grid grid-cols-2 gap-3 rounded-xl bg-stone-100 p-3 sm:p-5">
          {["中心を通る","中心からずれる"].map((caption,i) => <div key={caption} className="rounded-lg bg-white p-2 text-center text-sm font-bold">
            <svg viewBox="0 0 160 134" className="mx-auto max-w-52" aria-hidden="true">
              <circle cx="80" cy="67" r="55" fill="#e1f2ed" stroke="#44665b" strokeWidth="2"/>
              <path d="M80 12v110" stroke="#557c71" strokeDasharray="4 4"/>
              <path d={i ? "M36 34H124" : "M25 67H135"} stroke={i ? "#b75a17" : "#005a42"} strokeWidth="5"/>
              <circle cx="80" cy="67" r="4" fill="#18382f"/>
            </svg>
            {caption}<span className="block font-normal">{i ? "直径より短い" : "円の直径"}</span>
          </div>)}
          <figcaption className="col-span-2 text-sm leading-6">同じ深さで真上から見た丸穴の断面です。太線は爪が触れる2点の距離を示します。</figcaption>
        </figure>
        <ol className="list-decimal space-y-3 pl-6">
          <li>測定面と穴の切りくずや汚れを取り除きます。一般的なデジタルノギスなら、外側用の大きな爪を軽く閉じてゼロを確認します。</li>
          <li>小さい爪（内側用ジョウ）を閉じて差し込み、入口の面取りを避け、両方の爪が同じ深さで内壁に触れるまで開きます。</li>
          <li>本尺を穴の軸と直角に保ち、測る方向を変えずに中心を探します。力をかけて広げず、軽く触れた状態で最大になる位置を読みます。</li>
          <li>方向を90度変えてもう一度測ります。差が残る場合は、深さや傾きを確認し、方向別の値を残します。</li>
        </ol>
        <p>平行な二面の溝幅は逆です。斜めに当てると長く出るため、両面に触れたまま最も短い位置を探します。丸穴で使った「最大を読む」という手順をそのまま使わないのがポイントです。</p>
      </>},
      {id:"pitch",heading:"穴ピッチの測り方｜同じ径の穴と、径が違う穴の計算例",body:<>
        <p>金具の取り付け穴が合うか調べたいときに必要なのは、穴の中心から隣の穴の中心までの距離です。二つの穴が向かい合う縁の間のすき間を測っただけでは、中心間の距離より短くなります。</p>
        <Example><p><strong>中心間の距離 ＝ 縁と縁のすき間 ＋ 左の穴の半径 ＋ 右の穴の半径</strong></p>
        <p>穴径が両方8mmで、すき間が32mmなら、32＋4＋4で40mm。穴径が8mmと12mmなら、同じすき間でも32＋4＋6で42mmです。</p></Example>
        <p>すき間は、二つの中心を結ぶ線上で測ります。外側の爪をそれぞれの穴に入れて間の材料を挟めるかを確認し、爪が入りきらない、面取りに触れるといった場合は無理に測りません。外側の最も遠い縁どうしを測れた場合は、逆に両方の半径を引きます。</p>
        <h3>穴がたくさん並んでいる場合</h3>
        <p>等間隔に5穴あれば、最初から最後までの区間は4つ。両端の中心間が160mmなら平均ピッチは40mmです。ただし途中の穴がずれていても平均は同じことがあります。相手部品と合わない箇所は隣どうしでも確認します。</p>
        <Call slug={slug} placement="pitch-6300089776" action={{href:shop+"6300089776",shop:true,label:"穴ピッチ測定用φ5.0の仕様を見る"}}/>
      </>},
      {id:"range",heading:"150mmと200mmの選び方。最小読取値と精度は別",body:<>
        <p>測りたい最大の幅が160mmなら、150mmタイプでは一度に挟めません。200mm以上で、測りたい位置まで爪が届くものを探します。例えば板の縁から奥まった位置を測るときは、目盛の長さを増やしても爪の長さが足りないことがあります。</p>
        <Compare columns={["測定箇所","見る寸法","見落としやすい条件"]} rows={[
          ["穴の入口","内径と面取りの深さ","小径穴に内側用の爪が入るか"],
          ["管の肉厚","片側の壁の厚さ","内側の曲面に爪が当たるか"],
          ["内溝","溝の径と幅、入口からの深さ","開口部を通ってから溝まで爪を広げられるか"],
          ["穴ピッチ","中心間距離と各穴の径","測定子が両方の穴に合うか"],
        ]}/>
        <p>シンワ測定の大文字2・150mm（品番19937）は最小読取値0.01mmでも、最大許容誤差が外側測定で±0.02mm、内側測定で±0.04mmです。表示の最後の桁まで正しさが保証されるわけではありません。合否判定には、図面の公差と検査手順に合う測定器を選びます。</p>
        <StockCards slug={slug} folder="site-parts" items={[
          ["1120730101","大文字2・150mm","1120730101","小物の内径・外径を両方測るときに。"],
          ["1120730103","大文字2・300mm","1120730103","150mmを超える外寸を測る候補。"],
          ["6300051661","データ転送・600mm","6300051661","大きな部材と測定記録の転送に。接続条件を確認。"],
          ["6300089776","穴ピッチ・150mm","6300089776","φ5.0の専用タイプ。穴の寸法と中心間距離を照合。"],
        ]}/>
        <NextGuide slug="tape-measure-width-selection">長い部材の全長を測るコンベックスを選ぶ</NextGuide>
      </>},
      {id:"detail-choice",heading:"ホースの外径をノギスで測るとき、強く挟むとどうなる？",body:<>
        <p>ホースバンドを探す場合は、継手に差し込んだ後の取付位置を、外側用の大きな爪で測ります。柔らかいホースを押しつぶすと表示は小さくなるため、爪が外周に触れたところで読みます。止水して圧力が残っていない状態で確認します。</p>
        <p>向きを変えて20.0mmと20.6mmが出たら、小さい方だけを採って上限20mmのバンドを選ぶのは早計です。爪の傾き、押す力、断面の変形を見直してください。外周を円周率で割る方法も、断面がつぶれていると最大径とは一致しません。</p>
        <Call slug={slug} placement="detail-11" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=%E3%83%9B%E3%83%BC%E3%82%B9%E3%83%90%E3%83%B3%E3%83%89",label:"Yahoo!店でホースバンドの締付範囲を見る",shop:true}}/>
        <NextGuide slug="hose-band-size-range">外径・外周をホースバンドの最小径と最大径に照らす</NextGuide>
      </>},
      {id:"inside",heading:"普通の丸穴と、奥にある内溝では爪の形が違う",body:<>
        <p>軸受を止める溝など、入口より奥が広い部品では、一般的な内側用の爪は入口の壁に先に当たります。溝底の直径を知りたい場合は、先端が横に出たインサイド測定用の寸法図を見ます。シンワ測定の19833は、150mmタイプでも内溝の測定範囲は20〜150mmです。</p>
        <StockCards slug={slug} folder="site-parts" items={[
          ["6300089768","インサイド 150mm","6300089768","小型部品の内溝に。測定下限も確認。"],
          ["6300089769","インサイド 200mm","6300089769","150mmを超える内溝径を測る候補。"],
          ["6300089770","インサイド 300mm","6300089770","大きい部材の内溝に。爪の届く深さも確認。"],
          ["6300089775","管測定 150mm","6300089775","片側の管壁を内外から挟んで測る用途。"],
        ]}/>
        <h3>管の肉厚を外径と内径から求めてもいい？</h3>
        <p>真円で中心がそろい厚みが均一なら、外径30mm、内径26mmの管は（30−26）÷2で肉厚2mmです。片側だけが薄い場合は、この計算から最も薄い場所はわかりません。端から爪の届く範囲で複数点を直接測るなら管測定用を検討します。</p>
        <NextGuide slug="hose-connector-inner-outer-diameter">散水ホースで内径と外径の両方が必要な理由</NextGuide>
      </>},
      {id:"neck",heading:"段差に当たる、狭い部分に爪が入らないとき",body:<>
        <p>出っ張りの奥を測るには、途中が細くなったネック測定用を、狭い位置に先端を当てるならポイント測定用を比較します。測りたい場所を断面図に描き、爪の太さ、逃げの長さ、先端の幅を重ねて考えると選びやすくなります。</p>
        <StockCards slug={slug} folder="site-parts" items={[
          ["6300089771","ネック 150mm","6300089771","小物の段差や溝に。付属品の形を確認。"],
          ["6300089772","ネック 200mm","6300089772","測定幅と段差を避ける寸法を確認。"],
          ["6300089773","ネック 300mm","6300089773","大きな外寸と奥まった部分を測る候補。"],
          ["6300089774","ポイント 150mm","6300089774","狭い位置に先端を当てたいときに。"],
        ]}/>
        <Call slug={slug} placement="catalog" action={{href:"https://www.gc-select.com/search?q=ノギス",label:"GCセレクトでノギスの形状と価格を比較",shop:true}}/>
      </>},
    ]}
    faq={[
      {q:"円筒の外径と内径を測れば肉厚も分かりますか？",a:"外側と内側が同心円で肉厚が均一なら、外径から内径を引いて2で割ります。外径20mm、内径15mmなら片側の厚さは2.5mmです。"},
      {q:"内径と外径は同じノギスで測れますか？",a:"内外両用なら、大きい爪で外から挟み、小さい爪で内側から広げて測ります。特殊用途のノギスは測れる箇所が異なります。"},
      {q:"穴の間隔は縁から縁までで合っていますか？",a:"同じ径の丸穴なら、中心を通る線上で左端から左端までの距離は中心間と同じです。向かい合う縁どうしのすき間を測った場合は直径を足します。"},
      {q:"ゴムホースの内径が安定しません",a:"柔らかい材料は爪を広げる力で形が変わります。締め付け跡を避け、軽く当てて方向を変えます。継手選びには製品の規格表示も照合してください。"},
    ]}
    sources={[
      {href:"https://www.mitutoyo.co.jp/about-metrology/knowledge/calipers/",label:"ミツトヨ｜ノギスの正しい使い方・内径と溝幅の読み方"},
      {href:"https://www.shinwasokutei.co.jp/products/19937/",label:"シンワ測定｜19937 大文字2 150mm"},
      {href:"https://www.shinwasokutei.co.jp/products/19832/",label:"シンワ測定｜19832 穴ピッチ測定"},
      {href:"https://www.shinwasokutei.co.jp/products/19833/",label:"シンワ測定｜19833 インサイド測定"},
      {href:"https://www.shinwasokutei.co.jp/products/19840/",label:"シンワ測定｜19840 管測定"},
      {href:"https://www.shinwasokutei.co.jp/products/19836/",label:"シンワ測定｜19836 ネック測定"},
      {href:"https://www.shinwasokutei.co.jp/products/19839/",label:"シンワ測定｜19839 ポイント測定"},
    ]}/>;
}
