import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { stands, StockCards } from "@/components/article/stock-cards";

const slug = "reception-sign-stand";
const queue = "/events/queue-management";
const show = "https://gc-sign.com/guide/exhibition-sign";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="縦横と高さ" heroAlt="差し替え式の案内板スタンド・常磐精工のA4縦型"
    lead={<><strong>受付まで来た人が手順を読むならA4、少し手前で「受付はこちら」と方向を選ぶなら、矢印を大きく取れるA3が候補です。</strong> 次に、机や並んでいる人に表示が隠れないかを確認します。A3でも低いタイプは、A4の通常型より背が低いことがあります。</>}
    action={{href:"https://item.rakuten.co.jp/signcity2024/078757/",label:"写真のA4縦型を楽天市場店で見る",shop:true}}
    sections={[
      {id:"sizes",heading:"A4とA3の案内板、受付のどこに置く？",body:<>
        <p>「ポスターはA4で印刷できるから」と本体を選んでも、読もうとする人が受付前で立ち止まると、後ろの人からは案内が見えなくなります。まず、立ち止まって読む案内と、歩きながら方向を決める案内を分けてみましょう。</p>
        <Compare columns={["使う場所","伝えること","用紙・置き方の例"]} rows={[
          ["受付台の横","予約画面をお見せください","A4縦。手元で行う操作を上から順に"],
          ["廊下からの分岐","事前受付は右、当日受付は左","A3横。行き先と矢印を左右で対応させる"],
          ["展示品の前","機種名と実演時刻","低い型で展示品を隠さない。見下ろしたときの反射を確認"],
          ["列の最後尾","どの列か、いまどこから並ぶか","列が移動するなら、掲示の位置を変えられる手持ち看板も候補"],
        ]}/>
        <figure className="rounded-xl bg-stone-100 p-4 sm:p-6">
          <figcaption className="mb-4 font-bold">同じ縮尺で見る、横向きの用紙と文字の余白</figcaption>
          <div className="flex items-end justify-center gap-4 text-center text-emerald-950">
            {[[297,210],[420,297]].map(([w,h],i)=>
              <div key={w} style={{flex:w}} className="max-w-96">
                <div style={{aspectRatio:w+"/"+h}} className="grid place-items-center border border-stone-400 bg-white text-lg font-black sm:text-3xl">受付 →</div>
                <p className="mt-2 text-sm">{i ? "A3" : "A4"}・{w}×{h}mm</p>
              </div>)}
          </div>
          <p className="mt-4 text-sm leading-6">文字は同じ大きさで配置した例です。A3では余白を使って文字や矢印を大きくできます。ケースや台座の寸法は含みません。</p>
        </figure>
        <p>同じ原稿をA4からA3に拡大すると、一辺は約1.41倍になります。文字を増やして余白を埋めてしまうと、遠くから読みやすくする利点が消えてしまいます。</p>
      </>},
      {id:"a4",heading:"A4のフロアサインスタンド4機種。縦型は全高870mmと1,130mm",body:<>
        <p>ここからは常磐精工の屋内用フロアサインスタンドを比べます。ロウは背の低い仕様です。写真は商品ごとに表示の大きさが違うので、背の高さは全高の数値で比べてください。</p>
        <StockCards slug={slug} items={stands.a4}/>
        <p>掲載のA4用は各店の本体寸法で幅・奥行きとも350mm。横型は縦型より全高が90mm低くなります。「A4用」だけで発注すると、横書きの矢印を印刷した後に縦型のケースが届くことがあります。原稿の縦横と型番をそろえます。</p>
        <Example><strong>高さ900mmの受付台の奥に置くとどうなる？</strong>
          <p>全高870mmのA4縦ロウは、台の天板より上端が30mm低くなります。全高1,130mmでも台より上に出るのは230mm。縦297mmの紙が全部見える保証はありません。台の横へ動かせるか、実際の来場方向から確認します。</p>
        </Example>
      </>},
      {id:"a3",heading:"A3用4機種を比較。A3横ロウとA4縦ロウは同じ高さ",body:<>
        <p>A3横ロウは全高870mmで、A4縦ロウと同じです。横長の矢印を大きく見せつつ、後ろの展示品を隠したくないときに比較できます。人の肩越しに見せたいときは、低い位置に大きい紙を置くだけでは解決しません。</p>
        <StockCards slug={slug} items={stands.a3}/>
        <p>横置きのA3用紙は幅420mmです。台座が収まっても、表示面の端が人の腕や台車に当たることがあります。床の寸法とは別に、ケースの外寸と、扉や引き出しが動く範囲を確認しましょう。</p>
        <h3>「縦」と「横」は買った後に変えられる？</h3>
        <p>ここで紹介したシリーズは、販売ページでサインケースの交換によるサイズ変更を案内しています。掲示したまま回転できるという意味ではありません。別の向きに変える予定があれば、本体と交換用ケースの組み合わせ、付属部材を確認します。</p>
      </>},
      {id:"poster",heading:"入口の案内をA1に大きくする前に、列の外から見えるか確認",body:<>
        <p>広いロビーで「どの受付に並ぶのか」が伝わらないときは、受付台の案内をそのまま拡大するより、行き先を選ぶ場所に大きな矢印を出すほうが役立ちます。ホテルの宴会場なら、エレベーターを降りた場所には催事名と方向、受付台には受付番号の確認方法、と内容を分けます。</p>
        <Compare columns={["来場者の位置","表示する内容","候補"]} rows={[
          ["入口から左右を見渡す","催事名と大きな矢印","A1・B1のポスタースタンド"],
          ["列の分岐まで来た","事前登録と当日受付の区別","A3の案内板"],
          ["窓口で手続きをする","提示する画面の例","A4の案内板"],
        ]}/>
        <p>入口用のA型看板は、同じA1でも片面で奥行440mm、両面で575mmという例があります。壁沿いで片側からしか読まれないなら、片面にするだけで135mmの差です。脚を開いた位置で扉や行列と重ならないか確かめます。</p>
        <Call slug={slug} placement="poster" action={{href:"https://gc-sign.com/guide/poster-stand-size#tool",label:"入口に置く看板の大きさを配置図で確認する"}}/>
        <NextGuide slug="poster-stand-a1-b1-depth">置ける幅と奥行きからA1・B1の片面と両面を比較する</NextGuide>
      </>},
      {id:"setup",heading:"受付開始と終了で表示を替えるときの印刷枚数",body:<>
        <p>説明会の受付を廊下と会場前の2か所で案内し、開始後は廊下を「遅れて来た方は会場へ」、会場前を「静かにお入りください」に差し替える例を考えます。</p>
        <Compare columns={["置く場所","開場時","開始後"]} rows={[
          ["廊下・A3横","説明会受付 →","途中入場はこちら →"],
          ["会場前・A4縦","参加証をご提示ください","静かにお入りください"],
        ]}/>
        <p>この例なら本体は同時に使う2台で、片面印刷の紙はA3横2枚とA4縦2枚です。原稿の裏に設置場所と差し替え時刻を記入しておくと、似た案内を取り違えにくくなります。</p>
        <p>開場前には紙を入れた状態で、入口から実際に歩いてみます。照明がケースに映り込むときは、通行の妨げにならない範囲で向きと位置を変えます。列が伸びた場合も見えるか、前に人が立った状態で確認します。</p>
        <Call slug={slug} placement="lineup" action={{href:queue+"#products",label:"列を区切る用品の寸法を見る"}}/>
        <NextGuide slug="event-queue-guidance-equipment">列が動く会場の最後尾看板と受付の案内例</NextGuide>
        <Call slug={slug} placement="booth" action={{href:show+"#kinds",label:"目線より高い会場サインや背面パネルを見る"}}/>
      </>},
      {id:"race",heading:"マラソン会場の受付と屋外の給水所で同じスタンドを使える？",body:<>
        <p>体育館でゼッケンを渡す受付なら、受付番号に合わせて原稿を入れ替えられる屋内用スタンドが候補です。屋外の給水テーブルでは、風や水がかかる場所で使える表示と固定方法を会場担当者に確認します。屋根のあるテントの下でも屋外として考えます。</p>
        <NextGuide slug="marathon-water-station-layout">マラソン給水所の予告看板とテーブル表示を配置図で見る</NextGuide>
      </>},
      {id:"parts-10",heading:"受付が移転したとき、移動式の案内をいつまで置くか",body:<>
        <p>建物名の変更で旧受付に人が集まるときは、旧受付の前に移転先を示す案内、新受付の前には到着を示す案内を置くと役割が分かれます。両方を同じ矢印の原稿で印刷すると、到着後にも進み続けてしまいます。</p>
        <p>常設の館名板やフロア案内が付け替わったら、来訪者が迷う分岐だけを再確認します。旧名をしばらく残す場合は、後から外せるスタンドで案内すると入れ替えが簡単です。</p>
        <Call slug={slug} placement="parts-10" action={{"href":"https://gc-sign.com/guide/building-nameplate#change","label":"移転や名称変更で見落としやすい表示を見る"}}/>
        <NextGuide slug="apartment-nameplate-replacement">館名板を交換する前の確認項目</NextGuide>
      </>},
    ]}
    faq={[
      {q:"移転案内と館名板は一緒に手配しますか？",a:"常設の板が完成する日と移転日が違うなら、先に必要な案内の数と掲示期間を決めます。"},
      {q:"差し替え式のスタンドは雨のかかる軒下で使えますか？",a:"掲載した製品は屋内向けです。軒下にも風雨は入り込むので、使用場所に合う屋外用製品と固定条件を確認します。"},
      {q:"受付用に買うならA3とA4のどちらが便利ですか？",a:"頻繁に印刷して近くで読んでもらう手順書にはA4、離れた分岐で短い言葉と矢印を見せるならA3が候補です。実際の原稿を原寸で仮置きしてから選びます。"},
      {q:"サインケース部なしの商品でも紙を入れられますか？",a:"表示面が付属しない構成では、そのまま掲示できません。初めて買う場合はポスターの縦横、ケースの有無、支柱やベースが含まれるかを商品詳細で確認します。"},
    ]}
    sources={[{href:"https://www.tokisei.co.jp/?pid=161938632",label:"常磐精工｜フロアサインスタンド A3縦ロウ"},{href:queue,label:"グリーンクロス｜待機列と受付まわりの用品"},{href:show,label:"全国看板施工・点検ナビ｜会場看板の種類"}]}
  />;
}
