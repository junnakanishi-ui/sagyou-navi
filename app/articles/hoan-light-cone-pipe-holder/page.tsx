import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { LampCount } from "@/components/article/lamp-count";
import { StockCards } from "@/components/article/stock-cards";

const slug = "hoan-light-cone-pipe-holder";
export const metadata = planningMetadata(slug);
const base = "/products/hoan-light";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="ホルダー選びと必要数" heroAlt="ソーラープリズムアイ GC-200RG"
    lead={<> <strong>穴あきコーンなら差し込み式、単管なら管を挟むバイス、工事看板なら枠に合う取付金具</strong>が候補です。手持ちの灯具を使うなら、金具が土台と灯具の両方に合うかを確認します。下の計算欄で、取付先ごとの不足分もわかります。</>}
    action={{href:base+"#decision",label:"取付先に合う保安灯と金具を見る",contain:true}}
    sections={[
      {id:"mount",heading:"コーンに穴がある？ 単管と看板枠はどこを挟む？",body:<>
        <p>「赤く点滅するライトを追加したい」ときに、最初に見たいのはライトの下側です。先端が閉じたカラーコーンに差し込み式は使えません。単管に付けるなら、クランプや継ぎ目を避けて金具の両側が当たる場所があるかを見ます。</p>
        <Options slug={slug} items={[
          {code:"1107-2001-03",image:"/images/site-parts/1107-2001-03.jpg",name:"コーン差し込み式",detail:"1107-2001-03。コーンの穴の内径と、奥まで入る深さを確認。",path:base+"#code-1107-2001-03",label:"差込部を見る"},
          {code:"1107-0810-01",image:"/images/site-parts/1107-0810-01.jpg",name:"単管用の候補",detail:"1107-0810-01。管を挟んで使うマルチバイス。灯具は別に確認。",path:base+"#code-1107-0810-01",label:"バイスを見る"},
          {code:"1107-0810-04",image:"/images/site-parts/1107-0810-04.jpg",name:"看板枠用",detail:"1107-0810-04。枠の幅と厚み、取り付ける向きを照合。",path:base+"#code-1107-0810-04",label:"枠用金具を見る"},
          {code:"1107-1000-11",image:"/images/site-parts/1107-1000-11.jpg",name:"コーンバーと併用",detail:"GC-200RG。内径80mmのリングと組み合わせる仕様例。",path:base+"#code-1107-1000-11",label:"併用条件を見る"},
        ]}/>
        <h3>コーンバーのリングを重ねる場合</h3>
        <p>穴に灯具が収まっても、コーンバーの輪を通せないことがあります。角で2本のバーが集まる場所では、輪が重なる厚みや灯具との干渉まで確認します。GC-200RGの「内径80mm」はバーの輪の寸法です。コーンの先端に開いている穴のことではありません。</p>
        <p>現場に同じ色のコーンが並んでいても、すべてが同じ品番とは限りません。貸出品と自社品が混じる場合は、どのコーンにどの灯具が合うか、種類ごとに現物と取扱説明書を照合します。</p>
        <NextGuide slug="tankan-barricade-rental-count">単管バリケードのスタンドと管を数える</NextGuide>
      </>},
      {id:"count",heading:"取付先ごとに保安灯の不足数を計算",body:<>
        <p>規制図や施工図で灯具の記号をたどり、コーン、単管、看板枠に分けて数えます。単管用が余っても、そのまま看板枠に使えるとは限りません。取付先ごとに必要数から使用できる組数を引き、足りない分だけを合計します。</p>
        <LampCount/>
        <Example><p><strong>例では14灯のうち、手持ちで使えるのが4組。</strong>コーンに5組、単管に3組、看板枠に2組を追加します。単管用の手持ちを6組に変えても、コーンと看板枠の不足分は合計7組のままです。</p></Example>
        <p>ここでいう1組は、1か所に取り付けられる一式です。灯具だけが余っている場合は、追加分のうち何組を金具だけで補えるか確認します。予備や交換用の電池は別に数えます。型式や点滅の指定が違う場所は、分けて計算してください。</p>
        <Call slug={slug} placement="count" action={{href:base+"#planner",label:"グリーンクロスで貸出条件と見積もりを確認"}}/>
      </>},
      {id:"light",heading:"ソーラー式が向く場所と、同期点滅の見分け方",body:<>
        <p>日中に資材置場の屋根の下で保管し、夕方に外へ持ち出す運用では、ソーラー式が充電できる時間が短くなります。設置先の日当たりに加え、使わない時間にどこに置くかも大切です。</p>
        <Compare columns={["確認点","見落としやすいこと","手配前に見る項目"]} rows={[
          ["電源","夜間だけ使っても昼間に充電できない","日照条件や充電時間、乾電池式なら交換の頻度"],
          ["発光色","同じシリーズでも赤単色と赤・緑がある","図面の指定と末尾の型式。GC-200RとGC-200RGを区別"],
          ["同期","複数の灯具が別々のタイミングで点滅する","同期の要否、方式、既設品との組み合わせ"],
        ]}/>
        <p>例えばGC-200RGの仕様には、無日照点滅時間が約120時間、同期通信の距離が最大40mとあります。前者は連続して現場で使える日数の保証ではありません。後者も<strong>灯具を40mおきに置いてよいという意味ではありません。</strong>設置の位置と間隔は現場の図面や発注者との協議条件で確認します。</p>
        <Call slug={slug} placement="power" action={{href:"/articles/hoan-light-night-rental",label:"夜間工事向けの電源と同期方式を比較する"}}/>
        <NextGuide slug="roadwork-traffic-control-equipment">夜間規制の看板や区画用品も確認する</NextGuide>
      </>},
      {id:"parts",heading:"交換用の「頭のみ」「バイスのみ」と一式の違い",body:<>
        <p>倉庫に残っているのが発光部か、挟み金具かをまず見分けます。グリーンクロスのソーラー点滅灯では、末尾01はバイス式一式、02は頭部、03はコーン差し込み式、04は専用バイスです。頭部とバイスのどちらも必要なら、一式の品番から探すと二重発注を防げます。</p>
        <Call slug={slug} placement="set" action={{href:base+"#code-1107-2001-01",label:"バイス式一式の構成と品番を見る"}}/>
        <h3>交換部品や差し込み式を購入する場合</h3>
        <StockCards slug={slug} folder="site-parts" items={[
          ["1107200102","発光部のみ","1107-2001-02","適合する取付部を再使用できるときに。"],
          ["1107200103","コーン差込式","1107-2001-03","先端に適合する穴があるコーン用。"],
          ["1107200104","専用バイスのみ","1107-2001-04","灯具を含まない交換部材。"],
          ["1107081004","看板枠用バイス","1107-0810-04","看板の枠に付ける金具。専用バイスと区別。"],
        ]}/>
        <p>短期の夜間規制なら、灯具と金具がセットか、現場への配送と回収を含むかを同じ条件で比べます。グリーンクロスでは全国の営業拠点に、工事看板や規制用資材を含めた手配も相談できます。</p>
        <Call slug={slug} placement="rental" action={{href:base+"#compare",label:"保安灯のレンタル対象品を比較する"}}/>
      </>},
    ]}
    faq={[
      {q:"穴のないコーンにも差し込み式を使えますか？",a:"差し込む場所がないため、そのままでは使えません。コーンと灯具の双方に対応する取付部材か、適合するコーンとのセットを選びます。"},
      {q:"保安灯はコーンの台数分そろえれば足りますか？",a:"コーンと灯具が一対一とは限りません。看板枠や単管に付く分も含め、図面にある灯具の記号を数えます。"},
      {q:"保安灯を増やせば仮設ガードレールは省けますか？",a:"保安灯は暗い場所で区画などを知らせるものです。車両の逸脱を防ぐ設備の代用にはできません。必要な設備は設計と現場の条件に従います。"},
    ]}
    sources={[
      {href:"/products/hoan-light",label:"グリーンクロス｜保安灯・点滅灯・取付金具の製品仕様"},
      {href:"/articles/hoan-light-night-rental",label:"グリーンクロス｜夜間工事の保安灯レンタル"},
      {href:"/products/temporary-guardrail#compare",label:"グリーンクロス｜仮設ガードレールの形式と用途"},
    ]}/>;
}
