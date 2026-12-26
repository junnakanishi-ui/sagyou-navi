import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { SpatterShops } from "@/components/article/spatter-shops";
import { spatterGuide as guide } from "@/lib/spatter-guide";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import { ProductShelf, productCount } from "./product-shelf";
import "./comparison.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T13:30:00+09:00";
const images = "/images/articles/welding-spark-protection-sheet-selection/";
const sources = {
  purpose: "https://www.asahisangyou.com/qa/",
  flame: "https://www.jfra.or.jp/member/b04_01.html",
  test: "https://www.asahisangyou.com/industrial-standards/",
  platinum: "https://www.orange-book.com/ja/c/products/index.html?itemCd=TSP4PD++++++++++++++++++++++++3100",
  roll: "https://www.orange-book.com/ja/c/products/index.html?itemCd=SPSRCUTW++++++++++++++++++++++3100",
  fire: "https://www.tfd.metro.tokyo.lg.jp/content/000094876.pdf#page=111",
};

const questions = [
  ["防炎シートを2枚重ねれば、溶接の火花受けに使えますか？", "一般の防炎シートを重ねても、溶接・溶断火花を受ける性能は確認できません。火花受けの用途が明記され、作業条件に適合する製品を選んでください。"],
  ["スパッタシートを足場の外周に掛ける防炎シートとして使えますか？", "火花試験の合格だけでは、工事用シートに求められる防炎表示や取り付け条件を判断できません。採用する品番について、工事用シートとしての用途、必要な表示、施工条件を元請とメーカーに確認します。"],
  ["グラインダーの火花や、溶けた金属の塊にも使えますか？", "研削火花を横から受ける場合と、高温の溶融物が一か所にたまる場合では、シートにかかる熱が違います。メーカーの適用作業、使用方向、溶融物に関する制限を調べます。適合が分からない場合は作業を始めず、作業条件を伝えて確認してください。"],
  ["一度使ったスパッタシートは再使用できますか？", "火花の量や集中の仕方によっては、1回の使用でも傷みます。広げて両面と縁を見て、穴、焦げによる脆化、裂け、固定部の損傷を確認します。異常があるものは使用を中止し、メーカーの交換基準に従ってください。"],
];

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

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide spatter-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="rental-hero">
          <div className="rental-hero-copy">
            <p className="rental-eyebrow">溶接・溶断作業の資材選び</p>
            <h1>スパッタシートと防炎シートの違い<span><b>溶接の火花受けに</b><b>代用できる？</b></span></h1>
            <p className="rental-hero-lead"><strong>一般の防炎シートを、溶接の火花受けに代用しないでください。</strong> 防炎シートは炎の燃え広がりを抑えるものです。溶接・溶断の火花を受ける場所には、用途と作業条件に合うスパッタシートを選びます。</p>
            <a className="rental-button rental-button-dark" href="#products">写真で{productCount}商品を比較する ↓</a>
            <SpatterShops placement="hero" />
            <p className="rental-meta"><time dateTime={guide.date}>2026年12月17日</time> 公開・情報確認　／　<Link href="/about">作業用品ナビ編集部</Link></p>
          </div>
          <figure className="rental-hero-photo">
            <Image src={guide.thumbnail} alt="工場で定尺シートやロール、衝立を見比べる作業担当者のイメージ" fill preload sizes="(max-width: 767px) 100vw, 550px" />
            <figcaption>火花養生用品の比較イメージ。見た目が似ている場合は品番から仕様を調べます。</figcaption>
          </figure>
        </header>
        <p className="rental-disclosure">運営は株式会社トレード（グリーンクロスグループ）です。記事内でグループの販売店と安全用品の相談窓口を紹介しています。</p>
        <nav aria-label="この記事の目次" className="spatter-index">
          <a href="#difference">用途の違い</a><a href="#products">サイズ別の商品</a><a href="#jis">JISと防炎表示</a>
          <a href="#work">現場の確認事項</a><a href="#faq">代用・再使用の疑問</a>
        </nav>

        <section id="difference" className="rental-section">
          <h2>防炎シートとスパッタシートは、何を防ぐのかが違う</h2>
          <p>足場の外周に掛けたシートの近くで、手すりを溶接することになったとします。外周のシートに防炎ラベルが付いていても、溶接箇所から飛ぶ高温の金属粒を受け止められるかは、その表示だけでは分かりません。</p>
          <div className="rental-compare">
            <div><span>溶接・溶断の火花を受ける</span><h3>スパッタシート</h3>
              <ul><li>溶接中に飛び散る高温の金属粒（スパッタ）などから周囲を養生します。</li>
                <li>仕様書で「溶接火花受け」などの用途と、JIS A 1323の区分を確認します。</li>
                <li>床に敷く、横から遮るなど、使いたい向きに適合する製品を選びます。</li></ul>
            </div>
            <div><span>炎が燃え広がるのを抑える</span><h3>工事用の防炎シート</h3>
              <ul><li>建物の工事で足場の外周などを覆うときに使われます。</li>
                <li>工事で求められる防炎表示や製品の用途、取り付け条件を確認します。</li>
                <li>溶接や溶断の火花を直接受ける用途には、一般の防炎シートを使えません。</li></ul>
            </div>
          </div>
          <p>倉庫にあるシートを使うときは、まず本体のタグや購入履歴で品番を特定します。「防炎」「耐熱」とだけ書かれていて火花受け用途を確認できない場合は、メーカーに問い合わせてから選定してください。 <a href={sources.purpose}>旭産業の用途・代用に関する回答</a></p>
        </section>

        <section id="products" className="rental-section">
          <h2>スパッタシートと火花用衝立を写真で比較｜全{productCount}商品</h2>
          <nav className="spark-picker" aria-label="商品をタイプ別に探す">
            <a href="#large">4号・6号 ↓</a>
            <a href="#small">ミニ〜2号 ↓</a>
            <a href="#rolls">切り売り・巻物 ↓</a>
            <a href="#screens">火花用衝立 ↓</a>
          </nav>
          <p>買い替えなら、手元のシートの縦と横、ハトメ（固定用の穴）の間隔を測っておきましょう。各商品のボタンから販売店ごとの価格や納期を確認できます。</p>
          <p className="rental-note">A種・B種・C種は<a href="#jis">JIS A 1323の試験区分</a>です。区分の記載がない商品は、発注前に品番を伝えて適合資料を確認してください。GCセレクトの写真は各サイズ共通の使用イメージです。</p>
          <h3 id="large">4号・6号の大判シートは、同じ号数でも幅に注意</h3>
          <p>ここで紹介する4号は、幅が1,920 mmと1,900 mmで20 mmの差があります。ハトメの間隔も470 mmと500 mmで異なるため、既存の枠に固定する場合は穴の位置まで照合してください。</p>
          <ProductShelf group="large" />
          <SpatterShops placement="comparison" />
        </section>

        <section id="jis" className="rental-section">
          <h2>JIS A 1323のA種・B種・C種と防炎表示の読み方</h2>
          <p>防炎性能の試験では、試験用の炎を当てた後にどれだけ炎や赤熱が残るかなどを調べます。一方、JIS A 1323は工事用シートに溶接・溶断の火花が当たる状況を想定し、発炎や防火上問題になる穴の有無を評価する試験です。</p>
          <figure className="spark-grades">
            <figcaption>試験で火花を発生させる鋼板の厚さ</figcaption>
            <dl>{[["A種", "9 mm"], ["B種", "4.5 mm"], ["C種", "3.2 mm"]].map(([grade, size]) =>
              <div key={grade}><dt>{grade}</dt><dd>{size}</dd></div>
            )}</dl>
          </figure>
          <p><strong>この厚さは試験用の鋼板の値です。</strong>「A種なら現場の9 mm鋼板を切断できる」「C種なら3.2 mmまで安全」といった使い方はできません。実作業では火花が当たる角度や距離、同じ場所に集中する時間、溶けた金属やノロがたまるかどうかも影響します。</p>
          <div className="rental-note-box">
            <h3>商品に「A種」と「防炎性能試験適合」が両方載っていたら？</h3>
            <p>例として、トラスコ中山の「TSP-4PD」には、JIS A 1323 A種の合格番号と日本防炎協会の防炎性能試験番号がそれぞれ記載されています。一つの製品が両方の試験を受けている例です。</p>
            <p>溶接の火花受けを発注する場合は、用途欄の「溶接火花受けシート」と仕様欄のJIS区分を照合します。足場の外周用に防炎物品の指定がある場合は、工事用シートとして必要な表示や書類も別途確かめてください。</p>
          </div>
          <p className="rental-note">試験条件の確認先　<a href={sources.test}>旭産業のJIS区分表</a> ／ <a href={sources.flame}>日本防炎協会の防炎性能試験基準</a> ／ <a href={sources.platinum}>トラスコ中山のTSP-4PD仕様表</a></p>
        </section>

        <section id="small" className="rental-section">
          <h2>ミニ・1号・2号のスパッタシートとフェルト</h2>
          <p>幅920 mmの1号と2号は、長さが1 m違います。2号同士でも、厚さやハトメの位置が変わります。作業台の寸法だけで選ばず、火花が飛ぶ範囲を覆えるか確認してください。</p>
          <p className="spark-caution"><strong>用途に注意</strong>　下のスパッタフェルトAD・EXの3品は、砥石切断機の火花飛散防止には使えません。</p>
          <ProductShelf group="small" />
        </section>

        <section id="rolls" className="rental-section">
          <h2>必要な長さで注文する切り売りと、30 m巻きのロール</h2>
          <p>例えば幅2 m、長さ3 mの生地を2枚分用意するなら、加工前の長さは合計6 mです。切り売りを注文する際は、6 mが1本で届くのか、3 mずつに切り分けてもらえるのか、縁やハトメの加工が可能かを確認しましょう。</p>
          <ProductShelf group="rolls" />
        </section>

        <section id="work" className="rental-section">
          <h2>発注前に現場で確かめること</h2>
          <div className="spark-scenes">
            <figure><Image src={images + "welding-spark-path-risk-inspection.webp"} width={960} height={600} sizes="(max-width: 700px) 96vw, 550px" alt="床の開口部とその周囲を確認する作業者のイメージ" /><figcaption><b>火花がどこまで届くか</b>　床の隙間や開口部を通って、下の階や壁の向こうの可燃物に届く経路を確認します。</figcaption></figure>
            <figure><Image src={images + "spatter-sheet-damage-inspection.webp"} width={960} height={600} sizes="(max-width: 700px) 96vw, 550px" alt="シートを広げて表面の傷みを点検する様子のイメージ" /><figcaption><b>手持ち品を使えるか</b>　シートを広げて傷みや穴を確認します。裏表の指定や固定部の状態も点検します。</figcaption></figure>
          </div>
          <p>例えば機械の横で溶接する場合、床に落ちる火花と、横へ飛んで機械の裏に入り込む火花では、養生する位置が変わります。作業責任者と一緒に可燃物の撤去、遮蔽する範囲、監視や消火の体制、作業後の火種の確認まで決めてください。</p>
          <p>アーク光による目の保護には、作業に合う遮光保護具や遮光幕も必要です。火花対策用のシートを選ぶ際に、周囲で作業する人の位置も確認しましょう。 <Link href="/articles/welding-spark-protection-sheet-selection">床・壁・開口部別の火花養生方法を見る</Link></p>
          <h3 id="screens">横に飛ぶ火花を遮るなら、設置場所に合う衝立を比較</h3>
          <p>折りたたみ式の寸法は1面あたり、固定式は枠の内側の寸法です。設置場所では脚の奥行きや通路の幅も測ってください。アーク光に対する遮光性能は別途確認が必要です。</p>
          <ProductShelf group="screens" />
          <aside className="rental-cta">
            <div><p className="rental-eyebrow">法人・工事現場向け　グリーンクロス</p>
              <h2>シート、衝立、保護具をまとめて相談したい方へ</h2>
              <p>全国の営業拠点と物流網を持つグリーンクロスに、作業内容、養生する範囲、指定規格、納品先と希望日をお伝えください。現場の図面や写真があれば、必要な安全用品の選定と手配をまとめて相談できます。</p>
            </div>
            <SafetyGuideLink article={guide.slug} placement="site-consultation" destination="https://gc-anzen.com/" className="rental-button">現場の安全用品を相談する ↗</SafetyGuideLink>
          </aside>
        </section>

        <section id="faq" className="rental-section rental-faq">
          <h2>代用や再使用でよくある質問</h2>
          {questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}
        </section>
        <nav className="rental-related" aria-label="溶接作業の関連記事">
          <h2>溶接前に確認しておきたいこと</h2>
          <Link href="/articles/welding-spark-protection-sheet-selection">溶接・グラインダーの火花養生と衝立の選び方 →</Link>
          <Link href="/articles/welding-shade-glass-number-selection">溶接作業の遮光度番号の選び方 →</Link>
        </nav>
        <section className="rental-sources">
          <h2>参照した資料・製品仕様</h2>
          <p>2026年12月17日確認。作業前には現場の火気使用手順、採用する品番の取扱説明書と使用条件を確認してください。</p>
          <ul>
            <li><a href={sources.purpose}>旭産業「よくあるご質問」防炎シートとの違いと使用上の注意</a></li>
            <li><a href={sources.test}>旭産業「工事用シートの溶接及び溶断火花に対する難燃性試験方法」</a></li>
            <li><a href={sources.flame}>日本防炎協会「防炎物品の防炎性能試験基準の要点」</a></li>
            <li><a href={sources.platinum}>トラスコ中山「TSP-4PD」</a> ／ <a href={sources.roll}>「SPS-R-CUT-W」</a></li>
            <li><a href={sources.fire}>東京消防庁「令和7年版 火災の実態」工場・作業場の火災事例（PDF）</a></li>
          </ul>
        </section>
      </article>
    </main>
    <SiteFooter />
  </>;
}
