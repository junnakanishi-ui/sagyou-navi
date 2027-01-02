import Image from "next/image";
import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { RailConsult, roadSource } from "@/components/article/road-protection";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";

const slug = "sl-standing-sign-board-selection-guide";
const rental = "/rental/kouji-kanban";
const catalog = "/products/kouji-kanban";
export const metadata = planningMetadata(slug);

const signs = [
  ["工事中", "112373", "SL-10C", "113016", "HSL-10"],
  ["片側交互通行", "112372", "SL-9C", "113015", "HSL-9"],
  ["全面通行止", "112364", "SL-1C", "113010", "HSL-1"],
  ["車両通行止", "112366", "SL-3C", "113012", "HSL-3"],
];

function SignPairs() {
  return <div data-field-panel="" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
    {signs.flatMap(([word,id,model,halfId,half]) => [[word,id,model,"550"],[word,halfId,half,"275"]]).map(([word,id,model,width]) => {
      const url = "https://www.trade-sign.com/koujiyouhin/" + id + ".html";
      return <div key={id} className="flex flex-col gap-2 rounded-xl border border-stone-200 p-3">
        <SafetyGuideLink article={slug} placement={"image-sign-"+id} destination={url} sponsored className="relative block h-40 sm:h-48">
          <Image alt={word+" "+model+" 幅"+width+"mmの詳細を見る"} src={"/products/"+id+".jpg"} fill sizes="(max-width:640px) 40vw, 225px" className="object-contain"/>
        </SafetyGuideLink>
        <p className="text-base font-bold">{word}</p>
        <p className="flex-1 text-sm leading-6">{model} ／ 幅{width}mm</p>
        <SafetyGuideLink article={slug} placement={"button-sign-"+id} destination={url} sponsored
          className="grid min-h-11 place-items-center rounded-lg bg-stone-100 p-2 text-center text-sm font-bold leading-5 text-emerald-950 hover:bg-stone-200">販売ページへ ↗</SafetyGuideLink>
      </div>;
    })}
  </div>;
}

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="ハーフ275" heroAlt="道路工事で交通規制を知らせるSL立看板のイメージ"
    lead={<><strong>SL看板とは、道路工事の予告や交通規制を知らせる立看板です。</strong> 代表的な板面サイズは幅55cm×高さ140cm（550×1,400mm）。ハーフ275は幅が27.5cmで、高さは同じ140cmのタイプです。寸法を指定するときは、板面の幅と、脚や重しを含む設置寸法を分けて伝えます。</>}
    action={{href:rental+"#finder",label:"グリーンクロスで貸出図柄・品番を探す"}}
    sections={[
      {id:"size",heading:"SL立看板のサイズは何種類？ 標準550とスリム275の違い",body:<>
        <p>「片側交互通行のSLを2枚」と頼むときに、まず決めるのは誰がどこから読むかです。車から情報を読み取る時間や歩行者の通る幅は、現場の形状や設置位置で変わります。規制図に寸法や反射仕様の指定があれば、その条件を優先してください。</p>
        <Compare columns={["比較項目","標準幅の例","ハーフ275の例"]} rows={[
          ["板面寸法","幅550×高さ1,400mm","幅275×高さ1,400mm"],
          ["片側交互通行","SL-9C（販売例）","HSL-9（販売例）"],
          ["先に見る点","脚を開いたときに動線や見通しを妨げないか","文字の大きさ・行数が変わっても必要な内容を読み取れるか"],
        ]}/>
        <Example><strong>幅275mmなら、幅300mmの空きに置ける？</strong>
          <p>板面だけなら25mmの差があります。ところが脚の幅や開いた奥行き、固定用の重しは別寸法です。展開時の外形を確認し、通る人や車両、扉の開閉に必要な範囲を除いたうえで判断します。</p>
        </Example>
        <p>「SL」は発注先によってシリーズの呼び方や品番体系が異なります。略称だけに頼らず、板面の寸法、表示する文字、反射材、枠の有無を記入しましょう。レンタル品番と販売品番も区別してください。</p>
      </>},
      {id:"codes",heading:"「片側交互通行」のSL看板を借りるときのサイズと品番",body:<>
        <p>同じ「片側交互通行」でも、標準幅、細い鉄枠、白地に青文字のタイプがあります。グリーンクロスの貸出品で比較すると、看板に記載される型番と、レンタルの品番は次のように分かれます。</p>
        <Compare columns={["板面・仕様の例","型番","貸出品番"]} rows={[
          ["標準幅55cm","SL-9C","4102-0629-05"],
          ["鉄枠ハーフ 幅27.5cm","HKK-9","4102-2329-05"],
          ["白地に青文字 幅55cm","WKSL-5","4102-1129-05"],
        ]}/>
        <p>たとえば図面に「SL-9C」とあれば、まず標準幅の欄を確認します。設置場所が狭くても、同じ文言のハーフに変更できるとは限りません。計画で指定された表示内容や視認性を確保できるか、関係者と確認しましょう。</p>
        <Call slug={slug} placement="sl-code" action={{href:rental+"#finder",label:"「工事中」「片側交互通行」などの貸出看板を写真で探す"}}/>
      </>},
      {id:"reflection",heading:"全面反射・高輝度プリズム・蓄光・無反射はどう選ぶ？",body:<>
        <p>夜間の道路工事では、運転者のヘッドライトが当たる方向と、歩いてくる人から見える方向が違います。反射材は当たった光を光源の方向に返すため、照明条件と見る位置を組み合わせて考えます。</p>
        <Options slug={slug} items={[
          {code:"sl",name:"SL立看板",image:"sl-standing-sign.jpg",detail:"全面反射。幅550×高さ1,400mm。定番の表示を文言で確認。",path:catalog+"/sl-standing-sign",label:"表示の種類を見る"},
          {code:"prism",name:"高輝度プリズム看板",image:"koukido-prism-sign.jpg",detail:"KYSL・KSL・KKSL。蛍光色やオレンジなど地色も指定。",path:catalog+"/koukido-prism-sign",label:"地色を比較する"},
          {code:"glow",name:"プリズム反射蓄光看板",image:"chikou-prism-sign.jpg",detail:"光を蓄えて発光する部分と反射材を併用。光が当たる時間も確認。",path:catalog+"/chikou-prism-sign",label:"蓄光の仕様を見る"},
          {code:"frame",name:"看板枠・スタンド",image:"sign-frame-stand.jpg",detail:"板面の寸法、固定方法、脚やウエイトを含む外形を照合。",path:catalog+"/sign-frame-stand",label:"対応する枠を探す"},
        ]}/>
        <p>無反射の板は反射による視認性を期待できません。昼間だけの予定でも工程が延びたり、規制を残して夜を越したりすることがあります。無反射を選べるか、照明や保安灯を併用するかは、現場に適用される仕様と計画で確認します。</p>
        <Call slug={slug} placement="compare" action={{href:rental+"#compare",label:"貸出用の標準・ハーフ・高輝度を比べる"}}/>
      </>},
      {id:"wording",heading:"「工事中」「片側交互通行」「通行止」の文言を取り違えないために",body:<>
        <p>「工事中」は状況を、「片側交互通行」は通り方を伝えます。「全面通行止」と「車両通行止」では通行制限の対象が異なります。歩行者や自転車の扱い、迂回先の案内は規制内容と照合し、名称から推測して発注しないようにします。</p>
        <p>道路の両側から来る人に同じ情報を出す場合も、矢印や距離はそれぞれの視点で確認します。規制図の看板ごとに番号を振り、表示面の向き、設置開始と撤去の時刻を一覧にしましょう。</p>
        <Example><strong>同じ表示が2枚あるときは向きを確認</strong><p>東西から来る車にそれぞれ1面を向ける計画なら、片面の看板を1か所に2枚並べても、反対側から読めません。規制図で進入方向ごとに位置を追い、必要な枠と重しも設置場所ごとに確認します。</p></Example>
        <RailConsult slug={slug}>歩道の切り替えを伴う工事では、案内看板の枚数に加え、仮設防護柵の指定、出入口を除く区間ごとの延長、切替日を一緒に伝えます。</RailConsult>
      </>},
      {id:"supplement",heading:"除草作業中のSL看板を出すなら「この先」とどう使い分ける？",body:<>
        <p>工事区間を知らせるSL看板の幅を決める前に、看板を読んだ人に、どこで行動を変えてほしいかを決めておきます。刈払機を使う場所に「除草作業中」と出しても、手前の分岐を過ぎた人はそこで引き返すことになります。</p>
        <p>たとえば施設内の通路なら、別の道を選べる分岐に予告と行き先、作業範囲の入口に入れない時間帯と規制内容を表示します。作業班が次の区間へ移るときに、予告看板を移す担当も決めておきます。</p>
        <p>道路での文言、板面、設置距離や枚数は承認された計画や発注条件を優先します。表示は飛び石を止める防護設備の代わりになりません。看板を借りる際は、必要な表示面と、自立枠を同時に何台使うかを分けて照合します。</p>
        <NextGuide slug="grass-cutting-parking-stones">車やガラスの近くで草を刈るときの防護と立入管理を見る</NextGuide>
        <Call slug={slug} placement="sl-cut" action={{href:"/articles/kusakari-tobiishi-taisaku#sec-5",label:"除草作業の看板と予告表示を写真で比べる"}}/>
      </>},
      {id:"fit-choice",heading:"SL看板に点滅灯を取り付ける金具の選び方",body:<>
        <p>「標準幅55cmだから標準用の金具」とは決められません。看板の表示面の幅と、バイスが実際に挟む枠の断面は違う寸法です。看板を正面から見た枠の幅と、横から見た厚みの両方を確認します。</p>
        <Example><p>表示面をハーフサイズに替えても、灯具が小さくなるわけではありません。金具を付けたときに文字が隠れないか、取っ手や折り畳み部に干渉しないか、全体が通路へはみ出さないかを確認します。</p></Example>
        <p>看板本体、表示板、重しだけの明細なら、点滅灯と看板枠用のバイスが含まれるかを別に確認します。反射シートの仕様と、自ら光る灯具の指定もそれぞれ確認してください。</p>
        <Call slug={slug} placement="fit-13" action={{href:"/products/hoan-light#code-1107-0810-04",label:"看板枠取付用マルチバイスの仕様を見る"}}/>
        <NextGuide slug="hoan-light-cone-pipe-holder">保安灯のコーン用・単管用・看板枠用を写真で比べる</NextGuide>
      </>},
      {id:"detail-choice",heading:"SL看板の重りは板面のサイズで決まる？",body:<>
        <p>「ハーフサイズを2枚借りる」場合、看板と同じ数の重しを頼めば手配が済むとは限りません。板面だけを交換する場合は手持ちの枠に合う部材を、枠ごと借りる場合は貸出品に含まれる付属品を確認します。</p>
        <Example><p>幅275mmの板面で、鉄枠の品番が1103-0122-02なら、対応するサインキーパーは1103-5001-04です。これには別に土のうが必要です。倉庫に旧タイプ用の1103-5001-03があっても、幅が同じというだけでは流用できません。</p></Example>
        <p>風を受ける場所や傾斜がある場所では、設置方法や撤去を判断する条件を管理者と先に決めます。</p>
        <Call slug={slug} placement="detail-5" action={{href:"/products/kouji-kanban/kanban-waku#s22",label:"グリーンクロスで看板枠に合う重しを探す"}}/>
        <NextGuide slug="sl-sign-weight-keeper">SL看板の土のう受けと8.5kgの重しを写真で比較</NextGuide>
      </>},
      {id:"rental",heading:"レンタル料金の確認項目。1晩の夜間工事でも日数に注意",body:<>
        <p>グリーンクロスの案内では、原則として最低保証期間は7日間です。たとえば木曜に搬入し、木曜夜の工事で使い、金曜に返却したときも、作業1晩分の料金とは限りません。適用条件と見積もりの対象日数を確認します。</p>
        <Compare columns={["確認欄","記入する内容","比較のポイント"]} rows={[
          ["表示板","文言ごとの枚数、幅、反射材、地色","距離の記入や社名入れは別料金か"],
          ["支持部材","手持ちの枠と型式、必要な重し","板だけか、枠・固定具も含むか"],
          ["納品・返却","搬入日、返却日、受取場所、時間指定","最低期間、運賃、変更や延長時の条件"],
        ]}/>
        <Call slug={slug} placement="estimate" action={{href:rental+"#order",label:"表示ごとの枚数をまとめてレンタル相談"}}/>
        <NextGuide slug="custom-construction-sign-order-guide">工事名・社名・案内図を入れるときの原稿準備</NextGuide>
      </>},
      {id:"products",heading:"同じ表示で幅を比べる。購入用のSL看板8点",body:<>
        <p>同じ規制で繰り返し使い、保管できる場合は購入費とも比べましょう。下はサインシティの販売例です。各組の左が標準幅、右がハーフ275。いずれも板面高さ1,400mmの反射型で、鉄枠付きです。</p>
        <SignPairs/>
      </>},
    ]}
    faq={[
      {q:"SL看板のサインキーパーだけで重しになりますか？",a:"土のうを載せるための部材です。必要な重さや固定方法は設置条件により変わるため、看板の仕様と現場の設置基準を確認してください。"},
      {q:"SL看板の幅から取付バイスを選べますか？",a:"表示幅だけでは選べません。枠の幅・厚み、灯具側の接続部と取付方向を照合します。"},
      {q:"SL看板と工事看板は同じですか？",a:"工事看板は工事の内容や規制などを知らせる看板の総称です。SL立看板はその一種です。工事名や期間を記す工事説明用の看板と、規制を知らせる立看板は、用途に応じて区別します。"},
      {q:"スリム看板は標準の半分の高さですか？",a:"ハーフ275の掲載例で半分になるのは幅です。板面は幅275mm、高さ1,400mm。脚や枠を含めた全高と奥行きは品番ごとに確認してください。"},
      {q:"反射型なら暗い場所でも光りますか？",a:"反射材そのものは発光しません。光が当たる方向と見る人の位置が重要です。蓄光には事前の光が必要で、時間とともに明るさが変わります。"},
      {q:"手持ちの枠に板面だけ取り付けられますか？",a:"板の外寸、厚み、固定部の位置、枠の型番と状態を確認します。同じ呼び寸法でも取り付けられるとは限りません。写真と寸法を添えて取扱先に確認しましょう。"},
    ]}
    sources={[{href:rental,label:"グリーンクロス｜工事看板の貸出図柄・寸法・料金条件"},roadSource,{href:"https://www.trade-sign.com/magazine/5987/",label:"サインシティ｜SL立看板とハーフ275の製品例"}]} />;
}
