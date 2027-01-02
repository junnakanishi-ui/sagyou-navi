import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "chevron-panel-base-rental";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="KYシェブロンミニ" heroAlt="黒いベースを取り付けた縦長のシェブロン表示板"
    lead={<><strong>シェブロン表示板を借りるときは、写真に写っている黒いベースが貸出料金に含まれるか、明細で確認します。</strong>グリーンクロスでは高さ1,100mmの本体とベースに別々の品番があります。購入品には両方を含むセットもあり、同じ見た目でも注文の単位が違います。</>}
    action={{"href":"https://gc-anzen.com/products/color-cone#s13","label":"本体とベースのレンタル条件を見る","contain":true}}
    sections={[
      {id:"base",heading:"本体だけ？ ベース付き？ 見積書で見る3つの品番",body:<>
        <p>工事の曲がり角や通行経路の変化を知らせる、山形の矢印が並んだ縦長の板がシェブロン表示板です。赤い板の下部に黒い重しを取り付けます。部材を分けて運べるため、倉庫では板と重しの数がそろっていないこともあります。</p>
        <Compare columns={["品番","何を指すか","確認するところ"]} rows={[
          ["1104-1106-51","本体。高さ1,100mm","写真はベースの装着例。貸出時の付属品を確認"],
          ["1104-1106-52","標準型用のベース","手元の本体に合うか、何枚を別に手配するか"],
          ["1104-1106-55","KYシェブロンミニの本体","高さ702mm。ミニ用の重しと貸出の可否を確認"]
        ]}/>
        <p>見積書に「一式」と書かれていたら、まず内訳の本体数と重しの数を見ます。ベースが別品番でも料金に含まれることがあり、初めから別料金と考えて二重に加えると金額が合いません。</p>
        <Example><p><strong>本体12枚を手配する例</strong></p><p>現場の計画で本体1枚にベース1枚を使うと決まっている場合、必要なのは各12枚です。手配済みの8セットにそれぞれ1枚ずつ含まれ、残り4枚は本体だけなら、ベースの不足は4枚です。実際に必要な重しの枚数は製品と設置条件に合わせて決めます。</p></Example>
        <Call slug={slug} placement="rental" action={{"href":"https://gc-anzen.com/rental#rental-scenes","label":"規制用品のレンタルと搬入・回収の流れを見る"}}/>
      </>},
      {id:"size",heading:"標準型とKYシェブロンミニは足元がどれくらい違う？",body:<>
        <p>現場で幅を測るときは、矢印の面より外へ出るベースまで含めます。八木熊の製品寸法で比べると、ミニは本体が398mm低くなります。一方で、ベースの奥行きは標準型と10mmしか変わりません。</p>
        <figure className="rounded-2xl bg-stone-100 p-3 sm:p-6">
        <svg viewBox="0 0 344 220" className="mx-auto w-full max-w-xl" role="img" aria-label="標準型とミニの高さを正面から、ベースの幅と奥行きを上から比較">
        <rect width="344" height="220" rx="12" fill="white"/>
        <g fill="#164638" fontSize="13" fontWeight="bold" textAnchor="middle"><text x="78" y="21">正面から見た高さ</text><text x="252" y="21">上から見た重し</text></g>
        {[46,116].map((x,i)=><g key={x} transform={"translate("+x+",175)"}>
        <path d={i?"M-18 0L-15 -80H15L18 0Z":"M-21 0L-17 -125H17L21 0Z"} fill="#cd422c"/>
        <rect x="-12" y={i?-69:-111} width="24" height={i?56:94} fill="#ffe84a"/>
        {[0,1].map(j=><path key={j} d="M-8 -10L6 0L-8 10" fill="none" stroke="#202e30" strokeWidth="5" transform={"translate(0,"+(i?-55+j*26:-87+j*44)+")"}/>)}
        <rect x={i?-21:-31} y="-6" width={i?42:62} height="7" rx="2" fill="#253835"/>
        <text y={i?-87:-132} textAnchor="middle" fontWeight="bold" fontSize="13">{i?"702":"1,100"}</text><text y="21" fontSize="13" textAnchor="middle">{i?"ミニ":"標準"}</text></g>)}
        <path d="M157 15V202" stroke="#d5dfda"/>
        {[0,1].map(i=><g key={i} transform={"translate(250,"+(i?138:57)+")"}><rect x={i?-22:-34} y="-25" width={i?44:68} height={i?55:56} rx="5" fill="#284942"/><rect x="-14" y="-8" width="28" height="21" fill="#fafafa"/><text y="47" textAnchor="middle" fill="#914214" fontWeight="bold" fontSize="13">{i?"ミニ 360 × 460":"標準 560 × 470"}</text></g>)}
        </svg><figcaption className="mt-2 text-sm leading-6">単位はmm。左は本体の高さ、右はベースの幅×奥行きです。矢印の向きは図の一例です。</figcaption></figure>
        <p>例えば、奥行き400mmのスペースには、図の向きで置くとどちらのベースも収まりません。幅だけを見てミニへ変更すると通路側に出ることがあります。設置面の傾きや段差、隣の資材との重なりも確認します。</p>
        <Compare columns={["型","本体の幅×奥行き","ベースの幅×奥行き"]} rows={[
          ["標準","361×200mm","560×470mm"],
          ["ミニ","300×246mm","360×460mm"]
        ]}/>
        <p>高さを抑えると、手前に停まった車や既設の柵で隠れる場合があります。見る人が近づく方向から、必要な場所で矢印が読めるかを確認します。</p>
      </>},
      {id:"set",heading:"購入する場合のセット品と交換用ベース",body:<>
        <p>不足分だけ買い足すなら、手元の本体の品番を先に確かめましょう。例えばライムイエローとオレンジのベースセットは、どちらも本体1枚とベース1枚の組み合わせです。ミニ用の重しは標準型とは寸法が違います。</p>
        <StockCards slug={slug} folder="site-guides" items={[
          ["6300007837","標準・ライムイエロー","6300007837","高さ1,100mm。黒矢印2連、本体とベース各1枚。"],
          ["6300007838","標準・オレンジ","6300007838","高さ1,100mm。反射面の色指定を確認。ベース付き。"],
          ["6300074520","ミニ・重し付き","6300074520","黄色反射のミニを本体とウェイトの組で購入。"],
          ["1104110656","ミニ用の重し","1104110656","3.6kg。ミニの本体を持っているときの追加用。"]
        ]}/>
        <Call slug={slug} placement="store" action={{"href":"https://www.gc-select.com/search?q=%E3%82%B7%E3%82%A7%E3%83%96%E3%83%AD%E3%83%B3&options%5Bprefix%5D=product","label":"GCセレクトでシェブロン関連品をまとめて見る","shop":true}}/>
      </>},
      {id:"other",heading:"ベースの単品、紅白の矢印板、カンバリを見分ける",body:<>
        <p>「シェブロン」という名前で探すと、縦長の板に加え、横長の紅白バリケードや単管を使うスタンドも出てきます。下のベース2点は、似た写真でも販売用とレンタル用に分かれています。赤い本体を含むセット品と混同しないようにしましょう。</p>
        <StockCards slug={slug} folder="site-guides" items={[
          ["1104110652","標準用ベース・販売","1104110652","幅560×奥行470mm。黒いベース単品。"],
          ["4104110652","ベース・レンタル","4104110652","貸出用の重し。本体と一緒に借りる場合は見積もりの内訳を確認。"],
          ["4104110650","紅白・レンタル","4104110650","横長の矢印板。設置時の幅1,200mm。縦型とは別の製品。"],
          ["1104110610","Gバリケード","1104110610","単管と組み合わせて区切る場合のスタンド。"]
        ]}/>
        <p>カンバリは折り畳んで保管でき、コーンバーなどと組み合わせて区画を作れます。進む方向を知らせるのか、線状に通路を区切るのかを整理すると、見積書に必要な部材が分かります。</p>
        <NextGuide slug="roadwork-traffic-control-equipment">規制図から矢印板・区画材・防護材を拾う手順</NextGuide>
      </>},
      {id:"plan",heading:"短期レンタルで抜けやすい返却と夜間の確認",body:<>
        <p>昼に設置して夜に撤去する場合でも、貸出期間は使う時間だけで決まりません。前日に搬入できるか、夜間の撤去後にどこで保管し、いつ引き取ってもらえるかを含めて金額を比べます。返却時は本体とベースを別々に数えると、重しだけ積み残すミスを減らせます。</p>
        <p>反射シートは光を受けて見える仕組みです。保安灯を併用する場合は指定の取付部品と適合を確認します。設置前に本体と重しのかみ合わせを点検し、強風時の対応や設置位置は現場の規制計画とメーカーの指示に従ってください。</p>
        <p>表示板には車両の衝突を受け止める役割はありません。作業帯の防護が必要な区間は、仮設ガードレールなど要求性能に合う設備を別に検討します。</p>
        <Call slug={slug} placement="guard" action={{"href":"https://gc-anzen.com/products/temporary-guardrail#compare","label":"仮設ガードレールの寸法と手配方法を見る"}}/>
        <Call slug={slug} placement="compare" action={{"href":"https://gc-anzen.com/products/color-cone#s13","label":"グリーンクロスで規制用品の組み合わせを確認する"}}/>
      </>},
    ]}
    faq={[
      {q:"ベースは最初から付いていますか？",a:"ベースセットと明記された製品も、ベースが別品番の製品もあります。貸出の明細では本体と重しの数量、セットの内訳を確認してください。"},
      {q:"標準とミニで重しを共用できますか？",a:"八木熊の標準型とミニはベースの外寸が異なります。サイズだけで流用せず、対象品番が一致する部品を選びます。"},
      {q:"ミニもレンタルできますか？",a:"グリーンクロスの比較表では標準型の本体に貸出表示があります。ミニの対応は掲載情報だけでは判断できないため、希望地域と期間を指定して確認してください。"},
      {q:"何メートルおきに置くのですか？",a:"表示板の高さや幅から間隔は決まりません。現場で承認された規制図の位置と向きに沿って数えます。"},
    ]}
    sources={[
      {href:"https://www.kystyle.jp/products/content/51",label:"八木熊｜シェブロン表示板の寸法と使用上の注意"},
      {href:"https://www.kystyle.jp/products/content/877",label:"八木熊｜KYシェブロンミニの本体とウエイト"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=6300007837++++++++++++++++++++2337",label:"オレンジブック｜ライムイエローのセット内容"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=6300007838++++++++++++++++++++2337",label:"オレンジブック｜オレンジのセット内容"},
      {href:"/products/color-cone#s13",label:"グリーンクロス｜シェブロン表示板・カンバリの品番とレンタル表示"},
    ]}/>;
}
