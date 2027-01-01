import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "b-yama-rubber-mat-rental";
export const metadata = planningMetadata(slug);
const base = "/products/kankyo-seibi/b-yama-rubber-mat";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="レンタルの選び方" heroAlt="仮設通路用の緑色のB山ゴムマット"
    lead={<> <strong>B山ゴムマットをまっすぐ広げたとき、長さ方向に筋が走るのが縦筋、幅方向に走るのが横筋です。</strong> 人の歩く方向だけで注文すると、敷く向きによって希望と逆になることがあります。幅と長さを先に決めましょう。</>}
    action={{href:base,label:"貸出サイズと見積りを見る",contain:true}}
    sections={[
      {id:"direction",heading:"縦筋と横筋の違いを図解。幅1mのロールをどう広げる？",body:<>
        <p>幅1m、長さ10mのゴムマットを例にします。手前から奥に向かって広げて敷くと、縦筋は奥まで続き、横筋は通路を横切ります。下図では筋の向きが見えるように、長さを短くしています。</p>
        <figure className="rounded-xl bg-stone-100 p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-4 text-center text-sm sm:text-base">
            {["縦筋（タテ筋）","横筋（ヨコ筋）"].map((name,i)=><div key={name}>
              <p className="font-bold">{name}</p><p>← 幅1m →</p>
              <div aria-hidden="true" className="mx-auto grid h-48 max-w-44 place-items-center rounded-sm border border-emerald-950" style={{backgroundImage:"repeating-linear-gradient("+(i?0:90)+"deg,#145348 0 4px,#459382 4px 7px)"}}>
                <span className="rounded-full bg-white px-2 py-3 font-bold text-emerald-950 [writing-mode:vertical-rl]">長さ方向 →</span>
              </div>
              <p className="mt-2">{i?"筋は幅1mの方向":"筋は長さ10mの方向"}</p>
            </div>)}
          </div>
          <figcaption className="mt-3 text-sm">上から見た模式図。中央の矢印がロールを広げる方向です。実物の溝の間隔や形は商品写真で確認してください。</figcaption>
        </figure>
        <p>例えば、仮設事務所の前を左から右へ歩き、途中で入口へ向かって曲がる場合。同じ1枚の上でも、曲がると筋と歩行方向の関係が変わります。平面図にロールを広げる矢印を描き、それと筋を平行にしたいか、直角にしたいかで区別できます。</p>
        <p>筋の向きだけで、雨の日の滑りにくさや排水性の優劣は判断できません。水がたまる低い箇所、泥が入り込む入口、靴底や勾配などの条件も含め、使用環境に合う仕様を確認します。</p>
      </>},
      {id:"sizes",heading:"グリーンクロスで借りる場合の3規格。表示入り歩行者マットとの違い",body:<>
        <Compare columns={["種類","幅 × 長さ・厚み","貸出品番と使い分け"]} rows={[
          ["B山 10m","1m × 10m、厚さ3mm","4118-0120-10。離れた入口ごとに敷く場合"],
          ["B山 20m","1m × 20m、厚さ3mm","4118-0120-20。長い直線で継ぎ目を減らしたい場合"],
          ["歩行者マット","600mm × 3.6m、厚さ4mm","4118-0101-01。「歩行者安全通路」の表示入り"],
        ]}/>
        <p>マットの幅と、現場で確保する通路の有効幅は別です。例えば幅600mmの製品を置いたからといって、必要な通路幅を満たすとは限りません。フェンスの脚や仮設扉の開閉範囲も考えて、通れる幅を確認してください。</p>
        <p>貸出品番は長さを見分ける目安です。希望する長さと筋の向きの組み合わせを借りられるか、納品先の営業拠点で確認しましょう。</p>
        <Call slug={slug} placement="rent" action={{href:base,label:"B山ゴムマット・表示入りマットの貸出条件を確認"}}/>
      </>},
      {id:"count",heading:"20mの直線と、8m・12mに分かれた通路では必要枚数が違う",body:<>
        <Example><p><strong>幅1列で切断せず、両端に余分な長さを出せない場合</strong></p>
        <p>直線20mなら20m品1枚、または10m品2枚。後者は途中に継ぎ目が1か所できます。10mずつ離れた2か所なら、10m品を各1枚で計2枚です。</p></Example>
        <p>では、8mと12mに分かれていたらどうでしょう。10m品を各1枚置くと、一方は2m余り、もう一方は2m足りません。合計20mでも、貸出品の長さが現場に合わない例です。</p>
        <p>この場合は勝手にカットしたり、折り返して余りを隠したりせず、別の規格や購入品の加工可否を確認します。L字の曲がり角では、角の正方形を両方向に二重に数えていないか、平面図で端の位置を合わせてください。</p>
        <h3>1m幅を2列で敷くとき</h3>
        <p>長さ20mに20m品を2列並べると、延べ40m分で、長手方向には20mの合わせ目が残ります。台車の車輪がそこを繰り返し通るなら、製品の用途、荷重、ずれや端部の扱いも確認します。歩行者向けの薄いマットを車両用敷板の代わりにはできません。</p>
      </>},
      {id:"buy",heading:"購入するなら、10mの縦筋・横筋を品番で比較",body:<>
        <p>同じ幅・長さで向きを選ぶなら、下の縦筋は末尾17、横筋は末尾18です。長い区間用の20m品と、文字を入れた歩行者マットも並べました。販売品の番号は上の貸出品番と異なります。</p>
        <StockCards slug={slug} folder="site-layout" items={[
          ["6300021117","縦筋・10m","6300021117","幅1m、厚さ3mm。長さ方向の筋。"],
          ["6300021118","横筋・10m","6300021118","幅1m、厚さ3mm。幅方向の筋。"],
          ["1118012020","縦筋・20m","1118012020","幅1m、厚さ3mm。長い直線の候補。"],
          ["1118010101","歩行者マット","1118010101","幅600mm、長さ3.6m、厚さ4mm。"],
        ]}/>
        <Call slug={slug} placement="other" action={{href:"https://www.gc-select.com/search?q=Ｂ山ゴムマット",shop:true,label:"GCセレクトでほかの筋入りマットも比較する"}}/>
      </>},
      {id:"edges",heading:"敷いたあとに見るのは、入口・曲がり角・出口の3か所",body:<>
        <p><strong>入口</strong>では、砂や小石の上に乗り上げていないか、巻き癖で端が反っていないかを見ます。<strong>曲がり角</strong>は、方向転換でずれたときに隙間や重なりが生じていないか。<strong>出口</strong>は、段差、扉の下端、排水の流れを確認します。</p>
        <p>施工直後だけでなく、雨のあとや資材の搬入後にも点検します。めくれ、滑り、摩耗があれば、通行をいったん止めて迂回を案内し、下地に合う方法での再施工や交換を手配します。</p>
        <Call slug={slug} placement="together" action={{href:base+"#together",label:"マットと通路のコーン・工事看板をまとめて選ぶ"}}/>
        <NextGuide slug="tankan-barricade-rental-count">歩行者通路の脇に置く単管バリケードを数える</NextGuide>
      </>},
    ]}
    faq={[
      {q:"筋入りゴムマットとだけ書いてある場合、縦筋ですか？",a:"筋入りという表記だけでは向きは分かりません。仕様欄にある長さ方向・幅方向の記載か、ロールの端が写っている写真を確認してください。"},
      {q:"レンタルと購入のどちらが向いていますか？",a:"規格のまま短期で使い、撤去後の保管場所がないなら、運搬と回収を含めた貸出総額を確認します。同じ現場で繰り返し使う場合は、洗浄・運搬・保管を含めた購入費と比べます。"},
      {q:"返す前にどこを確認しますか？",a:"泥や油の付着、破れ、切り欠き、枚数を確認します。洗浄方法、汚損の取り扱い、巻き方と引取場所は貸出元の条件に合わせます。"},
    ]}
    sources={[
      {href:"/products/kankyo-seibi/b-yama-rubber-mat",label:"グリーンクロス｜B山ゴムマット・歩行者マットの寸法と貸出品番"},
      {href:"https://palex.co.jp/products/products-262/",label:"パレックス｜B山ゴムマットの筋方向の表記"},
      {href:"https://jsite.mhlw.go.jp/akita-roudoukyoku/content/contents/001432251.pdf",label:"秋田労働局掲載資料｜腰痛・転倒災害防止対策事例集（マットのめくれ）"},
    ]}/>;
}
