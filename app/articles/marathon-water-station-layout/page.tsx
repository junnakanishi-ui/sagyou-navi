import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "marathon-water-station-layout";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="案内看板" heroAlt="給水テーブルの脇に休憩用の日陰を設けた会場イメージ"
    lead={<><strong>マラソンの給水所で長机を借りるなら、ランナーに渡す机と、後ろで飲み物を準備する机を分けて数えます。</strong>例えば水とスポーツドリンクに各2台、補充用に1台なら、1か所で計5台です。次に、配布が終わった先にカップを回収する場所が取れるかを見ます。</>}
    action={{"href":"https://gc-anzen.com/events/marathon#equipment","label":"グリーンクロスで給水・休憩エリアの設営例を見る"}}
    sections={[
      {id:"plan",heading:"給水所の配置図。走り続ける人と補充スタッフの動きは重なる？",body:<>
        <p>参加者として走っていると、目の前の机が水なのか、次の机にも同じ飲み物があるのかが気になります。一方、運営側は、机の上のカップが減ったときにスタッフがどこから補充に入れるかを考えておく必要があります。</p>
        <figure className="rounded-xl bg-stone-100 p-3 sm:p-6">
        <svg viewBox="0 0 340 264" role="img" aria-label="左から右に進むコース。予告、スポーツドリンク、水、カップ回収を順に配置し、スタッフはテーブルの後ろから補充する例" className="mx-auto w-full max-w-2xl">
        <rect width="340" height="264" rx="12" fill="white"/>
        <rect x="9" y="9" width="322" height="85" rx="8" fill="#e6f4ed"/>
        <rect x="130" y="19" width="80" height="25" rx="4" fill="#164638"/>
        <text x="170" y="36" textAnchor="middle" fill="white" fontWeight="bold" fontSize="13">準備台</text>
        <path d="M119 32H86V76M220 32H254V76" fill="none" stroke="#237558" strokeWidth="3"/>
        <path d="M79 69L86 81L93 69ZM247 69L254 81L261 69Z" fill="#237558"/>
        <text x="170" y="67" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#164638">後ろから補充</text>
        {[55,103,191,239].map((x,j)=><g key={x}><rect x={x} y="100" width="46" height="29" rx="3" fill={j<2?"#ffdf94":"#9bdaee"}/>{[12,23,34].map(q=><circle key={q} cx={x+q} cy="115" r="4" fill="white"/>)}</g>)}
        <g fontSize="12" fontWeight="bold" textAnchor="middle"><text x="102" y="145" fill="#854511">スポーツドリンク</text><text x="238" y="145" fill="#10536a">水</text></g>
        <rect x="8" y="151" width="45" height="26" rx="3" fill="#f7d7c1"/><rect x="285" y="151" width="47" height="26" rx="3" fill="#d6e1dd"/>
        <g fontSize="13" fontWeight="bold" fill="#243b37" textAnchor="middle"><text x="30" y="169">予告</text><text x="308" y="169">回収</text><text x="169" y="169">受け取って先へ →</text></g>
        <rect x="9" y="192" width="322" height="61" rx="6" fill="#e8eef1"/>
        <path d="M32 233H308M298 224L308 233L298 242" fill="none" stroke="#264957" strokeWidth="3"/>
        <text x="170" y="216" fontWeight="bold" fontSize="14" fill="#264957" textAnchor="middle">そのまま通過する人の進路</text>
        </svg><figcaption className="mt-3 text-sm leading-6">コースを上から見た例。飲み物の順番や距離は大会ごとに異なります。道幅や設置間隔を指定する図ではありません。</figcaption></figure>
        <p>図の上側で補充の作業を終えられれば、スタッフがカップを持って走路を横切る場面を減らせます。もし背後がすぐ壁なら、横から補充できる端を決め、そこに空き箱や使い終えた容器が集まらないかを確認します。</p>
        <p>予告看板には、手前にある飲み物から順に「スポーツドリンク → 水」と書くと、受け取る場所を選びやすくなります。どの給水所も同じ順序とは限りません。大会の参加案内と当日のテーブル表示が一致するかを確かめます。</p>
        <Call slug={slug} placement="signs" action={{"href":"https://gc-anzen.com/events/marathon#signs","label":"大会用の案内看板と表示の製作例を見る"}}/>
      </>},
      {id:"count",heading:"長机を何台借りる？ 1.8mの机を使う計算例",body:<>
        <p>まず、机を何台ずつつなげて一つの配布場所をつくるかを決めます。湘南藤沢市民マラソンの給水所マニュアルには、机をつないで配布場所を作り、準備や備品置き場に別の机を使う例があります。ここでは計算しやすいよう、幅1.8mの長机を想定します。</p>
        <Compare columns={["用途","1か所の内訳","同じ構成で3か所"]} rows={[
          ["スポーツドリンク","2台を横長に並べる","6台"],
          ["水","同じく2台","6台"],
          ["補充用","配布列の後ろに1台","3台"],
          ["合計","5台","15台"]
        ]}/>
        <Example><p><strong>通りに面する長さは9m？</strong></p><p>配布の列に置く机は4台なので、机だけなら1.8m×4＝7.2mです。飲み物の種類が変わるところに仮に2mの間を取ると、配布列は9.2m。後ろの準備台はこの長さに足さず、奥行きに含めます。</p></Example>
        <p>机の長さを合計しただけでは、予告看板を置く場所も、飲んだ後にカップを捨てる場所も含まれません。図面上では、配布列の前後に必要な場所を描き足してから会場に収まるかを見ます。</p>
        <p>参加者総数が同じでも、一度に到着する人数はスタート方法やコースで変わります。例えば1分間に120人が通過し、半分が1個ずつ受け取ると仮定すると、その1分で60個が必要です。全体の平均で決めず、混雑する時間に補充が追いつくかを事前に試します。</p>
      </>},
      {id:"collect",heading:"紙コップの回収場所は、最後の机から先まで確認する",body:<>
        <p>最後の机で受け取った人は、その場ですぐに飲み終わるとは限りません。机の横だけにごみ箱を並べると、受け取ったばかりの人が立ち止まったり、捨てる場所を探して戻ったりすることがあります。</p>
        <Compare columns={["場所","用意するもの","運営側の確認"]} rows={[
          ["配布の手前","予告看板、飲み物の順番","手前の人や設備で隠れないか"],
          ["配布の先","カップの回収容器、回収表示","最後の机で受け取った人にも場所が見えるか"],
          ["スタッフ側","交換袋、清掃用品、回収済みの袋の置き場","満杯の袋を走路を通らず運べるか"]
        ]}/>
        <p>紙コップの分別方法は飲み残しの扱いも含め、会場や回収業者のルールに合わせます。容器の見張り、袋の交換、周囲に落ちたカップの回収を誰が担当するかまで決めておきます。</p>
        <NextGuide slug="event-staff-vest-insert">給水・回収・誘導の担当を見分けやすくするスタッフ表示</NextGuide>
      </>},
      {id:"finish",heading:"フィニッシュ後は、給水待ちと休憩場所を分ける",body:<>
        <p>コース途中と違い、ゴール後は飲み物を受け取ってから家族を待つ人、日陰で休む人、手荷物を取りに行く人がいます。給水テーブルのすぐ先に休憩用のテントを置くと、入口で立ち止まる人が受け取りの列と重なります。</p>
        <figure className="mx-auto max-w-3xl"><SafetyGuideLink article={slug} placement="image-exit" destination="https://gc-anzen.com/events/marathon#equipment" className="block"><Image src="/images/site-guides/marathon-finish-exit.webp" alt="ゴール後の通路と待ち合わせ場所の区分けを示した参考図" width={1100} height={700} className="h-auto w-full rounded-xl" sizes="(min-width:800px) 768px, 94vw"/></SafetyGuideLink><figcaption className="mt-2 text-sm leading-6">フィニッシュ後の配置イメージ。案内看板を分岐の手前に置き、列が延びたときにも読めるかを確認します。</figcaption></figure>
        <Options slug={slug} items={[
          {"code":"tent","image":"/images/site-guides/simple-tent.jpg","name":"簡単テント","detail":"日陰をつくる場所と脚・固定用品が占める範囲を確認。","path":"https://gc-anzen.com/products/event-goods/simple-tent","label":"テントの仕様"},
          {"code":"mist","image":"/images/site-guides/enshin-mist-fan.jpg","name":"遠心ミストファン","detail":"給水・電源・風向きに加え、案内や足元がぬれない位置を検討。","path":"https://gc-anzen.com/products/event-goods/enshin-mist-fan","label":"ミストの仕様"},
          {"code":"cone","image":"/images/site-guides/1105-2101-12.jpg","name":"ヘビーコーン","detail":"給水の列の始まりを案内する目印に。","path":"https://gc-anzen.com/products/color-cone#code-1105-2101-12","label":"重さと寸法"},
          {"code":"fence","image":"/images/site-guides/1491.jpg","name":"プラフェンス S-1","detail":"手荷物へ進む列と待ち合わせ側の区切りに。","path":"https://gc-anzen.com/products/barricade#code-1104-8101-01","label":"フェンスの仕様"}
        ]}/>
        <p>テントは屋根の広さに加え、固定用品や出入りする人のスペースが必要です。コーンやプラフェンスは行き先を示すための区画用品です。人が押し寄せる場所の防護や車両の進入防止は別に検討し、運営・警備担当者と救護の経路も確認してください。</p>
        <Call slug={slug} placement="shade" action={{"href":"https://gc-anzen.com/events/tent-rental#selection","label":"テントの大きさと必要な張数の考え方を見る"}}/>
      </>},
      {id:"rent",heading:"一括で借りるものと、別に用意する消耗品",body:<>
        <p>レンタルの見積もりは、長机、テント、固定用品、区画用品、看板の支柱など、現地で使った後に回収するものから確認します。飲み物、カップ、交換袋などの消耗品は購入分と協賛提供分に分けます。レンタル料に運搬や設営を含むか、机や印刷物をどこまでまとめて手配できるかも確認します。</p>
        <p>例えば15台の机を借りても、一括で大会本部に届く場合と、3か所に5台ずつ届く場合では、当日の車両と人手が違います。交通規制の開始前に仮置きできる場所、コースに出せる時刻、最後尾通過後の撤去手順を大会本部とそろえておきます。</p>
        <p>グリーンクロスでは大会用のコーン、フェンス、テントなどの手配と、会場案内の製作を相談できます。全国の拠点を通じた納品・回収や設営の対応範囲も、大会の会場ごとに確認できます。</p>
        <Call slug={slug} placement="support" action={{"href":"https://gc-anzen.com/events/marathon#support","label":"大会用品のレンタル・看板製作・納品回収の対応を見る"}}/>
        <NextGuide slug="marathon-event-safety-equipment">スタートからフィニッシュまでの運営備品を場所別に見る</NextGuide>
      </>},
    ]}
    faq={[
      {q:"給水所は1か所につき机5台で足りますか？",a:"5台は配布4台と準備1台の計算例です。提供品の種類や人の集中、補充の方法、机の大きさによって必要数は変わります。"},
      {q:"水とスポーツドリンクはどちらを先に置きますか？",a:"大会の計画と参加者に告知した順番をそろえます。予告看板と机の表示を同じ呼び名にして、初めて走る人が選べるようにします。"},
      {q:"給水所とエイドステーションの備品は同じですか？",a:"給食がある場合は、食品を置く机、品名の表示、包装の回収などが追加になります。大会の提供内容と衛生管理の計画に合わせます。"},
      {q:"ランナーが通過したらすぐ返却できますか？",a:"撤去できる時刻と回収車が入れる時刻は別に確認します。大会本部の指示に従い、回収までの仮置き場所も確保します。"},
    ]}
    sources={[
      {href:"https://shonan-fujisawacity-marathon.jp/wp-content/uploads/2025/12/995326573d8cc034978657c016b7d2fc.pdf",label:"湘南藤沢市民マラソン｜給水所ボランティアマニュアル（PDF）"},
      {href:"https://saitama-marathon.jp/sitm_2026/water-station/",label:"さいたまマラソン｜給水所の提供内容と案内例"},
      {href:"/events/marathon",label:"グリーンクロス｜マラソン大会の会場備品と案内表示"},
      {href:"/events/tent-rental",label:"グリーンクロス｜イベントテントの選定と固定用品"},
    ]}/>;
}
