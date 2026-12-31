import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { PitaringLinks } from "@/components/article/pitaring-links";
import { pitaringGuide as guide, pitaringStores } from "@/lib/pitaring";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T17:00:00+09:00";
const developer = "https://www.saquence.com/%E3%83%9B%E3%83%BC%E3%83%A0-%E5%95%86%E5%93%81%E7%B4%B9%E4%BB%8B/%E3%83%94%E3%82%BF%E3%83%AA%E3%83%B3%E3%82%B0/";
const roadOffice = "https://www.thr.mlit.go.jp/Bumon/J77501/homepage/officeinfo/hoanshisetsu/download/Koriyama_hoanshisetsu_settiyouryou.pdf#page=10";
const [product, list, road] = pitaringStores;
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

const sections = [
  ["size", "φ600×9輪の寸法と注文単位"],
  ["purpose", "音と振動で注意を促す仕組み"],
  ["compare", "ピタリングライン・エイトとの違い"],
  ["rental", "購入とレンタルの比較"],
  ["materials", "一緒に手配できる路面資材・反射材"],
  ["faq", "濡れた路面やNETISについての質問"],
];

const materials = [
  ["1118-0201-01", "仮設停止ラインシングル", "停止位置の表示", "長さ2,300 mm、幅190 mm。規制図で停止位置を示す資材の指定があるときに。"],
  ["1151-2303-37", "コンクリート用反射シート B45C", "黄黒の反射表示", "幅45 mm、長さ10 m。貼り付け先の材質と必要な幅を確認して選びます。"],
  ["1115-1100-02", "ホタル鋲 W/O", "蓄光式の目印", "白と橙の両面タイプ。100 mm角、高さ20 mm。設置面と表示の向きを確認します。"],
  ["1118-0101-07", "セーフティ歩行者マット", "歩行者の通路", "幅900 mm、長さ10 mの水切り構造。歩行帯の誘導用で、車両用の体感マットとは用途が異なります。"],
];

function MaterialCards() {
  return <ul className="ring-cards" data-pitaring-links="">
    {materials.map(([code, name, purpose, notes]) => <li key={code}>
      <SafetyGuideLink article={guide.slug} destination={road.url + "#code-" + code} placement={"material-" + code}>
        <Image src={"/images/articles/" + guide.slug + "/" + code + ".jpg"} alt={name} width={500} height={500}
          sizes="(max-width: 859px) 42vw, 250px" />
        <small>{purpose}</small>
        <strong>{name}</strong>
        <span>{code}</span>
        <p>{notes}</p>
        <b>仕様と見積もり ↗</b>
      </SafetyGuideLink>
    </li>)}
  </ul>;
}

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide ring-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="ring-hero" data-pitaring-links="">
          <div>
            <p className="rental-eyebrow">道路工事の安全用品　／　体感マット</p>
            <h1>ピタリングとは？<span>道路用減速喚起リング <b>φ600×9輪</b></span></h1>
            <p>道路工事の手前で、オレンジ色の輪っかが路面に並んでいるのを見たことはありませんか。写真の製品が<strong>ピタリング</strong>です。タイヤが通ると音と振動が伝わり、ドライバーに注意を促します。</p>
          </div>
          <SafetyGuideLink article={guide.slug} destination={product.url} placement="hero-1118030301" className="ring-photo">
            <Image src={guide.thumbnail} alt="道路にオレンジ色のピタリング9輪を互い違いに連結した様子" width={500} height={308} preload />
            <span>写真のピタリングを購入する ↗</span>
          </SafetyGuideLink>
        </header>
        <PitaringLinks placement="intro" />
        <p className="rental-disclosure">2026年12月18日公開　作業用品ナビ編集部　｜　この記事ではグリーンクロスの通販・見積もり窓口をご案内しています。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>この記事でわかること</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i+1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="size">
          <h2>ピタリングの「φ600×9輪」は何メートル分？</h2>
          <p><strong>標準の形に連結したときの幅は3 mです。</strong>「φ600」は輪を一つだけ測ったときの外径600 mmを表します。写真をよく見ると、手前と奥で輪の中心がずれています。このように互い違いに組むので、直径を9倍した5.4 mにはなりません。</p>
          <div className="ring-spec" data-pitaring-links="">
            <div>
              <p className="rental-eyebrow">GREEN CROSS-select 掲載商品</p>
              <h3>ピタリング（道路用減速喚起リング）<b>φ６００×９輪</b></h3>
              <dl>
                <dt>商品コード</dt><dd>1118030301</dd>
                <dt>寸法</dt><dd>外径600 mm、厚さ10 mm</dd>
                <dt>材質・色</dt><dd>合成ゴム・橙色</dd>
                <dt>販売単位</dt><dd>1組に9輪入り</dd>
              </dl>
              <SafetyGuideLink article={guide.slug} destination={product.url} placement="spec-1118030301" className="rental-button">1組の価格と在庫を確認する ↗</SafetyGuideLink>
            </div>
            <figure>
              <figcaption>9輪を連結したときの幅</figcaption>
              <svg viewBox="0 0 340 182" role="img" aria-label="5輪と4輪を互い違いに並べた標準形状の模式図。全幅3メートル">
                <path d="M20 47V24H320V47M20 24l8 4m-8-4 8-4m292 4-8 4m8-4-8-4" stroke="#194737" fill="none" strokeWidth="2" />
                <text x="170" y="17" textAnchor="middle" fontSize="15" fontWeight="700">3 m</text>
                {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={50+i*30} cy={i%2 ? 128 : 76} r="28" fill="none" stroke="#e86713" strokeWidth="4" />)}
              </svg>
              <p>標準形状のイメージです。ジョイントは省略しています。</p>
            </figure>
          </div>
          <h3>発注書には「9輪入り」と「必要な組数」を分けて記入</h3>
          <p>通販で数量「1」を選ぶと、届くのは9輪入りの1組です。例えば、現場で承認された資材表に「ピタリング 2組」とあれば、注文数量は「2」で、リングは合計18輪です。数量欄に「18」と入れると18組になってしまいます。</p>
          <p>一方、規制図に「体感マット 2か所」とだけ書かれている場合は、まだ2組とは限りません。各箇所の指定製品と使用組数を確認し、同時に使う分を合計します。標準幅の3 mは製品の寸法で、対応できる車線幅や設置間隔を示す数値ではありません。</p>
        </section>

        <section className="rental-section" id="purpose">
          <h2>道路工事で体感マットを使うのはなぜ？</h2>
          <p>「この先工事中」の看板は、運転者に前方の状況を文字や図で知らせます。ピタリングのような体感マットは、タイヤがゴムの輪を踏んだときの振動と音で、前方に注意を向けるきっかけをつくります。工事の予告表示に、目で見る以外の合図を加える役割です。</p>
          <p>国土交通省の<a href={roadOffice}>郡山国道事務所の資料</a>では、工事箇所を認識してもらうための追加対策として、予告標示板と体感マットを併用する例が示されています。この資料でも、交通量や規制で生じる車列の長さを考慮しています。設置位置は現場ごとに確認が必要です。</p>
          <div className="rental-note-box ring-warning">
            <h3>急ブレーキが起こりやすい場所での使用は避けてください</h3>
            <p>販売元が明記している注意点です。渋滞の末尾が時間帯で動く現場では、規制図上の位置だけで判断せず、車がどこで減速・停止するかを現場責任者と確認してください。</p>
            <p>ピタリングには車両を止める機能はなく、通過速度を一定に抑える保証もありません。公道では発注者・道路管理者の基準、所轄警察との必要な協議、承認された規制計画、製品の取扱説明書に従ってください。</p>
          </div>
          <p>規制図に車両用の仮設防護柵が指定されている場合は、体感マットと別に手配します。歩道の切り替え区間など、出入口を除いた長さが分かれば、<SafetyGuideLink article={guide.slug} placement="field-rail" destination="https://gc-anzen.com/products/temporary-guardrail#planner">グリーンクロスで仮設ガードレールの本数と重量を試算してレンタルを相談</SafetyGuideLink>できます。</p>
        </section>

        <section className="rental-section" id="compare">
          <h2>ピタリングとライン・エイト・ジョイントの違い</h2>
          <p>発注時に見落としやすいのが「3 m」の意味です。オレンジのピタリングは9輪を組んだときの幅、反射する白い帯が付いたピタリングラインは5個で示せる線の長さです。資材表に「3 m」とあっても、同じ商品としては扱えません。</p>
          <div className="ring-cards ring-pair" data-pitaring-links="">
            <SafetyGuideLink article={guide.slug} destination={product.url} placement="compare-1118030301">
              <Image src={guide.thumbnail} alt="橙色のリングが千鳥状に並ぶピタリング" width={500} height={308} />
              <strong>ピタリング</strong>
              <small>1118-0303-01</small>
              <p>9輪で幅3 m。音と振動による注意喚起が目的です。</p>
              <b>9輪入りの価格を見る ↗</b>
            </SafetyGuideLink>
            <SafetyGuideLink article={guide.slug} destination="https://www.gc-select.com/products/1118030304" placement="compare-1118030304">
              <Image src={"/images/articles/" + guide.slug + "/1118-0303-04.jpg"} alt="ピタリングラインの1個分。黒い輪の中央に白い反射帯がある" width={500} height={500} />
              <strong>ピタリングライン</strong>
              <small>1118-0303-04</small>
              <p>写真は1個分。5個で幅150 mmの線を約3 m表示できます。</p>
              <b>ラインの価格を見る ↗</b>
            </SafetyGuideLink>
            <SafetyGuideLink article={guide.slug} destination="https://www.gc-select.com/products/1118030303" placement="compare-1118030303">
              <Image src={"/images/articles/" + guide.slug + "/1118-0303-03.jpg"} alt="ピタリング8の橙色の輪と青いジョイント" width={480} height={480} />
              <strong>ピタリング8</strong>
              <small>1118-0303-03</small>
              <p>商品名は「8」ですが、通販の掲載品は10個連結。折り畳んで運べます。</p>
              <b>10個連結の価格を見る ↗</b>
            </SafetyGuideLink>
            <SafetyGuideLink article={guide.slug} destination="https://www.gc-select.com/products/1118030302" placement="compare-1118030302">
              <Image src={"/images/articles/" + guide.slug + "/1118-0303-02.jpg"} alt="ピタリングの輪をつなぐ黒いジョイント部品" width={480} height={480} />
              <strong>ピタリングジョイント</strong>
              <small>1118-0303-02</small>
              <p>9輪タイプ用の連結部品が15個入っています。リング本体は別売りです。</p>
              <b>部品の価格を見る ↗</b>
            </SafetyGuideLink>
          </div>
          <p>上の写真から各商品の通販ページを開けます。<SafetyGuideLink article={guide.slug} destination={road.url + "#code-1118-0303-04"} placement="quote-1118030304">ピタリングラインの見積もり</SafetyGuideLink>は、グリーンクロスの路面資材一覧から依頼できます。</p>
          <p>ピタリングラインの商品説明では、5個から連結数を増減したり、2列につないだりする使い方を禁止しています。長さを調整したい場合は、必要な表示の範囲を伝えて相談してください。</p>
          <h3>毎日撤去して車に積むなら、収納方法も確認</h3>
          <p><SafetyGuideLink article={guide.slug} destination={road.url + "#code-pitaring-eight"} placement="compare-eight">ピタリング・エイト</SafetyGuideLink>は、ジョイントを外さずに8の字に折り畳めるタイプです。夜間だけ規制し、朝には撤去と積み込みを繰り返す現場なら、積載スペースに収まるか、収納したときの寸法も確認しておくと安心です。</p>
          <SafetyGuideLink article={guide.slug} destination={list.url} placement="compare-list" className="rental-button rental-button-dark">通販でピタリングの一覧を見る ↗</SafetyGuideLink>
        </section>

        <section className="rental-section" id="rental">
          <h2>ピタリングはレンタルできる？購入と費用を比べるには</h2>
          <p><strong>グリーンクロスの路面資材一覧では、ピタリング（1118-0303-01）はレンタル可能です。</strong>通販の商品コード「1118030301」と同じ番号です。ほかのタイプの貸し出しや、希望日に借りられる組数は個別に確認してください。</p>
          <div className="rental-compare">
            <div><h3>数日間の規制で使う場合</h3><p>まずレンタルで、使用料と配送・回収費を合わせて見積もります。夜間工事が雨で順延したときの延長料、返却の締め時刻、最低貸出期間も確認しましょう。</p></div>
            <div><h3>複数の工事で繰り返し使う場合</h3><p>購入価格に送料、現場間の運搬、保管や点検にかかる費用を足します。レンタルで同じ期間・組数を手配する場合の総額と比べると判断しやすくなります。</p></div>
          </div>
          <h3>見積もり例｜月曜と金曜の夜だけ使う場合</h3>
          <p>同じ場所で2夜、各2組を使うとします。月曜に借りて金曜の作業後にまとめて返すと、手元に置くのは2組で済みますが、使わない日も料金がかかるかもしれません。毎回返すと、今度は納品と回収がそれぞれ2回になります。</p>
          <p>この場合は「2夜分」だけで依頼せず、<strong>最初の納品から最終返却まで借りる場合と、1夜ずつ借りる場合</strong>の両方を見積もってもらいましょう。現場で保管できるか、最終日の翌朝に引き渡せるかも判断材料です。</p>
          <SafetyGuideLink article={guide.slug} destination={pitaringStores[2].url + "#code-1118-0303-01"} placement="equipment-detail" className="rental-button">ピタリングの規格と貸出条件を見る ↗</SafetyGuideLink>
        </section>

        <section className="rental-section" id="materials">
          <h2>交通規制で一緒に手配する路面資材・反射材</h2>
          <p>ピタリングのほかに何が必要かは、規制図を見ながら「車の停止位置」「夜間に見せたい箇所」「歩行者の通路」に分けて拾い出すと整理できます。写真を選ぶと、グリーンクロスの一覧で該当する商品の仕様を確認できます。</p>
          <MaterialCards />
          <aside className="rental-cta" data-pitaring-links="">
            <div>
              <p className="rental-eyebrow">グリーンクロスの販売・レンタル</p>
              <h2>ピタリングも反射材も、現場ごとにまとめてご相談ください</h2>
              <p>全国に営業拠点と物流網を持つグリーンクロスに、資材の選定から納品、レンタル品の回収まで相談できます。一覧で必要な資材の「この商品を見積りに追加」を選び、希望の納品先と日程をお知らせください。</p>
            </div>
            <SafetyGuideLink article={guide.slug} destination={road.url} placement="materials-quote" className="rental-button">路面資材・反射材を相談する ↗</SafetyGuideLink>
          </aside>
          <p className="rental-note">貸し出しの可否は品目ごとに異なります。配送・回収の条件や費用は、地域や日程、荷受け方法に応じてご確認ください。</p>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>ピタリングの使用条件と発注に関するよくある質問</h2>
          <details><summary>濡れた路面でも使えますか？<span aria-hidden="true">＋</span></summary>
            <p>開発元は、濡れた路面でも使用できると案内しています。冠水や積雪、凍結した路面でも同じ性能が得られるという意味ではありません。予定している路面状態で使えるか、取扱説明書と現場の規制条件を確認してください。</p></details>
          <details><summary>路面に接着剤で固定する必要はありますか？<span aria-hidden="true">＋</span></summary>
            <p>標準のピタリングは、プライマーなどで路面に貼り付けずに使える製品です。輪同士をつなぐジョイントは別の役割を持ちます。手配時に連結部材の有無と状態も確認してください。</p></details>
          <details><summary>ピタリングは現在もNETISに掲載されていますか？<span aria-hidden="true">＋</span></summary>
            <p>開発元の<a className="underline" href={developer}>サクエンスの案内</a>によると、ピタリングのNETIS掲載期間は2017年（平成29年）3月末で終了しています。販売資料に登録時の記載が残っていても、工事の提出書類に現在掲載中とは記載せず、発注者の評価条件と最新の掲載状況を確認してください。</p></details>
          <details><summary>「体感マット」と指定されていればピタリングでよいですか？<span aria-hidden="true">＋</span></summary>
            <p>体感マットは資材の種類を示す呼び方です。指定の形状や幅、反射表示の有無、同等品を使う場合の承認条件を仕様書で照合してください。名称しかわからないときは、該当する図面と仕様書の記載を発注者に示して確認しましょう。</p></details>
        </section>
        <PitaringLinks placement="end" />
        <nav className="rental-related" aria-label="道路工事の関連記事">
          <h2>道路工事の資材を手配する前に</h2>
          <Link href="/articles/roadwork-traffic-control-equipment">交通規制に使う保安用品の一覧とレンタル明細例 →</Link>
          <Link href="/articles/safety-supplies-rental-guide">安全用品のレンタルと購入を比較する →</Link>
          <Link href="/articles/construction-safety-supplies-order-checklist">工事現場の安全用品を一括で手配するチェックリスト →</Link>
          <Link href="/articles/custom-construction-sign-order-guide">工事看板を注文するときの確認事項 →</Link>
        </nav>
        <section className="rental-sources">
          <h2>仕様・使用条件の確認先</h2>
          <p>2026年12月18日確認。写真はグリーンクロスの商品掲載画像です。連結図は開発元の標準形状に基づく説明図で、現場の規制図ではありません。</p>
          <ul>
            <li><a href={developer}>サクエンス｜ピタリングの標準幅・特徴・NETIS掲載期間</a></li>
            <li><a href={roadOffice}>国土交通省 東北地方整備局 郡山国道事務所｜工事箇所の存在を認識させる追加対策（PDF、3-3）</a></li>
            <li><SafetyGuideLink article={guide.slug} destination={product.url} placement="source-1118030301">GREEN CROSS-select｜ピタリングの規格・販売単位・注意事項</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} destination={road.url} placement="source-road">グリーンクロス｜路面資材・反射材の仕様とレンタル対応</SafetyGuideLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
