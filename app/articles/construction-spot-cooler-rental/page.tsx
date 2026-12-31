import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { spotGuide as guide, spotUrl } from "@/lib/spot-cooler";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T10:40:00+09:00";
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
const sheet = guide.path + "/spot-cooler-check.pdf";
const sections = [
  ["cost", "1か月の料金例と見積もりの内訳"],
  ["units", "作業場と休憩所に何台必要？"],
  ["check", "仮設100V・排熱・排水の下見シート"],
  ["quote", "現場別の機種選び"],
  ["lineup", "冷房機器と一緒に手配したい用品"],
  ["faq", "屋外テント・発電機・工期延長の疑問"],
];

const equipment = [
  {
    file: "spc-25acnt.jpg", anchor: "shelter", code: "spc-25acnt", action: "冷房機器を比較",
    use: "屋内の作業台", name: ["スポット", "クーラー"], model: "SPC-25ACNT",
    detail: "単相100V。冷風を向ける位置が決まっているときに。掲載機は購入例です。",
  },
  {
    file: "standard.webp", anchor: "shelter", code: "dhe-box", action: "1人用の冷房を見る",
    use: "交代で座って休む", name: ["ど冷えもん", "BOX"], model: "DHE-BOX",
    detail: "背中や首に冷風を送る1人用。標準型は幅931mm、重さ293kg。搬入方法も確認します。",
  },
  {
    file: "11383.jpg", anchor: "shelter", code: "sfc-114", action: "ミストを比較",
    use: "屋外の待機列", name: ["スーパー", "エコミスト"], model: "SFC-114",
    detail: "水を霧状にして送風するタイプ。タンクは約56L。給水場所と水ぬれの影響を確認します。",
  },
  {
    file: "tent-light.webp", anchor: "cooling-supplies", code: "1153010401", action: "日よけを選ぶ",
    use: "日陰をつくる", name: ["イージーアップ", "テント"], model: "ドリーム 3×3m",
    detail: "天幕の広さに加え、脚の固定に使える場所と、日差しが移る午後の座席位置も確認します。",
  },
];

const supplies = [
  {
    file: "11161.jpg", anchor: "meter", code: "tc-300", action: "測定器を比較",
    use: "作業位置で測る", name: ["黒球式", "熱中症指数計"], model: "タニタ TC-300",
    detail: "作業員が実際に暑さにさらされる場所で、暑さ指数（WBGT）を測ります。",
  },
  {
    file: "11736.jpg", anchor: "clothing", code: "1179038026", action: "冷却ベストを見る",
    use: "移動が多い班に", name: ["冷却ベスト用", "ビブスと保冷剤"], model: "ICE ARMOR",
    detail: "1kgタイプは前後に各1個。動きやすさと、交換用の保冷剤を凍らせる場所を確認します。",
  },
  {
    file: "11596.jpg", anchor: "power", code: "ac09-1", action: "ファンを確認",
    use: "ファンの交換に", name: ["バートル", "ファンユニット"], model: "AC09-1",
    detail: "左右のファン2個で1組。電池の型番はAC09。手持ちの電池との対応を確かめます。",
  },
  {
    file: "8374.jpg", anchor: "stock", code: "kit10", action: "応急セットを見る",
    use: "救護場所の備え", name: ["熱中症", "応急セット"], model: "10点タイプ",
    detail: "床敷シートや保存水を含むセット。救護場所ごとに開封済みの品や期限を確認します。",
  },
];

function ProductGrid({ items }: { items: typeof equipment }) {
  return <div className="spot-products" data-heat-links="">
    {items.map(({ file, anchor, code, action, use, name, model, detail }) => {
      const destination = spotUrl + "#" + anchor;
      return <div className="spot-card" key={code}>
        <SafetyGuideLink article={guide.slug} destination={destination} placement={code + "-photo"} className="spot-photo">
          <Image src={base + file} alt={name.join("") + " " + model + "の掲載欄を見る"} width={450} height={450}
            sizes="(max-width: 799px) 44vw, (max-width: 1200px) 23vw, 260px" />
        </SafetyGuideLink>
        <div>
          <span>{use}</span>
          <h4>{name.map(part => <b key={part}>{part}</b>)}<small>{model}</small></h4>
          <p>{detail}</p>
          <SafetyGuideLink article={guide.slug} destination={destination} placement={code + "-lineup"} className="spot-card-link">
            {action} ↗
          </SafetyGuideLink>
        </div>
      </div>;
    })}
  </div>;
}

const faq = [
  ["屋外の工事現場や休憩テントでも使えますか？", "屋根があっても吹き込みや粉じんがある場所があります。屋内用のSPC-25ACNTを屋外で使う前提では手配できません。側面の開き方、雨や砂ぼこりの状況、足元の写真を添え、使用環境に適合する機種を相談しましょう。水が使える場所ではミストファンも候補です。"],
  ["仮設電源がない場合、発電機で動かせますか？", "貸出機と発電機の組み合わせによります。両方の型式、始動時に必要な電流、同時に使う機器を伝え、貸出元と設備担当者に確認してください。エンジン式発電機の排ガスには一酸化炭素が含まれます。屋内・テント内・車内では絶対に運転せず、屋外でも排ガスが開口部から入る場所は避けてください。"],
  ["ドレンタンクの水は1日に何回捨てますか？", "水のたまり方は気温や湿度、運転時間で変わります。初日は短い間隔でたまり具合を確かめ、満水になる前に取扱説明書に従って排水します。交代する班にも確認時刻と担当者を引き継ぎましょう。"],
  ["1週間だけ借りたいときや工期が延びたときは？", "短期の場合も納品日と回収日を指定し、最低利用日数と往復の運賃を確認します。延長の可能性があれば、いつまでに連絡するか、日割りか月単位か、同じ機械を続けて借りられるかを契約前に聞いておくと安心です。"],
  ["毎年使うなら購入とレンタルはどちらが安い？", "同じ仕様で、数年分のレンタル料・往復運賃と、購入費・保管費・点検修理費・現場間の運搬費を比べます。毎年使う台数だけ購入し、複数の工事が重なる月に足りない分を借りる方法もあります。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide spot-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="spot-hero" data-heat-links="">
          <div>
            <p className="rental-eyebrow">工事現場の暑さ対策　／　下見シート付き</p>
            <h1><small>工事現場の</small>スポットクーラーレンタル<span>1か月の料金例と<wbr /><b>100V電源・台数の決め方</b></span></h1>
            <p>「作業員が12人なら何台借りればいい？」と迷ったら、<strong>同時に冷風が必要な作業場所の数と、休憩時に使う席の数</strong>を分けて数えます。台数が決まる前でも、現場の市区町村と工期を添えてグリーンクロスに相談できます。</p>
            <SafetyGuideLink article={guide.slug} destination={spotUrl} placement="hero-rental" className="rental-button">
              グリーンクロスにレンタルを相談 ↗
            </SafetyGuideLink>
            <div className="spot-shortcuts"><a href="#quote">貸出機種を確認する ↓</a><a href="#check">下見シートを見る ↓</a></div>
          </div>
          <SafetyGuideLink article={guide.slug} destination={spotUrl + "#shelter"} placement="hero-spc-25acnt" className="spot-hero-photo">
            <Image src={guide.thumbnail} alt="屋内用スポットクーラー SPC-25ACNTの本体と冷風・排熱ダクト" width={800} height={800} sizes="(max-width: 879px) 68vw, 350px" preload />
            <span>冷房・ミストの機器を比較する ↗</span>
            <small>写真は購入品の例。貸出機は地域・期間で確認</small>
          </SafetyGuideLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの熱中症対策用品とレンタル相談窓口をご紹介します。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>確認したいことから読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i + 1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="cost">
          <h2>スポットクーラーを<wbr /><span className="whitespace-nowrap">1か月</span>レンタルするといくら？</h2>
          <p>工事現場で予算を取るときは、<strong>本体の月額に、現場までの納品費、撤去後の回収費、付属品の費用</strong>を加えた総額を確認します。とくに短い工期では、往復の運賃が見積もりの差につながります。</p>
          <aside className="spot-price" data-nosnippet="">
            <div>
              <strong>他社の公開料金を使った計算例</strong>
              <p>荷役機材興業の料金表にある「2300/2500CL」の1か月契約は1台24,000〜25,000円です。仮に同じ機種を2台借りる場合の計算です。</p>
            </div>
            <div><span>本体2台 × 1か月</span><b>48,000〜50,000円</b></div>
            <small>グリーンクロスの料金や相場を示す金額ではありません。対象機種は下記の写真と異なります。税、運賃、付属品の扱いは見積もりで確認してください。<a href="#sources">料金の出典 ↓</a></small>
          </aside>
          <h3>7月だけ使うのに、6月と8月の予定も伝える理由</h3>
          <p>7月1日の朝礼後から使うために前日に受け取り、7月末の作業が終わってから翌日に引き取ってもらうと、機械が現場にある期間は7月の前後にもまたがります。</p>
          <ol className="spot-dates" aria-label="使用期間と搬出入の日付の例">
            <li><b>6月30日</b><span>納品・試運転</span></li>
            <li><b>7月1日〜31日</b><span>現場で使用</span></li>
            <li><b>8月1日</b><span>回収・引き渡し</span></li>
          </ol>
          <p>この日程をそのまま見せて、「月額の対象日はいつからいつまでですか。前日納品と翌日回収の分は別料金ですか」と聞けば、日額と月額のどちらで計算されるかを確かめられます。土日休工でも機器を置いたままにするなら、その日数の扱いも確認しましょう。</p>
          <div className="spot-inline" data-heat-links="">
            <SafetyGuideLink article={guide.slug} destination={spotUrl} placement="cost-rental" className="rental-button">工期と納品先を伝えて費用を相談する ↗</SafetyGuideLink>
          </div>
        </section>

        <section className="rental-section" id="units">
          <h2>工事現場に何台必要？ 12人が働く改修現場の例</h2>
          <p>スポットクーラーは、人がいるところへ冷風を送る機械です。工事に入る12人のうち、2人が離れた作業台に常駐し、10人が各階を行き来する現場を考えてみましょう。昼は6人ずつ交代で休みます。</p>
          <div className="rental-scenes spot-scenes">
            <div><span>作業中　／　固定位置 2か所</span><h3>1階と2階の作業台</h3><p>梱包台と加工作業台に同時に人が立ちます。各階に1台ずつ、計2台を見積もりの候補にします。排熱先と使える回路は各階で調べます。</p></div>
            <div><span>移動中　／　10人</span><h3>各階を行き来する班</h3><p>人が通り過ぎるだけの廊下に置いても、冷風に当たれるのは一瞬です。立ち止まって休める場所と、身に着けられる冷却用品を検討します。</p></div>
            <div><span>昼休み　／　同時に6人</span><h3>仮設休憩室の6席</h3><p>全員に涼しい席を用意したいなら、部屋の寸法、窓の向き、既設エアコンの有無を伝え、室内全体を冷やせる空調も比較します。</p></div>
          </div>
          <h3>見積もりは「作業台2か所」と「休憩室1室」に分ける</h3>
          <p>まずは作業台向けの2台で見積もりを取ります。休憩室は「6席とも冷やしたい」と目的を伝え、別の項目で提案を依頼します。これなら、休憩室に既設の空調が使えると分かったときも、作業場だけの費用がすぐに分かります。</p>
          <p>同じ階でも、隣り合う作業台と機械を挟んだ作業台では風の届き方が変わります。<strong>人が立つ位置、間の障害物、熱を出す機械</strong>を配置図に書き込み、吹出口の数や向きも含めて貸出元に相談してください。</p>
        </section>

        <section className="rental-section" id="check">
          <h2>仮設100Vで使える？ 電源・排熱・排水の確認方法</h2>
          <p>100Vのコンセントを見つけたら、そこから設置予定位置までの経路を測ります。直線なら近くても、機械や通路を避けると付属の電源コードが届かないことがあります。</p>
          <div className="spot-model" data-heat-links="">
            <SafetyGuideLink article={guide.slug} destination={spotUrl + "#shelter"} placement="check-spc-25acnt" className="spot-model-photo">
              <Image src={guide.thumbnail} alt="SPC-25ACNTの冷風口と上部の排熱ダクト" width={480} height={480} sizes="(max-width: 740px) 170px, 230px" />
              冷房機器の掲載欄へ ↗
            </SafetyGuideLink>
            <div>
              <h3>屋内用の例　SPC-25ACNT</h3>
              <dl>
                <div><dt>電源・コード</dt><dd>単相100V・2m</dd></div>
                <div><dt>冷房能力</dt><dd>50Hzで2.2kW、60Hzで2.5kW</dd></div>
                <div><dt>本体寸法</dt><dd>幅401 × 奥行430 × 高さ803mm</dd></div>
                <div><dt>重量・タンク</dt><dd>37.4kg・4L</dd></div>
              </dl>
              <p>グリーンクロスが購入用に掲載している機種です。貸出可能な機種は地域や期間で変わるため、借りる機種の仕様書を取り寄せてください。</p>
            </div>
          </div>
          <h3>① 電源は同時に使う工具まで確認する</h3>
          <p>上の例の「2.5kW」は冷房能力です。この数値から必要な電流は求められません。貸出機の消費電力、運転電流、コンプレッサーが動き始めるときの始動電流を確認し、電動工具と同じ回路になっていないか、接地や回路容量に問題がないかを設備担当者に見てもらいます。</p>
          <p>SPC-25ACNTは単独のコンセントに直接接続する指定です。コードが届かない場合は設置位置や電源の取り方を相談しましょう。200Vの設備がある場合も、単相か三相か、プラグが合うかを確認します。</p>
          <h3>② 排熱はどこに出るか、隣の作業位置からも見る</h3>
          <p>吹出口の前は涼しくても、排熱が室内にこもると部屋が暑くなることがあります。窓や開口部までの距離を測り、ダクトを通せるか、熱い風が本体の吸込口や隣の人に戻らないかを確認します。延長できる長さや曲げ方は機種ごとに貸出元へ確認してください。</p>
          <h3>③ ドレン水は誰が、どこへ捨てるか決める</h3>
          <p>タンク式は、満水になる前に引き出して水を捨てられるスペースが必要です。連続排水に対応する機種なら、許可された排水先までホースが届くか、通路を横切らずに済むかを確認します。排水先のない上階と、排水口のある1階では、同じ機械でも管理の手間が変わります。</p>
          <aside className="spot-download" data-heat-links="">
            <div><h3>現場を一周するときに使える下見シート</h3>
              <p>設置場所ごとに1枚。電源、排熱先、排水先、搬入口を記入し、余白に人と機械の位置を描けます。印刷しても相談先を開けるQRコード付きです。</p>
            </div>
            <a className="rental-button rental-button-dark" href={sheet} download>下見シートを保存（PDF・A4）↓</a>
          </aside>
        </section>

        <section className="rental-section" id="quote" data-heat-links="">
          <h2>スポットクーラーを設置場所から選ぶ</h2>
          <p>休憩所なら同時に休む人数と排熱を逃がす方向、作業場なら冷やす位置とダクトの距離が選ぶ手掛かりです。ドレン水を捨てに行けない場所では、排水方法も機種ごとに比べましょう。</p>
          <SafetyGuideLink article={guide.slug} destination={spotUrl} placement="equipment-detail" className="rental-button">スポットクーラーの貸出機種を見る ↗</SafetyGuideLink>
        </section>

        <section className="rental-section" id="lineup">
          <h2>スポットクーラーと一緒に手配したい現場の暑さ対策用品</h2>
          <p>グリーンクロスでは全国の営業拠点と物流網を通じて、冷房機器の手配から工事看板・コーンなどの安全保安用品までまとめて相談できます。現場に置く機器、班ごとに配る用品、補充する消耗品を分けて伝えると、どれを借りてどれを買うか比較しやすくなります。</p>
          <h3>作業台、休憩所、屋外の待機場所に合わせて選ぶ</h3>
          <p>写真やボタンからグリーンクロスの該当コーナーを開けます。購入品も含む掲載例です。希望する地域・期間での貸出可否、納品や回収の条件は品目ごとに確認してください。</p>
          <ProductGrid items={equipment} />
          <h3>作業中と休憩中で、必要な備品を分ける</h3>
          <p>休憩室の温度だけを見ていると、直射日光の当たる作業場所の暑さを見落とします。作業位置で暑さ指数を確認し、休憩の取り方や作業時間を調整します。冷却用品を使う班には、交換する保冷剤や電池の保管場所も知らせます。</p>
          <ProductGrid items={supplies} />
          <aside className="rental-note-box">
            <h3>冷房の手配と一緒に、朝礼で伝えること</h3>
            <p>どこで涼めるか、体調に異変を感じたときに誰に連絡するかを、協力会社にも共有します。熱中症のおそれがある対象作業では、報告体制の整備、対応手順の作成と関係者への周知が必要です。<Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書と記入例</Link>で、現場の連絡先や搬送先を整理できます。</p>
          </aside>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>工事現場のスポットクーラーレンタルでよくある質問</h2>
          {faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <aside className="rental-cta" data-heat-links="">
          <div>
            <p className="rental-eyebrow">グリーンクロス　／　全国の現場に対応</p>
            <h2>「この現場で借りられる機種は？」から相談できます</h2>
            <p>市区町村、使いたい期間、作業場所の様子をお知らせください。スポットクーラーと日よけ、暑さ指数計、安全用品の納品やレンタル品の回収まで、一つの窓口で相談できます。</p>
          </div>
          <SafetyGuideLink article={guide.slug} destination={spotUrl} placement="end-rental" className="rental-button">貸出機・納期を相談する ↗</SafetyGuideLink>
        </aside>
        <nav className="rental-related" aria-label="工事現場の暑さ対策の関連記事">
          <h2>現場の準備を進めるときに</h2>
          <Link href="/articles/industrial-fan-rental">工場扇をレンタルする場合の料金と100V電源の確認方法 →</Link>
          <Link href="/articles/mist-fan-rental">屋外でミストファンを借りるときの台数と給水量の計算 →</Link>
          <Link href="/articles/spot-cooler-rest-area">スポットクーラーや工場扇で休憩所を涼しくする方法 →</Link>
          <Link href="/articles/worksite-rest-area-heat">屋外の休憩場所に必要な暑さ対策と備品 →</Link>
          <Link href="/articles/worksite-shade-tent-rental">屋外の休憩所に日よけテントを借りるときの配置と張数 →</Link>
          <Link href="/articles/wbgt-meter-rental">作業場所の暑さ指数を測る機器のレンタルと記録表 →</Link>
          <Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書の作り方 →</Link>
          <Link href="/articles/safety-supplies-rental-guide">現場の安全用品をレンタルするか購入するかの判断基準 →</Link>
        </nav>
        <section className="rental-sources" id="sources">
          <h2>出典・仕様の確認先</h2>
          <p>2026年12月20日確認。商品画像はグリーンクロスの掲載画像を使用。実際の設置と運転では、借りる機種の取扱説明書と貸出元の指示を確認してください。</p>
          <ul>
            <li><SafetyGuideLink article={guide.slug} destination={spotUrl} placement="source-lineup">グリーンクロス｜熱中症対策用品の機種・用途と手配の相談</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} destination={spotUrl + "/spc-25acnt"} placement="source-spc-25acnt">グリーンクロス｜SPC-25ACNTの仕様と貸出機の相談条件</SafetyGuideLink></li>
            <li><a href="https://www.orange-book.com/ja/c/products/index.html?itemCd=SPC25ACNT+++++++++++++++++++++5026">トラスコ中山 オレンジブック｜日動工業 SPC-25ACNTの電源に関する注意</a></li>
            <li><a href="https://www.niyaku.co.jp/spotcooler_spotheater/">荷役機材興業｜スポットクーラー料金案内（他社の1か月契約の計算例）</a></li>
            <li><a href="https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_070/">消費者庁｜携帯発電機の排ガスによる一酸化炭素中毒への注意</a></li>
            <li><a href="https://www.mhlw.go.jp/web/t_doc?dataId=00tc9896&dataType=1&pageNo=1">厚生労働省｜職場における熱中症防止対策のためのガイドライン</a></li>
            <li><a href="https://www.mhlw.go.jp/web/t_doc?dataId=00tc9174&dataType=1">厚生労働省｜熱中症に関する労働安全衛生規則の改正と対象作業</a></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
