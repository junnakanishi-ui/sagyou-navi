import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
import { VisitorQuantity } from "@/components/article/visitor-quantity";

const slug = "factory-visitor-shoe-covers";
export const metadata = planningMetadata(slug);
const search = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=シューズカバー";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="何足・何枚必要？" heroAlt="トラスコの滑り止め付き不織布シューズカバー TSCS-400B"
    lead={<><strong>左右1枚ずつ使う靴カバーは、50枚入りで25人分、50足入りで50人分です。</strong> ただし全員が1回だけ使う場合の数です。工場見学の途中で履き替える人や引率者を含めて、下の計算欄で必要な袋数を確認できます。</>}
    action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/237406.html",label:"滑り止め付き50足入りを見る",shop:true}}
    sections={[
      {id:"count",heading:"使い捨て靴カバーの必要数を計算する",body:<>
        <p>最初に、工場の衛生管理担当者に、外靴の上からカバーを着けて入れる区画を確認します。専用靴に履き替える人は、そこで使うカバーの人数から外します。</p>
        <VisitorQuantity/>
        <p>例として、見学者40人と引率者3人が全員1足ずつ使い、予備を5足用意すると、43＋5＝48足。50足入りは1袋、50枚入りなら2袋です。全員が昼食後に新品に替えるなら、43×2＋5＝91足、左右で182枚になります。</p>
        <Example><strong>途中の1班だけが履き替える場合</strong>
          <p>同じ43人でも、別棟で新しいカバーに替えるのが12人だけなら、43＋12＋5＝60足です。20足入りなら3袋。50足入りと5足入りを混ぜると1袋と2袋ですが、サイズや底面の仕様が違う商品を人数合わせだけで組み合わせないようにします。</p>
        </Example>
        <p>予備5足は計算例です。配布の際に破れたり、急きょ参加者が増えたりしたときのために、過去の不足数や補充までの日数を見て決めます。班ごとに未開封の袋を渡す場合は、班ごとに袋数を切り上げます。</p>
      </>},
      {id:"nonwoven",heading:"不織布の50足入りは、品番の「S」と底面を確認",body:<>
        <p>同じ青いカバーでも、TSCS-400BとTSC-400Bは別の商品です。前者は滑り止め付き。発注履歴を引き継ぐときは「ブルー、50足」だけで判断せず、袋に印刷された品番の末尾まで照合します。</p>
        <StockCards slug={slug} folder="vehicle-tour" items={[
          ["237406","青・滑り止め付き","TSCS-400B","不織布、24～28cm。50足入り。"],
          ["237407","白・滑り止め付き","TSCS-400W","不織布、24～28cm。50足入り。"],
          ["237382","青・滑り止めなし","TSC-400B","不織布、24～28cm。50足入り。"],
        ]}/>
        <p>滑り止め付きでも、床の材質や水、油の状態で滑りやすさは変わります。濡れや油がある場所は施設側で原因を取り除き、通れる状態を確認するまで見学経路から外します。靴カバーに安全靴の保護性能や静電気対策の機能を期待することもできません。</p>
        <Call slug={slug} placement="stock" action={{href:search,label:"Yahoo!店で靴カバーの入数と価格を比べる",shop:true}}/>
      </>},
      {id:"size",heading:"小学生や大きな靴の人が参加するときは、5足入りや20足入りも候補",body:<>
        <p>対応サイズが24cmからの製品を全員に配ると、子どもの靴ではつま先が余ることがあります。反対に表示サイズの範囲内でも、底の厚いスニーカーや幅広の作業靴では履き口を通らないことがあります。</p>
        <StockCards slug={slug} folder="vehicle-tour" items={[
          ["237387","不織布・白 M","TSC-5M","22～25.5cm。滑り止め付き。5足入り。"],
          ["237386","不織布・白 L","TSC-5L","26～29cm。滑り止め付き。5足入り。"],
          ["237368","塩ビ・黒","TSC-20BK","フリーサイズ、全長35cm。20足入り。"],
          ["237369","塩ビ・透明","TSC-20TM","フリーサイズ、全長35cm。20足入り。"],
        ]}/>
        <Compare columns={["試着時","見るところ","合わないときの例"]} rows={[
          ["履くとき","靴のかかとを覆えるか","履き口を無理に引っ張らないと入らない"],
          ["立ったとき","つま先と底面の向き","余った部分を踏む、滑り止めの位置がずれる"],
          ["歩くとき","方向を変えた後のずれ","かかとが外れる、靴底の下にしわが寄る"],
        ]}/>
        <p>全長35cmは製品の寸法です。35cmの靴まで使えるという意味ではありません。持参する靴が対象外の場合は、サイズの合う貸出靴や入室を伴わない見学コースがあるか、事前に確認しておくと受付で慌てずに済みます。</p>
      </>},
      {id:"material",heading:"ポリエチレン製と綿布製はどう使い分ける？",body:<>
        <h3>使用後に交換するポリエチレン製</h3>
        <p>薄いフィルム状のカバーを用いる区画では、破れたときに交換できるよう、着用場所にも予備を置きます。透明は外から靴が見え、青は着けたかを色で見分けやすいのが違いです。履き口まで水を防ぐ長靴とは用途が異なります。</p>
        <div className="mx-auto max-w-2xl lg:[&>div]:grid-cols-2">
          <StockCards slug={slug} folder="vehicle-tour" items={[
            ["237400","PE・ブルー","TSCPE-B","22.5～27.5cm、全長35cm。50足入り。"],
            ["237401","PE・クリア","TSCPE-TM","22.5～27.5cm、全長35cm。50足入り。"],
          ]}/>
        </div>
        <h3>床を汚したくない屋内で検討する綿布製</h3>
        <p>施設のルールで布製品を使える場合は、生地や底の厚さ、サイズ展開も比較できます。使い捨て指定の場所とは在庫を分け、再使用の可否、手入れの方法や交換時期は製品と施設の指示を確認します。</p>
        <StockCards slug={slug} folder="vehicle-tour" items={[
          ["237399","綿布 S","TSC-HS","22.5～24.5cm。全長27cm。"],
          ["237398","綿布 M","TSC-HM","24.5～26.5cm。全長30cm。"],
          ["237397","綿布 L","TSC-HL","26.5～28cm。全長33cm。"],
          ["235319","綿布・厚底","MSCAF","フリーサイズ。底は帆布を三重にした仕様。"],
        ]}/>
      </>},
      {id:"entrance",heading:"受付で渡す？ 見学通路の入口で渡す？",body:<>
        <p>受付から見学棟まで屋外を歩く場合、受付ですぐカバーを履くと、カバーの裏に屋外の土が付いてしまいます。「ここから着用」「ここで外す」の位置を施設の境界に合わせ、配布場所と実際に履く場所が違う場合は両方で案内しましょう。</p>
        <p>靴カバーを着ける場所には、座って片足ずつ履ける椅子と、袋から取り出した新品を置ける場所を確保します。出口では使用済みの回収容器を分け、係員が次の班の人数分を補充できるようにします。</p>
        <NextGuide slug="factory-tour-signage">入口の案内文と班ごとの見学順路を決める</NextGuide>
        <NextGuide slug="food-factory-boots-drying-management">食品工場の専用長靴を洗浄・乾燥・保管する方法</NextGuide>
        <Call slug={slug} placement="visit" action={{href:"https://gc-sign.com/guide/factory-tour-sign#write",label:"見学者への案内表示の作り方を見る"}}/>
      </>},
    ]}
    faq={[
      {q:"100枚入りの靴カバーは100人分ですか？",a:"左右に1枚ずつ使う製品なら50人が1回使う量です。「100足」と書かれた商品は左右を合わせて200枚相当です。"},
      {q:"フリーサイズなら子どもにも使えますか？",a:"対象寸法を確認します。足先が余ったり、歩くうちに脱げたりするものは使わず、施設が認めた別の方法を選んでください。"},
      {q:"食品工場の見学では靴カバーだけで入れますか？",a:"施設と入室区画で異なります。外靴を持ち込めない区域や指定の履物に交換する区域では、施設の入室手順が優先です。"},
    ]}
    sources={[{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TSCS400B++++++++++++++++++++++8539",label:"トラスコ中山　TSCS-400Bの仕様・入数"},{href:"https://www.mhlw.go.jp/content/11135000/000725363.pdf#page=7",label:"厚生労働省掲載資料　食品を扱う施設の衛生管理の例"}]}/>;
}
