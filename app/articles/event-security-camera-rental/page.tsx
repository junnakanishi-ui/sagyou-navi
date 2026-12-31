import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { Memo } from "@/components/article/field-planners";

const slug = "event-security-camera-rental";
const hire = "/events/camera-rental";
const cameras = "/products/surveillance-camera/";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="本部で" heroAlt="屋外イベントの受付と入場待機列のイメージ"
    lead={<><strong>イベント本部から入口と待機列の最後尾を同時に見たいときは、まず会場図に「見続けたい範囲」を二つ描きます。</strong> 両方が必要な大きさで1画面に収まれば定点1台、曲がり角の先で列が見えなくなるなら別の視点が必要です。巡回班が持つカメラは分けて数えます。</>}
    action={{href:hire+"#compare",label:"会場向けのレンタル機種を比べる"}}
    sections={[
      {id:"plan",heading:"イベントのカメラレンタルで、会場運営と記録撮影はどう違う？",body:<>
        <p>「本部でも入口の様子が分かるようにしたい」という依頼なら、現地の映像を離れた場所で確認できる監視カメラが候補です。ステージの配信や記念映像の撮影には、音声、映像出力、編集など別の条件があるため、最初に用途を伝えてください。</p>
        <Compare columns={["運営の疑問","画面で確認する場所","現地との連絡"]} rows={[
          ["列が通路にかかっていないか","列の最後尾と、通行用に空けた境界を一緒に見る","列が伸びたときに誰へ連絡し、どこへ案内するか"],
          ["受付のどこで滞っているか","受付前の分岐と各窓口の列","スタッフを移動させる判断を誰がするか"],
          ["退出方向が分かりにくくないか","出口から次の分岐までの人の流れ","現地の案内係が見ている状況と照合"],
          ["巡回班から応援要請が来た","担当者の位置と、その時点の周囲","無線などで場所と状況を伝える手順を併用"],
        ]}/>
        <p>入口を拡大した瞬間に最後尾が映らなくなるなら、「ズームがあるので1台」とは決められません。カメラには死角や通信遅延があります。警備員の配置や現地での確認は主催者と警備担当が別に計画します。</p>
        <NextGuide slug="event-queue-guidance-equipment">待機列が伸びたときの案内と区画の切り替えを考える</NextGuide>
      </>},
      {id:"views",heading:"マルシェの例で数える、定点カメラと巡回用カメラの台数",body:<>
        <p>入場口が一つ、角を曲がった先に受付がある屋外マルシェを想定します。巡回は午前班と午後班が同じ区域を引き継ぎます。必要な映像を時刻ごとに並べると、同時に必要な機材と、交代で使える機材が分かります。</p>
        <figure className="rounded-xl bg-stone-50 p-4 sm:p-6">
          <figcaption className="mb-4 font-bold">本部で確認する映像の時間割（例）</figcaption>
          <div className="grid grid-cols-3 gap-2 text-center text-sm leading-6 sm:text-base">
            {["開場直後","開催中","退場時"].map(time => <strong key={time}>{time}</strong>)}
            {["入口の列","入場口","同じ門の出口"].map(text=><span key={text} className="rounded-md bg-emerald-900 p-2 text-white">{text}</span>)}
            {["受付前の列","受付前の分岐"].map(text=><span key={text} className="rounded-md bg-teal-200 p-2 text-teal-950">{text}</span>)}
            <span className="rounded-md border border-dashed border-stone-400 p-2">受付終了</span>
            <span className="rounded-md bg-amber-100 p-2">巡回・午前</span><span className="rounded-md bg-amber-100 p-2">交代</span><span className="rounded-md bg-amber-100 p-2">巡回・午後</span>
          </div>
          <p className="mt-4 text-sm leading-6">上の2段が定点、下の1段が装着型です。門の位置と撮影範囲が変わらず、巡回は1班ずつ活動する想定です。</p>
        </figure>
        <p><strong>この例では定点2台、巡回用1台の計3台が出発点です。</strong> 受付が終わる時間帯も、貸出中の機材は3台です。巡回班の引き継ぎで2班が別々に活動する時間がある場合や、途中で充電が必要な場合は追加の本体や給電方法を確認します。</p>
        <Call slug={slug} placement="views" action={{href:hire+"#views",label:"マラソン・フェスなどの会場別事例を見る"}}/>
      </>},
      {id:"models",heading:"Wi-Fiがない会場、電源がない会場で選ぶ機種",body:<>
        <p>会場のWi-Fiが使えなくても、設置位置に電源があり、対応する携帯回線がつながれば、LTE対応のカメラを検討できます。電源も取れない場所では、設置したまま使う時間、日照、充電のために回収できる時間を確認します。</p>
        <Options slug={slug} items={[
          {code:"go-ptz",image:"/images/articles/construction-site-closure-security-camera/safie-go-ptz-plus.jpg",name:"Safie GO PTZ Plus",detail:"電源とLTEを使う定点型。本部から方向やズームを変えて確認。",path:cameras+"safie-go-ptz-plus",label:"旋回型の仕様"},
          {code:"pocket2",image:"safie-pocket2-plus.jpg",name:"Safie Pocket2 Plus",detail:"巡回スタッフの装着用。LTE・内蔵電池。交代と充電の予定を照合。",path:cameras+"safie-pocket2-plus",label:"装着型の仕様"},
          {code:"sp001",image:"gk-sp001-sakutto.jpg",name:"さくっとSP",detail:"GK-SP001。ソーラー式で動体検知録画。アプリで現地を確認する候補。",path:cameras+"gk-sp001-sakutto",label:"電源の条件"},
          {code:"go-180",image:"safie-go-180.jpg",name:"Safie GO 180",detail:"電源とLTEを使い、水平180°を撮影。広い入口を写したいときの追加候補。",path:cameras+"safie-go-180",label:"広角型の仕様"},
        ]}/>
        <p>イベント向けに紹介されているのは最初の3機種です。広角型を含め、希望日数での貸出や、同じ画面に並べられる組み合わせを確認してください。特に「さくっとSP」はスマートフォンやタブレットのアプリで確認する機種です。本部PCで常に見続けたい場合は、その条件を先に伝えます。</p>
        <Example><strong>本部テントには、別にインターネット回線がありますか？</strong>
          <p>カメラ側のLTE契約に、本部PCの通信まで含まれるとは限りません。前日は本番と同じ端末・回線・閲覧権限を使い、複数の映像を開いて現地と時刻を照合します。来場者が増えた時間帯の通信状況は変わるため、映像が止まった場合の代替連絡も決めます。</p>
        </Example>
        <Call slug={slug} placement="desk" action={{href:hire+"#control-room",label:"本部PC・モニターの準備を確認する"}}/>
        <NextGuide slug="outdoor-cable-protector-rental">電源ケーブルが来場者の通路を横切る場合の養生</NextGuide>
      </>},
      {id:"test",heading:"設営日に試すことと、来場者への案内",body:<>
        <p>試し撮りではスタッフに最後尾の目印を持って移動してもらい、本部から見えなくなる地点を確認します。入口の看板やテントが立つ前後で、同じ位置から見える範囲が変わることがあります。</p>
        <Compare columns={["時点","試すこと","記録すること"]} rows={[
          ["設営前","会場管理者と設置・撮影の範囲を確認","利用目的、映像を見る担当者、保存・削除の手順、問い合わせ先"],
          ["設営後","案内板やテントを置いた状態で撮影","見えない地点と、その場所を担当するスタッフ"],
          ["開場前","本部でライブ映像と録画の再生を確認","機器名と画面の対応、連絡先、通信が途切れた場合の手順"],
          ["撤収時","機材・記録媒体・貸出端末を点検","返却前のデータ処理、閲覧権限の解除、返却担当"],
        ]}/>
        <p>映像から個人が識別できる場合は、個人情報の取り扱いが関係します。撮影の目的と範囲を主催者と整理し、来場者が撮影に気づけるよう入口などで案内します。防犯や混雑確認のために撮った映像を広報に転用したい場合は、事前に利用目的や必要な手続きを確認してください。</p>
      </>},
      {id:"order",heading:"1日だけのイベントでも、受取日から返却日まで伝える",body:<>
        <p>土曜開催で、金曜に設置テスト、月曜に返送するなら、開催日と機材を確保したい期間は異なります。最低貸出期間、通信・録画プラン、本体以外の取付金具、モニター、配送や設置作業の費用を分けて聞くと、見積もりを比較できます。</p>
        <div className="rounded-xl bg-emerald-50 px-4 pb-5" data-field-panel="">
          <Memo text={["イベントの運営本部で会場映像を確認するためのレンタル相談です。","会場・開催日時（　）／受け取り・テスト・返却日（　）","同時に見たい場所（　）／同時に動く巡回班（　）","取付場所・電源・携帯回線の状況（　）","本部PC・モニター・回線（　）／閲覧人数（　）","録画したい時間と保存日数（　）／設置撤去の希望（　）","貸出できる機種と付属品、費用の内訳を教えてください。"].join("\n")}/>
          <div className="mt-4"><Call slug={slug} placement="request" action={{href:hire+"#planner",label:"会場図をもとにカメラのレンタルを相談"}}/></div>
        </div>
      </>},
    ]}
    faq={[
      {q:"イベント会場のカメラは来場者数から台数を決められますか？",a:"同じ来場者数でも、入口や受付の数、曲がり角、見たい範囲が異なります。同時に見たい場所と、同時に動く巡回班を書き出し、試し撮りで必要な画面を確認します。"},
      {q:"屋外で電源がない場合、ソーラー式で一日中監視できますか？",a:"日照、蓄電状態、通信容量、ライブ視聴時間に左右されます。常時録画と連続視聴も異なるため、必要な時間と端末を伝えて機種ごとに確認します。"},
      {q:"ステージのライブ配信にも使えますか？",a:"ここで扱うのは運営や警備向けの映像確認です。観客向けの配信や収録には、対応する出力や音声、回線、配信許諾などを別に確認してください。"},
    ]}
    sources={[
      {href:hire,label:"グリーンクロス｜イベント会場の監視カメラレンタル"},
      {href:cameras+"safie-go-180",label:"グリーンクロス｜Safie GO 180の電源・通信と画角"},
      {href:"https://safie.jp/go/",label:"セーフィー｜Safie GOシリーズ"},
      {href:"https://safie.jp/pocket2/",label:"セーフィー｜Safie Pocketシリーズ"},
      {href:"https://www.ppc.go.jp/files/pdf/camera_QA.pdf",label:"個人情報保護委員会｜カメラに関するQ＆A"},
    ]}/>;
}
