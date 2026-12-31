import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "mud-removal-step-rental";
export const metadata = planningMetadata(slug);
const step = "/products/kankyo-seibi/mud-step-os6036";
const path = "/products/kankyo-seibi/b-yama-rubber-mat";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="踏み台とマットの違い" heroAlt="長靴の泥を落とす踏み台 ワンステップ OS-6036"
    lead={<><strong>長靴の泥が現場事務所の中まで続くなら、最初に泥を落とす場所と、靴を脱ぐ場所を分けてみてください。</strong> 短い工期で使うなら、泥落とし踏み台「ワンステップ OS-6036」をレンタルできます。本体は幅690×奥行450×高さ140mm。玄関の段差やドアの開き方との相性が大切です。</>}
    action={{href:step,label:"踏み台のレンタルを見る",contain:true}}
    sections={[
      {id:"where",heading:"長靴の泥をどこまで持ち込んでいる？ 足跡で分かる三つの原因",body:<>
        <p>雨の翌日、事務所の床を朝に掃除しても昼には泥だらけ。そんなときは前日の足跡がどこから始まり、どこまで続いていたかを見ます。玄関マットを大きくするだけでは解決しにくい場合があります。</p>
        <Compare columns={["現場で見える跡","考えられる原因","見直す場所"]} rows={[
          ["通路から玄関まで土の塊が続く","靴底の溝に土が詰まっている","未舗装部分を出たところに泥を落とす場所を設ける"],
          ["マットの先に濡れた靴跡が続く","泥を落とした後の水分が残る","排水、水切り、吸水の順番とマット交換の頻度"],
          ["玄関の脇だけに泥がたまる","扉を開ける人や荷物を運ぶ人が踏み台を避けている","扉の動きと人が待つ位置、搬入経路を見直す"],
        ]}/>
        <p>長靴を洗ったあとにもう一度ぬかるみを通ると、洗い場の効果が続きません。仮設通路の出口から玄関までを一度歩き、きれいにした靴が再び土に触れる区間がないかを確かめます。</p>
        <Example><strong>現場事務所の入口で泥を落とす順番</strong>
          <ol className="mt-4 grid gap-2 text-center text-base font-bold sm:grid-cols-4">
            {["① 土の通路","② 泥を落とす場所","③ 水切り・吸水","④ 靴の履き替え"].map((item,i)=>
              <li key={item} className={"rounded-lg p-3 "+(i===1?"bg-yellow-300 text-emerald-950":"bg-white text-emerald-950")}>{item}</li>)}
          </ol>
          <p>この順に作業できる場所の例です。玄関前に全部を並べる必要はありません。扉の前が狭ければ、泥落としは通路の途中の広い場所へ移します。</p>
        </Example>
      </>},
      {id:"size",heading:"OS-6036の寸法を確認。600×360mmの空きでは本体が入らない",body:<>
        <p>「ワンステップのマットは60cm」と聞いて、幅60cmの場所を用意すると本体が収まりません。販売ページには本体と適用マット、レンタルページには本体と連結プレートが載っています。寸法と注文単位を分けて見ます。</p>
        <Compare columns={["確認するもの","仕様・商品コード","手配時の注意"]} rows={[
          ["本体","幅690×奥行450×高さ140mm、6kg","レンタルは4130-0400-01"],
          ["適用マット","横600×縦360mm","本体とは別の寸法。セット内容は手配先に確認"],
          ["連結プレート","4130-0400-02","本体2台をつなぐオプション。必要数と返却単位も確認"],
        ]}/>
        <p>たとえば有効幅750mmのくぼみに幅690mmの本体を置くと、差は60mm。中央に置いても片側30mmしか残りません。これは寸法上の余りです。歩行に必要な幅や足を置き替える余地は別に確保し、端に靴が掛からないか確認します。</p>
        <p>高さ140mmは14cmです。通路に新しい段差ができるため、平らに通り抜けたい場所や台車の経路には向かない場合があります。出入口や避難経路をふさぐ配置は避けます。</p>
        <Call slug={slug} placement="joint" action={{href:step,label:"本体と連結プレートの仕様・見積りを見る"}}/>
      </>},
      {id:"purpose",heading:"踏み台、靴底用のマット、通路用ゴムマットの使い分け",body:<>
        <Options slug={slug} items={[
          {code:"4130-0400-01",image:"/images/vehicle-tour/mud-step-os6036.jpg",name:"泥落とし踏み台",detail:"入口などで靴底の泥を落とすための台。工期が決まっている現場ではレンタルが候補です。",path:step,label:"貸出仕様を見る"},
          {code:"walk",image:"/images/vehicle-tour/b-yama-rubber-mat.jpg",name:"B山ゴムマット",detail:"仮設の歩行通路に敷く筋入りのマット。靴の泥を落とした後に歩く区間も確認します。",path,label:"通路用を見る"},
        ]}/>
        <p>泥をかき落とす、濡れた靴底の水分を吸い取る、地面を覆う。三つは別の役割です。靴底の泥がたまったまま吸水マットに乗ると、繊維の間に泥が残ります。泥を先に取り除ける配置にして、吸水用はその先に置きます。</p>
        <h3>購入して複数の現場で使うなら</h3>
        <div className="mx-auto max-w-2xl lg:[&>div]:grid-cols-2">
          <StockCards slug={slug} folder="vehicle-tour" items={[
            ["1130040001","ワンステップ","1130040001","OS-6036、スチール製。販売単位は1台。"],
            ["1130041006","ユニスパイク","1130041006","小は40×225×265mm、大は40×300×300mm。1枚単位。"],
          ]}/>
        </div>
        <p>ユニスパイクは別製品です。OS-6036の適用マットと寸法が違うため、交換用として注文しないようにします。故障した台だけを入れ替える場合も、使用中のマットの寸法と部品の適合を確認してください。</p>
      </>},
      {id:"rental",heading:"泥落とし踏み台のレンタルは何台？ 出入口と朝の混雑で数える",body:<>
        <p>同じ50人の現場でも、全員が事務所に入る場合と、事務所と休憩所に分かれる場合では置く場所が違います。人数だけで台数を決めず、朝礼前、休憩時、終業時に通る入口を確認します。</p>
        <Example><strong>事務所の入口に2台連結、休憩所に1台を置く場合</strong>
          <p>必要な本体は計3台。連結するのは事務所の1か所だけです。連結金具の必要点数、組み上がりの外寸、マットの付属範囲は貸出先に確認します。2台分の幅の単純な合計を設置寸法として発注しないようにしましょう。</p>
        </Example>
        <p>短い工期なら往復の運搬費と利用期間、繰り返し使うなら清掃、保管と次の現場への移送まで含めて比べます。グリーンクロスでは全国の営業拠点と連携して、仮設通路用マットや安全用品の納品、レンタル品の回収も相談できます。</p>
        <Call slug={slug} placement="site" action={{href:step+"#together",label:"踏み台と現場の安全用品をまとめて見る"}}/>
      </>},
      {id:"maintain",heading:"雨の後はマットの表面と踏み台の足元を点検する",body:<>
        <p>朝の使用前と人が集中した後に、泥詰まり、水たまり、マットの浮き、台のがたつきや連結部のずれを確認します。異常があれば使用を止め、通れる別の経路を確保して清掃・点検します。回収した泥や洗浄水は現場の処理ルールに従います。</p>
        <NextGuide slug="company-car-interior-cleaning-routine-guide">作業車の足元に残った砂や泥を清掃する順番</NextGuide>
        <Call slug={slug} placement="wheels" action={{href:"/articles/genba-deiriguchi-tire-senjou-doro",label:"車両が道路へ運ぶ泥の対策も確認する"}}/>
      </>},
    ]}
    faq={[
      {q:"泥落とし踏み台を置けば長靴の洗い場は不要？",a:"粘土質の土が溝に残る場合は洗浄が必要になることがあります。洗った後の排水や乾かす場所も含めて選びます。"},
      {q:"玄関が狭くてドアと干渉する場合は？",a:"ドアを全開にしたときの範囲と出入りする人の足元を確かめ、別の平らな場所に泥落としの位置を移せるか検討します。"},
      {q:"OS-6036のレンタル料は1日いくら？",a:"掲載ページでは見積りでの案内です。利用期間と台数に応じた料金、配送・回収、清掃や破損時の条件を含む合計額で比較してください。"},
    ]}
    sources={[
      {href:step,label:"グリーンクロス　ワンステップ本体とオプションの仕様"},
      {href:path,label:"グリーンクロス　仮設通路用マット"},
      {href:"https://anzeninfo.mhlw.go.jp/information/tentou1501_21.html",label:"厚生労働省　転倒災害防止対策のポイント"},
    ]}/>;
}
