import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { delivery, steps, tire } from "@/components/article/workplace-products";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import Image from "next/image";

const slug = "warehouse-delivery-reception-sign";
const signs = "https://gc-sign.com/guide/directional-sign";
const aisle = "/solutions/factory-aisles";
export const metadata = planningMetadata(slug);

function Route() {
  return <figure data-field-panel="" className="rounded-2xl border border-emerald-800/15 bg-[#f2f6f4] p-4 sm:p-7">
    <figcaption className="mb-4 text-center text-sm font-bold text-emerald-950 sm:text-lg">北門から入り、受付後に行き先が決まる倉庫の案内例</figcaption>
    <div className="mx-auto max-w-xl text-center text-sm font-bold leading-relaxed sm:text-base">
      <div className="grid grid-cols-2 items-stretch gap-3">
        <p className="rounded-lg bg-[#163b32] p-3 text-white">入荷　A棟<br/>A01 〜 A06</p>
        <p className="rounded-lg bg-[#214365] p-3 text-white">出荷　B棟<br/>B01 〜 B04</p>
      </div>
      <div aria-hidden className="mx-auto flex w-1/2 justify-between text-3xl text-emerald-900"><span>↖</span><span>↗</span></div>
      <p className="mx-auto w-fit rounded-lg border border-emerald-900 bg-white px-5 py-2">呼び出し後に分岐へ</p>
      <div aria-hidden className="text-2xl">↑</div>
      <p className="rounded-lg bg-amber-200 px-3 py-3 text-amber-950">待機場 W1 〜 W4　｜　受付窓口</p>
      <div aria-hidden className="text-2xl">↑</div>
      <p className="inline-block border-b-4 border-emerald-900 px-5 pb-1">北門　納品・集荷車入口</p>
    </div>
    <p className="mt-4 text-center text-sm leading-6">下から上へ読みます。案内の順番を示す模式図で、車路や駐車位置の設計図ではありません。</p>
  </figure>;
}

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="バースの案内文例" heroAlt="荷下ろし場所の上部に番号を表示した物流倉庫のイメージ"
    lead={<><strong>納品車が受付を通り過ぎるときは、入口から見える「納品受付 →」の先に、トラックをどこに止めるかが書いてあるか確認してください。</strong> 運転者が歩いて向かう窓口と、車で向かう待機場所。目的地が二つあるときは、矢印に対象を添えると迷いにくくなります。</>}
    action={{href:delivery+"#approach",label:"搬入口の看板例を見る"}}
    sections={[
      {id:"wording",heading:"納品受付の看板に何を書く？ 受付方法別の文例",body:<>
        <p>「受付はこちら」と書いた矢印が事務所を指していても、そこまで車で入れるとは限りません。場内でよく聞かれる質問が「トラックはどこに置きますか」なら、入口には車両の行き先を先に示します。</p>
        <Compare columns={["受付方法","車両入口の表示例","到着後に読む表示例"]} rows={[
          ["窓口で受付","納品車 → 第1待機場","駐車後は歩行者通路から入荷受付へ"],
          ["車内で受付","予約車 → 待機場W","停車後に予約番号を入力。呼び出しまで車内待機"],
          ["入荷・出荷が別","納品車 ← A棟受付　集荷車 → B棟受付","A棟 入荷受付　納品書をご用意ください"],
          ["予約の有無で別","予約車は青の受付へ／予約のない方は守衛室へ","当日受付　会社名と納品先をお知らせください"],
        ]}/>
        <p>例文の矢印、停車位置、持ち物は仮の設定です。予約案内メールに「荷受事務所」、構内に「検品所」、窓口に「入荷受付」とあるなら、まず名称を一つにそろえます。行き先が同じでも、初めて来る人には別々の建物に見えます。</p>
        <Example><strong>早着車が増えたときの表示例</strong><p>「受付開始 8時30分／入場可能な時間は予約票をご確認ください」。受付時刻と入構可能時刻が違う場合は両方を明示し、早く着いた場合の連絡先や指定待機場所は配車時にも伝えます。門前の路上待機を前提にしない運用にします。</p></Example>
      </>},
      {id:"layout",heading:"搬入口・待機場・受付・バースの案内をどこで分けるか",body:<>
        <p>バースはトラックを着けて荷物を積み降ろす場所です。受付後にバースが指定される運用なら、入口で全バースの地図を読ませるより、まず待機場所を知らせる方が次の行動を選びやすくなります。</p>
        <Route/>
        <p>この例では、入口は「車でどこへ」、待機場は「どう受付するか」、受付の先は「どの棟へ」、最後に「どの扉か」を示します。行き先を決める前の位置から、次の表示が読めるかを現地で確かめます。</p>
        <SafetyGuideLink article={slug} destination={delivery+"#visibility"} placement="image-gate" className="mx-auto block max-w-2xl overflow-hidden rounded-xl bg-emerald-950 text-white">
          <Image width={800} height={450} className="h-auto w-full" src="/images/logistics/gate.webp" alt="A棟とB棟でバースの番号範囲を分けた分岐看板のイメージ"/>
          <span className="block p-4 text-center text-base font-bold">車両で案内が隠れるときの看板配置を見る ↗</span>
        </SafetyGuideLink>
        <p>写真は棟ごとに番号の範囲を分ける別の例です。荷物を積んだ車が並ぶ時間帯と、待機車がいない時間帯の両方で、矢印の向きや隠れ方を比べます。</p>
      </>},
      {id:"number",heading:"バース番号と待機番号が同じ「3番」になっていませんか？",body:<>
        <p>待機場に3番、A棟にもB棟にも3番がある倉庫では、電話で「3番へ」と伝えるだけでは場所を特定できません。「待機W3から入荷A03へ」のように、待機位置と荷下ろし位置を別の記号で呼びます。</p>
        <p>A棟が6口、B棟が4口なら、扉の番号板は合計10枚。構内2方向から見せる分岐案内を両面にする場合は、表示面が2面でも、板の枚数は取付方法で変わります。扉、待機枠、案内板を分けて数えると、見積もりの内訳を比べられます。</p>
        <Call slug={slug} action={{href:delivery+"#tool",label:"棟別にバース番号表を作る（無料）"}} placement="dock-list"/>
      </>},
      {id:"size-note",heading:"受付で「03番」と伝えた後、最後の曲がり角から見える？",body:<>
        <p>受付から正面に見える番号も、車両の通路からは横向きに見えることがあります。例えば手前に01〜04、建物の裏に05〜08があるなら、棟の手前で「01〜04 直進」「05〜08 右折」と振り分け、各扉には該当する番号だけを示します。</p>
        <p>訪問者から「番号がない」と言われるのが荷下ろし中だけなら、シャッターを上げると隠れる位置に書いていないかを確かめます。前の車が停まって柱の表示を隠している可能性もあります。</p>
        <Call slug={slug} placement="read-7" action={{href:"https://gc-sign.com/enterprise/logistics-signs#visibility",label:"トラックで隠れにくい表示の配置例を見る"}}/>
        <NextGuide slug="warehouse-shutter-bay-number">開口の上とシャッター面で、番号の見え方を比較</NextGuide>
      </>},
      {id:"replace",heading:"当日の変更は差し替え式、変わらない行き先は常設看板へ",body:<>
        <p>「本日の入荷受付はB棟」のような案内を毎回貼り直す場合は、通常の案内が残る場所を洗い出します。古い矢印と新しい矢印を同じ視野に残すと、どちらが有効か判断できません。</p>
        <Compare columns={["表示場所","変わる内容","選び方"]} rows={[
          ["門・分岐","棟の増設や入場ルートの変更","遠くからの見え方と屋外の設置条件を踏まえた固定看板"],
          ["受付窓口","締め時刻、臨時休業、受付手順","室内の差し替え式スタンド。更新担当者と撤去時刻を決める"],
          ["バース上部","扉の番号・用途","シャッターを開けた後にも残る表示面。改番する場所は交換単位を確認"],
        ]}/>
        <NextGuide slug="reception-sign-stand">受付窓口の案内をA3・A4で差し替えるスタンド8機種</NextGuide>
        <Call slug={slug} action={{href:signs+"#premises",label:"工場や物流施設の誘導看板の作り方を見る"}} placement="route"/>
      </>},
      {id:"walk",heading:"受付へ向かう人がフォークリフトの通り道を横切る場合",body:<>
        <p>新しい窓口を決める前に、運転者が降車してから受付へ着くまでを図面でたどります。フォークリフトの作業範囲と重なる場合は、管理者と歩行経路、作業時間、区画方法を先に検討してください。矢印を増やすだけでは接触リスクは解消できません。</p>
        <Options slug={slug} items={[
          {code:"cross",image:"/images/logistics/stop100.webp",name:"待機枠の車止め",detail:"固定式のブロックを交換するときの確認箇所。",path:"/solutions/parking/wheel-stop#compare",label:"固定式を見る"},
          {code:"move",image:"/images/logistics/pair.webp",name:"荷役時の輪止め",detail:"車に積むものと拠点の予備を区別。",path:tire+"#compare",label:"輪止めを見る"},
          {code:"steps",image:"/images/logistics/alumi.webp",name:"荷台の昇降具",detail:"高さと取り付け側の寸法を確認。",path:steps+"#specs",label:"昇降具を見る"},
          {code:"dock",image:"/images/logistics/dock.webp",name:"バース番号板",detail:"番号の付け替えや施工費の違い。",path:delivery+"#cost",label:"費用の内訳へ"},
        ]}/>
        <Call slug={slug} action={{href:aisle+"#loading",label:"荷受け中だけ通路を区切る安全用品を見る"}} placement="loading"/>
      </>},
      {id:"parts-8",heading:"倉庫名が変わったのに、納品書には旧社名が残っている場合",body:<>
        <p>例えば納品書が「東町配送センター」、門柱が「東町物流センター」なら、運転手が別の建物と考えて通り過ぎることがあります。名称の移行期間は、最初の分岐で新旧の名前を一緒に扱います。</p>
        <p>門柱の銘板を新しくしても、受付の表示や構内の棟名が古いままでは迷いが残ります。固定の社名板と、一時的な旧名称の案内を別に考えると、後から旧名だけ取り下げられます。</p>
        <Call slug={slug} placement="parts-8" action={{"href":"https://gc-sign.com/services/production/etched-nameplate#examples","label":"入口の社名板と文字の見え方を確認する"}}/>
        <NextGuide slug="apartment-nameplate-replacement">既存の銘板を交換するときの寸法と壁の跡を見る</NextGuide>
      </>},
    ]}
    faq={[
      {q:"門柱の社名と受付の名称は統一すべきですか？",a:"正式な施設名に加え、納品先の書類で使われる名称も確認します。棟や受付が複数ある場合は、行き先の名前を明記します。"},
      {q:"入荷用と出荷用で同じバースを使う場合は？",a:"バース番号は場所の目印として固定し、用途は時間帯で差し替える方法があります。受付で案内する呼び名と現地の表示を合わせてください。"},
      {q:"搬入口と納品受付の看板は1枚にまとめてもよいですか？",a:"同じ場所に向かう場合はまとめられます。車が入る門と、人が受付する窓口が別なら「納品車入口」と「徒歩で受付へ」を分け、対象が分かるようにします。"},
      {q:"表示を外国語でも作るときに優先する内容は？",a:"受付、待機、入荷・出荷など行動が変わる言葉と、共通で読める棟名・番号を先にそろえます。利用者に合わせた訳語を現場で確認し、矢印と番号を埋もれさせないようにします。"},
      {q:"一時的に使えないバースがある場合は？",a:"その扉の前と、そこへ曲がる手前の両方で案内します。予約システムや呼び出し側の番号も停止し、使用再開時は表示と予約枠を一緒に戻します。"},
    ]}
    sources={[{href:delivery,label:"全国看板施工・点検ナビ「物流倉庫のバース番号看板」"},{href:aisle,label:"グリーンクロス「工場・物流倉庫の通路区画と床面表示」"},{href:"https://www.funadu.co.jp/business/warehouse/warehouse-drivers/",label:"舟津産業「搬入ドライバーの皆様へ」受付手順を公開している事例"}]}/>;
}
