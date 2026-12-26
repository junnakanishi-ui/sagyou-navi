import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { tentGuide as guide } from "@/lib/shade-tent";
import { TentEstimate } from "./tent-estimate";
import { TentLayout } from "./tent-layout";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T12:00:00+09:00";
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

type Topic = "cooling-supplies" | "shelter" | "meter" | "approach-environment";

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
const rest = "/images/articles/construction-spot-cooler-rental/";
const sections = [
  ["size", "3m角のテントに机と椅子を置く例"],
  ["site", "工事現場の昼休みと工区ごとの必要数"],
  ["event", "イベントの休憩席と給水の列の分け方"],
  ["tent", "本体・ウエイト・横幕を写真で比較"],
  ["cost", "短期の料金例と1か月の見積もり"],
  ["quote", "必要な張数を試算して依頼文を作る"],
  ["survey", "設置前の確認とA4下見シート"],
  ["faq", "長期使用・風対策などのよくある質問"],
];

type Product = {
  id: string; image: string; title: [string, string]; detail: string;
  text: string; action: string; topic?: Topic;
};

const tents: Product[] = [
  { id: "4153010301", image: base + "simple-tent.jpg", title: ["簡単テント", "（六角脚）"], detail: "3×3m・アルミ製",
    text: "全高3.18〜3.48m。休憩所などで借りられる機種の例です。搬入先と期間を伝えます。", action: "貸出を相談する" },
  { id: "4153010311", image: base + "8053.jpg", title: ["鋳物", "ウエイト"], detail: "20kg・直径25cm",
    text: "六角脚用の固定用品の例。脚への適合と必要数、荷下ろしの方法を一緒に確認します。", action: "固定具を相談" },
  { id: "tent-side", image: base + "tent-side.webp", title: ["六角脚用", "横幕"], detail: "本体との適合を確認", topic: "cooling-supplies",
    text: "西日が差す面を図面に記入。風の影響や通気を確認してから、取り付けの可否を相談します。", action: "横幕の対応を見る" },
  { id: "1153010401", image: rest + "tent-light.webp", title: ["イージーアップ", "テント"], detail: "ドリーム 3×3m", topic: "cooling-supplies",
    text: "スチール製で本体24.5kg。買い増しや手持ちの部材を使えるか検討するときの比較対象です。", action: "仕様を比べる" },
];

const supplies: Product[] = [
  { id: "tc-300", image: rest + "11161.jpg", title: ["黒球式", "暑さ指数計"], detail: "タニタ TC-300", topic: "meter",
    text: "作業場所と休憩場所の暑さの違いを調べ、日陰が移る時間にも測り直します。", action: "測定器を見る" },
  { id: "sfc-114", image: rest + "11383.jpg", title: ["スーパー", "エコミスト"], detail: "SFC-114", topic: "shelter",
    text: "屋外での送風とミストに。電源や給水場所、風向き、足元が濡れないかを確認します。", action: "ミストを選ぶ" },
  { id: "spc-25acnt", image: rest + "spc-25acnt.jpg", title: ["スポット", "クーラー"], detail: "SPC-25ACNT", topic: "shelter",
    text: "屋内の休憩場所を局所的に冷やす候補。100Vの電源と排熱、排水の場所を確認します。", action: "冷房を確認する" },
  { id: "kit-8374", image: rest + "8374.jpg", title: ["熱中症", "対策キット"], detail: "6点セットの例", topic: "cooling-supplies",
    text: "給水所や現場事務所の備品を点検し、冷却用品などの不足分と補充先を確認します。", action: "中身を確認する" },
];

function Items({ products }: { products: Product[] }) {
  return <div className="shade-items" data-heat-links="">
    {products.map(p => <div key={p.id}>
      <HeatLink className="shade-photo" placement={p.id + "-photo"} topic={p.topic}>
        <Image src={p.image} width={500} height={500} sizes="(max-width:799px) 42vw, 246px"
          alt={p.title.join("") + " " + p.detail + "についてグリーンクロスで確認"} />
      </HeatLink>
      <h3>{p.title[0]}<wbr />{p.title[1]}</h3>
      <b>{p.detail}</b>
      <p>{p.text}</p>
      <HeatLink className="rental-button rental-button-dark" placement={p.id + "-link"} topic={p.topic}>{p.action} ↗</HeatLink>
    </div>)}
  </div>;
}

const faq = [
  ["日よけテントは1日だけ、または1か月だけ借りられますか？", "グリーンクロスでは、イベントの短期利用や工事の期間に合わせた貸出を相談できます。希望日の在庫、最低利用期間、配送エリアの条件は見積もり時に確認します。使用日が1日でも、前日に受け取り翌日に返す場合は、その日程で総額を確認しましょう。"],
  ["1か月借りて、夜も張りっぱなしにできますか？", "貸出期間と、連続して設置できる時間は別です。例えばイージーアップの簡易テントはメーカーが使用後の収納を求めています。毎日片付ける人や保管場所を確保できない現場は、夜間の管理条件を先に伝え、長期設置に適した設備を相談してください。"],
  ["アスファルトなら、20kgの重りを各脚に1個ずつ置けば十分ですか？", "20kgは製品1個の重量です。必要な固定方法はテント本体、足元の状態、風の影響、横幕の有無や会場規則によって変わります。貸出元と管理者に確認し、固定条件を満たせない場所は使用を見合わせてください。"],
  ["西日を防ぐために横幕で囲ってもよいですか？", "横幕は風を受け、囲うと空気もこもりやすくなります。まず休憩時刻の日陰と通風を確かめ、席やテントの位置を調整できないか検討します。追加する場合はメーカーの使用条件、対応品番、取り付ける面を確認しましょう。"],
  ["テントの下にスポットクーラーを置けますか？", "屋根があっても屋外での使用が認められているとは限りません。雨の吹き込み、電源、排熱、排水を含めて機種の使用条件を確認します。屋内専用機は屋外で使わず、空調のある別の休憩場所も検討してください。"],
  ["設営や撤去、案内看板もまとめて頼めますか？", "グリーンクロスでは、テントと固定用品、暑さ対策用品、案内看板の手配を一つの窓口で相談できます。設営・撤去をどこまで依頼できるかは、場所と日程に応じて確認してください。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide shade-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="shade-hero" data-heat-links="">
          <div>
            <p className="rental-eyebrow">建設・土木と屋外イベントの熱中症対策</p>
            <h1>工事現場の休憩所に<wbr />日よけテントをレンタル<span>3m角は何人分？<wbr />配置と料金の考え方</span></h1>
            <p>まず、<strong>同じ時間に同じ場所で何人が休むか</strong>を確認しましょう。例えばテント1張に4席を置くなら、12人の現場でも6人ずつ交代で休むときは2張、一斉に昼食を取るときは3張です。</p>
            <HeatLink placement="hero-rental" className="rental-button">グリーンクロスにテントを相談する ↗</HeatLink>
            <div className="shade-shortcuts"><a href="#quote">張数を試算する ↓</a><a href="#survey">下見シートを使う ↓</a></div>
          </div>
          <HeatLink placement="hero-shade" topic="cooling-supplies" className="shade-cover">
            <Image src={guide.thumbnail} alt="工事現場のテントで作業員が椅子に座って休むイメージ" width={1672} height={941} sizes="(max-width:979px) 95vw, 590px" preload />
            <span>グリーンクロスの日よけ・休憩所用品を見る ↗</span>
          </HeatLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの取扱用品・相談窓口をご紹介します。冒頭の写真は休憩所のイメージです。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>知りたいことから読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i+1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="size">
          <h2>3m×3mの日よけテントは何人で使える？</h2>
          <p>3m角のテントを真上から見ると、広さは9㎡です。何人分の日陰ができるかは、太陽の位置や机の向きでも変わります。まずは借りたい机を1台、図面に置いてみましょう。</p>
          <TentLayout />
          <p>4席という数字は、この図で置いた椅子の数です。製品の定員や安全に使える人数を表すものではありません。大きなクーラーボックスを置くなら、ふたを開けて飲み物を取り出す人の居場所も必要です。</p>
          <h3>昼は日陰でも、午後の休憩には日が当たることがある</h3>
          <p>午前の下見で日陰だった場所も、午後には西側の席に日が差すかもしれません。実際に休む時刻に、<strong>座った人の顔や背中まで日陰になるか</strong>を見て、使える席を数えます。候補地を同じ向きから時刻を変えて撮影しておくと、貸出元にも様子が伝わります。</p>
          <p>例えば6人が同時に休む場所で、日陰に入るのが1張あたり4席なら2張、2席なら3張です。張数を増やす前に、テントの向きや休憩場所を変える案と比べてみてください。</p>
        </section>

        <section className="rental-section" id="site">
          <h2>工事現場の休憩所にテントは何張必要？</h2>
          <p>同じ12人の現場でも、昼休みを一斉に取る日と工区が離れる日とでは、必要な席の分け方が変わります。以下は、現地の配置を確認して1張4席を使えると仮定した見積もり例です。</p>
          <div className="shade-cases">
            <div><span>交代で休憩</span><h3>同時に6人</h3><p>午前は6人ずつ交代。休憩の入れ替わりに人が重ならなければ、6人分の席を計画します。</p><b>6人 ÷ 4席 → 2張</b></div>
            <div><span>昼は一斉に休憩</span><h3>同時に12人</h3><p>同じ現場でも昼は全員が集まります。全員がここで昼食を取るなら、昼に合わせて手配します。</p><b>12人 ÷ 4席 → 3張</b></div>
            <div><span>離れた2工区</span><h3>東側に9人、西側に3人</h3><p>西側から東側へすぐに移動できない場合は、各工区に必要な張数を別々に切り上げます。</p><b>東3張 ＋ 西1張 → 計4張</b></div>
          </div>
          <aside className="rental-note-box">
            <h3>座席のほかに、足を伸ばして横になれる場所を確認</h3>
            <p>厚生労働省のガイドラインでは、作業場所の近くに冷房のある休憩場所や涼しい日陰を確保し、横になれる広さや体を冷やせる設備・物品を用意するよう示しています。机と椅子で埋まる場合は、別の涼しい場所も含めて配置を見直してください。<a href="#sources">ガイドラインを見る ↓</a></p>
          </aside>
          <p>舗装工事で作業位置が移るなら、資材の搬入や重機の動きと重ならずに休憩所へ行けるか、移動後の区画でも確認します。作業場所と休憩所それぞれで<Link href="/articles/wbgt-meter-rental">暑さ指数を測って記録する</Link>と、日陰や冷房の追加を検討する材料になります。</p>
        </section>

        <section className="rental-section" id="event">
          <h2>屋外イベントの日よけテントは、給水の列と休憩席を分ける</h2>
          <div className="shade-event" data-heat-links="">
            <Image src="/images/articles/mist-fan-rental/event-rest.webp" width={1536} height={1024} sizes="(max-width:799px) 94vw, 570px" alt="屋外イベントで給水と日陰の休憩場所を案内するイメージ" />
            <div>
              <h3>開場前と、催しが終わった直後を比べる</h3>
              <p>例えば夕方開演の夏祭りでも、設営スタッフや開場を待つ人が強い日差しを受けるのは昼過ぎです。終演直後は給水場所が混み合うこともあります。</p>
              <p>会場図に、列の最後尾、飲み物を受け取る人、座って休む人の位置を書き込みます。休憩席から出る人が給水の列を横切る場合は、机や出入口の向きを見直しましょう。</p>
              <HeatLink placement="event-rental" className="rental-button">会場の日よけと給水用品を相談 ↗</HeatLink>
            </div>
          </div>
          <h3>来場者とスタッフが別々に休む場合の計算例</h3>
          <p>マラソン大会で、ゴール付近では同時に9人が休み、離れた運営本部ではスタッフ3人が休むとします。1張4席なら来場者用に3張、スタッフ用に1張で計4張です。給水机の上に屋根が必要なら、休憩用とは別に見積もります。</p>
          <p>待機列が長くなるときは、整理券や再集合時刻の案内で待つ時間を短くする方法もあります。休憩場所と給水所が列の途中から見えるか、途中で列を抜けられるかも<Link href="/articles/event-queue-guidance-equipment">待機列の案内と区画の作り方</Link>と合わせて確認します。</p>
        </section>

        <section className="rental-section" id="tent">
          <h2>日よけテントの本体・ウエイト・横幕を写真で比較</h2>
          <p>グリーンクロスでレンタルを相談できる機種の一つが、アルミ製の簡単テント（六角脚）です。3m角とは幅と奥行きがそれぞれ3mという意味です。上にひさしや枝がある場合は、地面から屋根の頂点までの高さを確認します。人の出入りには、軒下の高さも重要です。</p>
          <Items products={tents} />
          <p className="rental-note">写真やボタンからグリーンクロスの熱中症対策ページに移動できます。購入用の比較例も含みます。貸出機種・対応部材・在庫は日程と地域ごとにご確認ください。</p>
          <h3>アスファルトやコンクリートで杭を打てない場合</h3>
          <p>駐車場や駅前広場のような舗装面では、杭打ちの制限、傾斜、脚の周囲を人が歩くかどうかを貸出元に伝えます。土や芝生でも、埋設物や施設の決まりで杭が使えないことがあります。事前に管理者の許可を確認してください。</p>
          <p>固定用品は本体との適合と設置条件から選びます。重りの個数が決まったら、設置場所まで運ぶ段取りも確認しましょう。例えば<strong>20kgのウエイトを合計8個運ぶなら、重りだけで160kg</strong>です。これは搬入の計算例で、固定に必要な個数を示すものではありません。</p>
        </section>

        <section className="rental-section" id="cost">
          <h2>日よけテントのレンタル料金は？ 1日と1か月の見積もり</h2>
          <p>イベントでは、開催日だけでなく設営と撤去の日を伝えます。工事現場では、工期中の移設や日々の片付けを誰が行うかを決めます。どちらも本体代に加え、付属品と配送、設営・撤去の内訳を聞くと総額を比べやすくなります。</p>
          <aside className="shade-price" data-nosnippet="">
            <div>
              <span>他社の公開料金を使った試算</span>
              <h3>1日開催で3m角を2張借りる例</h3>
              <p>ダスキンレントオールのワンタッチテントは、1張1泊2日が8,800円、追加1日が1,760円という掲載例があります。開催前日に受け取る場合で、返却日による本体代の差を比べてみましょう。</p>
            </div>
            <dl>
              <div><dt>当日に返却（1泊2日）</dt><dd>17,600円</dd></div>
              <div><dt>翌日に返却（2泊3日）</dt><dd>21,120円</dd></div>
              <div><dt>2張を1日延長した差額</dt><dd>3,520円</dd></div>
            </dl>
            <small>グリーンクロスの料金ではありません。上記は他社の本体表示額で計算した例です。搬入・搬出、設営・撤去、固定用品などは別途確認してください。<a href="#sources">料金の出典 ↓</a></small>
          </aside>
          <h3>1か月の工事なら、延長料金と毎日の収納方法を確認</h3>
          <p>例えば8月いっぱい使う場合は、7月末の納品から9月初めの回収までの日程で見積もりを依頼します。月単位の料金設定、返却日の扱い、雨で工期が1週間延びた場合の追加費用を確認しましょう。</p>
          <p>長く借りられても、連日張ったままで使えるとは限りません。夕方の収納と翌朝の設営に必要な人数、保管場所も含めて、簡易テントと継続して利用できる休憩設備を比較します。</p>
          <div data-heat-links=""><HeatLink placement="cost-rental" className="rental-button">工期や開催日に合わせて費用を相談する ↗</HeatLink></div>
        </section>

        <section className="rental-section" id="quote" data-heat-links="">
          <h2>休憩用テントの張数を試算し、見積もり依頼文を作る</h2>
          <p>同時に休む人数を場所別に入力します。それぞれの人数を1張あたりの予定席数で割り、端数を切り上げて合計します。区画で席数が異なる場合は、区画ごとに試算して補足欄にまとめてください。</p>
          <p className="rental-note">見積もり用の試算です。安全な収容人数や設置の可否、必要な固定具の数は判定しません。</p>
          <TentEstimate />
        </section>

        <section className="rental-section" id="survey">
          <h2>現地で確認することと、印刷して使える下見シート</h2>
          <ol className="rental-steps">
            <li><strong>設置範囲を測る</strong><span>屋根の幅と奥行きに、固定具や張り綱、人の出入りに必要な空間を加えます。場内の避難経路と車両の通り道も記入します。</span></li>
            <li><strong>休む時間帯に日陰と風通しを確認する</strong><span>午前・昼・午後で日の当たる席を記入します。給水場所、冷房のある建物、横になれる場所への経路もたどります。</span></li>
            <li><strong>天候が崩れる前に誰が判断するか決める</strong><span>貸出元の取扱説明書や会場規則に沿って中止の条件、連絡先、退避先を共有します。強風や雷が予想される場合は早めに使用を見合わせ、簡易テントを避難場所にしないでください。</span></li>
            <li><strong>トラックが止まる場所から歩く</strong><span>門の幅、段差、台車を使える範囲や搬入可能な時間を確認します。撤去後の引き渡し場所と、回収に立ち会える人も決めます。</span></li>
          </ol>
          <a className="shade-sheet" data-heat-links="" href={guide.path + "/tent-plan.pdf"} download>
            <span className="shade-paper" aria-hidden="true"><i /></span>
            <span><small>A4横・1枚　／　記入用PDF</small><b>日よけテントの現地下見シート</b>50cmごとの方眼に3m角の枠が入っています。机、椅子、日陰、通路を書き込み、現地の写真と一緒に使えます。</span>
            <strong>無料で保存する ↓</strong>
          </a>
        </section>

        <section className="rental-section" id="supplies">
          <h2>熱中症対策で日よけテントと一緒に手配するもの</h2>
          <p>屋根の下でも、風が通らず熱がこもることがあります。休憩場所の暑さを確かめて、給水や体を冷やすための備品を用意します。グリーンクロスには、現場や会場の電源・水道の有無から相談できます。</p>
          <Items products={supplies} />
          <p>屋外で霧を使うときは<Link href="/articles/mist-fan-rental">ミストファンの給水量と置き場所</Link>を、屋内の休憩場所を冷やすときは<Link href="/articles/construction-spot-cooler-rental">スポットクーラーの電源と排熱</Link>を先に確認しておくと、必要な付属品を一緒に頼めます。</p>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>休憩所・イベント用テントのレンタルでよくある質問</h2>
          {faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <aside className="rental-cta" data-heat-links="">
          <div>
            <p className="rental-eyebrow">グリーンクロスの熱中症対策用品</p>
            <h2>「この場所に何張置ける？」から相談できます</h2>
            <p>現場や会場の広さ、休む人数、希望日をお知らせください。全国の営業拠点と物流網を通じて、日よけや暑さ対策用品、区画用品、案内看板の手配から納品・レンタル品の回収までまとめて相談できます。</p>
          </div>
          <HeatLink placement="end-rental" className="rental-button">休憩所の用品をまとめて相談する ↗</HeatLink>
        </aside>
        <nav className="rental-related" aria-label="休憩所とイベントの関連記事">
          <h2>工事現場と屋外イベントの暑さ対策を詳しく知る</h2>
          <Link href="/articles/industrial-fan-rental">休憩テントで大型扇風機を借りるときの屋外使用条件と料金例 →</Link>
          <Link href="/articles/worksite-rest-area-heat">現場の休憩所にそろえる保冷用品と送風機 →</Link>
          <Link href="/articles/summer-festival-heat-tent">夏祭りの受付・屋台・救護所で使うテントの選び方 →</Link>
          <Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書と現場の連絡体制 →</Link>
          <Link href="/articles/wbgt-work-rest-time-guideline">暑さ指数と作業に合わせて休憩時間を考える →</Link>
        </nav>
        <section className="rental-sources" id="sources">
          <h2>出典と確認先</h2>
          <p>2026年12月20日確認。テントの配置図と張数は編集部の作例です。現場写真・イベントの図は使用場面のイメージで、固定方法の施工例ではありません。商品写真はグリーンクロスの掲載画像です。</p>
          <ul>
            <li><a href="https://jsite.mhlw.go.jp/kyoto-roudoukyoku/content/contents/002604006.pdf#page=6">厚生労働省｜職場における熱中症防止のためのガイドライン・休憩場所の整備等（PDF）</a></li>
            <li><a href="https://www.wbgt.env.go.jp/pdf/gline/heatillness_guideline_3.pdf#page=3">環境省｜夏季のイベントにおける熱中症対策・待機列と休憩場所（PDF）</a></li>
            <li><a href="https://ezup.co.jp/Page/support_caution.aspx">イージーアップ｜簡易テントの使用上の注意・設営と収納</a></li>
            <li><a href="https://www.dra-tokyo.co.jp/item/onetach-tento/">ダスキンレントオール東京・足立／銀座／神田イベントセンター｜3m×3mの本体料金と別途費用</a></li>
            <li><SafetyGuideLink article={guide.slug} placement="source-tent" destination="https://gc-anzen.com/products/event-goods/simple-tent">グリーンクロス｜レンタル用の簡単テント（六角脚）と鋳物ウエイト</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} placement="source-dream" destination="https://gc-anzen.com/products/bousai-bouken/ezup-dream">グリーンクロス｜ドリームと六角脚用横幕の仕様</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} placement="source-event" destination="https://gc-anzen.com/events/tent-rental">グリーンクロス｜イベントの設置条件・固定・悪天候時の注意</SafetyGuideLink></li>
            <li><HeatLink placement="source-heat">グリーンクロス｜熱中症対策用品の販売・レンタル</HeatLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
