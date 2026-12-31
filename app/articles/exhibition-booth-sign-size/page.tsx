import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards, stands } from "@/components/article/stock-cards";

const slug = "exhibition-booth-sign-size";
const show = "https://gc-sign.com/guide/exhibition-sign";
const queue = "/events/queue-management";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="バックパネル" heroAlt="展示会の小間で社名や説明を見せる例"
    lead={<><strong>展示会の1小間に置く看板は、ブースの間口から机と人の出入りに使う幅を引いて選びます。</strong> 幅3mの小間に幅1,800mmの受付台を置くと、残りは1,200mm。ここへ幅900mmのバナーを横並びにすると、差し引き300mmしか残りません。まず配置を変えてみましょう。</>}
    action={{href:show+"#order-options",label:"ブース装飾と看板の仕上がり例を見る"}}
    sections={[
      {id:"layout",heading:"1小間の間口が3mなら、幅600mmと900mmのバナーはどこに置く？",body:<>
        <p>ここでは間口が3,000mmの小間を例にします。1小間の寸法は展示会によって異なり、図面の寸法がそのまま使えるとは限りません。壁の厚み、角の支柱、配電盤を除いて、実際に置ける幅と奥行きを確認してください。</p>
        <figure className="space-y-5 rounded-xl bg-stone-100 p-4 sm:p-6">
          <figcaption className="font-bold">通路側から見た間口の使い方（単位はmm）</figcaption>
          {[900,600,0].map(width=><div key={width}>
            <p className="mb-2 text-sm font-semibold">{width ? "バナー幅"+width+"を机の隣に置く" : "バナーを背面に移す"}</p>
            <div className="flex min-h-14 text-center text-xs font-bold tabular-nums sm:text-base">
              <div className="grid place-items-center bg-emerald-900 text-white" style={{flex:1800}}>受付台 1,800</div>
              {width>0 && <div className="grid place-items-center bg-amber-300" style={{flex:width}}>{width}</div>}
              <div className="grid place-items-center border border-dashed border-stone-600 bg-white" style={{flex:1200-width}}>{(1200-width).toLocaleString("ja-JP")}</div>
            </div>
          </div>)}
          <p className="text-sm leading-6">黄がバナー、白が残る幅です。幕の呼び幅で引いた概算で、台座の張り出しやスタッフの立つ場所は含みません。白い部分が通路として使えるという判定ではありません。</p>
        </figure>
        <p>幅600mmに替えても残りは600mmです。小さくする以外にも、バナーを奥へ移す、机の向きを変える、机の正面に印刷したクロスを掛ける方法があります。背面に移すときは、前に立つ説明員や実機に隠れない高さに商品名を置きます。</p>
        <Call slug={slug} placement="stands" action={{href:show+"#stands",label:"ロールアップ式などバナーの実例を比較"}}/>
      </>},
      {id:"view",heading:"社名板・バックパネル・卓上の案内を、見る位置で分ける",body:<>
        <p>例えば倉庫用品の展示会に「台車のブレーキ」を出す場合、社名だけでは、通りかかった人に何を見られるのか伝わりません。来場者が近づく順に、同じ言葉を三度繰り返さず、情報を足します。</p>
        <Compare columns={["見る位置","選ぶもの","伝える内容の例"]} rows={[
          ["通路の先","主催者の社名板、ブース番号","案内図と同じ社名、番号。指名で来た人が場所を特定できる"],
          ["正面・斜め前","背面パネル、バナー","「台車の後付けブレーキ」＋取り付けた写真。どの部品か分かる大きさで"],
          ["展示品の前","A4スタンド、卓上表示","「実演は毎時30分」「適合する車輪径はこちら」など、次の行動"],
        ]}/>
        <Options slug={slug} items={[
          {code:"booth",image:"/images/floor-signs/exhibition.webp",name:"小間全体",detail:"正面と側面で、社名と商品名の見え方を確認。",path:show+"#order-options",label:"装飾例を見る"},
          {code:"back",image:"/images/floor-signs/back-panel.webp",name:"バックパネル",detail:"実機の背後で、見せたい写真や文字が隠れないか。",path:show+"#backpanel",label:"背景の選び方"},
          {code:"desk",image:"/images/floor-signs/tablecloth.webp",name:"テーブルクロス",detail:"机の幅と天板の奥行き、正面に垂れる長さを測る。",path:show+"#order-options",label:"正面の印刷例"},
          {code:"chair",image:"/images/floor-signs/chair-cover.webp",name:"椅子カバー",detail:"背もたれの幅・厚みと、ロゴが通路から見える向きを確認。",path:show+"#order-options",label:"椅子の装飾例"},
        ]}/>
        <p className="text-sm">写真は全国看板施工・点検ナビ掲載の使用イメージです。セットの内容や寸法は製品により異なります。</p>
      </>},
      {id:"wall",heading:"幅2,700mmのバックパネルは、幅3mの壁の前に入る？",body:<>
        <p>図面上の差は300mm、中央に置けば左右各150mmです。ところが、端にある支柱と設備で合計200mm使えないなら、残る余裕は計100mm。さらに、布の仕上がり幅と組み立てたフレームの最大幅が違う場合があります。</p>
        <Example><strong>搬入まではできても、組み立てられない例</strong>
          <p>背面のファスナーを閉めるために手を入れる必要があるのに、机を置いた後では裏へ回れない。そんなときは、先に床に広げる場所があるか、立ててから何人で移動できるかを確認します。共用通路や隣の小間を作業場所に含めないようにします。</p>
        </Example>
        <p>角小間なら、来場者が近づく方向が二つあります。正面のパネルが片方の通路から横向きにしか見えないなら、開いた側に短い見出しを一つ足す方が、正面に情報を詰め込むより目的が伝わります。</p>
      </>},
      {id:"counter",heading:"展示会の受付で使うなら、看板の差し替えも考える",body:<>
        <p>毎回同じサービス名は背面パネルに、日ごとに変わる実演時刻や受付終了の案内は差し替え式のスタンドに分けると、次の会場で作り直す範囲を小さくできます。次の4点は常磐精工のA4用です。</p>
        <StockCards slug={slug} items={stands.a4}/>
        <NextGuide slug="reception-sign-stand">A3とA4の大きさと、机に隠れにくい高さを比較する</NextGuide>
        <p>実演の前に人が集まる場合は、どこで見てもらい、どこから出てもらうかも決めます。小間内に収まらない場合の整理方法は主催者と調整し、受付の位置や開催回数を見直します。</p>
        <Call slug={slug} placement="crowd" action={{href:queue+"#products",label:"来場者の案内や列の区画に使う用品を見る"}}/>
      </>},
      {id:"order",heading:"看板を発注する前に、出展マニュアルのどこを見る？",body:<>
        <p>最初に、社名板が基本料金に含まれるか、社名の文字数やロゴ入稿の締め切りを確認します。次に壁面への取り付け可否、装飾の高さ、隣の小間に向く面の処理、布類の防炎に関する条件を確認します。会場や催事の指定が優先です。</p>
        <p>最後に、梱包した長さでエレベーターに入るか、空き箱をどこに保管するかを確認します。会期終了後の集荷時刻から逆算すると、現地で組み立てる型と、収納が早い巻き取り式のどちらを選ぶかも決めやすくなります。</p>
        <Call slug={slug} placement="rules" action={{href:show+"#rules",label:"看板の高さ・防炎・設営条件を確認する"}}/>
      </>},
    ]}
    faq={[
      {q:"展示会の看板は最低何枚必要ですか？",a:"社名板が付く小間で、正面から展示内容が伝わるなら追加は商品名の表示だけで足りることもあります。側面からも来る場合や実演を行う場合は、別の位置で読む案内を追加します。"},
      {q:"幅900mmのバナーなら900mm空ければ置けますか？",a:"表示面の幅と本体の最大幅が異なる場合があります。台座の寸法と脚を開いた奥行き、上部のバーが張り出す範囲も確認します。"},
      {q:"展示会に出す看板はレンタルと購入のどちらがよいですか？",a:"毎回変わる印刷面と、繰り返し使える本体を分けて考えます。本体を購入する場合は保管と往復運搬、借りる場合は対応する印刷寸法や返却条件を含めて比べます。"},
    ]}
    sources={[{href:show,label:"全国看板施工・点検ナビ｜展示会の看板と出展規定"},{href:queue,label:"グリーンクロス｜会場の列整理と案内用品"}]}
  />;
}
