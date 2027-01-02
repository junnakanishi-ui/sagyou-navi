import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { parking, Products } from "@/components/article/workplace-products";
import { StickerCount } from "@/components/article/sticker-count";

const slug = "parking-block-sticker";
const numbers = "https://gc-sign.com/guide/parking-numbers";
const shop = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=車止め+シール";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="表示と必要枚数" heroAlt="コンクリートの車止めに貼る来客用シール"
    lead={<><strong>来客用の駐車場を毎日同じ場所に確保するなら、車止めに貼るシールが候補です。</strong> まずはブロックの正面に縦75×横300mmが収まるか確認。次に1区画に1枚か、左右に2枚かを決めると、必要なセット数が分かります。</>}
    action={{href:shop,shop:true,label:"車止めシールの文言と価格を見る"}}
    sections={[
      {id:"measure",heading:"コンクリートの車止めに貼れる？ 幅より先に測りたい高さ",body:<>
        <p>車止めのカタログに「高さ80mm」とあっても、縦75mmのシールを貼れるとは限りません。上の角が斜めに削ってあったり、正面に反射板や固定穴があったりします。シールの端まで接する面の寸法が必要です。</p>
        <div data-field-panel="" className="rounded-xl bg-stone-100 p-4 sm:p-7">
          <div className="mx-auto max-w-xl">
            <div className="mx-auto mb-1 flex w-[62%] justify-between text-sm font-bold"><span>←</span>横300mm<span>→</span></div>
            <div className="flex items-center justify-around rounded-lg border-t-[14px] border-stone-400 bg-stone-300 py-3">
              <span className="h-3 w-[9%] rounded-sm bg-amber-400"/>
              <div className="grid aspect-[4/1] w-[62%] place-items-center border border-black bg-white text-base font-bold tracking-[.2em] text-black sm:text-2xl">来客用</div>
              <span className="h-3 w-[9%] rounded-sm bg-amber-400"/>
            </div>
            <p className="mt-3 text-sm leading-6">白い部分が縦75×横300mmの例。上の斜めの面や、左右の反射板を含めずに測ります。図は実寸ではありません。</p>
          </div>
        </div>
        <Example><strong>横幅が広くても貼れない例</strong>
          <p>ブロックの幅が560mm、反射板の間が340mmでも、貼れる高さが65mmなら縦が10mm足りません。厚紙を75×300mmに切り、管理者の許可を得て、安全に立ち入れる時間に当ててみると、角や溝にかかる場所が分かります。</p>
        </Example>
        <p>掲載品は凹凸に沿いやすい屋外用のアルミシートです。表面が崩れている、塗膜が剥がれている、油や水分が残っている場合は、先に下地の状態を確認してください。ゴムや樹脂の車止めにも同じように貼れるとは限りません。</p>
        <Call slug={slug} action={{href:"/solutions/parking/wheel-stop#compare",label:"車止め本体の形状と寸法を写真で確認"}} placement="block"/>
      </>},
      {id:"four",heading:"「来客用」と「お客様専用」はどう使い分ける？ 4枚入りの表示例",body:<>
        <p>事務所なら受付や訪問案内メールに合わせて「来客用」、店舗なら従業員用と区別して「お客様専用」と、普段使っている呼び方に合わせます。下の5品は同じ文字がそれぞれ4枚入っています。</p>
        <Products slug={slug} group="four"/>
        <Compare columns={["表示","向いている区画","別の表示が必要な場合"]} rows={[
          ["来客用・お客様専用","事務所・店舗の共用枠","複数テナントで店ごとに違うなら店名や区画番号も表示"],
          ["契約者専用","契約のない車に使ってほしくない場所","契約ごとに駐車枠が異なるなら番号札と併用"],
          ["月極駐車場","時間貸しとの区別","空き区画や契約窓口は入口の募集看板へ"],
          ["前向き駐車","車の向きを指定する枠","向きの指定は枠に入る前から見える位置にも掲示"],
        ]}/>
        <p>「前向き駐車」は向きを指定する表示です。来客限定であることも伝えるなら、例えば入口に「来客用 1〜4番・前向き駐車」、枠に「来客用」と役割を分けます。</p>
      </>},
      {id:"detail-choice",heading:"区画番号と募集案内を同じシールにしない方がよい理由",body:<>
        <p>「月極 8番」は契約者が替わっても使えますが、「空きあり」は次の契約が決まった時点で不要です。募集状況まで車止めに貼ると、シールを剥がしにくい上、隣の区画に大きな車が止まると道路から見えません。</p>
        <p>現地で8番と奥の18番を取り違えやすい場合は、入口の区画図と車止めの番号を同じ書体、同じ向きでそろえます。募集状況は入口側で差し替えれば、契約のたびに車止めのシールを注文し直さずに済みます。</p>
        <Call slug={slug} placement="detail-8" action={{href:"https://gc-sign.com/guide/parking-sign#read",label:"駐車場の看板で車から読める文字の大きさを確認"}}/>
        <NextGuide slug="monthly-parking-vacancy-sign">駐車場の募集看板に残す情報と、交換する札の分け方</NextGuide>
      </>},
      {id:"count",heading:"駐車場が7台分なら何枚？ シールの必要枚数を計算",body:<>
        <p>左右両方のブロックに貼ると、7台分で14枚です。4枚入りを4袋でも16枚、12枚入りと4枚入りの計2袋でも16枚になります。今貼ってあるものを部分的に交換する場合は、貼り替える箇所だけを数えます。</p>
        <StickerCount/>
        <p>来客用3区画と契約者専用5区画に1枚ずつ貼る場合、合計は8枚でも、同じ文字の8枚入りでは足りません。来客用4枚と契約者専用8枚で計12枚を用意すると、文言ごとに1枚と3枚が残ります。</p>
      </>},
      {id:"eight",heading:"片側なら8台、左右に貼るなら4台分。8枚入りを比較",body:<>
        <p>例えば店舗の前に4枠が並ぶ場合。左右両方に同じ文言を出すと、片方の車止めが隣の車や柱で隠れる角度でも、もう片方が見えることがあります。実際に入ってくる向きから確かめます。</p>
        <Products slug={slug} group="eight"/>
        <NextGuide slug="parking-lot-cone-placement">時間帯で予約枠が変わる場合のコーンの置き方を見る</NextGuide>
      </>},
      {id:"twelve",heading:"12枚入りでそろえる前に、車が入った後の見え方を確認",body:<>
        <p>1列に6台、各枠にブロックが2本なら12枚で左右に表示できます。管理する駐車場が複数ある場合は、同じ文言を使う枠ごとに集計します。先に1か所で、文字の向き、貼れる面、停車後に隠れる場所を点検します。</p>
        <Products slug={slug} group="twelve"/>
        <p>車止めの表示は、車が入ると見えなくなることがあります。満車時にも契約番号を照合したい場合はフェンスの番号札、道路から来客用の入口が分かりにくい場合は入口看板を検討します。店名やロゴを入れる場合も、定型シールとは別に製作内容を確認します。</p>
        <Call slug={slug} action={{href:numbers+"#tool",label:"区画番号に欠番があるときの配置図を作る"}} placement="numbers"/>
        <Call slug={slug} action={{href:parking+"#choices",label:"入口・専用枠の駐車場看板を見る"}} placement="entry"/>
      </>},
    ]}
    faq={[
      {q:"車止めの番号は片側に貼るだけで足りますか？",a:"進入する方向や隣の車の位置によって隠れ方が変わります。駐車前と駐車後の双方で番号を確認できるか、実際の区画で確認します。"},
      {q:"車止めシールの4枚入りは4台分ですか？",a:"1区画に1枚なら4台分、左右2枚なら2台分です。車止めの本数と、実際に表示したい面の数を分けて数えてください。"},
      {q:"会社名や「○○様専用」に変更できますか？",a:"掲載した15商品は表示内容と入数が決まった商品です。個別の社名や番号が必要なら、別注のプレートやシールの製作先で確認します。"},
      {q:"賃貸の駐車場にも貼れますか？",a:"管理者に貼付の可否と退去時の原状回復条件を確認します。強粘着タイプなので、短期間の利用や貼り替えが多い場所では移動できる案内板も候補です。"},
    ]}
    sources={[{href:parking,label:"全国看板施工・点検ナビ「駐車場看板」"},{href:numbers,label:"同「月極駐車場の区画図と番号札」"},{href:"/solutions/parking/wheel-stop",label:"グリーンクロス「駐車場の車止め」"}]}/>;
}
