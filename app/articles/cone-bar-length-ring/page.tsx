import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "cone-bar-length-ring";
export const metadata = planningMetadata(slug);
const base = "/products/color-cone/cone-bar";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="交換リングの内径" heroAlt="赤白のバーの両端をカラーコーンに掛けた様子"
    lead={<> <strong>コーンバーは、毎回同じ間隔で並べるなら固定式、列の最後だけ長さが合わないなら伸縮式が便利です。</strong>ただし、2mのバーを買えばコーンの中心をちょうど2m離せるとは限りません。両端の輪がコーンのどの高さで止まるかによっても、置ける間隔が変わります。</>}
    action={{href:base+"#specs",label:"グリーンクロスで長さ別に18品番を見る",contain:true}}
    sections={[
      {id:"length",heading:"伸縮コーンバーは何メートルから使える？ 最短の長さで比較",body:<>
        <p>例えば、駐車場の最後の区間だけが約1.25m。長さを調整できるバーを選ぶときに、まず見たいのは縮めたときの長さです。グリーンクロスが扱う黄黒の伸縮式には、最短が1,230mmのものと1,270mmのものがあります。</p>
        <Compare columns={["種類","カタログ上の長さ","品番と見分け方"]} rows={[
         ["固定式","1.5m／2m","黄黒は1105-0502-17／1105-0501-17"],
         ["伸縮式・黄黒","1,230〜2,000mm","1105-0503-17。棒の径は34mm"],
         ["PVC製伸縮式","1,270〜2,130mm","黄黒は1105-0503-15。径35mm"],
         ["アルミ伸縮式","1,200〜2,000mm","1105-0509-00。径34mm"],
        ]}/>
        <p>1,250mmという数字が調整範囲に入るのは、上の表では最短1,230mmと1,200mmの2種類です。ここで候補を絞ったら、使う予定のコーンに実際に掛けて、両方の台座が収まるかを確認します。輪の中心間、製品の全長、区切りたい場所の幅は、それぞれ別の寸法です。</p>
        <Options slug={slug} items={[
         {code:"fixed",image:"/images/bay-guides/fixed.webp",name:"同じ間隔を繰り返す",detail:"固定式で長い直線をそろえる。2mと1.5mの違いを確認。",path:base+"#specs",label:"固定式を比較"},
         {code:"slide",image:"/images/bay-guides/pvc.webp",name:"柱の手前で調整",detail:"端の区間だけが短い場合は伸縮式の下限を見る。",path:"/products/color-cone#code-1105-0503-17",label:"最短1,230mmを見る"},
         {code:"span",image:"/images/bay-guides/pair.webp",name:"コーンも一緒に用意",detail:"輪の掛かり方と、コーン上部の灯具や表示の有無を確認。",path:"/products/color-cone",label:"コーン本体を見る"},
         {code:"rental",image:"/images/bay-guides/alum.jpg",name:"イベントの期間だけ",detail:"貸出用アルミバーの色と、コーン・重りの組み合わせを確認。",path:"/articles/color-cone-rental-ryoukin#loan-models",label:"レンタル品を見る"},
        ]}/>
      </>},
      {id:"gap",heading:"2mのコーンバーを使うときの間隔と、車に積むときの長さ",body:<>
        <p>カタログで「2m」と呼ばれる固定式の黄黒バー（1105050117）は、オレンジブックにサイズ「34×2000mm」と長さ「2.11m」の両方が記載されています。数値だけで、どこからどこまでを測ったのか決めつけないことが大切です。</p>
        <figure className="rounded-2xl bg-stone-50 p-3 sm:p-5">
          <svg viewBox="0 0 352 168" className="mx-auto w-full max-w-xl" aria-hidden="true">
            <rect x="49" y="76" width="254" height="16" rx="4" fill="#fbc52c"/>
            {Array.from({length:6},(_,i)=><path key={i} d="M0 0H20L12 16H-8Z" transform={"translate("+(62+i*40)+" 76)"} fill="#263938"/>)}
            {[34,318].map(x=><g key={x}><circle cx={x} cy="84" r="18" fill="none" stroke="#293f3a" strokeWidth="6"/><circle cx={x} cy="84" r="9" fill="#ce4930"/></g>)}
            <g fill="none" stroke="#12604b" strokeWidth="1.6"><path d="M13 56V32H339V56M13 26V38M339 26V38"/><path d="M34 111V133H318V111M34 127V139M318 127V139"/></g>
            <g textAnchor="middle" fill="#144635" fontSize="13" fontWeight="bold"><text x="176" y="21">収納するときは輪の外端から外端まで</text><text x="176" y="154">設置するときはコーンの中心から中心まで</text></g>
          </svg>
          <figcaption className="text-sm leading-6">上から見た模式図。赤い丸はコーンの先端です。輪の中で先端の位置が動くと、中心間の距離も変わります。</figcaption>
        </figure>
        <Example><p><strong>荷室の奥行きが2,050mmなら</strong></p><p>実際の端から端までが2,110mmなら、まっすぐ載せるには60mm足りません。後部扉を閉めた状態の内寸、開口部の幅、荷物を固定できる位置まで確かめます。収納が難しければ、1.5mの固定式や、縮めて運べるタイプも候補です。</p></Example>
        <NextGuide slug="parking-lot-cone-placement">幅2.5mの駐車枠にコーンを置くときの考え方</NextGuide>
      </>},
      {id:"slide",heading:"伸縮式を買い足すなら、同じ色でも品番の末尾に注意",body:<>
        <p>倉庫に黄黒の伸縮式があっても、色だけでは同じ仕様を発注できません。下の4本は、いずれも直径35mm、1.27〜2.13mのPVC製です。既設のバーが直径34mmなら、交換部品まで同じとは限りません。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["1105050315","PVC伸縮・黄黒","1105050315","最短1,270mm。末尾17の黄黒と区別。"],
          ["1105050312","PVC伸縮・赤白","1105050312","赤白の区画に。1本800g。"],
          ["1105050311","PVC伸縮・緑白","1105050311","既設が緑白の列に。最長2,130mm。"],
          ["1105050314","PVC伸縮・青白","1105050314","同じ長さの青白。棒の径は35mm。"],
        ]}/>
        <p>色を決めるときは、規制図や主催者の指定を確認し、既に使っている表示とそろえます。出入口や立入範囲を伝える場合は、初めて来る人にも分かるよう文字や矢印を添えます。</p>
      </>},
      {id:"ring",heading:"コーンバーのリングだけ交換したい。内径34mmと80mmはどこの寸法？",body:<>
        <p>「リングの内径を測ったら約8cmなのに、交換品には34mmと書いてある」。この二つの寸法は、同じ部品の別の穴を示していることがあります。</p>
        <figure className="rounded-xl border border-emerald-900/15 p-4">
         <svg viewBox="0 0 330 137" className="mx-auto w-full max-w-lg" aria-hidden="true">
           <g fill="#dae4e0" stroke="#34574a" strokeWidth="1.5">
            <rect x="104" y="46" width="68" height="34" rx="7"/>
            <circle cx="74" cy="63" r="48"/><circle cx="74" cy="63" r="38" fill="white"/>
            <circle cx="260" cy="63" r="25"/><circle cx="260" cy="63" r="16" fill="white"/>
           </g>
           <path d="M36 63H112M36 58V68M112 58V68M244 63H276M244 58V68M276 58V68" stroke="#aa3415" strokeWidth="2"/>
           <g fill="#153f34" textAnchor="middle" fontWeight="bold" fontSize="13"><text x="74" y="53">80mm</text><text x="260" y="25">約34mm</text><text x="88" y="131">コーンに掛ける輪</text><text x="260" y="131">棒を差す口</text></g>
         </svg>
         <figcaption className="mt-3 text-sm">交換用の白いリング（1105050505）を例にした模式図。左は上から見た輪、右は差し込み側から見た穴です。</figcaption>
        </figure>
        <p>まず、割れた部分がコーンに掛ける輪だけか、棒の端まで裂けているかを確認します。棒の外径、差込口の形、固定方法と元の品番が合う場合に、交換用リングを検討します。伸縮部が戻る、棒が曲がっている、固定できないときは使用を中止し、本体の交換も検討してください。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["1105050505","交換用リング・白","1105050505","φ34用。輪の内径80mm、外径100mm。"],
          ["1105050507","交換用リング・黒","1105050507","差込口は約34mm。輪の内径は80mm。"],
          ["1105050512","硬質リング・赤","1105050512","φ34専用。輪の内径90mm。取付ビス2本付き。"],
          ["1105050517","硬質リング・黒","1105050517","取付部の形状と対応品番を確認して選択。"],
        ]}/>
        <p>固定式の黄黒2m（1105050117）は吊り輪の内径が約83mm。交換用の白いリングは80mmです。棒の太さが同じでも、輪が止まる高さが変わることがあります。看板、保安灯、もう1本のバーに干渉しないかも確認してください。</p>
        <NextGuide slug="hoan-light-cone-pipe-holder">コーンの上に保安灯を取り付けるときの部品選び</NextGuide>
      </>},
      {id:"order",heading:"2mの固定バーと2段用部材の違い。短期間ならレンタルも比較",body:<>
        <p>1区間に上下2本のバーを掛けるなら、横に渡すバーと縦に付ける部材が必要です。「コーン延長」はコーンの上に取り付ける部材で、左右のコーンの間隔を広げる部品ではありません。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["1105050117","固定式・黄黒2m","1105050117","約300g。吊り輪の内径は約83mm。"],
          ["1105050699","アルミ・黄黒2m","1105050699","約700g。硬質リングの内径82mm。"],
          ["1105051001","プラスワン・緑白","1105051001","2段取付用。高さ450mm、工事灯の差込穴付き。"],
          ["1105051002","プラスワン・赤白","1105051002","2段取付用。高さ450mm。バーは別に数えます。"],
        ]}/>
        <Call slug={slug} placement="selection" action={{href:"https://www.gc-select.com/search?q=%E3%82%B3%E3%83%BC%E3%83%B3%E3%83%90%E3%83%BC&options%5Bprefix%5D=product",shop:true,label:"グリーンクロスセレクトでバーと交換部品を探す"}}/>
        <p>一直線にコーンを4本置くと、隣同士の間は3区間です。すべてを1段でつなぐならバーは3本、上下2段なら6本。中央を出入口として空けるなら、左右各1区間を2段にして計4本です。コーンや取付部材は構成に合うものを選びます。</p>
        <p>週末だけ使う場合は、バーに加えてコーン本体、重り、搬入と回収を含めて比較します。グリーンクロスでは、全国の拠点を通じて現場単位での手配を相談できます。貸出品と販売品では品番が異なるので、色と長さも確認してください。</p>
        <Call slug={slug} placement="rent" action={{href:"/articles/color-cone-rental-ryoukin#loan-models",label:"貸出用のバー・コーン・重りを写真で見る"}}/>
        <Call slug={slug} placement="bulk" action={{href:base+"#order",label:"グリーンクロスで必要な品番をまとめて見積もる"}}/>
      </>},
    ]}
    faq={[
      {q:"コーンバー1本で何メートル区切れますか？",a:"製品の呼び長さと実際のコーンの中心間隔には差が出ます。手持ちのコーンに輪を掛けた状態で測り、端の台座まで含めて置けるか見ます。"},
      {q:"直径35mmの伸縮式に34mm用のリングは使えますか？",a:"棒や取付部の形が違います。元の品番に対応するか確認し、径の近さだけで取り付けないでください。"},
      {q:"バーを2段にすれば車両の進入を止められますか？",a:"コーンバーは区画を示す用品です。車両や群衆を物理的に止める性能が必要な場所では、管理者と条件を確認して専用の防護設備を選びます。"},
    ]}
    sources={[
      {href:"/products/color-cone/cone-bar",label:"グリーンクロス｜コーンバー18品番と貸出品番"},
      {href:"/articles/color-cone-rental-ryoukin",label:"グリーンクロス｜貸出用アルミバーと付属品"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=1105050117++++++++++++++++++++2337",label:"オレンジブック｜黄黒2mのサイズと長さ・吊輪"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=1105050315++++++++++++++++++++2337",label:"オレンジブック｜PVC伸縮式の直径と長さ"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=1105050505++++++++++++++++++++2337",label:"オレンジブック｜白い交換リングの差込口と内径"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=1105050512++++++++++++++++++++2337",label:"オレンジブック｜赤い硬質バーリングの内径と付属品"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=1105051001++++++++++++++++++++2337",label:"オレンジブック｜コーン延長プラスワン"},
    ]}/>;
}
