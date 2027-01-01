import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "company-car-magnet-sticker";
export const metadata = planningMetadata(slug);
const base = "https://gc-sign.com/guide/vehicle-sign";
const fleet = "https://gc-sign.com/services/production/fleet-signs";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="違い・リース車の注意点" heroAlt="白いバンの側面に緑の切り文字用シートを貼る作業のイメージ"
    lead={<> <strong>仕事の日だけ社名を出すならマグネット、毎日同じ文字を見せるなら切り文字、色の重なるロゴなら印刷ステッカー</strong>が候補です。マグネットにする前に、実車のドアで磁石が付き、四隅まで平らに収まるかを確かめましょう。</>}
    action={{href:base+"#methods",label:"車体に貼ったときの仕上がりを比べる"}}
    sections={[
      {id:"methods",heading:"「貼ったまま」と「毎日外す」で変わる選び方",body:<>
        <p>平日は取引先を回り、土日は家族で使う車。休日のたびに社名を隠したいなら、取り外せることが第一です。反対に、毎朝違う人が運転する配送車では、出発前に貼り忘れたり、外したシートを探したりする手間が気になります。</p>
        <Compare columns={["仕上げ","向いている表示","注文前に確かめること"]} rows={[
          ["マグネット","期間限定の現場名や応援車の社名","磁石が付く範囲と凹凸、着脱後の保管場所"],
          ["切り文字","車体色を生かした社名や電話番号","小さな文字やロゴの細い線が切り出せるか"],
          ["印刷ステッカー","多色ロゴ、写真、背景色を含むデザイン","下地の色の影響、余白、輪郭の切り方"],
        ]}/>
        <p>「マグネットか印刷か」で迷ったら、取り外す必要があるかを先に決めます。マグネットにも印刷できます。一方、切り文字と印刷ステッカーはどちらも粘着で貼るタイプがあり、背景を残すかどうかで見え方が変わります。</p>
        <Options slug={slug} items={[
          {code:"magnet",image:"/images/site-parts/vehicle-magnet.jpg",name:"出勤日に着脱",detail:"ドアの平らな部分にマグネットを当てる例。",path:base+"#magnet",label:"貼れる面を見る"},
          {code:"cutting",image:"/images/site-parts/vehicle-vinyl.jpg",name:"社名だけを表示",detail:"車体を背景に、文字の形に沿って貼る方法。",path:base+"#cutting",label:"切り文字を見る"},
          {code:"print",image:"/images/site-parts/factory-printer-staff.jpg",name:"多色のロゴを再現",detail:"印刷フィルムの仕上げと車体への施工。",path:base+"#print",label:"印刷方法を見る"},
          {code:"fleet",image:"/images/site-parts/vehicle-van.jpg",name:"複数台の社名変更",detail:"営業車とバンで車種別に表示をそろえる例。",path:fleet+"#choices",label:"車種別の例を見る"},
        ]}/>
      </>},
      {id:"size",heading:"社名マグネットのサイズはドアのどこで測る？",body:<>
        <p>ドア全体の幅から決めると、取っ手の下のくぼみや、横に走る細い段差にシートがかかります。まず実寸の紙を当てて、すべての辺が同じ平面に載る位置を探します。紙でわかるのは大きさだけなので、磁石が効くかは別に確認してください。</p>
        <Example><p><strong>幅600mmで頼む前に</strong></p><p>使える平面が横580mm、縦220mmなら、600×150mmの社名板は横が20mmはみ出します。縦横比を保って幅520mmにすると高さは130mm。中央に置けば左右各30mm、上下各45mmの余白ができます。これは配置の計算例です。</p></Example>
        <p>小さくすると電話番号まで読みにくくなるなら、文字を細長く変形する前に、社名だけをドアに残す案と比べてみます。原寸の紙を少し離れて見ると、ロゴの一部が取っ手と重なっていないかもわかります。</p>
        <h3>磁石は付くのに角が浮くとき</h3>
        <p>中央だけで判断せず、四隅や下辺の材質と曲面を見ます。樹脂やアルミの部分には磁石で固定できません。端が浮いた状態で走行せず、位置やサイズ、表示方法を見直します。雨の後は車体とシートの裏を乾かし、砂や汚れを落としてから付け直します。</p>
        <Call slug={slug} placement="surface" action={{href:base+"#magnet",label:"車用マグネットの装着例と注意点を見る"}}/>
      </>},
      {id:"direction",heading:"左右でロゴを前に置くと、文字も反転する？",body:<>
        <p>車の前方にロゴを寄せる指定なら、左右でロゴと社名の並びが入れ替わります。外から読む文字は両側とも通常の向きです。例えば左側面の版をそのまま右に使うと、ロゴだけが後ろに来ることがあります。</p>
        <figure className="grid gap-3 rounded-xl bg-stone-100 p-4 sm:grid-cols-2">
          {["左側面","右側面"].map((side,i) => <div key={side} className="rounded-lg bg-white p-4">
            <p className="text-sm font-bold text-emerald-900">{side}　{i ? "車の前方 →" : "← 車の前方"}</p>
            <div className={"mt-3 flex items-center justify-center gap-3 rounded-lg border-2 border-stone-300 px-2 py-5 font-bold " + (i ? "flex-row-reverse" : "")}>
              <span className="rounded bg-emerald-800 p-2 text-sm text-white">ロゴ</span>中央設備
            </div>
          </div>)}
          <figcaption className="text-sm leading-6 sm:col-span-2">車を外から見る配置例。ロゴを前にそろえ、社名はどちらも左から読みます。</figcaption>
        </figure>
        <p>ただし、ロゴと社名の位置が会社の規定で決まっているなら、組み合わせを崩さず一体で配置します。スライドドアは、開けたときに別の文字と重ならないかも確認します。</p>
        <NextGuide slug="window-sign-inside-outside">店舗ガラスの内側に貼る場合の文字の向きを確認する</NextGuide>
      </>},
      {id:"lease",heading:"リース車で返却時の負担を減らすには",body:<>
        <p>発注前に、リース会社へ社名表示の可否、許可される材料、返却前に誰が剥がすかを確認します。取り外せるマグネットでも、契約上の扱いや使用中の手入れを省けるわけではありません。</p>
        <p>粘着タイプの場合は、貼る前の再塗装や補修の有無を施工店に伝えます。剥がした跡、糊の残り、日焼けによる色差は別の問題です。剥離作業を頼む場合、糊の除去や下地の清掃が含まれるかまで見ておくと返却日の予定を立てやすくなります。</p>
        <NextGuide slug="cutting-sheet-squeegee-felt">切り文字の施工に使うスキージーの違いを見る</NextGuide>
      </>},
      {id:"cost",heading:"5台の貼り替え費用を比べるときは、製作面と撤去面を分ける",body:<>
        <p>営業車3台の左右と後ろ、軽バン2台の左右に表示するなら、新しく作るのは9面と4面で計13面。営業車の左右だけに旧ロゴが残っていると、撤去は6面です。後ろの3面には別サイズが必要かもしれません。</p>
        <Example><p><strong>同じ13面でも変わる費用</strong></p><p>新車2台を納車日にまとめて貼れるか、他の車が戻る夕方にも訪問が必要かで、施工回数が変わります。材料と加工、車種ごとのデータ調整、既存表示の撤去、出張施工を分けて比べます。</p></Example>
        <p>翌月にも入れ替えがある場合は、同じ車種でも年式やドア形状が変わらないかを確認します。グリーンクロスの車両サインのページでは、台数の多い現場の進め方や費用の内訳を確認できます。</p>
        <Call slug={slug} placement="cost" action={{href:fleet+"#cost",label:"複数台の社名入れと貼り替え費用を見る"}}/>
        <Call slug={slug} placement="request" action={{href:fleet+"#contact",label:"車両ロゴの製作・施工を相談する"}}/>
      </>},
    ]}
    faq={[
      {q:"車用マグネットならどのドアにも付きますか？",a:"ドアの材質や形状によります。同じ車でも場所によって異なるので、貼りたい範囲の端まで密着できるかを確認します。"},
      {q:"左右で同じステッカーを2枚頼めますか？",a:"左右で同じ並びなら可能な場合があります。ロゴを前方にそろえる場合や、取っ手の位置が異なる場合は左右別の配置を確認します。"},
      {q:"電話番号だけ後から変更できますか？",a:"社名と電話番号が別の切り文字なら部分交換を検討できます。背景を含む一枚の印刷シートは、継ぎ目や色の差が目立つため、全面の貼り替えとも比較してください。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/guide/vehicle-sign",label:"全国看板施工・点検ナビ｜車両の文字入れ・マグネットと印刷"},
      {href:"https://gc-sign.com/services/production/fleet-signs",label:"全国看板施工・点検ナビ｜社用車の社名入れと複数台施工"},
    ]}/>;
}
