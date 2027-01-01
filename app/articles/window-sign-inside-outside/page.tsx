import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "window-sign-inside-outside";
export const metadata = planningMetadata(slug);
const base = "https://gc-sign.com/guide/window-sign";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="外から読みやすくする方法" heroAlt="ガラス面に店舗の案内を配置したピタットハウスの店頭"
    lead={<> <strong>通りから店名をくっきり見せたいなら外貼り、外で作業しにくく雨も避けたいなら内貼りが候補です。</strong> ただし、色の濃い窓では内貼りの白い文字が沈むことも。まず、お客様が立つ側からガラスを見てみましょう。</>}
    action={{href:base+"#inout",label:"貼り方の図と施工例を見る"}}
    sections={[
      {id:"side",heading:"同じ白文字をガラスの外と内に置くと、見え方はどう変わる？",body:<>
        <p>晴れた昼、道路の向かいの建物が窓にはっきり映る店を想像してください。ガラスの内側に置いた案内は、その映り込みと重なります。外貼りは印刷面や文字を直接見るので、ガラスの色が表示の手前にかかりません。一方、表面は雨や清掃の影響を受けます。</p>
        <Compare columns={["比べる点","外貼り","内貼り"]} rows={[
          ["見る順番","通行人 → 表示 → ガラス","通行人 → ガラス → 表示"],
          ["色と反射","シート自体の光沢や背景を確認","ガラス越しの色と周囲の映り込みも確認"],
          ["作業場所","歩道側の作業スペース、高さ、通行の確保","什器、ブラインド、商品棚を動かせるか"],
          ["貼り替え","屋外作業や古いのりの除去が必要か","営業中の店内作業や清掃に支障がないか"],
        ]}/>
        <p>見本を比べるなら、白い紙や色見本を助手に窓の近くで持ってもらい、歩道の正面と斜めの両方から確認します。ガラスに紙を貼ったままにせず、昼と照明を点けた夕方で背景を見比べるのがポイントです。</p>
      </>},
      {id:"mirror",heading:"内貼りのカッティングシートは文字を反転して注文する？",body:<>
        <p>決め手は「誰が、どちらから読むか」です。片面の切り文字を内側から貼り、のり面を通して外から読む仕様では、室内で見た文字は左右逆です。室内のお客様に読んでもらう席番号なら、同じ内貼りでも向きが逆になります。</p>
        <figure className="rounded-2xl bg-slate-100 p-4">
          <div className="grid grid-cols-2 gap-3 text-center text-sm font-bold">
            {["通りから見る", "室内から裏を見る"].map((label,i)=><div key={label}>
              <p className="mb-2">{label}</p>
              <div className="grid min-h-28 place-items-center border-4 border-slate-500 bg-gradient-to-br from-teal-900 to-slate-700 text-white">
                <span aria-hidden="true" className={"text-xl font-black sm:text-4xl "+(i?"-scale-x-100":"")}>OPEN →</span>
              </div>
            </div>)}
          </div>
          <figcaption className="mt-3 text-sm">片面の切り文字の例。外から「OPEN」と右矢印が見えるとき、裏側では文字も矢印も反転します。</figcaption>
        </figure>
        <p>発注時は、屋外から見て「入口 →」と読める仕上がり図を基準にします。印刷会社側で反転加工をするのに、自分でもデータを反転すると二重に反転してしまいます。透明フィルムに印刷する場合は、白い下地の有無や印刷する面、のりの色も確認しましょう。</p>
        <Call slug={slug} placement="lettering" action={{href:"https://gc-sign.com/guide/cutting-sheet#data",label:"ロゴ・切り文字のデータの用意方法を見る"}}/>
      </>},
      {id:"fit-choice",heading:"店舗の窓と営業車で、同じロゴデータを使う場合",body:<>
        <p>来店客に同じ店だとわかってもらうため、窓の店名を配達車にも入れることがあります。共通にできるのは元のロゴデータです。窓の内貼り用に反転した製作用データを車体の外側に貼ると、文字が逆に読めてしまいます。</p>
        <Example><p>窓1面と配達車の左右2面なら、確認するのは通りから見た窓、車の左側面、右側面の3通りです。窓ではサッシ、車ではドアの継ぎ目や取っ手に文字が重ならないかを、実寸の配置で確認します。</p></Example>
        <p>透明ガラスでは室内の暗さに対して目立つ白文字も、白い車体では見えにくくなります。ロゴの色が指定されているときは、背景色を含めた印刷も選択肢です。</p>
        <Call slug={slug} placement="fit-8" action={{href:"https://gc-sign.com/guide/vehicle-sign#design",label:"営業車で読みやすいロゴの配置を見る"}}/>
        <NextGuide slug="company-car-magnet-sticker">左右のドアでロゴの位置が変わる例を見る</NextGuide>
      </>},
      {id:"design",heading:"営業時間・目隠し・写真。ガラスのどこを残す？",body:<>
        <Options slug={slug} items={[
          {code:"logo",image:"/images/site-layout/pitat-house-a.jpg",name:"店名とガラスの案内",detail:"遠くから見つける情報と、入口で立ち止まって読む情報を分けます。",path:base+"#what",label:"店舗の実例へ"},
          {code:"band",image:"/images/site-layout/privacy.webp",name:"中央だけの目隠し",detail:"椅子に座ったときの視線と、外からの見通しを両側から確認。",path:base+"#types",label:"目隠しの種類へ"},
          {code:"letters",image:"/images/site-layout/pez-magic-roppongi.jpg",name:"文字や色を使う窓",detail:"中の様子を残したいときは、文字やロゴの周囲を空けます。",path:base+"#design",label:"デザインの例へ"},
          {code:"cut",image:"/images/site-layout/fukuoka-cutting.jpg",name:"切り文字の製作",detail:"単色の文字と写真入りの印刷で、材料と加工を選び分けます。",path:"https://gc-sign.com/guide/cutting-sheet#types",label:"加工方法を比較"},
        ]}/>
        <h3>よく動く扉には何を載せるか</h3>
        <p>自動ドアの中央だけに受付時間を書くと、扉が開くたびに文字が左右へ離れます。営業時間は動かない袖ガラスにまとめると、開閉中も読めます。臨時休業の日だけ変える部分は店名と分けておくと、次の差し替えも小さく済みます。</p>
        <NextGuide slug="shop-entrance-change-sign">改装中の仮入口へ案内する例文と矢印の配置</NextGuide>
      </>},
      {id:"measure",heading:"窓2枚にまたがる帯の採寸と、貼り替え費用の見方",body:<>
        <Example><p><strong>ガラスの見えている幅が左820mm、右760mm。高さ300mmの帯を入れる例</strong></p>
        <p>左は0.82×0.30＝0.246㎡、右は0.76×0.30＝0.228㎡。表示部分は計0.474㎡です。間の枠が60mmなら、左右を合わせた見た目の幅は1,640mmです。</p></Example>
        <p>この幅で1枚の原稿を作ると、中央の枠に電話番号の一部が隠れるかもしれません。左右の寸法を別に取り、番号やロゴを片方の窓に収めます。ゴムパッキンからの逃げや施工用の余白は製作側と決めるため、上の数値は仕上がりの概算です。</p>
        <p>費用を比べるときは、同じ面積でも、文字を一つずつ切り抜く作業、既存シートとのりの除去、高所作業、営業時間外の施工がどこまで含まれるかを見ます。</p>
        <Call slug={slug} placement="estimate" action={{href:base+"#cost",label:"窓の看板の費用と貼り替えの施工条件を見る"}}/>
      </>},
      {id:"glass",heading:"網入りガラスや既存フィルムがある窓は、施工前に確認",body:<>
        <p>日が当たる部分とサッシに隠れる部分で温度差が生じ、ガラスが割れることを熱割れといいます。日本サッシ協会はガラス面への紙やフィルムの貼り付けにも注意を促しています。内貼りなら安全、一部だけなら大丈夫とは決められません。</p>
        <p>網入り・複層ガラス、既存フィルムの上への重ね貼り、日差しの強い面では、建物の管理者と施工会社にガラスの構成や日陰の位置、シートの色と範囲を確認してもらいます。賃貸では原状回復の条件、表示に関する施設のルールや自治体の扱いも製作前に確認します。</p>
        <Call slug={slug} placement="contact" action={{href:base+"#contact",label:"グリーンクロスに窓ガラス看板の製作・施工を相談する"}}/>
        <NextGuide slug="cutting-sheet-squeegee-felt">自分で貼れるシートなら、スキージーと保護フェルトを選ぶ</NextGuide>
      </>},
    ]}
    faq={[
      {q:"窓の内貼り用データを車体にも使えますか？",a:"反転していない元データに戻し、外から読む向きと車体色に合わせて調整します。左右のドアは取っ手や段差の位置も別に確認します。"},
      {q:"店内と店外の両方から正しく読めますか？",a:"片面の切り文字を裏から見ると反転します。両側から読ませるときは、裏の絵柄が透けない構成や、室内用と屋外用を別位置に設ける方法を製作会社と比べます。"},
      {q:"黒い窓には白文字で十分ですか？",a:"夜に店内が明るくなると白い壁や照明と重なって文字が見えにくくなる場合があります。実際の点灯状態で文字の位置や背景色を決めます。"},
      {q:"営業時間だけ貼り替えられますか？",a:"切り文字が独立していれば部分交換を検討できます。背景まで一体の印刷では部分交換の境目や退色が目立つため、元の製作方法と古いシートの状態を確認してください。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/guide/window-sign",label:"グリーンクロス｜ウインドウサインの施工例・内貼りと外貼り"},
      {href:"https://gc-sign.com/guide/cutting-sheet",label:"グリーンクロス｜カッティングシートの加工と施工"},
      {href:"https://www.jsma.or.jp/useful/tabid249.html",label:"日本サッシ協会｜ガラスの熱割れ"},
    ]}/>;
}
