import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "outdoor-cable-tie-size";
export const metadata = planningMetadata(slug);
const shop = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=結束バンド%20耐候性";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="耐候性と最大結束径" heroAlt="耐候性の黒いナイロン結束バンド TRJ800B"
    lead={<> <strong>直径50mmの束には、同じ「200」番台でも入らない結束バンドがあります。</strong> 屋外なら耐候性の表示を確かめ、次に最大結束径を見ます。穴を通して使うときは、バンドの幅も一緒に比べてください。</>}
    action={{href:shop,shop:true,label:"耐候タイプを探す"}}
    sections={[
      {id:"diameter",heading:"結束バンドの長さ200mmで何径まで？ 直径50mmの束で比べる",body:<>
        <p>配線をまとめるとき、長さ200mmあれば直径約64mmまで巻けると思うかもしれません。これは200mmを円周率で割った値です。実物には先端を差し込むヘッドがあり、歯をかみ合わせて引く部分も必要です。</p>
        <Example><strong>直径50mmの円形の束なら、外周は約157mm</strong>
        <p>長さ188mmのTRJ200Bは外周より31mm長いのに、最大結束径は48mm。直径50mmは規格を超えます。長さ203mmのTRJ200SBは最大径51mmで、寸法上は候補に入ります。ただし束が少し膨らめば余裕がなくなる差です。</p></Example>
        <Compare columns={["TRUSCO","TRJ200B","TRJ200SB"]} rows={[
          ["長さ","188mm","203mm"],["幅","4.8mm","3.6mm"],["最大結束径","48mm","51mm"],["引張強度","222N","178N"],["入数","100本","100本"],
        ]}/>
        <p>細いほうが大きな束に回り、太いほうが引張強度は大きい組み合わせです。型番にある「200」だけで同等品とは判断できません。引張強度の値は物を吊るしてよい重さを示すものではありません。</p>
        <StockCards slug={slug} folder="field-supplies" items={[
          ["231510","最大径22mm","TRJ100B","幅2.5×長さ99mm。100本入。"],
          ["231512","最大径35mm","TRJ150B","幅3.6×長さ142mm。100本入。"],
          ["231514","最大径48mm","TRJ200B","幅4.8×長さ188mm。100本入。"],
          ["231516","最大径51mm","TRJ200SB","幅3.6×長さ203mm。100本入。"],
        ]}/>
      </>},
      {id:"measure",heading:"外周・穴幅・ヘッドの位置をどう測る？",body:<>
        <h3>丸い配線の束なら、紙テープを一周させる</h3>
        <p>締め付ける位置に伸びにくい紙テープを軽く一周させ、重なったところに印を付けてまっすぐ測ります。円形に近ければ、外周を3.14で割った値が直径の目安です。外周190mmなら約60.5mm。最大径51mmでは足りず、64mmや76mmから検討します。</p>
        <h3>支柱と配線を一緒に巻くと、形が変わる</h3>
        <p>四角い支柱、平たい配線、厚みのあるタグなどをまとめるときは、実際にバンドを通す経路で測ります。角に沿う部分やヘッドの向きがあるので、同じ外周の円に置き換えただけでは適合を決められません。現物で試し、必要以上に締め付けないことも大切です。</p>
        <h3>穴を通すなら、長さを決めても幅を忘れない</h3>
        <p>たとえば平らなスリットの有効幅が4mmの場合、幅4.8mmのバンドは通りません。3.7mm幅なら数値上は狭いところを通せますが、厚さや曲げる空間、穴の縁も見ます。切断した端が人の手や配線に触れない位置にヘッドを置けるかも確かめてください。</p>
        <StockCards slug={slug} folder="field-supplies" items={[
          ["231518","最大径64mm","TRJ250B","幅4.8×長さ249mm。100本入。"],
          ["231520","最大径64mm","TRJ250SB","幅3.7×長さ246mm。100本入。"],
          ["231522","最大径76mm","TRJ300B","幅4.8×長さ292mm。100本入。"],
          ["231524","最大径76mm","TRJ300SB","幅3.7×長さ290mm。100本入。"],
        ]}/>
        <NextGuide slug="tape-measure-width-selection">細いスリットや狭い棚で使う直尺とメジャーの選び方</NextGuide>
      </>},
      {id:"weather",heading:"黒い結束バンドはすべて屋外用？ 白やグレーとの違い",body:<>
        <p>色だけで屋外用かは判断できません。袋に「耐候性」「屋外用」と記載があるかを確認します。メーカーによっては、黒のほかにアイボリーやグレーの耐候性タイプもあります。余りをまとめて保管するときは袋と型番を残しましょう。</p>
        <p>日光が当たる場所での耐候性と、熱のこもる機器内の耐熱性、油や薬品に対する耐性は別々の条件です。「屋外で何年もつか」も日射、温度、張力、設置場所で変わります。既設品にひびや破断が見つかったら、同時期に付けたほかの箇所も点検します。</p>
        <p>落下や飛散のおそれがある看板、重量物、保安設備には、それぞれに指定された取付金具や固定方法が必要です。ここで比較する配線用バンドを、専用の支持材や人の安全を守る留め具の代用にはしないでください。</p>
        <Call slug={slug} placement="outdoor" action={{href:shop,shop:true,label:"Yahoo!店で屋外用の幅と入数を見比べる"}}/>
      </>},
      {id:"large",heading:"長いバンドを買うときは、同じ368mmでも幅と袋数が違う",body:<>
        <p>TRJ350BとTRJ350SBは長さ368mm、最大結束径102mmで共通です。幅7.6mmの前者は50本入り、幅4.8mmの後者は100本入り。棚から同じ数の袋を持ち出すと、使える本数に2倍の差が出ます。</p>
        <StockCards slug={slug} folder="field-supplies" items={[
          ["231526","最大径102mm","TRJ350B","幅7.6×長さ368mm。50本入。"],
          ["231528","最大径102mm","TRJ350SB","幅4.8×長さ368mm。100本入。"],
          ["231530","最大径127mm","TRJ450B","幅8.9×長さ450mm。50本入。"],
          ["231532","最大径152mm","TRJ550B","幅8.9×長さ531mm。50本入。"],
        ]}/>
        <Example><strong>屋外の配線タグを32か所、各3本で留め直す場合</strong>
        <p>交換に96本。現場で予備を10本持ちたいなら合計106本です。同じ品番の使える在庫が8本あると、買い足しは98本。100本入りなら1袋、50本入りなら2袋です。使用条件を満たす幅と径を決めてから入数を比べます。</p></Example>
        <p>さらに太い束には長さ777mm、最大結束径229mmのTRJ800B（幅8.9mm・50本入り）もあります。途中でつないでよいか分からない場合は、1本で回る仕様を先に探します。</p>
        <div className="flex flex-wrap gap-3">
          <Call slug={slug} placement="long-yahoo-231534" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/231534.html",shop:true,label:"Yahoo!店でTRJ800Bを見る"}}/>
          <Call slug={slug} placement="long-rakuten-231534" action={{href:"https://item.rakuten.co.jp/signcity2024/231534/",shop:true,label:"楽天市場店でTRJ800Bを見る"}}/>
        </div>
      </>},
    ]}
    faq={[
      {q:"インシュロックやケーブルタイも同じように選べますか？",a:"インシュロックはヘラマンタイトンのブランドです。ケーブルタイと呼ばれる製品も、使用環境、結束径の範囲、幅、材質の順に各品番の表を確認します。"},
      {q:"一度締めたバンドは再利用できますか？",a:"今回のTRJシリーズは切断して外すタイプです。何度も開ける場所には、繰り返し使用に対応した取り外し式を検討してください。"},
      {q:"いちばん長いものを買っておけばよいですか？",a:"長い製品は幅やヘッドも大きい場合があります。細い束では最小結束径、狭い場所では先端を通して引く余地も確かめます。"},
    ]}
    sources={[
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TRJ200B+++++++++++++++++++++++3100",label:"トラスコ中山　TRJ200Bの結束径と幅"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TRJ200SB++++++++++++++++++++++3100",label:"トラスコ中山　TRJ200SBの結束径と幅"},
      {href:"https://www.hellermanntyton.co.jp/support/faq/insulok.html",label:"ヘラマンタイトン　材質・使用環境と結束バンドのFAQ"},
      {href:"https://www.hellermanntyton.co.jp/information/lnsulok/note.html",label:"ヘラマンタイトン　結束バンドの使用上の注意"},
    ]}/>;
}
