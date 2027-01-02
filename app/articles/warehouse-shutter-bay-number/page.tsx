import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "warehouse-shutter-bay-number";
export const metadata = planningMetadata(slug);
const docks = "https://gc-sign.com/enterprise/logistics-signs";
const shutter = "https://gc-sign.com/services/production/shutter-sign";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="搬入口の看板例" heroAlt="倉庫の搬入口上部に番号を並べた表示イメージ"
    lead={<> <strong>荷下ろしのときにシャッターを開ける倉庫なら、バース番号は開口部の上の固定された壁が第一候補です。</strong>扉に大きく書いても、開けると番号ごと見えなくなります。庇やトラックで上部が隠れる場合は、列に入る手前にも番号の範囲を示します。</>}
    action={{href:docks+"#visibility",label:"バース番号が隠れるときの配置例を見る"}}
    sections={[
      {id:"compare",heading:"シャッターを上げても「02番」が残るのはどちら？",body:<>
        <p>バースとは、トラックが荷物を積み下ろしするために着ける場所です。例えば、受付で「東棟の02番へ」と聞いた運転手が、似た形の搬入口が並ぶ建物まで来たところを想像してください。02番だけが開いていると、扉に書いた番号はその場所だけ読めません。</p>
        <figure className="rounded-2xl bg-stone-100 p-3 sm:p-6">
         <div className="grid gap-4 md:grid-cols-2">
         {["シャッター面に番号","開口部の上に番号"].map((title,index)=>
           <div key={title} className="rounded-xl bg-white p-3">
             <div className="text-center text-base font-bold text-emerald-950">{title}</div>
             <svg viewBox="0 0 320 169" className="w-full" aria-hidden="true">
              {["閉めたとき","開けたとき"].map((state,j)=>
               <g key={state} transform={"translate("+(4+160*j)+",0)"}>
                <text x="75" y="20" fontSize="13" textAnchor="middle" fill="#475569">{state}</text>
                <rect x="0" y="32" width="152" height="126" fill="#d7dfde"/>
                <path d="M0 34H152" stroke="#657575" strokeWidth="5"/>
                <rect x="19" y="74" width="114" height="82" fill={j?"#243538":"#aabbbc"}/>
                {Array.from({length:j?2:10},(_,i)=><path key={i} d={"M19 "+(75+8*i)+"h114"} stroke="#91a4a7" strokeWidth="2"/>)}
                {j===1&&<g><path fill="#657874" d="M19 156L51 130H101L133 156Z"/><path d="M16 157H136" stroke="#e5b02f" strokeWidth="4"/></g>}
                {(index===1||j===0)&&<g transform={"translate(49,"+(index?40:96)+")"}>
                  <rect width="54" height="30" rx="2" fill="#134e45"/><text x="27" y="23" fontSize="23" fontWeight="bold" textAnchor="middle" fill="white">02</text>
                </g>}
                <path d="M0 159H152" stroke="#657575" strokeWidth="4"/>
               </g>)}
             </svg>
             <p className="pt-2 text-center text-sm font-bold">{index?"扉が上がっても02番を確認できる":"開いている間は番号が見えない"}</p>
           </div>)}
         </div>
         <figcaption className="mt-3 text-sm leading-6">同じ搬入口の開閉を比べた模式図。実際の取付位置は、点検口や巻き取り部、下地の位置を確認して決めます。</figcaption>
        </figure>
        <p>一方、夜にシャッターを閉じた後でも配達先が分かるようにしたいなら、広い扉に社名やロゴを入れる方法があります。閉じたときに知らせたい社名と、開けているときこそ必要な番号で、役割を分けます。</p>
        <Call slug={slug} placement="open" action={{href:shutter+"#choices",label:"倉庫の社名と番号を併記したシャッター看板の例を見る"}}/>
      </>},
      {id:"route",heading:"門から搬入口まで、運転席から見える順に案内する",body:<>
        <p>1番から12番まで並ぶ倉庫で、初めての納品先が「東棟08番」なら、入口では棟の方向、曲がり角ではどの列に入るか、最後に着ける場所の番号が必要です。最初の分岐を通り過ぎてから大きな「08」が見えても、長い車両は簡単に引き返せません。</p>
        <Options slug={slug} items={[
         {code:"building",image:"/images/bay-guides/factory.jpg",name:"敷地の外から",detail:"目的の会社か、どの建物かを社名と棟名で識別。",path:"https://gc-sign.com/industries/factory#signs",label:"工場の表示を見る"},
         {code:"gate",image:"/images/bay-guides/gate.webp",name:"最初の分岐で",detail:"左右の行き先を棟名・番号の範囲・矢印で表示。",path:docks+"#approach",label:"分岐の例を見る"},
         {code:"yard",image:"/images/bay-guides/yard.jpg",name:"構内の曲がり角で",detail:"納品受付と荷下ろし場所が別なら行き先を分ける。",path:"https://gc-sign.com/guide/directional-sign#premises",label:"誘導看板を見る"},
         {code:"shutter",image:"/images/bay-guides/shutter.webp",name:"搬入口の正面で",detail:"開いている間も残る位置に、受付で伝えた番号を表示。",path:shutter+"#product-options",label:"扉と壁を比較"},
        ]}/>
        <p className="text-sm text-stone-600">画像は配置を考えるための参考イメージです。矢印の向きや車両の進行方向は、各施設の通行ルールに合わせます。</p>
        <Example><p><strong>東棟の01〜06と07〜12が別の列なら</strong></p><p>分岐で左右の位置関係を確認し、「← 東棟 01〜06」「東棟 07〜12 →」と表示します。08番の直前では「東棟 08」を大きく示せば、運転手は受付で聞いた行き先と照合できます。</p></Example>
        <NextGuide slug="warehouse-delivery-reception-sign">納品受付の文例と、待機場所への案内を確認する</NextGuide>
      </>},
      {id:"blind",heading:"隣のトラックで隠れるとき、看板を大きくする前に見る3か所",body:<>
        <p>空車の状態だけで看板の位置を決めると、混み合った時間に読みづらくなることがあります。普段の入荷時間に、施設の管理者と安全に確認できる場所を決め、見えなくなる位置を調べます。</p>
        <Compare columns={["見えない状況","原因の例","見直す場所"]} rows={[
         ["隣の車が着くと隠れる","柱の低い位置に番号がある","開口上部に同じ番号を追加。近づいたときに読む補助表示は柱に残す"],
         ["斜めから数字が重なる","連続する柱の側面に表示がある","列に入る前の分岐で番号の範囲を案内。正面からも照合できる位置を選ぶ"],
         ["夕方だけ読めない","庇の影や照明の映り込み","明るい時間と実際の入荷時間を比べ、文字と背景の明暗差や照明位置を調整"],
        ]}/>
        <p>どの搬入口を指すのかも重要です。隣り合う扉の間の柱に「08」とだけ書くと、左右どちらの番号か分かりません。各開口の中央上にそろえるか、柱に付けるなら担当する側を示す矢印を併記します。</p>
        <Call slug={slug} placement="walls" action={{href:"https://gc-sign.com/guide/wall-sign#walls",label:"外壁の種類と看板の取付方法を見る"}}/>
      </>},
      {id:"change",heading:"「待機8番」と「東棟08番」を区別する書き方",body:<>
        <p>同じ数字でも、呼び出しの順番とトラックを着ける場所は別です。「8番でお待ちください」のように番号だけを伝えると、待機場を通り過ぎてバースへ向かう原因になります。</p>
        <Example><p><strong>受付で渡す案内の例</strong></p><p>待機場所　W-03<br/>呼び出し後の搬入口　東棟 08<br/>受付から連絡があるまで、待機場所でお待ちください。</p></Example>
        <p>予約画面が「E-08」、無線で「東の8番」、現地が「第八荷捌口」となる場合は、同じ呼び方にそろえます。一度に変えられなければ、移行期間は「東棟 08（E-08）」と対応を示します。</p>
        <p>棟名とバース番号は固定板に、日ごとに変わる配送便や荷主は入れ替えられる札に分けます。交換が必要な表示は、担当者が車路に出たり、高所へ上ったりせずに更新できる位置を検討します。</p>
        <Call slug={slug} placement="materials" action={{href:docks+"#materials",label:"固定の番号板と差し替え式の製作方法を比較する"}}/>
        <NextGuide slug="warehouse-shelf-numbering">棚番と搬入口の番号が似ているときの整理方法</NextGuide>
      </>},
      {id:"cost",heading:"バースが8か所なら看板も8枚？ 製作・取付の見積もり例",body:<>
        <p>東棟に01〜04、西棟に01〜04があるとします。開口上に1枚ずつなら8枚。柱にも1枚ずつ付けるなら計16枚です。さらに、敷地入口の分岐に案内板1枚、各棟の手前に1枚ずつ付けると、合計19枚になります。</p>
        <p>見積もりでは、同じ8か所でも既存の板に表示を貼り替える場合と、新しい板を壁面に固定する場合を分けます。既存表示の撤去、下地調査、高所作業車、作業時間の制約、何回に分けて施工するかも費用に関わります。</p>
        <p>シャッター面に塗装やシート貼りをする場合は、巻き取り時の擦れ、段差やさび、防火設備の仕様を確認します。開閉部やセンサーに干渉しないよう、施設管理者・シャッターメーカー・施工会社に対応の可否を確認してください。</p>
        <Call slug={slug} placement="budget" action={{href:docks+"#cost",label:"番号板の枚数以外にかかる施工費の違いを見る"}}/>
        <p>入荷を続けながら一列ずつ交換したい場合や、複数拠点の番号表示をそろえる場合は、グリーンクロスの全国看板施工・点検ナビで、番号板から構内誘導看板までまとめて相談できます。</p>
        <Call slug={slug} placement="estimate" action={{href:"https://gc-sign.com/contact?type=quote&service=enterprise&project=logistics",label:"倉庫の番号看板の製作・取り付けを見積もる"}}/>
      </>},
    ]}
    faq={[
      {q:"シャッターを開けると番号が見えなくなります。塗り直しが必要ですか？",a:"扉の表示を残して上部の壁などに同じ番号を追加する方法があります。取り付けられる下地があるか、開閉や保守の妨げにならないかを確認します。"},
      {q:"バース番号の文字は何cm必要ですか？",a:"読みたい距離、近づく方向、明るさで変わります。原寸で印刷した数字を候補位置で見比べ、判別しにくい6、8、9なども確かめます。"},
      {q:"倉庫に同じ番号が2か所あっても大丈夫ですか？",a:"番号だけでは区別できないため「東棟 02」「西棟 02」のように棟名も表示し、受付・構内地図・呼び出しの表記をそろえます。"},
      {q:"庇の下に看板を吊れば見やすくなりますか？",a:"車両や開閉部と干渉するおそれがあります。高さや固定方法を確認し、壁面表示や分岐での事前案内も比較します。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/enterprise/logistics-signs",label:"全国看板施工・点検ナビ｜物流倉庫のバース番号と構内誘導"},
      {href:"https://gc-sign.com/services/production/shutter-sign",label:"シャッターの塗装、シート貼り、上部看板の使い分け"},
      {href:"https://gc-sign.com/guide/wall-sign",label:"壁面看板の取付位置と下地"},
      {href:"https://gc-sign.com/guide/directional-sign",label:"案内看板・誘導看板のデザインと置き場所"},
    ]}/>;
}
