import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { oilKit, oilSheets, Products, SpillKits } from "@/components/article/workplace-products";

const slug = "oil-absorbent-mat-selection";
const guide = "/articles/koujou-aburamore-yogore-shori";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="工場の備蓄量" heroAlt="シート状のオイルキャッチャー K-50"
    lead={<><strong>雨水に浮く油だけを回収したいなら撥水性のある油専用、作業場の床で水分も一緒に取りたいなら油・水両用が候補です。</strong> どちらも「油吸着マット」と呼ばれます。発注前に、吸わせたい液体と、残したい水の有無を確認しましょう。</>}
    action={{contain:true,href:oilSheets+"#specs",label:"業務用の吸着シート2規格を写真で比較"}}
    sections={[
      {id:"liquid",heading:"油専用と油水兼用はどう違う？ 雨の当たる屋外と機械下の例",body:<>
        <p>例えば屋外の重機置き場にある受け皿。雨が降ったあと、水の上に油膜が浮いているなら、水を吸いにくい製品を探します。一方、屋内で床に落ちた水分まで拭き取りたいときは、油専用品では水が残ります。</p>
        <Compare columns={["場所・状態","製品を絞る言葉","仕様欄で確かめること"]} rows={[
          ["雨水に浮いた油","油専用・撥水・浮上油用","水面での使用が明記されているか。水中に混ざった成分は別に確認"],
          ["設備の下の水と油","油・水両用、油水兼用","対象液と受け皿の内寸。交換時に取り出せる形か"],
          ["出入口の靴裏","油取りマット・床用","歩行用途、裏面加工、厚み、床面への固定方法"],
          ["洗浄液や切削液","製品名と安全データシート（SDS）で照合","成分、濃度、混入物。吸着材メーカーに適合を確認"],
        ]}/>
        <p>「水溶性切削油」という名前に油が入っていても、水と分離した油と同じように使えるとは限りません。界面活性剤が混じると吸着の条件が変わる製品もあります。色だけで判別せず、品番ごとの用途を読みます。</p>
        <Example><strong>今まさに油が流出しているとき</strong><p>安全を確保し、事業所の緊急手順に沿って責任者や消防などに速やかに通報してください。油を排水溝に流したり、水路に洗剤をまいたりしないでください。以下は平常時に備品を選ぶための比較です。</p></Example>
        <Call slug={slug} action={{href:guide+"#sec-1",label:"油漏れ発見時の注意点を確認する"}} placement="response"/>
      </>},
      {id:"sheet",heading:"400×500mmのシートと、床に敷く500×900mmのマット",body:<>
        <p>交換頻度の高い場所では、取り替える範囲に合う大きさが便利です。例えば受け皿の内寸が420×520mmなら、400×500mmは平らに収まります。500mm角は一辺が80mm余ります。折り曲げて使えるかは使用条件によります。</p>
        <Products slug={slug} group="sheets"/>
        <p>TOEP-4050-10Pは厚さ2mmの油用で、ミシン目に沿って400×250mmに分けられます。グリーンクロスが扱うNK-4050-100は同じ400×500mmでも厚さ4mm、100枚入り。寸法が同じでも、交換用の袋数や保管棚のスペースは変わります。</p>
        <p>通行する場所では、薄い拭き取り用シートを床用マットの代わりに敷くと、靴や台車でずれたり端がめくれたりするおそれがあります。通行条件に対応する床用を選んでください。</p>
        <Call slug={slug} action={{href:oilSheets+"#planner",label:"NK-4050・K-50の枚数を箱数に換算する"}} placement="box"/>
      </>},
      {id:"roll",heading:"長い設備にはロール。10m巻と20m巻で何回交換できる？",body:<>
        <p>幅500mmの油用ロールを、機械1台につき長さ1.8mずつ使う例です。10m巻からは5枚、余りは1m。10m巻を2本買っても、1mの端材2枚をつなげない条件なら10枚です。20m巻なら11枚取れ、20cm余ります。</p>
        <Products slug={slug} group="rolls"/>
        <p>この計算は必要な位置で切れる場合の例です。手で分けやすいミシン目入りは、切り離せる位置と必要な長さが合うかを確認します。ロールの面積は敷ける範囲の目安で、吸着できる油量とは別の数字です。</p>
      </>},
      {id:"tube",heading:"機械の周りに沿わせるチューブは、同じ長さでも用途が違う",body:<>
        <p>細長い吸着材は、設備の脚を避けて配置したいときに候補になります。次の3品はすべて直径70mm、長さ1.2mです。最初に油だけか水も含むかを決め、次に単品と箱入りを選びます。</p>
        <Products slug={slug} group="tubes"/>
        <p>表示の油吸収量は比較のための値です。現場の油の種類や水分、接触の状態によって変わります。流れを完全にせき止める性能や、事故で処理できる量の保証には使えません。</p>
      </>},
      {id:"stock",heading:"整備工場の備蓄量は、普段の交換分と緊急用を分けて数える",body:<>
        <Example><strong>機械6台で、1台に2枚を週2回交換する工場</strong>
          <p>週の使用量は6台×2枚×2回で24枚。4週間分は96枚です。未使用の在庫が18枚なら補充は78枚。10枚入りを8袋買うと2枚余ります。交換頻度は仮定です。実際には汚れ具合と製品の交換条件に従います。</p>
        </Example>
        <p>車載用のバッグから日常の交換分を抜くと、緊急時に必要な物が足りなくなります。車両と整備場で保管場所を分け、開封後は使った種類と数を確認しましょう。カクイの「ミニ」には排水溝用が入り、「小型」には床面用ロールが入ります。</p>
        <SpillKits slug={slug}/>
        <Call slug={slug} action={{href:oilKit+"#specs",label:"グリーンクロスで4種類の内容品と補充品を見る"}} placement="kits"/>
        <p>使用済みの吸着材の扱いは、吸った液体によって異なります。SDS、事業所の保管方法と処理業者の受け入れ条件を確認し、未使用品と分けます。</p>
        <NextGuide slug="kerosene-tank-selection-guide">屋外用の灯油タンクの寸法と容量を確認する</NextGuide>
      </>},
    ]}
    faq={[
      {q:"白は油専用、グレーは両用ですか？",a:"色だけでは判断できません。油用、水・油両用、水面での使用可否などを、箱や袋の型番とメーカーの用途欄で確かめます。"},
      {q:"オイルキャッチャーの100枚入りと125枚入りは同じですか？",a:"NK-4050には入数違いがあります。100枚入りを4箱なら400枚、125枚入りを4箱なら500枚です。末尾の数字と見積書の販売単位まで比べます。"},
      {q:"灯油にも使えますか？",a:"対象油に灯油が含まれているかを製品ごとに確認します。灯油が流出した場合は消防に速やかに通報し、安全確保を優先してください。"},
    ]}
    sources={[
      {href:"https://kakui.co.jp/oil-adsorbent/",label:"カクイ「油吸着材について」"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TOEP405010P+++++++++++++++++++8539",label:"トラスコ中山「TOEP-4050-10P」用途・仕様"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TOC5010+++++++++++++++++++++++4050",label:"トラスコ中山「TOC-5010」用途・注意事項"},
      {href:"https://www.m-kouiki119.jp/sonae/kikembutsu/toyu-ryushutsu/",label:"松本広域消防局「灯油の流出事故防止」"},
      {href:"https://www.pref.niigata.lg.jp/sec/sanjou_kenkou/1264107661210.html",label:"新潟県「灯油の流出事故に注意！」"},
      {href:guide,label:"グリーンクロス「工場の床に油をこぼしたら？」"},
    ]}/>;
}
