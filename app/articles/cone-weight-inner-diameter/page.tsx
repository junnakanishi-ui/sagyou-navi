import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { ConeLoadPlan } from "@/components/article/cone-load-plan";

const slug = "cone-weight-inner-diameter";
export const metadata = planningMetadata(slug);
const base = "/products/color-cone/cone-base";
const buy = "https://www.gc-select.com/products/1105040307";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="内径の測り方" heroAlt="カラーコーンの根元に載せる角形のゴム製コーンベース"
    lead={<><strong>カラーコーンの重りを2kgから4kgに替えると、かえって中央の穴が小さくなる製品があります。</strong> グリーンクロスの例では、内径は2kgが310mm、4kgが300±5mm。高さ700mmのコーン用とだけ伝えても、根元まで入るかは分かりません。</>}
    action={{href:base+"#specs",label:"2kgと4kgの実物写真・内径図を比べる",contain:true}}
    sections={[
      {id:"compare",heading:"コーンベース2kgと4kgの違いは、穴・外寸・厚みの3か所",body:<>
        <p>手元のコーンに使う黒いゴムの重りは、コーンベッド、コーンウエイト、カラーコーン用おもりとも呼ばれます。検索結果には、コーンと一体になった台座や、看板の脚を押さえる別の重りも出てきます。上からかぶせる角形なら、まず中央の丸い穴を見てください。</p>
        <Options slug={slug} items={[
          {code:"base2",image:"/images/site-fit/base2.webp",name:"2kgの使用例",detail:"外側は一辺370mm。内径310mm。",path:base+"#specs",label:"2kgの仕様を見る"},
          {code:"base4",image:"/images/site-fit/base4.webp",name:"4kgの使用例",detail:"一辺350mm。内径は300±5mm。",path:base+"#specs",label:"4kgの図面を見る"},
        ]}/>
        <Compare columns={["比較項目","2kg","4kg"]} rows={[
          ["グリーンクロス品番","1105-0403-07","1105-0405-08"],
          ["中央の穴","直径310mm","直径300±5mm"],
          ["外側の縦と横","370×370mm","350×350mm"],
          ["厚み・高さ","約30mm","60mm"],
          ["20個の重さ","40kg","80kg"],
        ]}/>
        <p>この2製品は4kgのほうが外側の一辺は20mm短く、厚みは約2倍です。今ある収納棚や台車に何個載るかを考えるときも、重さだけを2倍にして考えると見落としが出ます。寸法はメーカーや品番で変わります。</p>
        <Call slug={slug} placement="buy2-1105040307" action={{href:buy,label:"2kg・内径310mmを1個から購入する",shop:true}}/>
      </>},
      {id:"measure",heading:"コーンの重りが途中で止まるとき、どこを測る？",body:<>
        <p>駐車場の予備を取り出したら、赤いコーンには入るのに、同じ高さの反射コーンには入らない。こんなときは、今合っている組み合わせを1組残し、次の順で見比べます。</p>
        <h3>1．重りを外し、穴の中央を通って測る</h3>
        <p>平らな場所で、定規のゼロを穴の内側の縁に合わせ、中心を通して反対の内側の縁まで読みます。中心を外すと短く測ってしまいます。縦と横で差が出る場合は、変形や割れ、縁の欠けも確認してください。</p>
        <h3>2．コーンの根元と、上から通す経路を調べる</h3>
        <p>根元近くの円すいの直径、角形の台座の一辺を別々に確認します。上部の看板や保安灯を装着したまま通せるかも見ます。台座まで届いても、リブに乗って浮く、傾く、反射帯を隠す場合は組み合わせを見直します。</p>
        <Example><strong>胴の直径が302mmなら、内径300±5mmでよい？</strong>
          <p>図面の範囲は295〜305mmです。302mmより小さい穴も範囲内に含まれるので、入るとは言い切れません。円すいは高さで太さも変わります。無理に押し込んだりゴムを切ったりせず、適合品番と実物で確認します。</p>
        </Example>
        <NextGuide slug="color-cone-types-sizes">コーン本体も替えるなら、高さ別に台座や重さを比較する</NextGuide>
      </>},
      {id:"size-note",heading:"コーンベースの内径とバーの輪の内径はどちらを測る？",body:<>
        <p>上から通して途中で止まる点は同じでも、重りはコーンの下部まで下がる必要があり、バーの輪は上部で支えます。両方とも「内径」と呼ばれるため、寸法だけを伝えると違う部品を選びかねません。</p>
        <Example><p>内径310mmは2kgのコーンベースの一例です。固定式の黄黒バー1105050117の吊り輪は内径約83mm。さらに、交換リングにある約34mmという寸法は、棒が入る差込口を指す場合があります。</p></Example>
        <Call slug={slug} placement="read-5" action={{href:"/products/color-cone/cone-bar#specs",label:"コーンと組み合わせるバーの寸法を見る"}}/>
        <NextGuide slug="cone-bar-length-ring">コーンに掛ける輪と、棒を差す穴の違いを図で見る</NextGuide>
      </>},
      {id:"load",heading:"買い足す個数と、設置場所まで運ぶ重さを計算",body:<>
        <p>重り一体型と、重り付きでレンタルするコーンは先に除きます。2kgと4kgを両方使う場合は種類ごとに計算してください。別の重さや内径の在庫は差し引きません。</p>
        <ConeLoadPlan slug={slug}/>
        <p>たとえば別付けが24本、使える在庫が6個なら注文は18個です。2kgなら納品されるのは36kgですが、駐車場へ並べるときには手持ちの12kgも加えた48kgが動きます。設置後に回収する場所も考えておきましょう。</p>
        <Call slug={slug} placement="mixed" action={{href:base+"#planner",label:"2kgと4kgをまとめて集計して手配する"}}/>
      </>},
      {id:"choose",heading:"重りを増やすか、一体型にするか、レンタルでそろえるか",body:<>
        <Compare columns={["使う場面","最初に見るもの","選択肢"]} rows={[
          ["店舗で数個だけ不足","同じコーンに合っている重りの品番","同品番の単品購入"],
          ["毎朝出して毎晩しまう","本体と重りを別々に運ぶ手間","一体型を含め本体ごと比較"],
          ["イベントで一時的に増やす","貸出品に重りが含まれるか","コーン・バーとまとめてレンタル"],
        ]}/>
        <p>看板やバーを付けると風の受け方が変わります。重りのkg数から耐えられる風速は判断できません。屋外では製品の使用条件や現場の中止・撤去基準を優先します。コーンと重りは車を受け止める設備には使えません。</p>
        <Call slug={slug} placement="rent" action={{href:"/articles/color-cone-rental-ryoukin",label:"コーン本体と重りのレンタル料金を確認する"}}/>
        <NextGuide slug="parking-lot-cone-placement">駐車場のどこに何本置くかを図で考える</NextGuide>
        <NextGuide slug="color-cone-selection">カラーコーンの色とバー・チェーンの選び方</NextGuide>
      </>},
      {id:"parts-6",heading:"黒い重しでもコーン用と表示板用は別に仕分ける",body:<>
        <p>返却された重しの中に、中央の穴が丸くないものが混じっていたら、表示板の専用ベースかもしれません。コーンを通す丸穴の内径だけでは判断できない部品です。</p>
        <p>例えばシェブロン表示板には幅560mmのベース、ミニには幅360mmのウエイトがあります。本体にかみ合う部分の形を品番と照合し、コーン用の在庫には含めず数えます。</p>
        <Options slug={slug} items={[
          {"code":"chevron-base","image":"/images/site-guides/1104-1106-52.jpg","name":"標準型用のベース","detail":"写真は本体との接合部。黒い部材の幅は560mm。","path":"https://gc-anzen.com/products/color-cone#code-1104-1106-52","label":"ベースの仕様"},
          {"code":"chevron-mini","image":"/images/site-guides/1104-1106-55.jpg","name":"KYシェブロンミニ","detail":"高さ702mmの本体の表裏。対応する重しはミニ用です。","path":"https://gc-anzen.com/products/color-cone#code-1104-1106-55","label":"ミニの仕様"}
        ]}/>
        <Call slug={slug} placement="parts-6" action={{"href":"https://gc-anzen.com/products/color-cone#s13","label":"表示板本体とベースの品番を確認する"}}/>
        <NextGuide slug="chevron-panel-base-rental">専用ベースの幅と奥行きを図で比べる</NextGuide>
      </>},
    ]}
    faq={[
      {q:"表示板の重しをコーンに流用できますか？",a:"専用ベースは本体に合わせた形状です。使用するコーンへの適合が分かる重しを用意します。"},
      {q:"バーと重りを買い替えるなら、コーンの高さだけで選べますか？",a:"重りが収まる裾の外形と、バーの輪が掛かる上部の太さは別々に確認します。上部に灯具や表示板がある場合は、輪を通せるかも確認します。"},
      {q:"カラーコーンの重りは何kgが標準？",a:"ここで比較した別付けタイプは2kgと4kgです。必要な重さはコーンの仕様、取り付けるもの、設置条件で変わります。指定がある場合は品番と重さの両方を確認してください。"},
      {q:"高さ70cmならどのコーンベッドでも合う？",a:"高さが同じでも根元の太さと台座の形が違います。重りの内径、外寸、厚みを確認し、根元で浮かずに収まるか照合します。"},
      {q:"2kgを2個重ねれば4kgの代わりになりますか？",a:"合計重量が同じでも、重ねたときの高さや接触面、ずれ方は異なります。重ねて使えることをメーカーが明示していない場合は自己判断で代用しません。"},
    ]}
    sources={[{href:base,label:"グリーンクロス　コーンベースの内径図と外寸・重量表"}]}/>;
}
