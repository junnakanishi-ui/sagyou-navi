import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";

const slug = "apartment-nameplate-replacement";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="平板・箱型" heroAlt="石壁の入口に銀地と黒文字のステンレス銘板を取り付けたイメージ"
    lead={<><strong>マンションの館銘板を交換するとき、今と同じ大きさの板でも、取り付け位置を少しずらすと壁の跡が見えることがあります。</strong>まず正面から古い板と周囲の変色を見て、次に横から厚みと壁とのすき間を確かめます。古い板は付けたままで構いません。</>}
    action={{"href":"https://gc-sign.com/services/production/etched-nameplate#works","label":"館名板の施工写真と取り付け位置を見る","shop":true,"store":"全国看板施工・点検ナビ","contain":false}}
    sections={[
      {id:"size",heading:"同じサイズなら古いビス穴や変色は隠れる？",body:<>
        <p>例えば、マンション名を変えることになり、管理会社が新しい館銘板を注文する場面。旧看板の幅が600mmと分かっていても、それだけで新しい板の大きさは決まりません。タイルの目地や門柱の端から、今の板がどこに付いているかも見ておきます。</p>
        <figure className="rounded-2xl bg-stone-100 p-3 sm:p-5">
        <div className="grid gap-4 md:grid-cols-2">
        {[false,true].map(wider=><div className="rounded-xl bg-white p-2" key={String(wider)}>
        <h3 className="!mt-2 text-center !text-base">{wider?"幅640mmで中心をそろえる":"同じ幅で右に20mmずらす"}</h3>
        <svg viewBox="0 0 320 173" className="w-full" aria-hidden="true">
        <rect x="6" y="12" width="308" height="147" rx="6" fill="#f0eee8"/>
        <path d="M6 85H314M76 12V85M195 12V85M130 85V159M259 85V159" stroke="#d7d2c7"/>
        <rect x="40" y="55" width="240" height="60" fill="#b64b25"/>
        <rect x={wider?32:48} y="55" width={wider?256:240} height="60" fill="#185749"/>
        <text x={wider?160:168} y="91" textAnchor="middle" fontWeight="bold" fill="#fff" fontSize="16">新しい館名板</text>
        <rect x="40" y="55" width="240" height="60" fill="none" stroke="#dea63c" strokeWidth="2" strokeDasharray="5 4"/>
        <path d="M40 48V37H280V48" stroke="#273832" fill="none"/>
        <text x="160" y="32" textAnchor="middle" fontSize="13">元の幅 600mm</text>
        <path d={wider?"M36 117V135H65M284 117V135H255":"M44 117V135H70"} fill="none" stroke="#9d3b18" strokeWidth="2"/>
        <text x="160" y="140" fontSize="13" fill="#8d3417" textAnchor="middle" fontWeight="bold">{wider?"左右に各20mmの余裕":"左に20mm分の跡が出る"}</text>
        </svg></div>)}</div>
        <figcaption className="mt-3 text-sm leading-6">壁を正面から見た寸法例。黄色の破線が元の板の輪郭です。緑が新しい板、赤茶色が旧板の範囲で露出する部分です。</figcaption></figure>
        <p>幅640mmにすると差は40mm。左右の中心を合わせれば片側20mmずつ広がります。ところが、古い板の左側に30mmの汚れがあれば、まだ10mmが見える計算です。上下の跡は、板を横に広げても隠れません。</p>
        <Example><p><strong>幅を広げにくい門柱では</strong></p><p>元の板の右端から門柱の角までが15mmなら、右に20mm広げる案は角を越えます。板の位置を寄せる案と、元の大きさを維持して壁を補修する案を比較できます。</p></Example>
        <p>板に隠れている穴や壁の傷みは、撤去後に初めて分かる場合があります。跡を覆える範囲と、新しく固定できる場所は分けて施工会社に確認しましょう。</p>
        <Call slug={slug} placement="wall" action={{"href":"https://gc-sign.com/guide/building-nameplate#change","label":"プレート・切り文字・石に彫った館名の交換方法を見る"}}/>
      </>},
      {id:"type",heading:"今の館名は板、切り文字、それとも石に直接彫った文字？",body:<>
        <p>館銘板は建物の名称を示す看板です。表面だけを見て同じ金属製に見えても、文字が独立しているか、一枚の板に納まっているかで撤去と補修の範囲が変わります。</p>
        <Compare columns={["今の表示","見分ける手掛かり","交換で確認すること"]} rows={[
          ["プレート","館名を囲む板の縁がある","板全体の跡と固定穴。文字部分だけを変更できる仕様か"],
          ["切り文字","文字と文字の間に壁面が見える","一文字ずつの跡や穴。新しい文字の位置と重なるか"],
          ["石への彫刻","壁の石やタイルに文字の溝がある","石材の交換や、別の板を重ねる方法が可能か"],
          ["自立看板","独立した柱や台座がある","表示面だけ替えられるか。支柱や照明の状態"]
        ]}/>
        <p>例えば「東町ハイツ」を「HIGASHIMACHI RESIDENCE」に変更する場合、文字数も一文字ずつの位置も変わります。切り文字のまま交換するなら、短い旧名の跡が新しい文字のすき間に出ないか、正面写真に原寸比の文字を重ねて確認します。</p>
      </>},
      {id:"finish",heading:"ステンレスの平板と箱型、エッチングの違い",body:<>
        <p>「平板」と「エッチング」は同時に選べます。平板と箱型は板の形を、エッチングは金属の表面を部分的にくぼませて文字や柄を表現する方法を指します。平板にエッチングで文字を入れる組み合わせもあります。</p>
        <figure className="rounded-xl bg-emerald-50 p-4">
        <svg viewBox="0 0 330 116" className="mx-auto w-full max-w-lg" role="img" aria-label="横から見た板の形。平板は薄い一枚、箱型は上下の縁に折り返しがあって側面が見える">
        {[0,1].map(i=><g key={i} transform={"translate("+i*163+",0)"}><rect x="18" y="8" width="30" height="100" fill="#cdcac0"/><text x="26" y="64" fontSize="13">壁</text>
        <path d={i?"M52 24H87V93H52":"M55 24V93"} fill="none" stroke="#235748" strokeWidth="6"/>
        <text x={i?102:70} y="50" fontWeight="bold" fontSize="15">{i?"箱型":"平板"}</text><text x={i?102:70} y="71" fontSize="12">{i?"側面あり":"薄い板"}</text></g>)}
        </svg><figcaption className="text-sm leading-6">断面を簡略化したイメージ。固定金具と下地は省いています。箱の奥行きと文字を彫る深さは別の寸法です。</figcaption></figure>
        <p>門柱の端に近い場所は、横からどれだけ側面が見えるかも大切です。エントランスを斜めから通る人の目線で、壁からの出っ張りやほかの案内との並びを確認します。</p>
        <Options slug={slug} items={[
          {"code":"dark","image":"/images/site-guides/etch-dark.webp","name":"背景に色を入れる","detail":"暗い地に明るい文字。入口の石との境目も見比べます。","path":"https://gc-sign.com/services/production/etched-nameplate#choices","label":"配色を比べる"},
          {"code":"blue","image":"/images/site-guides/etch-negative.webp","name":"英字を添える","detail":"社名とロゴの下に小さな英文を添えた例です。","path":"https://gc-sign.com/services/production/etched-nameplate#examples","label":"社名板の例を見る"},
          {"code":"brick","image":"/images/site-guides/etch-clinic.webp","name":"壁の目地とそろえる","detail":"レンガの横目地に対し、板の上下がどこに来るかを見ます。","path":"https://gc-sign.com/services/production/etched-nameplate#examples","label":"素材例を見る"},
          {"code":"detail","image":"/images/site-guides/etch-detail.webp","name":"文字のくぼみを見る","detail":"金属の表面と着色部分の見え方を確認できます。","path":"https://gc-sign.com/services/production/etched-nameplate#brushed","label":"加工を確認する"}
        ]}/>
        <p>上の4点は仕上がりの参考イメージです。入口の壁に取り付けた実際の館名板は、施工事例の「SUN PARK」で確認できます。</p>
        <figure className="mx-auto max-w-3xl"><SafetyGuideLink article={slug} placement="image-sun-park" destination="https://gc-sign.com/services/production/etched-nameplate#works" className="block"><Image src="/images/site-guides/sun-park-nameplate.jpg" alt="石壁の幅を生かして横長の館名板を取り付けたSUN PARKの入口" width={1100} height={700} className="h-auto w-full rounded-xl" sizes="(min-width:800px) 768px, 94vw"/></SafetyGuideLink><figcaption className="mt-2 text-sm leading-6">グリーンクロスグループの施工事例。館名を掲げる位置と門柱に対する板の横幅にご注目ください。</figcaption></figure>
        <Call slug={slug} placement="examples" action={{"href":"https://gc-sign.com/services/production/etched-nameplate#works","label":"実際のエントランスで館名板の大きさを見る"}}/>
      </>},
      {id:"price",heading:"交換費用を比べるなら、撤去と壁補修を分けて見る",body:<>
        <p>門柱と正面玄関に各1枚あるなら、新しい板の製作数は2枚です。古い方が門柱は切り文字、玄関は平板なら、同じ2か所でも取り外しと穴埋めの手間が違います。</p>
        <Compare columns={["比較する項目","見積もりに含む範囲","差が出る場面"]} rows={[
          ["製作","2枚の外寸、形状、仕上げ、色数","同じ外寸で平板と箱型を比較"],
          ["撤去","旧表示の取り外し、搬出、処分","切り文字が何文字あるか"],
          ["下地・補修","清掃、穴埋め、タイル補修","撤去後の追加作業の扱い"],
          ["取付","固定方法、養生、作業時間帯","居住者の出入りを保てるか"]
        ]}/>
        <p>管理組合で比較するときは、どの見積もりも同じ館名表記、枚数、補修範囲にそろえます。補修費が未定なら、撤去後に誰が金額を確認して作業を決めるかも事前に決めておくと、工事当日に判断が止まりにくくなります。</p>
        <Call slug={slug} placement="estimate" action={{"href":"https://gc-sign.com/services/production/etched-nameplate#cost","label":"銘板の費用を左右する加工と工事内容を確認する"}}/>
      </>},
      {id:"date",heading:"名称変更当日に、入口のほかに見落としやすい場所",body:<>
        <p>集合ポストや駐車場、宅配業者が使う通用口にも旧名が残ることがあります。共用部分の表示を一周して調べ、交換日がずれる場所には、新旧の名前と正しい入口を案内します。板の取り外しや高所の確認は施工会社に任せます。</p>
        <NextGuide slug="shop-entrance-change-sign">入口が一時的に変わるときの案内文と矢印の置き方</NextGuide>
        <Call slug={slug} placement="quote" action={{"href":"https://gc-sign.com/contact?type=quote&service=production&product=etching","label":"館銘板の製作・取り替えの見積もりを依頼する"}}/>
      </>},
    ]}
    faq={[
      {q:"館銘板と館名板の違いは？",a:"建物の名前を掲げる表示として、どちらの表記も使われます。発注時には板の交換か、文字だけの変更かを伝えると工事の範囲が明確になります。"},
      {q:"ビス穴はそのまま使えますか？",a:"穴の位置が合っても、下地の状態や新しい板の重さ、金具の仕様によって変わります。現地での確認が必要です。"},
      {q:"今の銘板を外してから見積もりを取るのですか？",a:"付いたまま正面と側面を確認できます。見えない下地の補修は、撤去前の見積もりにどこまで含めるかを確認します。"},
      {q:"元より小さい板にもできますか？",a:"小さくする案も検討できます。旧板の輪郭や穴が外に出る場合は、清掃や壁の補修を含めて費用を比べます。"},
    ]}
    sources={[
      {href:"https://gc-sign.com/guide/building-nameplate",label:"全国看板施工・点検ナビ｜館銘板の種類と交換方法"},
      {href:"https://gc-sign.com/services/production/etched-nameplate",label:"エッチング銘板の製作、色入れ、取り付け事例"},
      {href:"https://gc-sign.com/guide/plate-sign",label:"プレート看板の素材と取付方法"},
    ]}/>;
}
