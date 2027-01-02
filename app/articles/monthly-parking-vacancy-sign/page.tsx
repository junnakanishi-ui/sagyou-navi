import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "monthly-parking-vacancy-sign";
export const metadata = planningMetadata(slug);
const base = "https://gc-sign.com/guide/parking-sign";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="差し替え・フェンス設置" heroAlt="駐車場のフェンスに看板を取り付けたイメージ"
    lead={<> <strong>空き状況が変わる月極駐車場では、駐車場名と連絡先を固定し、「空きあり」「満車」の部分だけを交換できる看板が便利です。</strong>時間貸しと間違われないように「月極」と明記し、契約前に駐車できるように読める表現は避けます。</>}
    action={{href:base+"#install",label:"フェンス・支柱・壁面の設置例を見る"}}
    sections={[
      {id:"sample",heading:"「空きあり」と「満車」を差し替える看板の文例",body:<>
        <p>通りから「空きあり」だけが目に入ると、今すぐ駐車できる場所を探す人が入ってくるかもしれません。募集しているのが月単位の契約なら、最初に読める位置に「月極駐車場」を置きます。次に空き状況、最後に問い合わせ先の順です。</p>
        <figure className="rounded-2xl bg-stone-100 p-4 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {["空きあり","満車"].map((status,i)=><div key={status} className="rounded border-4 border-emerald-950 bg-white p-3 text-center text-emerald-950">
              <div className="text-sm font-bold">さくら通り 第2駐車場</div>
              <div className="my-1 text-2xl font-black sm:text-3xl">月極駐車場</div>
              <div className={i ? "bg-stone-700 py-3 text-white" : "bg-amber-300 py-3 text-stone-950"}>
                <div className="text-3xl font-black tracking-wider">{status}</div>
                <div className="text-sm font-bold">{i ? "現在、募集を休止しています" : "月極契約者 募集中"}</div>
              </div>
              <div className="mt-3 text-base font-bold">契約車両専用</div>
              <div className="text-sm">管理会社　〇〇不動産</div>
              <div className="text-xl font-black">TEL 〇〇〇-〇〇〇〇</div>
            </div>)}
          </div>
          <figcaption className="mt-3 text-sm leading-6">架空の駐車場の表示例。中央の色付きの部分だけを取り替えます。満車でも管理会社の連絡先は残ります。</figcaption>
        </figure>
        <p>この例で交換するのは「空きあり」の4文字だけではありません。下の「募集中」も一緒に替わります。満車札の下に「契約者募集中」が残ると、どちらが最新の情報かわかりません。</p>
        <Example><p><strong>退去が決まった段階なら</strong>　「4月から利用可・予約受付中」のように、使い始められる時期と受付状況を一組にします。解約日が未確定なら「空き状況は管理会社へ」として、確定した内容だけを案内します。</p></Example>
        <Call slug={slug} placement="design" action={{href:base+"#kinds",label:"月極と時間貸しで表示をどう分けるか見る"}}/>
      </>},
      {id:"replace",heading:"満車プレートはマグネット、差し込み式、貼り替えのどれがいい？",body:<>
        <p>年に一度しか変えないなら、表示部分のシートだけを貼り替える方法もあります。毎月入れ替わる複数の駐車場なら、交換作業を繰り返せる構造にすると、管理担当者がその場で更新しやすくなります。</p>
        <Compare columns={["方式","向いている場合","製作前の確認"]} rows={[
          ["マグネット","平らな鋼板に重ねて表示したい","表面の全面に磁石が付くか。屋外の風や落下への対応"],
          ["差し込み式","複数のプレートを交換したい","札を抜く方向の空間、抜け止め、雨水や汚れへの対策"],
          ["シート貼り替え","変更が少なく、平らに仕上げたい","既存面の劣化、剥がした跡、新しい表示で隠せる範囲"],
          ["看板を作り替え","管理会社の変更、板や支柱の傷みがある","撤去範囲、支持部の再使用可否、再施工の費用"],
        ]}/>
        <h3>アルミ複合板にマグネットが付かないとき</h3>
        <p>裏のフェンスに磁石が付いても、看板の表に付くとは限りません。一般的なアルミ複合板の表面には磁石が付かないため、製作時に交換部分だけ磁石の付く仕様にするか、別の保持方法を選びます。既存の板なら、札を置きたい位置の四隅まで確認します。</p>
        <p>マグネットが付くことと、屋外で保持できることは別の条件です。風の影響を受ける道路沿いでは、落下しない構造や施工方法まで製作先と確認します。</p>
        <Call slug={slug} placement="contact" action={{href:"https://gc-sign.com/contact?type=quote&service=installation&product=parking",label:"差し替え式の駐車場看板を見積もる"}}/>
      </>},
      {id:"fence",heading:"フェンスに取り付ける前に、車が止まった状態で確認",body:<>
        <p>空車のときには見えた看板が、契約者のワンボックスカーが戻ると完全に隠れることがあります。候補位置は駐車中の状態で、道路の両方向と歩道側から確認します。出入口では、運転者が歩行者や自転車を確認できる視界も残します。</p>
        <Options slug={slug} items={[
          {code:"fence",image:"/images/site-fit/parking-fence-sign.jpg",name:"フェンスに設置",detail:"網目や支柱、駐車車両と重なる範囲を確認。",path:base+"#install",label:"取付方法を見る"},
          {code:"pole",image:"/images/site-fit/parking-lot-sign.jpg",name:"独立した支柱",detail:"フェンスがない道路沿い。基礎や敷地境界を確認。",path:base+"#types",label:"配置例を見る"},
          {code:"night",image:"/images/site-fit/parking-sign-night.jpg",name:"夜間の見え方",detail:"時間貸しの夜間例。月極表示では照明と周囲の明るさを確認。",path:base+"#read",label:"文字の見せ方"},
          {code:"number",image:"/images/site-fit/parking.webp",name:"入口や区画の表示",detail:"募集看板と区別し、契約した人が使う場所を案内。",path:"https://gc-sign.com/guide/parking-numbers#where",label:"番号の位置を見る"},
        ]}/>
        <p>フェンスに面板を追加すると、網だけの状態より風を受けます。幅が収まっても設置できるとは限りません。管理者の了承、フェンスや支柱の状態、取付金具、地域の屋外広告物のルールを確認します。看板の大きさだけで固定箇所の数を決めないようにします。</p>
        <NextGuide slug="parking-lot-cone-placement">入口をふさがずに車両の進入を案内する方法</NextGuide>
      </>},
      {id:"size",heading:"既存看板に重ねる札は、何cmで作ればいい？",body:<>
        <p>看板そのものの外寸より、古い文字を隠したい範囲と、その外側に残したい情報との間隔が大切です。文字の影やふち取り、下線まで含めて測ります。</p>
        <Example><p>「空きあり」の印刷が横420×縦135mmで、左右と上下に各15mmの余白を付ける例なら、札は450×165mm。電話番号の上端まで150mmしか空いていなければ、高さ165mmの札は収まりません。</p></Example>
        <p>これは面積を確認するための計算例です。差し込み式ではレールに隠れる分と札を抜くための空間も別に要ります。実寸の紙を当てて、募集文を隠せているか、管理会社の名前が欠けないかを確かめると判断しやすくなります。</p>
        <NextGuide slug="parking-block-sticker">契約区画の番号シールはどこを測る？</NextGuide>
      </>},
      {id:"cost",heading:"3か所を管理する場合の製作枚数と交換のタイミング",body:<>
        <p>A駐車場に看板が2面、BとCに各1面ある場合、表示をそろえるのは計4面です。全てに「空きあり」「満車」の2種類を交換する構造なら、必要な札は各4枚の計8枚。「空きあり」を本体に印刷して「満車」だけを重ねる構造なら、追加の札は4枚になります。</p>
        <p>同じ管理会社でも駐車場名は本体に残し、交換する部分の寸法を統一すれば、札の予備を共有しやすくなります。契約や解約が決まったら、現地の全ての面とウェブの募集情報を同時に更新します。</p>
        <p>費用を比較するときは、面板・交換札・取付部材・現地施工・旧看板の撤去を分けて見ます。フェンスに付けるか支柱を新設するかで工事の範囲が変わります。</p>
        <Call slug={slug} placement="request" action={{href:base+"#contact",label:"駐車場の看板製作・現地施工を相談する"}}/>
      </>},
    ]}
    faq={[
      {q:"満車のときは電話番号を隠した方がいいですか？",a:"管理用の連絡先は残し、募集の状態だけを変えると、契約者や近隣の人が連絡できます。空き待ちを受け付けるなら、その旨も明記します。"},
      {q:"空きありの看板を車止めの位置に置いてもいいですか？",a:"駐車中に隠れやすい位置です。通りから見る募集案内と、区画の手前で確認する番号表示を分けて考えます。"},
      {q:"満車プレートだけ追加できますか？",a:"既存の表示を覆える範囲、面板の素材、取付構造、傷みの状態によります。本体が健全で札を安全に保持できるかを製作先に確認してください。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/guide/parking-sign",label:"全国看板施工・点検ナビ｜駐車場の看板・設置方法と表示例"},
      {href:"https://gc-sign.com/guide/parking-numbers",label:"全国看板施工・点検ナビ｜区画図と番号表示の位置"},
    ]}/>;
}
