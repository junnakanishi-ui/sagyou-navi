import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { mistGuide as guide } from "@/lib/mist-fan";
import { WaterPlanner } from "./water-planner";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T11:05:00+09:00";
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

const base = "/images/articles/" + guide.slug + "/";
const sheet = guide.path + "/mist-fan-plan.pdf";
const sections = [
  ["count", "工事現場の休憩所には何台？"],
  ["event", "イベントの待機列でぬらさない工夫"],
  ["models", "タンクの運転時間と100V電源"],
  ["quote", "給水量を計算して見積もりを依頼"],
  ["cost", "1日・2日間の料金例と長期の見積もり"],
  ["check", "下見シートと当日の点検項目"],
];

const models = [
  {
    model: "SFC-114", code: "4179-0400-09", file: "mist-114.webp",
    size: "675 × 675 × 1,760mm", tank: "56L", hz50: "約8時間", hz60: "約5.6時間",
    note: "タンク給水と水道直結に対応。水を運べる回数が限られる場合や、朝から夕方まで使う場合の候補です。",
  },
  {
    model: "SFC-109", code: "4179-0400-06", file: "mist-109.webp",
    size: "675 × 700 × 1,870mm", tank: "約56L", hz50: "最大約5.2時間", hz60: "最大約4.3時間",
    note: "前年の手配表にこの型式がある場合は、休憩や開場の時刻と補給のタイミングが重ならないか確かめましょう。",
  },
];
const extras = [
  { image: "tent-light.webp", code: "1153010401", group: "cooling-supplies", name: ["イージーアップ", "テント"], model: "ドリーム 3×3m", why: "列の折り返しや交代で座るベンチに。午後に日陰が移る先も確かめます。", action: "日よけを選ぶ" },
  { image: "11161.jpg", code: "tc-300", group: "meter", name: ["黒球式", "熱中症指数計"], model: "タニタ TC-300", why: "作業場所や待機列の暑さ指数（WBGT）を把握し、日なたと日陰の違いを確認します。", action: "測定器を比較" },
  { image: "11736.jpg", code: "1179038026", group: "clothing", name: ["冷却ベスト用", "ビブスと保冷剤"], model: "ICE ARMOR", why: "列の最後尾を案内する人や、持ち場を移る作業員に。予備の保冷剤と交換場所も用意します。", action: "冷却ベストを見る" },
  { image: "8374.jpg", code: "kit10", group: "stock", name: ["熱中症", "応急セット"], model: "10点タイプ", why: "救護所や現場事務所ごとに、床敷シートや保存水などの中身と補充品を確認します。", action: "応急セットを見る" },
];

function MistLink({ placement, anchor, className, children }: {
  placement: string;
  anchor?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return <SafetyGuideLink article={guide.slug} destination={guide.destination + (anchor ? "#" + anchor : "")}
    placement={placement} className={className}>{children}</SafetyGuideLink>;
}

function ModelCards() {
  return <div className="mist-models" data-heat-links="">
    {models.map(item => <div key={item.code} className="mist-model">
      <MistLink anchor="shelter" placement={item.model.toLowerCase() + "-photo"} className="mist-photo">
        <Image src={base + item.file} width={380} height={670} sizes="(max-width:799px) 38vw, 210px"
          alt={"スーパーエコミスト " + item.model + "の掲載欄へ"} />
      </MistLink>
      <div>
        <h3><small>スーパーエコミスト</small>{item.model}</h3>
        <p>貸出コード {item.code}</p>
        <dl>
          <div><dt>タンク</dt><dd>{item.tank}</dd></div>
          <div><dt>50Hz</dt><dd>{item.hz50}</dd></div>
          <div><dt>60Hz</dt><dd>{item.hz60}</dd></div>
        </dl>
      </div>
      <p><b>幅 × 奥行 × 高さ</b>　{item.size}</p>
      <p>{item.note}</p>
      <MistLink anchor="shelter" placement={item.model.toLowerCase() + "-lineup"} className="rental-button rental-button-dark">
        {item.model}の掲載欄へ ↗
      </MistLink>
    </div>)}
  </div>;
}

function Extras() {
  return <div className="mist-extras" data-heat-links="">
    {extras.map(item => <div key={item.code}>
      <MistLink anchor={item.group} placement={item.code + "-photo"} className="mist-photo">
        <Image src={"/images/articles/construction-spot-cooler-rental/" + item.image} width={400} height={400}
          sizes="(max-width:799px) 44vw, (max-width:1200px) 22vw, 250px" alt={item.name.join("") + " " + item.model + "の掲載欄へ"} />
      </MistLink>
      <h3>{item.name.map(part => <span key={part}>{part}</span>)}<small>{item.model}</small></h3>
      <p>{item.why}</p>
      <MistLink anchor={item.group} placement={item.code + "-lineup"} className="rental-button rental-button-dark">{item.action} ↗</MistLink>
    </div>)}
  </div>;
}

const faq = [
  ["水道なしの屋外でもミストファンをレンタルできますか？", "設置場所に蛇口がなくても、タンク式なら別の場所から適切な水を運べます。会場内のどの水栓を使えるか、開場後にも補給できるか、電源が届くかを確認してください。給水元が確保できない場合は、日よけや送風機を含めて相談しましょう。"],
  ["「ぬれないミスト扇風機」なら受付に置いても大丈夫ですか？", "細かな霧でも、風向きや湿度、噴霧量によっては衣服や機器がぬれます。現金や紙の名簿、電子機器がある机から離し、ぬらせない場所には霧を使わない方法を選びます。"],
  ["タンクに工事用の水や前日の残り水を使えますか？", "ミストは人が吸い込む可能性があります。飲用に適した、塩素を取り除いていない水道水を使い、井戸水や工業用水は避けてください。水は毎日入れ替え、タンクや配管に長く残った水は使用前に排出します。洗浄や保管は貸出機の取扱説明書に従ってください。"],
  ["発電機を使いたい場合、何を伝えればよいですか？", "発電機とミストファンの型式、周波数、台数、一緒に使う照明や音響機器を伝えます。始動時を含む必要容量や接地条件を貸出元と設備担当者に確認してください。エンジン式発電機は一酸化炭素中毒のおそれがあるため、テント内や屋内、車内で運転せず、開口部から離れた風通しのよい屋外で使います。"],
  ["ミストファンとミストシャワーの違いは？", "ミストファンはファンの風で霧を送るため、休憩テントなど特定の場所に向けて使えます。ミストシャワーにはノズルをホースに沿って並べる方式があり、通路に沿って噴霧したいときの候補です。会場に固定できる場所と給水方法を確認して選びます。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide mist-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="mist-hero" data-heat-links="">
          <div>
            <h1><small className="rental-eyebrow">工事現場の休憩所・屋外イベントの待機列</small>ミストファンの<wbr />レンタル<span>何台借りる？<wbr /> 水は何リットル必要？</span></h1>
            <p>近くに水道がなくても、<strong>タンク式のミストファン</strong>なら水を運んで使えます。まずは配置図に、同時に人が集まる場所と、そこで霧を出す時間を書き込みましょう。</p>
            <MistLink placement="hero-rental" className="rental-button">グリーンクロスにレンタルを相談 ↗</MistLink>
            <div className="mist-shortcuts"><a href="#quote">給水量を計算する ↓</a><a href="#cost">料金例を見る ↓</a></div>
          </div>
          <MistLink placement="hero-scene" anchor="shelter" className="mist-cover">
            <Image src={guide.thumbnail} alt="工事現場の休憩テントにミストファンと飲料を用意したイメージ" width={1400} height={788} sizes="(max-width:900px) 94vw, 580px" preload />
            <span>休憩所のミスト・冷房機器を見る ↗</span>
          </MistLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの熱中症対策用品とレンタル相談窓口をご紹介します。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>知りたいことから読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i + 1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="count">
          <p className="rental-eyebrow">工事現場で借りるとき</p>
          <h2>休憩所のミストファンは何台必要？</h2>
          <p>作業員が同じ20人でも、休憩する場所と時間帯で必要な台数は変わります。まず、<strong>同時に使う休憩場所を一つずつ数え、風を通せる方向</strong>を確認します。次の2つの現場なら、見積もりの頼み方も変わります。</p>
          <div className="mist-compare">
            <div>
              <span>1か所を交代で使う場合</span>
              <h3>10人ずつ、同じテントで休む</h3>
              <p>まずは1台を候補にし、座席の並びとテントの寸法を伝えます。奥のベンチまで風が届くか、手前の人だけに霧が当たり続けないかを確認します。</p>
              <strong>見積もりは1台分と、増設する場合の差額を依頼</strong>
            </div>
            <div>
              <span>離れた2か所を同時に使う場合</span>
              <h3>東西の工区で各10人が休む</h3>
              <p>東西それぞれに1台ずつを候補にします。東は水道の近く、西は車両通路を挟んだ先なら、給水方法と担当者は工区ごとに決めます。</p>
              <strong>見積もりは計2台分と、各工区の給水部材を依頼</strong>
            </div>
          </div>
          <p>これは配置を考えるための例です。1台で10人を冷やせるという基準はありません。カタログの「最大飛距離」も、風向きが変わる屋外で全員に霧が届く範囲とは異なります。下見ではテントの側幕、資材の山、車両の通り道も図面に書き込みます。</p>
          <h3>休憩室を閉め切るなら、別の冷房も検討する</h3>
          <p>ミスト扇風機は、水が蒸発するときに周囲から熱を奪う仕組みを利用します。湿度が高いと蒸発しにくく、閉じた空間では湿気もこもります。屋外の日陰で風が通る休憩場所に向いています。屋内で決まった位置に冷風を送りたい場合は、<Link href="/articles/construction-spot-cooler-rental">スポットクーラーの電源と排熱の確認方法</Link>も参考にしてください。</p>
        </section>

        <section className="rental-section" id="event">
          <p className="rental-eyebrow">イベント会場で借りるとき</p>
          <h2>屋外イベントの待機列では、受付から離して試運転する</h2>
          <div className="mist-event">
            <div>
              <p>例えば、開場直前に30mの入場待ちができる夏祭り。最後尾は動きますが、チケット確認の手前では人が何分も立ち止まります。まずは行列のどこに人が長く残るかを、運営スタッフと会場図で確かめましょう。</p>
              <p>受付には読み取り端末や紙の名簿があります。風が受付側へ抜けるなら、列の途中に日陰をつくり、そちらを噴霧の候補にします。霧が苦手な人も同じ受付に進める通路を残します。</p>
            </div>
            <figure data-heat-links="">
              <MistLink anchor="shelter" placement="event-scene">
                <Image src={base + "event-rest.webp"} alt="屋外イベントで日陰のベンチとミストファンを設けた休憩場所のイメージ" width={1536} height={1024} sizes="(max-width:799px) 94vw, 500px" />
                <span>屋外のミスト機器を確認する ↗</span>
              </MistLink>
            </figure>
          </div>
          <ol className="mist-route" aria-label="入場待ちの列に沿って確認すること">
            <li><b>最後尾</b>列が延びたときの日陰と案内係の位置を確かめる</li>
            <li><b>折り返し・待機場所</b>霧の向きと、列を横切らずに補給できる経路を確認</li>
            <li><b>受付・入場口</b>端末や電源、床に水がかからないことを確認</li>
          </ol>
          <p>開場前には、来場者が立つ位置とスタッフの持ち場の両方で試運転します。風向きが変わって機器に霧が流れる、足元がぬれて滑りやすいといった場合は噴霧を止め、向きや設置場所を見直します。電源コードやホースで避難経路を塞がないよう、<Link href="/articles/event-queue-guidance-equipment">待機列と通路の配置</Link>も併せて確認しましょう。</p>
          <div data-heat-links="">
            <MistLink placement="event-rental" className="rental-button">会場図をもとに台数と日よけを相談する ↗</MistLink>
          </div>
        </section>

        <section className="rental-section" id="models">
          <h2>タンク式ミストファンは何時間もつ？ 2機種の運転時間を比較</h2>
          <p>グリーンクロスに掲載されているスーパーエコミストは、同じ約56Lのタンクでも、機種と電源周波数によって満水から運転できる時間が異なります。<strong>途中で水を補給できない時間帯</strong>があれば、先に貸出元へ伝えましょう。</p>
          <ModelCards />
          <p className="rental-note">運転時間は満水時の公表値です。噴霧量の設定や使用条件で変わります。写真・ボタンからグリーンクロスの「休憩所の冷房・屋外のミスト」を開けます。貸出機種と在庫は地域・期間ごとに確認してください。</p>
          <h3>100Vのコンセントがあれば使える？</h3>
          <p>SFC-114は単相100Vで、定格消費電力は50Hzで0.35kW、60Hzで0.52kWです。コンセントが二つ並んでいても、同じ回路につながっている場合があります。照明、電動工具、屋台の調理機器などを同時に使うか、設備担当者に伝え、回路容量と接地を確認します。</p>
          <p>SFC-114の寸法は、上の比較ではメーカーのカタログ値を使っています。一方、出典に挙げた同型式の取扱説明書では奥行715mm、高さ1,780mmと記載されています。搬入口が狭い場合は、貸出機の実寸と搬入経路の一番狭い幅を照らし合わせましょう。</p>
          <p>屋外で使う機器でも雨の中で運転できるとは限りません。SFC-114の取扱説明書では雨天時の屋外使用を禁止しています。雨が降りそうなときは、運転を止める担当者と退避場所を決めておきます。</p>
        </section>

        <section className="rental-section" id="quote" data-heat-links="">
          <h2>近くに水道がないとき、何リットル運ぶ？ 給水量を計算</h2>
          <p>例えば、朝9時から午後3時までSFC-114を2台、最大噴霧量で使うとします。60Hzでは1台あたり毎分167mL。6時間で約60Lを使う計算なので、<strong>朝に56Lずつ入れても、途中の補給が必要</strong>です。</p>
          <p>下の計算には、霧を出す時間だけを入れてください。午前と午後に各2時間ずつなら、噴霧時間は合計4時間です。電源周波数が分からない場合は、両方の試算を見比べられます。</p>
          <WaterPlanner />
          <h3>水を運ぶ人が通れる経路を確保する</h3>
          <p>水道が休憩所の反対側にある現場では、給水のたびにトラックの通り道を渡ることにならないか、実際に歩いてみます。列ができてから通路を横切れない会場では、開場前に水を運ぶ時間と、途中で補給できる時間を分けて考えます。</p>
          <p>頻繁に水を運ぶのが難しい場所では、水道直結に対応した機種も候補です。会場管理者に使用許可を取り、水栓の写真、接続口の形、設置場所までの実際の距離を貸出元へ伝えます。ホースや継手の手配と、片付け時に水を流してよい場所も確認してください。</p>
        </section>

        <section className="rental-section" id="cost">
          <h2>ミストファンのレンタル料金は？ 1日と2日間の計算例</h2>
          <p>夏祭りなど短期間のレンタルでは、初日の料金と追加の1日分で金額が異なることがあります。工事現場で1か月以上使う場合は、長期の見積もりも依頼してみましょう。</p>
          <aside className="mist-rate" data-nosnippet="">
            <h3>他社の公開料金で見る、SFC-114を1台借りる例</h3>
            <p>西尾レントオールの掲載料金は初日24,200円、追加1日2,420円です。いずれも税込です。</p>
            <dl>
              <div><dt>土曜日だけ使う場合</dt><dd>24,200円</dd></div>
              <div><dt>土・日の2日間使う場合</dt><dd>26,620円</dd></div>
            </dl>
            <p>グリーンクロスの料金ではありません。上記は本体料の計算例で、配送や受け渡し日による追加費用を含みません。<a href="#sources">出典を確認する ↓</a></p>
          </aside>
          <h3>見積もりで差が出るのは、使う日の前後と搬入場所</h3>
          <ul className="rental-list">
            <li><strong>1日のイベント</strong>　前日に搬入して試運転し、翌日に回収する場合は、どの日が課金対象かを確認します。車両の入場時間や台車で運ぶ区間も伝えます。</li>
            <li><strong>夏の工事現場</strong>　月単位の料金と、工期が延びたときの追加費用を確認します。工区が変わる場合は、移設する日と移動先の水道・電源も共有します。</li>
          </ul>
          <div data-heat-links="">
            <MistLink placement="cost-rental" className="rental-button">使用期間と納品先から料金を相談 ↗</MistLink>
          </div>
        </section>

        <section className="rental-section" id="check">
          <h2>設置前の下見と、運転当日のチェックリスト</h2>
          <aside className="mist-download" data-heat-links="">
            <div><h3>印刷して使える下見・給水計画シート</h3>
              <p>設置場所ごとに、給水元と電源、風向き、人が通る場所を記入できます。担当者が替わっても、残量確認の時刻と排水先を引き継げます。</p>
            </div>
            <a className="rental-button rental-button-dark" href={sheet} download>A4シートを保存（PDF）↓</a>
          </aside>
          <ol className="rental-steps">
            <li><strong>下見のとき</strong><span>水栓・電源・排水先・搬入経路を確認します。図面に、風下の机や配電盤、ミストを避けて通れる経路も書き込みます。</span></li>
            <li><strong>始業・開場前</strong><span>貸出機の説明書を確認し、飲用に適した新しい水道水を入れます。噴霧量を抑えて試運転し、首振りの両端で霧がどこまで届くかを見ます。</span></li>
            <li><strong>人が集まったら</strong><span>水の減り方、周囲の風、足元のぬれを確認します。作業場所や待機列の暑さ指数も確認し、必要に応じて休憩の取り方や案内方法を変えます。</span></li>
            <li><strong>運転後</strong><span>説明書に従って停止・排水・清掃し、次の担当者に補給の記録や気になった点を伝えます。返却日は付属品をそろえて回収場所へまとめます。</span></li>
          </ol>
          <h3>ミストの届かない場所に必要な暑さ対策用品</h3>
          <p>休憩所にミストが届いても、列の最後尾や別の工区では日なたに立つ人がいます。グリーンクロスでは、全国の営業拠点と物流網を通じて、日よけ、測定器、冷却用品や、区画用のコーン・看板まで一緒に相談できます。</p>
          <Extras />
          <p className="rental-note">写真は取扱商品の例で、購入品も含みます。商品ごとの貸し出しの可否や、必要な数量・納期は相談時に確認してください。</p>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>ミストファンのレンタルでよくある質問</h2>
          {faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <aside className="rental-cta" data-heat-links="">
          <div>
            <p className="rental-eyebrow">グリーンクロスの熱中症対策用品</p>
            <h2>台数が決まる前でも、現場や会場の図面から相談できます</h2>
            <p>納品先の市区町村、使用日、日陰をつくりたい場所をお知らせください。レンタル機種の選定から安全用品の手配、納品とレンタル品の回収まで、まとめて相談できます。</p>
          </div>
          <MistLink placement="end-rental" className="rental-button">ミストファンの貸出・納期を相談 ↗</MistLink>
        </aside>
        <nav className="rental-related" aria-label="工事現場・イベントの関連記事">
          <h2>設置場所や休憩所を計画するときに</h2>
          <Link href="/articles/industrial-fan-rental">水を使わずに風を送る工場扇のレンタルと置き場所 →</Link>
          <Link href="/articles/worksite-rest-area-heat">工事現場の休憩所にそろえる日よけ・冷却用品 →</Link>
          <Link href="/articles/summer-festival-heat-tent">夏祭りの受付や救護所に合うテントの選び方 →</Link>
          <Link href="/articles/event-queue-guidance-equipment">イベント会場の待機列の作り方と案内表示 →</Link>
          <Link href="/articles/worksite-shade-tent-rental">日よけテントを借りるときの休憩席と給水場所の分け方 →</Link>
          <Link href="/articles/wbgt-meter-rental">作業場所の暑さ指数を測る機器のレンタルと記録表 →</Link>
          <Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書と朝礼での伝え方 →</Link>
          <Link href="/articles/construction-spot-cooler-rental">屋内用スポットクーラーのレンタル料金例と仮設電源 →</Link>
        </nav>
        <section className="rental-sources" id="sources">
          <h2>出典と確認先</h2>
          <p>2026年12月20日確認。商品写真と使用場面のイメージはグリーンクロスの掲載画像です。使用場面の機器は貸出機種を示すものではありません。設置・運転・清掃は実際に借りる機種の取扱説明書と貸出元の指示に従ってください。</p>
          <ul>
            <li><MistLink placement="source-lineup">グリーンクロス｜熱中症対策用品の販売・レンタル</MistLink></li>
            <li><SafetyGuideLink article={guide.slug} destination={guide.destination + "/super-eco-mist"} placement="source-models">グリーンクロス｜SFC-114・SFC-109の貸出コードと運転時間</SafetyGuideLink></li>
            <li><a href="https://www.super-ace.co.jp/catalog/pdf/98SFC114.pdf">スーパー工業｜スーパーエコミスト SFC-114の最大噴霧量と仕様（PDF）</a></li>
            <li><a href="https://taisei-pro.net/upload/files/SE090620_M_R04_%C3%A5%E2%80%98%C5%92%C3%A8%C2%AA%C2%ACSFC-114.pdf#page=15">スーパー工業｜SFC-114 取扱説明書（PDF）</a></li>
            <li><a href="https://www.nishio-rent.co.jp/rentall/product/airconditioner/cooling_equipment/ecomist/">西尾レントオール｜スーパーエコミスト SFC-114の料金例</a></li>
            <li><a href="https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/200619mist">東京都｜ミスト発生装置の衛生管理について（PDF）</a></li>
            <li><a href="https://www.env.go.jp/content/900404617.pdf#page=15">環境省｜ミストの導入に当たっての留意事項（PDF）</a></li>
            <li><a href="https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_070/">消費者庁｜携帯発電機による一酸化炭素中毒への注意</a></li>
            <li><a href="https://www.mhlw.go.jp/web/t_doc?dataId=00tc9896&dataType=1&pageNo=1">厚生労働省｜職場における熱中症防止対策のためのガイドライン</a></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
