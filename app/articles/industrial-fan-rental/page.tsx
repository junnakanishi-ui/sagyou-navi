import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { fanGuide as guide } from "@/lib/industrial-fan";
import { FanEstimate } from "./fan-estimate";
import { FanLayout } from "./fan-layout";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T13:10:00+09:00";
const crumbs = [
  { name: "ホーム", item: site },
  { name: "記事一覧", item: site + "/articles" },
  { name: guide.shortTitle, item: url },
];
const schema = [
  {
    "@context": "https://schema.org", "@type": "Article", headline: guide.title,
    description: guide.description, mainEntityOfPage: url, inLanguage: "ja-JP",
    datePublished: published, dateModified: published, image: site + guide.thumbnail,
    author: { "@type": "Organization", name: "作業用品ナビ編集部", url: site + "/about" },
    publisher: { "@type": "Organization", name: "株式会社トレード", url: "https://trade-sign.jp/" },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  },
];

export const metadata: Metadata = {
  title: { absolute: guide.title + "｜作業用品ナビ" },
  description: guide.description, alternates: { canonical: url },
  openGraph: {
    type: "article", title: guide.title, description: guide.description, url, locale: "ja_JP",
    siteName: "作業用品ナビ", publishedTime: published, images: [guide.thumbnail],
  },
  twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [guide.thumbnail] },
};

type Topic = "cooling-supplies" | "shelter" | "meter";

function HeatLink({ placement, topic, className, children }: {
  placement: string;
  topic?: Topic;
  className?: string;
  children: React.ReactNode;
}) {
  return <SafetyGuideLink article={guide.slug} destination={guide.destination + (topic ? "#" + topic : "")}
    placement={placement} className={className}>{children}</SafetyGuideLink>;
}

const base = "/images/articles/" + guide.slug + "/";
const fans = "/images/warehouse-heat-countermeasures-large-fans/products/";
const rest = "/images/articles/construction-spot-cooler-rental/";
const sections = [
  ["outdoor", "屋外・テント下で使えるか確認する"],
  ["cost", "1日・1週間・1か月の料金例"],
  ["models", "45cmと75cmの違いを写真で見る"],
  ["layout", "倉庫の配置図と現場別の台数の考え方"],
  ["power", "100V電源と消費電力の見方"],
  ["quote", "電力を試算して見積もり依頼文を作る"],
  ["check", "下見シートと搬入時の試運転"],
  ["faq", "レンタル前によくある質問"],
];
type Item = {
  id: string; title: [string, string]; model: string; image: string;
  desc: string; action: string; topic?: Topic;
};
const basic: Item[] = [
  { id: "1130070133", title: ["三脚型", "工場扇"], model: "GCFF・45cm", image: fans + "1130070133.jpg",
    desc: "100V、重さ7kg。自動首振りと4段階の角度調整ができ、電源コードは2.2mです。", action: "三脚型を相談" },
  { id: "6300059177", title: ["ブラスト", "ファン"], model: "PBF-75・75cm", image: base + "6300059177.jpg",
    desc: "単相100V、幅92.5cm、重さ26kg。搬入口の幅、段差、運ぶ人や台車の手配も確認します。", action: "大型機を相談" },
  { id: "6300054771", title: ["キャスター型", "工業扇"], model: "CFF435CPA", image: fans + "6300054771.jpg",
    desc: "幅約64cm、奥行約68cm。作業台の間を移動させるなら、通路の幅と床の段差を確認します。", action: "移動式を相談" },
  { id: "1130071202", title: ["コードレス", "工場扇"], model: "品番 1130071202", image: fans + "1130071202.jpg",
    desc: "電池込みで7.4kg。風量は3段階。使いたい強さでの連続運転時間と予備電池を確認します。", action: "充電式を相談" },
];
const other: Item[] = [
  { id: "1130070129", title: ["折りたたみ", "三脚型"], model: "CFF435TPA", image: fans + "1130070129.jpg",
    desc: "羽根径43.5cm、高さ約110〜135cm。左右の首振りは約80度。作業台の高さと比べられます。", action: "設置を相談" },
  { id: "6300069940", title: ["新光", "工場扇"], model: "折畳み脚式 45cm", image: fans + "6300069940.jpg",
    desc: "幅80cm、奥行70cm。夕方に片付ける現場では、収納する場所までの経路も確認します。", action: "収納を相談" },
  { id: "6300054770", title: ["壁掛け型", "工業扇"], model: "CFF435WPC", image: fans + "6300054770.jpg",
    desc: "幅約49cm。床を空けたい場合の候補です。壁の強度、取付工事の可否、原状回復が必要かを確認します。", action: "取付条件を相談" },
  { id: "6300054775", title: ["風洞型", "工業扇"], model: "KFZ1002・100cm", image: base + "6300054775.jpg",
    desc: "羽根径100cm、単相100V。消費電力は50Hzで315W、60Hzで391Wです。搬入口と貸出機の実寸を確認します。", action: "大風量機を相談" },
];
const extra: Item[] = [
  { id: "1153010401", title: ["日よけ", "テント"], model: "ドリーム 3×3m", image: rest + "tent-light.webp", topic: "cooling-supplies",
    desc: "休憩の時間に日陰ができる位置を確認。扇風機を置く場合は屋外使用の条件も伝えます。", action: "日よけを見る" },
  { id: "sfc-114", title: ["スーパー", "エコミスト"], model: "SFC-114", image: rest + "11383.jpg", topic: "shelter",
    desc: "ミストを使える屋外の休憩場所に。給水方法と、電源や通行人に水がかからない位置を確認します。", action: "ミストを見る" },
  { id: "6300065296", title: ["屋外用", "冷風機"], model: "ドライクール2", image: base + "6300065296.jpg",
    desc: "100Vで、消費電力は50Hzで900W、60Hzで1,000W。雨天時の使用条件と搬入方法を確認します。", action: "冷風機を相談" },
  { id: "tc-300", title: ["黒球式", "暑さ指数計"], model: "タニタ TC-300", image: rest + "11161.jpg", topic: "meter",
    desc: "作業場所の暑さを測り、休憩場所との違いや時間帯ごとの変化を確かめます。", action: "測定器を見る" },
];

function Products({ items }: { items: Item[] }) {
  return <div className="fan-items" data-heat-links="">
    {items.map(p => <div key={p.id}>
      <HeatLink className="fan-photo" placement={p.id + "-photo"} topic={p.topic}>
        <Image src={p.image} width={500} height={500} sizes="(max-width:799px) 42vw, 245px"
          alt={p.title.join("") + " " + p.model + "についてグリーンクロスに相談する"} />
      </HeatLink>
      <h3>{p.title[0]}<wbr />{p.title[1]}</h3>
      <b>{p.model}</b>
      <p>{p.desc}</p>
      <HeatLink className="rental-button rental-button-dark" placement={p.id + "-link"} topic={p.topic}>{p.action} ↗</HeatLink>
    </div>)}
  </div>;
}

const faq = [
  ["工場扇は1日だけ、または夏の1か月だけ借りられますか？", "1日単位で料金を提示する会社も、週単位・月単位で扱う会社もあります。貸出元に搬入日、実際に使う日、返却日を伝え、最低利用期間、回収費、延長時の計算を確認します。グリーンクロスでの貸出可否や納期は、納品先と希望日ごとの相談になります。"],
  ["全閉式の工場扇なら雨に当たっても使えますか？", "全閉式という表示はモーターの構造を示します。それだけでは製品全体の屋外使用や雨天使用の可否を判断できません。機種の取扱説明書と貸出条件の両方を確認し、条件が分からない場合は屋外で使わないでください。"],
  ["工事現場で粉じんが出る作業にも使えますか？", "粉じんや油煙の種類によって使用できない機種があります。切断・研磨を行う場所や可燃性の粉じんがある区域では、一般の工場扇を自己判断で使わず、安全担当者に必要な設備を確認します。休憩所への送風と、作業工程の集じんや排気は分けて計画してください。"],
  ["工場扇の風は何メートル先まで届きますか？", "風量の数値だけでは決まりません。到達距離が公表されている機種なら、その距離での風速と測定条件を確認します。現地では、荷物を積んだ状態で、最も遠い席や棚の裏でも風を感じられるか試してください。"],
  ["電源がないイベント会場なら充電式で足りますか？", "設営時の試運転から撤収まで、実際に動かす時間を合計します。希望の風量での連続運転時間、電池の交換方法、予備電池、充電場所を確認します。充電式でも屋外で使えるかは機種ごとに異なります。"],
  ["スポットクーラーやミストファンとどう使い分けますか？", "水を使わずに空気を動かすなら工場扇、決まった作業位置に冷風を送りたい場合は排熱場所を確保したうえでスポットクーラーが候補です。ミストは湿度や床の濡れ、周囲の機器への影響を確認できる場所で検討します。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide fan-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="fan-hero" data-heat-links="">
          <div>
            <p className="rental-eyebrow">工事現場・工場・倉庫・屋外イベント</p>
            <h1>工事現場の<wbr />工場扇レンタル<span>大型扇風機は屋外で使える？<wbr />料金と台数の決め方</span></h1>
            <p>「休憩テントの下なら、普通の工場扇でいい？」と迷ったら、まず貸出機の<strong>屋外使用の可否と雨天時の条件</strong>を確認しましょう。台数を決めるときは、同時に風を届けたい場所を図面に書き出すと、必要な機種を絞れます。</p>
            <HeatLink placement="hero-rental" className="rental-button">グリーンクロスに貸出可否を相談 ↗</HeatLink>
            <div className="fan-shortcuts"><a href="#cost">料金例を見る ↓</a><a href="#quote">台数と電力を集計 ↓</a></div>
          </div>
          <HeatLink placement="hero-fan" className="fan-cover">
            <Image src={guide.thumbnail} alt="工事現場の休憩テントで工場扇の置き場所と配線を確認するイメージ" width={1672} height={941} sizes="(max-width:979px) 95vw, 570px" preload />
            <span>現場の送風・暑さ対策をまとめて相談する ↗</span>
          </HeatLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの取扱用品と相談窓口をご紹介します。写真は使用場面のイメージです。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>知りたいことから読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i+1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="outdoor">
          <h2>屋外で大型扇風機をレンタルするなら、テント下でも型式を確認</h2>
          <p>屋外で使える機種でも、雨天時に運転できるとは限りません。例えばカリルネでは、工場扇風機を屋外用に貸し出していますが、雨やミストで濡れる場所での使用は禁じています。</p>
          <p>一方、スイデンのSF-45MV-1VPは、取扱説明書で屋外への設置自体を禁じています。<strong>屋内専用機は屋根のある屋外でも使わないでください。</strong></p>
          <div className="fan-places">
            <div><span>工事現場の休憩所</span><h3>テントの横から雨が入る</h3><p>雨の吹き込みや地面の水たまり、土ぼこりの有無を伝えます。晴天時に使える範囲と、天候が変わったらいつ撤収するかも確認します。</p></div>
            <div><span>倉庫の荷さばき場</span><h3>開けたシャッターのそば</h3><p>雨が届く範囲、段差、フォークリフトの動線を確認。奥の梱包台と同じ機種を置けるか、場所ごとに問い合わせます。</p></div>
            <div><span>イベント会場</span><h3>受付の書類や案内板が飛ぶ</h3><p>風量を下げられるか、首振りを止められるかを確認。受付係と来場者の両方の位置で試し、場内放送が聞こえるかも確かめます。</p></div>
          </div>
          <h3>屋外イベントの受付や待機列では、雨天時の対応まで確認する</h3>
          <p>貸出元によっては、雨天の屋外利用や土ぼこりの多い場所への持ち込みを断っています。問い合わせの際は、次のように利用場面を伝えると、貸出元が条件を確認しやすくなります。</p>
          <aside className="fan-request" data-heat-links="">
            <p>「屋外イベントの受付用です。三方が開いたテントで、横から雨が吹き込むことがあります。晴天時にここで使える機種はありますか。使用を中止する条件と、電源まわりの注意点も教えてください」</p>
            <HeatLink placement="outdoor-rental" className="rental-button">屋外で使える機種を相談する ↗</HeatLink>
          </aside>
          <p>来場者が長く並ぶ場合は、風の届かない最後尾も見に行きます。整理券や再集合時刻の案内で待ち時間を減らし、日陰や給水所に移れるようにします。詳しくは<Link href="/articles/event-queue-guidance-equipment">イベントの待機列と案内の作り方</Link>をご覧ください。</p>
        </section>

        <section className="rental-section" id="cost">
          <h2>工場扇のレンタル料金は？ 1日・1週間・1か月の例</h2>
          <p>1日だけの催しでは、前日の設営と翌日の返却が課金対象に含まれるかを聞きます。1か月の工事なら、予定どおり終わる場合と、雨で工期が1週間延びた場合の総額を聞いておくと安心です。</p>
          <aside className="fan-price" data-nosnippet="">
            <h3>他社が公開している工場扇1台の料金例（税込）</h3>
            <p>グリーンクロスの料金ではありません。機種や受け渡し条件の異なる2社の例です。</p>
            <dl>
              <div><dt>1日</dt><dd>2,420円</dd><dd>西尾レントオールの工場用扇風機。追加1日242円。</dd></div>
              <div><dt>1週間</dt><dd>1,650円</dd><dd>アーバンレントの45cm工業扇。来店で受け取り・返却。</dd></div>
              <div><dt>1か月</dt><dd>3,300円</dd><dd>同じくアーバンレントの45cm工業扇。配送・回収は別料金。</dd></div>
            </dl>
            <small>例えば1か月の例で3台を店頭で借りると、本体分は3,300円×3台で9,900円です。現地への配送を依頼する場合は、回収や設置も含めた金額を確認しましょう。<a href="#sources">料金の出典 ↓</a></small>
          </aside>
          <h3>月単位で借りるか、購入するか迷ったら</h3>
          <p>倉庫の繁忙期だけ台数を増やす場合や、工事ごとに置き場所や電源が変わる場合は、必要な期間と場所を指定して見積もりを取ります。毎年同じ場所で使う場合は、購入費に加えて清掃・点検や夏が終わった後の保管場所も比較します。</p>
          <div data-heat-links=""><HeatLink placement="cost-rental" className="rental-button">納品・回収を含めて費用を相談する ↗</HeatLink></div>
        </section>

        <section className="rental-section" id="models">
          <h2>45cmの工場扇と75cmの大型扇風機、どちらを借りる？</h2>
          <p>人が座る休憩席や作業台に向けて風を送るなら、高さや向きを調整できる三脚型が候補です。棚の少ない広い区画で空気を動かすなら、大風量の床置き型も比べましょう。</p>
          <p>同じ100Vでも、例えば45cmのGCFFは重さ7kg、75cmのPBF-75は26kgです。置き場所が毎日変わるなら、風量に加えて移動経路と本体の重さが選ぶ決め手になります。</p>
          <p className="rental-note"><strong>写真はグリーンクロスの販売商品の比較例です。</strong>写真・ボタンを押すと熱中症対策の相談ページが開きます。掲載機種の貸出や屋外使用を保証するものではありません。対応できる機種・在庫は個別にご確認ください。</p>
          <Products items={basic} />
          <h3>脚を広げると通路にはみ出す場合は、どこを測る？</h3>
          <p>羽根径45cmでも、脚を開いたときの幅は機種によって異なります。例えば新光工場扇の折畳み脚式は幅80cm、奥行70cmです。設置場所の幅と奥行きに加え、首振りでガードが動く範囲、操作や点検に使う空間を確認します。</p>
          <Products items={other} />
        </section>

        <section className="rental-section" id="layout">
          <h2>工場や倉庫に工場扇は何台必要？ 棚のある作業場で考える</h2>
          <p>例えば2台の作業台が棚で仕切られ、両方で同時に梱包するとします。片側に大型機を置いても、棚の裏に同じように風が届くとは限りません。<strong>大型1台と、作業台ごとに小型を1台ずつ置く案</strong>を比べると、設置条件の違いが見えてきます。</p>
          <FanLayout />
          <p className="rental-note">上から見た配置の例です。青の矢印は送りたい風の向きです。風が届く距離や実測の風速は示していません。</p>
          <div className="fan-layout-notes">
            <h3>棚を挟む2台の作業台なら</h3>
            <p>荷物を積んだ状態で、作業台①と②の腰や顔の高さにどの程度風が届くかを確認します。②に届かないときは、風向きの変更や、②の近くにもう1台置く方法を検討します。送り状がめくれたり、軽い緩衝材が飛んだりしないかも確認してください。</p>
            <h3>工事現場で作業場所と休憩所が離れているなら</h3>
            <p>両方を同時に使う時間があるか、移動に人手が必要かを確認します。例えば休憩所に2台、離れた作業区画に1台を想定したら、それぞれの設置条件を伝えて計3台の見積もりを依頼します。</p>
            <h3>工場の熱源や、粉じんが出る工程の近くなら</h3>
            <p>炉や機械の熱気を作業者側へ送ったり、粉じんを別の工程に広げたりしないか確認します。工程の換気・排気や集じんが目的の場合は、安全担当者に必要な設備を確認してください。暑さ対策用の工場扇とは用途が異なります。</p>
          </div>
          <p data-heat-links=""><HeatLink placement="factory-rental">工場・倉庫の作業場所に合う送風と冷房をグリーンクロスに相談する ↗</HeatLink></p>
        </section>

        <section className="rental-section" id="power">
          <h2>100Vの工場扇を複数台使うときの電源と消費電力</h2>
          <p>まず貸出機の型式と、現地の周波数に合う消費電力を確認します。同じ機種でも50Hzと60Hzで消費電力が変わるものがあります。</p>
          <table className="fan-watts">
            <caption>機種別の消費電力の例（1台）</caption>
            <thead><tr><th scope="col">機種</th><th scope="col">50Hz</th><th scope="col">60Hz</th></tr></thead>
            <tbody>
              <tr><th scope="row">三脚型 CFF435TPA</th><td>63W</td><td>82W</td></tr>
              <tr><th scope="row">大型 PBF-75</th><td>257W</td><td>342W</td></tr>
            </tbody>
          </table>
          <aside className="fan-sum">
            <h3>60Hzの地域で、三脚型2台と大型1台を同時に使う例</h3>
            <p>消費電力は 82W × 2台 ＋ 342W × 1台 ＝ <strong>506W</strong></p>
            <p>同じ出力で6時間動かすと 506W × 6時間 ÷ 1,000 ＝ <strong>3.036kWh</strong></p>
          </aside>
          <p>これは運転中の電力と電力量の概算です。コンセントが複数あっても同じ回路につながっている場合があります。同時に動かす工具や照明、起動時の電流、配線器具の定格も含め、接続できる台数は現場の電源担当者に確認してください。</p>
          <p>仮設電源から遠いときは、人や台車が通る場所を避けた配線経路で長さを測ります。プラグや接続部に水やほこりがかかる場所は避けます。配線が難しい場合は、充電式や<Link href="/articles/outdoor-worksite-portable-power">ポータブル電源の使用条件</Link>も検討してください。</p>
        </section>

        <section className="rental-section" id="quote" data-heat-links="">
          <h2>設置場所ごとの台数と電力を集計して、見積もり依頼文を作る</h2>
          <p>1台分のW数は、使用予定の機種と周波数に合わせて入力します。各機器を同時に同じ時間だけ動かす前提です。複数の機種を同じ場所で使う場合も、機種ごとに行を分けてください。機種も台数も未定なら、場所と日程だけで依頼文を作れます。</p>
          <p className="rental-note">面積から必要台数を割り出したり、回路や発電機の使用可否を判定したりする機能ではありません。入力例の数値は計算用です。屋外での使用可否は別途ご確認ください。</p>
          <FanEstimate />
        </section>

        <section className="rental-section" id="check">
          <h2>下見から返却まで、担当者が確認したいこと</h2>
          <ol className="rental-steps">
            <li><strong>下見では作業する人の位置から写真を撮る</strong><span>風の届きにくい場所から設置候補を見て、途中にある棚、車両の通路、出入口を記録します。寸法と電源までの配線距離も添えます。</span></li>
            <li><strong>納品時は注文した型式と付属品を照合する</strong><span>代替機が届いたら、使用場所、電圧、消費電力と設置寸法を再確認。ガードやプラグ、コードに破損があれば使用せず貸出元に連絡します。</span></li>
            <li><strong>実際に使う状態で試運転する</strong><span>機種の使用条件を守り、首振り範囲、転倒のおそれ、通路への張り出しを確認。荷物や掲示物を置き、弱い風から試します。向きの調整や移動は取扱説明書に従ってください。</span></li>
            <li><strong>返却場所と担当者を決める</strong><span>工区や会場ごとに本体・電池・充電器などの数を記録します。延長の連絡期限、清掃の範囲、回収車が入れる時間を共有します。</span></li>
          </ol>
          <a href={guide.path + "/fan-survey.pdf"} className="fan-sheet" data-heat-links="" download>
            <span><small>無料PDF　／　A4横・1枚</small><b>工場扇の設置場所・電源の下見シート</b>4か所の送風先、配線距離、見取り図、試運転の結果を手書きで残せます。</span>
            <strong>下見シートを保存 ↓</strong>
          </a>
        </section>

        <section className="rental-section" id="supplies">
          <h2>風を送っても暑いとき、工場扇と一緒に何を手配する？</h2>
          <p>工場扇は周囲の空気を動かします。暑い空気が入り続ける場所で風量だけを増やしても、十分に体を冷やせない場合があります。暑さ指数（WBGT）を確認し、作業場所の近くに冷房のある休憩場所や涼しい日陰を用意します。</p>
          <Products items={extra} />
          <p>例えば休憩所に水道がないなら<Link href="/articles/mist-fan-rental">ミストファンの給水量</Link>を、屋内の検品台へ冷風を送るなら<Link href="/articles/construction-spot-cooler-rental">スポットクーラーの排熱・排水場所</Link>を確認します。備品をそろえる際は、休憩の取り方や異変があったときの<Link href="/articles/construction-heatstroke-procedure">報告・対応の手順</Link>も現場で共有しましょう。</p>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>工場扇・大型扇風機のレンタルでよくある質問</h2>
          {faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <aside className="rental-cta" data-heat-links="">
          <div>
            <p className="rental-eyebrow">グリーンクロスの熱中症対策用品</p>
            <h2>工場扇の貸出確認から、休憩所の準備までまとめて相談</h2>
            <p>納品先、使う日、風を届けたい場所をお知らせください。全国の営業拠点と物流網を通じて、送風・冷房機器や日よけ、工事看板、区画用品の手配から現場への納品・レンタル品の回収まで、一つの窓口で相談できます。</p>
          </div>
          <HeatLink placement="end-rental" className="rental-button">現場に合う機種と納期を相談する ↗</HeatLink>
        </aside>
        <nav className="rental-related" aria-label="工場・倉庫や屋外イベントの関連記事">
          <h2>ほかの暑さ対策と一緒に考える</h2>
          <Link href="/articles/warehouse-heat-countermeasures-large-fans">倉庫の大型扇風機・冷風機と購入候補を比較する →</Link>
          <Link href="/articles/worksite-shade-tent-rental">工事現場の休憩所に日よけテントを借りる →</Link>
          <Link href="/articles/worksite-rest-area-heat">屋外休憩所の保冷用品や飲料をそろえる →</Link>
          <Link href="/articles/wbgt-meter-rental">WBGT測定器のレンタルと測定記録表 →</Link>
          <Link href="/articles/summer-festival-heat-tent">夏祭りの受付・屋台・本部で使う暑さ対策用品 →</Link>
        </nav>
        <section className="rental-sources" id="sources">
          <h2>出典と確認先</h2>
          <p>2026年12月20日確認。冒頭は使用場面のイメージで、設置・配線方法の見本ではありません。配置図と電力の計算は編集部の作例です。商品写真・仕様はグリーンクロスとGREEN CROSS-selectの掲載例で、貸出機の仕様や利用条件は見積もり時にご確認ください。</p>
          <ul>
            <li><a href="https://www.nishio-rent.co.jp/rentall/product/airconditioner/cooling_equipment/factory-fan/">西尾レントオール｜工場用扇風機の1日・追加料金</a></li>
            <li><a href="https://www.u-rent.co.jp/rentalitem/2316/">アーバンレント｜工業扇の1週間・1か月の来店料金</a></li>
            <li><a href="https://www.carirune.com/products/detail/67">カリルネ｜屋外利用が可能な工場扇風機と雨・ミストの制限</a></li>
            <li><a href="https://www.e-nambu.com/rental/aircon/factory-fan.html">南部興産｜工場扇の雨天・土ぼこりに関する貸出条件の例</a></li>
            <li><a href="https://www.suiden.com/wordpress/wp-content/uploads/2016/03/SF-45MV-1VP_T.pdf#page=3">スイデン｜工場扇スイファン SF-45MVシリーズの使用場所・電源の注意（PDF）</a></li>
            <li><a href="https://www.nite.go.jp/jiko/chuikanki/mailmagazin/2023fy/vol446_240213.html">製品評価技術基盤機構（NITE）｜配線器具の事故と注意点</a></li>
            <li><a href="https://jsite.mhlw.go.jp/kyoto-roudoukyoku/content/contents/002604006.pdf#page=6">厚生労働省｜職場における熱中症防止のためのガイドライン（PDF）</a></li>
            <li><a href="https://www.wbgt.env.go.jp/pdf/gline/heatillness_guideline_3.pdf#page=3">環境省｜夏季のイベントにおける熱中症対策・待機列への対応（PDF）</a></li>
            <li><a href="https://jgc-inc.co.jp/products/detail/5975/">日本緑十字社｜PBF-75の寸法・消費電力</a></li>
            <li><a href="https://koden-j.com/wp-content/uploads/2024/03/2024_KODEN_summer_catalog_.pdf#page=2">広電｜工業扇の寸法と消費電力（夏総合カタログ2・8ページ、PDF）</a></li>
            <li><a href="https://koden-j.com/koden-fan-cooler/electric-big-fan/kfz1002/">広電｜風洞型送風機 KFZ1002の製品仕様</a></li>
            <li>GREEN CROSS-selectの製品仕様　{[...basic, ...other, extra[2]].map(p =>
              <SafetyGuideLink key={p.id} placement={"spec-" + p.id} article={guide.slug} className="fan-source" destination={"https://www.gc-select.com/products/" + p.id}>
                {p.id === "1130071202" || p.id === "6300065296" ? p.title.join("") + " " + p.model : p.model}
              </SafetyGuideLink>)}</li>
            <li><SafetyGuideLink article={guide.slug} placement="source-factory" destination="https://gc-anzen.com/heatstroke/factory">グリーンクロス｜工場・倉庫の作業環境と送風機の確認事項</SafetyGuideLink></li>
            <li><HeatLink placement="source-heat">グリーンクロス｜現場の熱中症対策用品と手配の相談</HeatLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
