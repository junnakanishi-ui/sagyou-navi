import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards, stands } from "@/components/article/stock-cards";

const slug = "shop-entrance-change-sign";
const notice = "https://gc-sign.com/guide/construction-notice";
const store = "https://gc-sign.com/guide/store-renovation-sign";
const route = "/cases/renovation";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="矢印看板" heroAlt="工事区画に入口の案内表示を設けたイメージ"
    lead={<><strong>工事中も営業する店では、貼り紙の最初に「営業中」と「今使える入口」を書きます。</strong> いつもの入口には変更のお知らせ、曲がり角には矢印、仮入口には店名を出すと、初めて来た方も途中で迷いにくくなります。</>}
    action={{href:notice+"#tool",label:"入口変更の貼り紙を編集・印刷する"}}
    sections={[
      {id:"wording",heading:"入口変更のお知らせ例文。店舗の営業中・時間変更・工期延長",body:<>
        <p>「ご迷惑をおかけします」から始めると、急いでいる人には営業しているかどうかが伝わりません。入口の前で知りたいことを大きく、詳しい工事内容や問い合わせ先をその下に置きます。以下は架空の店舗の記入例です。</p>
        <figure className="overflow-hidden rounded-xl border-2 border-emerald-900 text-center">
          <figcaption className="bg-emerald-900 p-3 font-bold text-white">旧入口に掲示する例</figcaption>
          <div className="space-y-3 p-5">
            <p className="text-2xl font-black text-emerald-950 sm:text-4xl">改装中も営業しています</p>
            <p className="inline-block rounded bg-yellow-300 px-4 py-3 text-xl font-black sm:text-3xl">お客様入口は右へ →</p>
            <p className="font-bold">建物の角を曲がり、青いひさしの下へお進みください。</p>
            <p className="text-sm">正面入口の閉鎖期間　6月3日〜6月10日<br/>営業時間　10時〜18時　あおば商店</p>
          </div>
        </figure>
        <p>「右」はこの表示を見る人からの向きです。右へ進めない位置や反対側から来る人に、この例をそのまま使うと逆方向を案内します。実際の仮通路と目印を確認してから印刷します。</p>
        <Compare columns={["変更点","見出しの例","下に添える一文"]} rows={[
          ["一部の入口だけ閉鎖","営業中｜北口をご利用ください","6月10日まで南口は工事のため閉鎖しています。北口は薬局の隣です。"],
          ["開店時間も変更","本日は午後1時開店です","午前中は店内工事のためお休みします。開店後は東側の入口をご利用ください。"],
          ["閉鎖を延長","正面入口の閉鎖を6月14日まで延長します","期間中は引き続き駐車場側の入口からお入りください。営業時間に変更はありません。"],
        ]}/>
        <p>近隣住民に工事時間や音の出る日を知らせる文書は、お客様の向き先を伝える貼り紙と分けると読みやすくなります。営業日と工事日が一致しない場合は、何の期間かを日付の前に書きます。</p>
        <Call slug={slug} placement="examples" action={{href:notice+"#examples",label:"営業案内と近隣向けの文例を見比べる"}}/>
      </>},
      {id:"arrows",heading:"矢印看板は何枚必要？ 駐車場と歩道から別々に来る店の例",body:<>
        <p>駅から歩く人は正面入口に向かい、駐車場から降りた人は建物の反対側を通る店を想定します。仮入口へ向かう最後の角は共通ですが、角へ入る方向が違います。</p>
        <ol className="grid gap-3 sm:grid-cols-2">
          {[
            ["正面入口","営業中・お客様入口は右へ →","閉店と誤解されないよう、営業状況を先に。"],
            ["駐車場からの歩行経路","← お客様入口","車を降りた人の目線で、歩く方向を案内。"],
            ["合流後の曲がり角","入口は青いひさしの下 →","いつ曲がるか迷う場所に次の目印を表示。"],
            ["仮入口の扉","あおば商店 お客様入口","矢印を終え、入ってよい扉と分かる表示に。"],
          ].map(([where,words,detail],i)=><li key={where} className="rounded-xl bg-emerald-50 p-4">
            <p className="text-sm font-bold text-emerald-900">{i+1}　{where}</p>
            <p className="my-2 text-lg font-black">{words}</p>
            <p className="text-sm leading-6">{detail}</p>
          </li>)}
        </ol>
        <Example><strong>この例は4か所、片面表示なら計4面です。</strong>
          <p>合流する前にそれぞれ違う方向から同じ看板を見るなら、その1か所だけで2面が必要になることがあります。両面の矢印は、表裏それぞれを見る位置から決めます。左右を一律に反転しても、歩く経路に合うとは限りません。</p>
        </Example>
        <NextGuide slug="temporary-parking-guidance-signs">車で入る人向けの駐車場案内と満車表示を分けて考える</NextGuide>
      </>},
      {id:"equipment",heading:"貼り紙で足りる場所と、立て看板や仮囲いが必要な場所",body:<>
        <p>ガラス扉に貼る紙は、扉が開いたときに隠れないか確認します。工事で外壁が覆われるなら、離れた所からも店名や営業状況を読み取れるよう、施工担当者と仮囲いへの表示を検討します。</p>
        <Options slug={slug} items={[
          {code:"gks4",image:"/images/floor-signs/1105-0701-04.jpg",name:"歩行者通路",detail:"ニューコーンサイン GKS-4。板だけか、専用キャップ付きかを確認。",path:"/products/color-cone#code-1105-0701-04",label:"表示板の仕様"},
          {code:"sl",image:"/images/floor-signs/985.jpg",name:"SL立看板",detail:"通路が変わる場所の案内に。表示面と枠のほか、脚が出る範囲も確認。",path:route+"#scene-route-item-3",label:"立看板の例"},
          {code:"fence",image:"/images/floor-signs/1454.jpg",name:"仮設フェンス",detail:"作業エリアと利用者の経路を分ける構成を図で確認。",path:route+"#scene-route",label:"配置図を見る"},
          {code:"panel",image:"/images/floor-signs/platwall.jpg",name:"プラットウォール",detail:"PVC製の仮囲い。設置条件や出入口の構成は工事担当者と確認。",path:"/products/enclosure#models",label:"仮囲いを比較"},
        ]}/>
        <p>お客様に方向を知らせる看板と、工事区画への立ち入りを防ぐ設備では役割が異なります。避難経路、通路幅、車いすの通行、工事車両の動線は施工者・施設管理者と確認し、承認された経路を表示します。</p>
        <Call slug={slug} placement="temporary" action={{href:store+"#temporary",label:"店頭や仮囲いに出す営業案内の例を見る"}}/>
      </>},
      {id:"layout-choice",heading:"ガラス扉の内側から「入口はこちら」を見せる場合",body:<>
        <p>店内で右を指している矢印が、店の外からは左に見えることがあります。仕上がりを確認する人は、実際にお客様が近づく位置に立ちます。とくに、入口が駐車場側と歩道側に分かれるときは、同じ矢印を2か所に流用できるとは限りません。</p>
        <Example><p>外から見て右隣の扉へ誘導するなら「営業中　入口は右隣です →」。ドアを開けると案内が重なって読めなくなる場合は、動かない袖ガラスや自立式の案内板で位置を再検討します。</p></Example>
        <p>施工する場合はガラスの種類と熱割れの可能性を確認します。工事終了後に剥がす範囲も決めておくと、常設の店名まで貼り直す手間を避けられます。</p>
        <Call slug={slug} placement="layout-8" action={{href:"https://gc-sign.com/guide/cutting-sheet#remove",label:"窓の文字を剥がす作業と貼り替え方法を見る"}}/>
        <NextGuide slug="window-sign-inside-outside">内貼りで反転する文字と矢印を図で確認する</NextGuide>
        <NextGuide slug="cutting-sheet-squeegee-felt">貼り替え用のスキージーとフェルトを比較する</NextGuide>
      </>},
      {id:"inside",heading:"館内の通路で行き先が日ごとに変わる場合",body:<>
        <p>日中だけ別の入口を使うなら、時間帯に合わせて紙を入れ替えられる屋内用スタンドが候補です。以下は常磐精工のA3用。床に置く台座と表示面の両方が、人の通る範囲に出ない位置を選びます。屋外や雨が吹き込む場所には使いません。</p>
        <StockCards slug={slug} items={stands.a3}/>
        <NextGuide slug="reception-sign-stand">A4の低いタイプも含めて、全高と縦横を比較する</NextGuide>
        <h3>入口を元に戻す日も、同じ順に歩いて確認する</h3>
        <p>入口の切り替えが済んだのに、駐車場の旧案内だけが残ると、仮入口まで回ったお客様が引き返すことになります。閉鎖日と再開日の両方で、正面と駐車場から一度ずつ歩き、矢印が最後の扉までつながっているか確かめてください。</p>
        <Call slug={slug} placement="access" action={{href:route+"#scene-route",label:"改修現場の仮通路と安全用品を見る"}}/>
      </>},
      {id:"parts-9",heading:"店名の変更と入口の移動が同じ日に重なったら",body:<>
        <p>以前の店名を頼りに来る人は、入口の矢印だけでは自分の目的地かどうか判断できません。例えば「旧・東町薬局は、みどり薬局に名称を変更しました。営業中の入口は建物右側です」と、店名と入口の両方を伝えます。</p>
        <p>仮の案内を外す日は、入口の移動が終わる日と旧店名の案内が不要になる日に分けて考えます。壁の社名板を付け替える場合は、取り外した後の補修と新しい板の取付日も確認します。</p>
        <Call slug={slug} placement="parts-9" action={{"href":"https://gc-sign.com/services/production/etched-nameplate#choices","label":"社名とロゴの仕上がりを比較する"}}/>
        <NextGuide slug="apartment-nameplate-replacement">店名板を小さくすると壁の跡が残る理由</NextGuide>
      </>},
    ]}
    faq={[
      {q:"旧店名は新しい看板に入れる必要がありますか？",a:"一時的な併記で足りる場合は、差し替えできる案内に旧名を載せる方法があります。新しい常設表示には正式な名称を使います。"},
      {q:"案内の矢印を剥がした後は何を確認しますか？",a:"元の入口が使えることに加えて、迂回路の途中に古い矢印が残っていないかを両方向から確認します。常設案内と営業時間の表示も元の位置で読めるか確かめます。"},
      {q:"工事中も営業する場合、入口に何を書けばいいですか？",a:"営業していること、利用できる入口、進む方向を大きく示します。その下に変更期間や営業時間、必要に応じて問い合わせ先を添えます。"},
      {q:"A4の貼り紙だけで案内できますか？",a:"扉の前で立ち止まって読む用途なら候補です。手前で曲がる必要がある場合は、その分岐から読める別の案内を設けます。"},
      {q:"工事のお知らせで法定の工事看板も兼ねられますか？",a:"お客様向けの営業案内とは別に、工事に必要な掲示物と指定の様式を施工担当者に確認します。"},
    ]}
    sources={[{href:notice,label:"全国看板施工・点検ナビ｜工事のお知らせと貼り紙"},{href:store,label:"全国看板施工・点検ナビ｜改装中の店舗の看板"},{href:route,label:"グリーンクロス｜改修工事の利用者動線と安全用品"}]}
  />;
}
