import Image from "next/image";
import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { Memo } from "@/components/article/field-planners";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";

const slug = "outdoor-cable-protector-rental";
const road = "/products/road-material";
const cable = road + "/code-protector";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="マット・スロープ" heroAlt="夜の屋外イベントの通路と配線養生のイメージ"
    lead={<><strong>屋外でケーブルプロテクターを借りるときは、ケーブルの太さ、先端のプラグの大きさ、通路を横切る長さを測ります。</strong> 電線が直径15mmでも、外せないプラグが幅35mmなら、直径20mmの穴には端から通せません。配線済みなら、フタを開けて上から収めるタイプも候補です。</>}
    action={{href:cable+"#specs",label:"断面図とレンタル品番を確認する"}}
    sections={[
      {id:"types",heading:"ケーブルガードマット・コードプロテクター・スロープの違い",body:<>
        <p>「音響卓までのケーブルにマットを掛けたい」と頼まれたとき、最初に確認したいのは、配線する人と会場を設営する人のどちらが先に入るかです。設営時点ですでに両端を接続していると、端から通す製品を選んでも取り付けられない場合があります。</p>
        <Compare columns={["探している物","構造の見分け方","手配前に聞くこと"]} rows={[
          ["配線用の養生マット","上から覆うものや裏面に溝があるものなど、呼び名はさまざま","裏面の写真と断面を確認。ケーブルに直接荷重が掛からない構造か"],
          ["穴に通す巻物","長いゴム製の本体にケーブルを通す穴がある","線と端子が入るか。側面から入れられるか。余長をどう扱うか"],
          ["フタ付きガード","フタを開けて溝に収め、直線部と曲がり部をつなぐ","溝の寸法と数、連結の向き、端部や曲がりの部材"],
          ["専用スロープ","ガードを横切る方向の段差に対応する部材","本体の型式、取付側、段差、通行者に合うか。貸出対象か"],
        ]}/>
        <p>ケーブルプロテクター用スロープと、配線の向きを変えるコーナー部材は用途が異なります。希望するのが「車いすや台車で横切るための傾斜」なら、そのまま用途を伝えます。専用品の有無や通路の条件が合わなければ、配線ルートや通路を見直します。</p>
      </>},
      {id:"photos",heading:"屋外で使う配線保護材を写真で比較。φ20とφ40はどこの寸法？",body:<>
        <p>グリーンクロスがレンタル品番を掲載しているのは、下の標準タイプとワイドタイプです。フタ付きガードとコーナーは取扱例で、貸し出せるかは個別に確認してください。</p>
        <Options slug={slug} items={[
          {code:"4136-0501-08",image:"cable.webp",name:"コードプロテクター",detail:"貸出 4136-0501-08。穴径20mm、1巻10m。",path:cable+"#specs",label:"標準品の寸法"},
          {code:"4136-0502-05",image:"wide.webp",name:"ワイドタイプ",detail:"貸出 4136-0502-05。中央の穴径40mm、1巻4m。",path:cable+"#planner",label:"巻数を試算"},
          {code:"cable-guard",image:"cable-guard.webp",name:"フタ付きガード",detail:"900×500×55mm、約20kg。溝と接続部の寸法は別に確認。",path:road+"#code-cable-guard",label:"本体を見る"},
          {code:"cable-corner",image:"corner.webp",name:"コーナー部材",detail:"310×500×55mm、約3kg。既設品との連結可否を照合。",path:road+"#code-cable-guard-corner",label:"曲がり部を見る"},
        ]}/>
        <figure data-field-panel="" className="grid items-center gap-4 rounded-xl border border-emerald-900/15 p-4 sm:grid-cols-2">
          <SafetyGuideLink article={slug} placement="image-wide-profile" destination={"https://gc-anzen.com"+cable+"#specs"} className="relative block aspect-[3]">
            <Image src="/images/field-planning/profile.webp" alt="ワイドの断面図。中央の穴は直径40mmで左右は各20mm" fill sizes="(max-width:640px) 85vw, 480px" className="object-contain"/>
          </SafetyGuideLink>
          <figcaption className="text-base leading-7"><strong>中央はφ40、左右は各φ20。</strong> 40mmは中央の穴径です。3本とも直径40mmの線を通せるという意味ではありません。線の太さが穴径と同じときも、通すための余裕を確認します。</figcaption>
        </figure>
        <h3>現場写真は3枚あると相談しやすい</h3>
        <p>1枚目はケーブルの外径、2枚目はプラグの最も太い部分を寸法と一緒に撮ります。3枚目は通路全体を写し、歩行者が来る向き、台車が曲がる位置、段差や水たまりの位置を伝えます。既設品に継ぎ足すときは、連結部の写真と品番も添えましょう。</p>
      </>},
      {id:"length",heading:"離れた2か所に2mと6m。合計8mなら4m巻を2巻で足りる？",body:<>
        <p>受付側に2m、ステージ脇に6mの配線を保護する例です。切断せずに離れた場所で別々の巻物を使うと仮定し、各区間の長さを1巻の長さで割って区間ごとに端数を切り上げます。</p>
        <Compare columns={["条件","受付側2m／ステージ脇6m","数量の目安"]} rows={[
          ["ワイド4m巻","1巻と2巻。6m側に継ぎ目が生じる","計3巻。合計8mだけで割ると1巻不足"],
          ["標準10m巻","どちらも1巻ずつ必要","計2巻。受付側は8mの余りが出る"],
        ]}/>
        <Example><strong>数量の試算と、現場に納まるかの確認は別です。</strong>
          <p>8m余った分をどこへ逃がせるか、途中でつなげられるかは製品と会場次第です。レンタル品を無断で切らず、切断・固定・接続条件が合わないときは短い連結式や別の経路を相談しましょう。</p>
        </Example>
        <p>公式の試算欄で「レンタル」を選び、横断箇所を分けて入力すると、手持ち品と予備を含めて巻数を確認できます。太い線が通らない場合は、巻数が少なくても標準品を選べません。</p>
        <Call slug={slug} placement="lengths" action={{href:cable+"#planner",label:"自分の会場の長さで貸出巻数を試算"}}/>
      </>},
      {id:"outdoor",heading:"車両・台車が通るときと、屋外で雨が降るときの確認",body:<>
        <p>屋外用という表示だけでは車両の通行可否は分かりません。昼は歩行者しか通らない場所でも、設営日には搬入車、終了後には機材を積んだ台車が通ることがあります。開場前と撤収時を含め、最も条件が厳しい時間帯を伝えてください。</p>
        <Compare columns={["場面","記録すること","確認する相手と内容"]} rows={[
          ["設営・撤収","車種、積載時の荷重、タイヤや車輪、旋回と往復回数","貸出元と機材担当に製品の使用条件を照会。適合確認前には通さない"],
          ["開場中","通路幅、車いす・ベビーカーの経路、端部の段差","会場管理者と段差を避ける経路やスロープの適合を確認"],
          ["雨天・夜間","水が集まる所、接続部の場所、照明を落とす時間","配線担当に屋外使用・防水条件を、会場担当にずれや段差の点検方法を確認"],
        ]}/>
        <p>配線カバーだけで接続部の防水や電気的な安全が保証されるわけではありません。経路を変えて横断そのものを減らせないかも含め、施工・電源担当者と事前に調整します。</p>
        <NextGuide slug="event-security-camera-rental">会場のカメラを設置する前に電源と本部の回線を確認する</NextGuide>
      </>},
      {id:"request",heading:"見積もりで聞くのは賃料、部材、搬入・返却の条件",body:<>
        <p>会期が1日でも、前日に音響設備を入れるなら保護材もその時点で必要です。搬入時刻、配線を外せる時刻、返却できる日を伝え、最低貸出期間、送料、回収方法まで同じ条件で比べます。</p>
        <div data-field-panel="" className="rounded-xl bg-emerald-50 px-4 pb-5">
          <Memo text={["屋外のケーブル保護材のレンタルを相談します。","会場・納品日時・返却予定（　）","横断箇所ごとの長さ・路面・曲がり（　）","線の外径と本数、端子の最大幅と高さ（　）","配線済みか、両端を外せるか（　）","通行者・車種・荷重・車輪・通行回数（　）","スロープの要否、既設の品番・写真（　）","適合する製品の貸出単位、必要部材、固定と返却の条件を教えてください。"].join("\n")}/>
          <div className="mt-4"><Call slug={slug} placement="request" action={{href:cable+"#order",label:"グリーンクロスで配線保護材を相談する"}}/></div>
        </div>
      </>},
    ]}
    faq={[
      {q:"ケーブルガードの溝数だけで選べますか？",a:"同じ溝数でも内寸やフタの形、連結方法が違います。一本ずつの外径と必要な余裕、配線上の制約を確認し、フタが無理なく閉じるものを選びます。"},
      {q:"ケーブルプロテクターのレンタルは1か所分から相談できますか？",a:"グリーンクロスでは1か所から相談できます。必要な長さ、期間、納品場所を伝え、貸出単位と在庫、配送条件を確認してください。"},
      {q:"ケーブル用のスロープだけ追加できますか？",a:"既設品の型式、両端と側面の写真、通したい台車などの情報を用意し、適合品の有無と貸出可否を確認してください。段差用の汎用スロープが付くとは限りません。"},
    ]}
    sources={[
      {href:cable,label:"グリーンクロス｜コードプロテクターの断面図・貸出品番・必要巻数"},
      {href:road,label:"グリーンクロス｜ケーブルガードとコーナー部材の仕様"},
      {href:"/articles/cable-protector-rental",label:"グリーンクロス｜仮設配線の保護材と通行条件"},
    ]}/>;
}
