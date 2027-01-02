import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "cart-caster-hole-pitch";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="自在・固定" heroAlt="取付プレートとストッパーが付いたトラスコの自在キャスター TYE-75ELS"
    lead={<><strong>台車のキャスターは、車輪径と取付穴のピッチが一致しても、同じように取り付けられるとは限りません。</strong>実際に直径75mm、穴ピッチ56×28mmの製品でも、床から取付面までの高さに92mmと93mmの違いがあります。台車の品番と交換する位置を確認してから寸法を比べましょう。</>}
    action={{"href":"https://store.shopping.yahoo.co.jp/signcity-yshop/3aa25e5a5da.html?view=grid&prom=1","label":"Yahoo!店で交換用キャスターの写真と品番を見る","shop":true}}
    sections={[
      {id:"measure",heading:"キャスターの取付穴ピッチはどこからどこまで測る？",body:<>
        <p>取付穴のピッチとは、ボルトを通す穴の中心から、隣の穴の中心までの距離です。四隅に穴があるプレートなら、長辺方向と短辺方向を別々に測ります。斜めに向かい合う穴の間隔や、金属板そのものの幅と混同しないようにします。</p>
        <figure className="rounded-2xl bg-stone-100 p-3 sm:p-5"><div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl bg-white p-3"><h3 className="!mt-0 text-center !text-base">底から見た取付座</h3>
        <svg viewBox="0 0 300 200" aria-hidden="true" className="w-full">
        <rect x="45" y="56" width="200" height="120" rx="12" fill="#deebe6" stroke="#326757" strokeWidth="2"/>
        <path d="M45 45V34H245V45M65 76H225V156H65Z" stroke="#608177" fill="none" strokeDasharray="4 3"/>
        {[65,225].flatMap(x=>[76,156].map(y=><g key={x+":"+y}><circle cx={x} cy={y} r="9" fill="white" stroke="#235748" strokeWidth="2"/><path d={"M"+(x-14)+" "+y+"h28 M"+x+" "+(y-14)+"v28"} stroke="#235748"/></g>))}
        <path d="M65 89V115M225 89V115M65 109H225M236 76H260V156H236M254 76H266M254 156H266" stroke="#ad3c17" strokeWidth="1.8" fill="none"/>
        <g textAnchor="middle" fontWeight="bold"><text x="145" y="24" fontSize="14" fill="#205644">取付座の幅 70</text><text x="145" y="101" fontSize="14" fill="#9c3213">ピッチ 56</text><text x="278" y="121" fontSize="14" fill="#9c3213">28</text><text x="145" y="154" fontSize="13" fill="#205644">穴径 6.5</text></g>
        </svg></div>
        <div className="rounded-xl bg-white p-3"><h3 className="!mt-0 text-center !text-base">横から見た取付高と車輪径</h3>
        <svg viewBox="0 0 300 200" aria-hidden="true" className="w-full">
        <path d="M12 177H288M19 33H245" stroke="#acbcb6" strokeWidth="2"/><rect x="69" y="33" width="124" height="9" fill="#437465"/>
        <circle cx="151" cy="118" r="59" fill="#354d4b"/><circle cx="151" cy="118" r="41" fill="#e6edea"/>
        <path d="M79 43L132 128Q155 148 168 121L151 43Z" fill="#87b4a6"/><circle cx="151" cy="118" r="13" fill="#164638"/>
        <path d="M41 33V177M35 33H47M35 177H47" stroke="#a03c17" strokeWidth="2"/><path d="M218 59H241V177M234 59H248M234 177H248" stroke="#164638" fill="none" strokeWidth="2"/>
        <g fontSize="14" fontWeight="bold"><text x="91" y="24" fill="#235748">荷台の取付面</text><text transform="translate(30,144)rotate(-90)" fill="#a03c17">取付高 92</text><text transform="translate(264,156)rotate(-90)" fill="#235748">車輪径 75</text></g>
        </svg></div></div><figcaption className="mt-3 text-sm leading-6">TYE-75ELの寸法を使った模式図。単位はmm。取付高には金具が含まれます。荷台の厚みは含みません。</figcaption></figure>
        <Example><p><strong>穴の中心にメジャーを合わせにくいとき</strong></p><p>同じ直径の丸穴が二つ並んでいれば、それぞれの左端から左端を測っても中心間と同じ値になります。穴の外側から反対側の外側までが62.5mm、穴径が6.5mmなら、62.5−6.5＝56mmです。</p></Example>
        <p>長穴や穴が変形したプレートには、この計算をそのまま使えません。ボルトの頭で穴が見えないときも、推測で発注せず、本体品番からメーカーの部品表や図面を確認します。</p>
        <NextGuide slug="caliper-bore-hole-pitch">丸穴の外側と内側から穴ピッチを求める方法</NextGuide>
      </>},
      {id:"small",heading:"75mmのキャスターで取付高が1mm違う例",body:<>
        <p>メッシュタイプのルートバン用TYE-75ELと、こまわり君用TYEF-75ELBは、取付座がどちらも70×42mm。穴径6.5mmとピッチ56×28mmも一致します。それでもメーカーが示す対象の台車と取付高は違います。</p>
        <Compare columns={["仕様","TYE-75EL","TYEF-75ELB"]} rows={[
          ["対象","ルートバンのメッシュタイプ","こまわり君"],
          ["車輪径","75mm","75mm"],
          ["取付高","92mm","93mm"],
          ["車輪幅","21mm","20mm"]
        ]}/>
        <p>「ボルトは通りそうだから」と1輪だけ高さの異なるものを混ぜると、荷台のがたつきや荷重の偏りにつながるおそれがあります。1mmの差を許容できるかは用途や本体の設計で変わります。交換部品として指定されているかを優先します。</p>
        <StockCards slug={slug} folder="site-guides" items={[
          ["160441","メッシュ用・自在","TYE-75EL","径75mm、取付高92mm。進む方向に金具が旋回。"],
          ["160442","ストッパー付き","TYE-75ELS","メッシュ用の自在式。径75mm、取付高92mm。"],
          ["160443","メッシュ用・固定","TYER-75EL","径75mm、高さ92mm。車輪の向きが一定。"],
          ["159726","こまわり君用・自在","TYEF-75ELB","径75mm、取付高93mm。省音タイプ。"]
        ]}/>
        <p>この先も含め、写真の品番はキャスター1個のものです。台車本体や4個一式の品番とは異なります。</p>
      </>},
      {id:"types",heading:"自在・固定・ストッパー付きの見分け方",body:<>
        <p>台車を使っているとき、曲がるたびに車輪を支える金具全体が首を振るのが自在式です。車輪が前後に回っても金具の向きは変わらないのが固定式です。固定式でも台車は動きます。</p>
        <Compare columns={["見たい部分","見分ける手掛かり","交換前の注意点"]} rows={[
          ["自在式","取付座と金具の間に旋回部分がある","向きを変えたときの車輪の張り出し"],
          ["固定式","車軸の向きが一定","荷台のどちら側に付いていたか"],
          ["ストッパー","ペダルやレバーがある","車輪の回転と金具の旋回のどちらを止めるか"]
        ]}/>
        <p>例えば、通路でまっすぐ進んでいた台車の固定輪を自在輪に替えると、同じように押しても動き方が変わります。持ち手側に必ず自在輪があるとも限りません。前後左右の配置を記録して、元の仕様に対応する部品を探します。</p>
        <NextGuide slug="flat-dolly-caster-selection">4輪自在と固定輪付きの動き方と機種を比べる</NextGuide>
      </>},
      {id:"large",heading:"100mmの車輪は、取付穴が長方形か正方形かで絞れる",body:<>
        <p>100mmのゴム車で、穴の並びが82×40mmなら下のMKP樹脂台車用、70×70mmならプレス製台車用が比較の出発点です。長方形と正方形の違いは、車輪だけの写真では判断しにくい部分です。</p>
        <StockCards slug={slug} folder="site-guides" items={[
          ["160638","MKP用・自在","EJS-100","EJS型。穴ピッチ82×40mm、取付高122mm。"],
          ["213519","MKP用・固定","EKS-100","EKS型。穴ピッチ82×40mm、取付高122mm。"],
          ["160639","プレス製用・自在","100JC","穴ピッチ70×70mm、取付高120mm。穴径9mm。"],
          ["212570","プレス製用・固定","100KC","穴ピッチ70×70mm、取付高120mm。取付座90×90mm。"]
        ]}/>
        <p>ここで見落としやすいのが、同じシリーズの自在式と固定式でも、適合機種の欄が違うことです。EJS-100の仕様にはMKP165が含まれますが、EKS-100の適合欄には同じ記載がありません。自在式が合うからと、固定式をセットで選ばないようにします。</p>
        <Call slug={slug} placement="line" action={{"href":"https://store.shopping.yahoo.co.jp/signcity-yshop/3aa25e5a5da.html?view=grid&prom=1","label":"Yahoo!店で台車用の交換部品を探す","shop":true}}/>
      </>},
      {id:"part",heading:"カルティオとWeegoは本体の型番を先に確認",body:<>
        <p>台車のラベルが読めるなら、機種名に続く英数字まで確認してから部品を照合するのが近道です。カルティオ用には自在・固定の両方があり、Weegoの交換品には車輪のホイール色まで型番に含まれるものがあります。</p>
        <StockCards slug={slug} folder="site-guides" items={[
          ["159773","カルティオ用・自在","TYSFHG-100SEL","省音タイプ。径100mm、取付高122mm。"],
          ["159774","カルティオ用・固定","TYSR-100SEL","径100mm。ピッチ82×40mm、取付高122mm。"],
          ["159727","Weego用・緑","TYEF-75ELB-WC-LGN","径75mmの自在式。ホイールがライトグリーン。"],
          ["159728","Weego用・白","TYEF-75ELB-WC-OW","径75mmの自在式。ホイールがオフホワイト。"]
        ]}/>
        <p>台車本体のブレーキと、車輪側のストッパーは部品が違います。止まりにくいという症状だけでは、どちらに原因があるか判断できません。</p>
        <NextGuide slug="carutio-cart-guide">カルティオの本体と後付けストッパーの適合を見る</NextGuide>
        <Call slug={slug} placement="mall" action={{"href":"https://search.rakuten.co.jp/search/mall/%E3%82%AD%E3%83%A3%E3%82%B9%E3%82%BF%E3%83%BC/?sid=431961","label":"楽天市場の看板のサインシティ店でキャスターを探す","shop":true}}/>
      </>},
      {id:"check",heading:"車輪だけを交換できる場合と、修理を相談したい場合",body:<>
        <p>タイヤだけが傷んでも、車軸の構造や交換用車輪の供給によっては、金具を含むキャスター一式での交換になります。取付座が曲がっている、ボルトが緩む、荷台の取付部に割れがある場合は使用を止め、台車本体を含めて点検を依頼してください。</p>
        <p>寸法を確認する前に荷物を降ろし、台車が動いたり倒れたりしない状態を確保します。重い台車を一人で傾けたまま、下に手を入れて測るのは危険です。作業方法や締め付けの条件は機種の取扱説明書を確認してください。</p>
        <NextGuide slug="commercial-cart-selection-guide">台車ごと入れ替える場合の荷台・持ち手の選び方</NextGuide>
      </>},
    ]}
    faq={[
      {q:"キャスター径を大きくすれば段差を越えやすくなりますか？",a:"車輪径を変えると取付高や旋回範囲が変わり、荷台やブレーキに干渉する場合があります。サイズ変更の可否は台車メーカーに確認します。"},
      {q:"台車の取付高と床面高は同じですか？",a:"キャスターの取付高は床から金具の取付面までです。台車の荷台上面までの高さには荷台の厚みなども含まれます。"},
      {q:"古い車輪がすり減って直径が分からない場合は？",a:"残った径から決め打ちせず、台車の型式と部品表を照合します。取付座と穴のピッチは別に確認できます。"},
      {q:"ねじが一本だけのキャスターも測り方は同じですか？",a:"ねじ込み式には四隅の取付穴がありません。ねじ径、ねじ山のピッチ、長さなどをメーカーの仕様と照合します。"},
    ]}
    sources={[
      {href:"https://www.chubu-sangyo.co.jp/cart/caster_koukan.html",label:"中部産業｜取付穴・取付座・取付高さの測定箇所"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TYE75EL+++++++++++++++++++++++8000",label:"トラスコ中山｜TYE-75ELの取付寸法"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TYEF75ELB+++++++++++++++++++++8000",label:"トラスコ中山｜TYEF-75ELBの取付寸法"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=EJS100++++++++++++++++++++++++8000",label:"トラスコ中山｜EJS-100の適合機種"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=EKS100++++++++++++++++++++++++8000",label:"トラスコ中山｜EKS-100の適合機種"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=100JC+++++++++++++++++++++++++8000",label:"トラスコ中山｜100JCの取付ピッチ"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TYSFHG100SEL++++++++++++++++++8000",label:"トラスコ中山｜カルティオ用の省音自在キャスター"},
    ]}/>;
}
