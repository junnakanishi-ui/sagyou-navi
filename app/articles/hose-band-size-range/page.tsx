import { bandCards } from "@/lib/hose-bands";
import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { BandFinder } from "@/components/article/band-finder";
import { StockCards } from "@/components/article/stock-cards";

const slug = "hose-band-size-range";
export const metadata = planningMetadata(slug);
const list = "https://search.rakuten.co.jp/search/mall/%E3%83%9B%E3%83%BC%E3%82%B9%E3%83%90%E3%83%B3%E3%83%89/?sid=431961";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="調べる早見表" heroAlt="ステンレス製ホースバンド TA13-27"
    lead={<> <strong>ホースバンドを選ぶときに測るのは、継手を差し込んだ部分の外径です。</strong>内径15mmのホースでも、継手を付けた後の外径が22mmなら、最大径20mmのバンドは使えません。締付範囲が16〜27mmなら候補です。次にバンドの幅が取付位置に収まるかを確認します。</>}
    action={{href:list,label:"楽天市場店でホースバンドの一覧を見る",shop:true}}
    sections={[
      {id:"measure",heading:"ホースのどこを測る？ 内径15mm、外径20mmの例",body:<>
        <p>ホースに「15×20mm」と印字されている場合、仕様表が内径×外径の表記なら、15mmは水が通る穴の直径、20mmは外側を含めた直径です。ところが、ホースに差し込む継手の外側には段があり、差し込み後に外径が大きくなる場合があります。</p>
        <figure className="rounded-xl bg-stone-100 p-4 sm:p-6">
          <svg viewBox="0 0 340 135" className="mx-auto w-full max-w-xl" aria-hidden="true">
            <path fill="#dbece6" stroke="#376f5e" strokeWidth="2" d="M16 36H171L196 26H278V108H196L171 98H16Z"/>
            <path fill="white" d="M16 48H185V86H16Z"/>
            <path fill="#dbab56" d="M180 48L209 39H314V95H209L180 86Z"/>
            <path fill="white" d="M180 56H314V78H180Z"/>
            <path stroke="#115143" strokeWidth="2" d="M60 36V98M54 36H66M54 98H66"/>
            <path stroke="#a33018" strokeWidth="2.5" d="M236 26V108M229 26H243M229 108H243"/>
            <g fontSize="12" fontWeight="bold" fill="#16362a"><text x="16" y="21">ホース単体</text><text x="29" y="119">20mm</text><text x="198" y="16">締める位置</text><text x="204" y="126" fill="#a33018">例 22mm</text><text x="266" y="71">継手</text></g>
          </svg>
          <figcaption className="text-sm leading-6">断面の模式図。締める場所は継手の指定に従います。差し込むと必ず2mm増えるという意味ではありません。</figcaption>
        </figure>
        <p>水栓を閉じ、残圧を抜いてから確認します。ノギスならホースを押しつぶさず、向きを変えて数か所を測ります。巻尺なら斜めに巻いたり、食い込むほど引っ張ったりしないようにします。古いバンドでくぼんだ部分だけを測ると、小さく出ることがあります。</p>
        <Example><p><strong>外径が22mmに変わったら、どの数字を見る？</strong></p><p>締付範囲が12〜20mmなら、いっぱいに開いても22mmに届きません。逆に25〜50mmなら、小さく締めても22mmを上回ります。最小径と最大径の間に実測値が入るものから、ねじを回せる位置とバンド幅を確認します。</p></Example>
        <NextGuide slug="caliper-bore-hole-pitch">ノギスの測定面と当て方を確認する</NextGuide>
        <NextGuide slug="hose-connector-inner-outer-diameter">蛇口や散水ノズルにワンタッチでつなぐ部品を探す</NextGuide>
      </>},
      {id:"small",heading:"小径用の早見表｜外径12・16・20・22mmなら",body:<>
        <Compare columns={["実測外径","範囲に入る例","もう一つ確かめる点"]} rows={[
          ["12mm","TE10-12、TE10-16","前者は上限。実際に12mmを超えていないか"],
          ["16mm","TE10-16、TA13-27","同じ16mmで一方は上限、一方は下限"],
          ["20mm","TE10-20、TA13-27","幅10mmと12.7mmのどちらが収まるか"],
          ["22mm","TA13-27、TE13-35","継手の指定する締付位置に幅が収まるか"],
        ]}/>
        <p>表は代表例です。範囲の端では、取り付ける場所が少し変わるだけで条件から外れることがあります。迷ったときに一律に大きい方を買うと、最小径まで締めても固定できない場合があります。</p>
        <StockCards slug={slug} folder="site-fit" items={bandCards(0)}/>
        <h3>手で回せるタイプと、幅の違うタイプ</h3>
        <p>自在手締めタイプを選ぶなら、つまみを回す指のスペースまで見ます。壁や隣の配管に近い場所では、径が合っていても操作できないことがあります。手で締めるタイプにも指定の締付条件があります。</p>
        <StockCards slug={slug} folder="site-fit" items={bandCards(1)}/>
      </>},
      {id:"wide",heading:"「12.7×φ83」は何の寸法？ 太いホースの比較",body:<>
        <p>トラスコのTA13-83にある「12.7」は帯の幅、「83」は最大径です。実際の最小径は58mm。直径54mmのホースには締め切れません。型番末尾の数字だけで選ばず、最小径と最大径を一緒に確認します。</p>
        <StockCards slug={slug} folder="site-fit" items={bandCards(2)}/>
        <p>外径40mmなら、TA13-50とTA16-54はどちらも範囲に入ります。ただしバンドの幅はそれぞれ12.7mmと15.8mmです。仮に継手の指定する平らな部分が14mmなら、後者の帯はその幅からはみ出します。</p>
        <StockCards slug={slug} folder="site-fit" items={bandCards(3)}/>
        <h3>購入単位も照合する</h3>
        <p>同じ「1」でも、1個と1箱10個入では手元に届く量が違います。たとえば同じ型式を12個使う場合、10個入の箱単位なら2箱で8個余ります。商品名に入数がないときは、各店の販売単位を確認してから数量を決めましょう。</p>
        <Call slug={slug} placement="y-list" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=%E3%83%9B%E3%83%BC%E3%82%B9%E3%83%90%E3%83%B3%E3%83%89",label:"Yahoo!店でホースバンドの入数と価格を確認",shop:true}}/>
      </>},
      {id:"finder",heading:"手元の寸法で調べたいときの外径・外周検索",body:<>
        <Example><p><strong>外周が65mmだったら</strong></p><p>65÷円周率で外径は約20.69mmです。最大径20mmのTE10-20は外れ、16〜27mmのTA13-27と20〜38mmのTH-2038が範囲に入ります。外周65mmをそのまま直径として使うと、必要以上に大きいバンドを選んでしまいます。</p></Example>
        <p>自分の測った数値を16品番と照らし合わせたい場合は、こちらでも調べられます。ホースの外側を端から端までまっすぐ測れたら「外径」、メジャーを一周させたら「外周」を選びます。6.5cmと測れた場合は、mmに直して65と入力します。</p>
        <BandFinder slug={slug}/>
        <p>ここでは締付範囲に入る品番だけを表示します。ホースに指定のバンドや専用金具がある場合は、メーカーの指定を優先してください。</p>
      </>},
      {id:"check",heading:"締めても漏れるとき、もう一度見る3か所",body:<>
        <p>追加で締め付ける前に運転を止め、圧力のない状態で調べます。漏れた水がホースを伝い、バンドの下に集まっているだけの場合もあります。</p>
        <Compare columns={["箇所","確認すること","判断の目安"]} rows={[
          ["継手","ねじ部やパッキンの周囲がぬれていないか","別の接続部からの漏れなら、バンドの交換では直らない"],
          ["ホース端","ひび割れ、硬化、古い締付跡","傷んだ部分を強く締めて使い続けない"],
          ["バンド","径の範囲、位置、ねじの傷み","継手とホースの指定に合う部材・取付条件を再確認"],
        ]}/>
        <p>高圧用、燃料用、薬液用などは、寸法だけで選定できません。流体や圧力、温度に適合する接続方式を設備やホースのメーカーに確認します。</p>
      </>},
    ]}
    faq={[
      {q:"内径15mmのホースに何mmのバンドを買えばいいですか？",a:"肉厚や継手で取り付け部の太さが変わるので、内径だけでは決まりません。差し込み後の外径が22mmなら16〜27mmなど、22mmを含む範囲から選びます。"},
      {q:"外周と外径の違いは？",a:"外周は外側を一周した長さ、外径は断面の中心を通って外側から反対側まで測った距離です。円形なら外周を円周率で割ると直径が求まります。"},
      {q:"ステンレスならどのホースバンドでも同じですか？",a:"寸法、材質の範囲、端部の形、締付方法が異なります。バンドだけでなく、ねじやハウジングの材質、締付条件も確認します。"},
    ]}
    sources={[
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TA1383++++++++++++++++++++++++3100",label:"トラスコ中山｜TA13-83の最大径・最小径・幅"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TA1654++++++++++++++++++++++++3100",label:"トラスコ中山｜TA16-54の締付範囲"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TE1016++++++++++++++++++++++++3100",label:"トラスコ中山｜TE10-16 傷防止タイプ"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TH2038++++++++++++++++++++++++3100",label:"トラスコ中山｜TH-2038 自在手締めタイプ"},
      {href:"https://www.genbaichiba.com/shop/pages/mag-20230209.aspx",label:"現場市場｜ホースバンドの種類と外径による選び方"},
    ]}/>;
}
