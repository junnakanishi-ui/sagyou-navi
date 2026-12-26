import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { Shelf } from "@/components/article/winter/layout";
import { tools } from "@/components/article/winter/products";
import { deicerShop, winterBulk, winterShop } from "@/lib/field-guides";
import { ARTICLES } from "@/lib/articles";
import { OrderCalculator } from "./order-calculator";
import "./parking.css";

const guide = ARTICLES.find(a => a.slug === "deicer-parking-howto")!;
const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T09:00:00+09:00";
const modified = guide.updated + "T09:00:00+09:00";
export const metadata: Metadata = {
  title: guide.title, description: guide.description, alternates: { canonical: url },
  openGraph: { title: guide.title, description: guide.description, type: "article", url,
    publishedTime: published, modifiedTime: modified, images: [guide.thumbnail] },
  twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [guide.thumbnail] },
};

const schema = [
  { "@context": "https://schema.org", "@type": "Article", headline: guide.title, mainEntityOfPage: url,
    datePublished: published, dateModified: modified, description: guide.description, image: site + guide.thumbnail,
    author: { "@type": "Organization", name: "作業用品ナビ編集部", url: site + "/about" },
    publisher: { "@type": "Organization", name: "株式会社トレード", url: "https://trade-sign.jp/" } },
  { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["作業用品ナビ",site],["記事一覧",site + "/articles"],[guide.shortTitle,url]].map(([name,item], i) =>
      ({ "@type": "ListItem", position: i + 1, name, item })) },
];

const products = [
  { code: "1137100100", name: "粒状塩化カルシウム 25kg", note: "駐車場の凍結対策の候補。販売ページに送料見積もりの表示があります。届け先と袋数を用意しましょう。" },
  { code: "1137100101", name: "粒状塩化カルシウム 25kg袋", note: "塩化カルシウム二水和物。手持ちの袋の品番と照らし合わせて補充する場合に。" },
  { code: "1137100103", name: "塩化物系混合物 25kg袋", note: "粒状の塩化カルシウムと片状の塩化マグネシウムの混合品。施設側の成分指定を確認します。" },
  { code: "6300004455", name: "メルト・スノー T-102 10L", note: "非塩素系の液体。10L缶で扱いたい場合に。使用場所への適合と液量の指定を確認します。" },
  { code: "6300004456", name: "メルト・スノー T-103 20L", note: "同シリーズの20L缶。10L缶と比べ、運ぶ人や保管スペースも考えて選びます。" },
].map(p => ({ ...p, url: "https://www.gc-select.com/products/" + p.code }));

const workwear = [
  { code: "ta052028-22210l", name: "XEBEC 222 現場服 防寒ブルゾン L 紺", url: "https://item.rakuten.co.jp/crecote-shop/ta052028-22210l/" },
  { code: "ta052040-22290m", name: "XEBEC 222 現場服 防寒ブルゾン M 黒", url: "https://item.rakuten.co.jp/crecote-shop/ta052040-22290m/" },
  { code: "ta052455-az8476010ll", name: "アイトス 防風防寒ブルゾン TULTEX ブラック LL", url: "https://item.rakuten.co.jp/crecote-shop/ta052455-az8476010ll/" },
  { code: "ta052459-az8476108l", name: "アイトス 防風防寒ブルゾン TULTEX ネイビー L", url: "https://item.rakuten.co.jp/crecote-shop/ta052459-az8476108l/" },
  { code: "ta053517-ve2007sitas", name: "ミドリ安全 VERDEXCEL ストレッチ防寒スラックス VE2007 下 ネイビー S", url: "https://item.rakuten.co.jp/crecote-shop/ta053517-ve2007sitas/" },
  { code: "ta053518-ve2007ue3l", name: "ミドリ安全 VERDEXCEL ストレッチ防寒ジャンパー VE2007 上 ネイビー 3L", url: "https://item.rakuten.co.jp/crecote-shop/ta053518-ve2007ue3l/" },
  { code: "ta052316-742014ll", name: "BURTLE 軽防寒ジャケット 7420−14−LL ミルスグリーン", url: "https://item.rakuten.co.jp/crecote-shop/ta052316-742014ll/" },
  { code: "ta052317-742014m", name: "BURTLE 軽防寒ジャケット(ユニセックス) 7420−14−M ミルスグリーン", url: "https://item.rakuten.co.jp/crecote-shop/ta052317-742014m/" },
];


function Cards({ items, mall = false }: { items: { code: string; name: string; url: string; note?: string }[]; mall?: boolean }) {
  return <ul className="ice-cards" data-field-panel="">
    {items.map(p => <li key={p.code}>
      <SafetyGuideLink article={guide.slug} placement={"image-" + p.code} sponsored={mall} destination={p.url}>
        <Image src={"/products/" + p.code + ".jpg"} width={350} height={350} sizes="(max-width: 799px) 42vw, 240px" alt={p.name + "の商品情報を見る"} />
      </SafetyGuideLink>
      <h3>{p.name}</h3>
      <small>品番 {p.code}</small>
      {p.note && <p>{p.note}</p>}
      <SafetyGuideLink article={guide.slug} placement={"details-" + p.code} sponsored={mall} destination={p.url} className="ice-copy">
        {mall ? "楽天市場" : "GCセレクト"}で見る ↗
      </SafetyGuideLink>
    </li>)}
  </ul>;
}

const faq = [
  ["駐車台数から融雪剤の必要量を計算できますか？","同じ20台分でも、通路の幅や傾斜、屋根の有無で対象面積が変わります。図面にまく範囲を塗り、出入口や歩行通路のうち重なる部分を一度だけ数えます。"],
  ["25kgの袋が余ったら、次回の在庫に含めてもいいですか？","同じ製品で保管状態に問題がなく、表示に従って使える分だけを在庫に含めます。吸湿や固まりがあるときは、使用できるか販売元に確認しましょう。"],
  ["塩害が心配なら非塩素系を選べばよいですか？","成分のほか、対象の路面や設備に使えるかを確認します。排水管や住宅設備向けの凍結防止剤もあるので、用途欄を見て、判断できなければ管理者と販売元に確認してください。"],
  ["散布量が決まっていなくても見積もりを頼めますか？","まず納品場所、路面の写真、対象面積、用途、必要な時期を伝えます。製品候補と指定量が分かってから、袋数と送料を含む総額を確かめましょう。"],
];

export default function DeicerParkingArticle() {
  return <>
    <SiteHeader />
    <main className="rental-guide ice-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="パンくず" className="rental-breadcrumb">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / 駐車場の凍結防止剤
      </nav>
      <article>
        <header className="ice-intro" data-field-panel="">
          <div>
            <p className="rental-eyebrow">店舗・事業所の冬支度</p>
            <h1><b>駐車場の凍結防止剤は</b><b>いつまく？</b><span>散布量から融雪剤の発注袋数を計算</span></h1>
            <p>駐車場に雪が積もっていたら、まず除雪します。凍結を防ぐときは、除雪後の路面が凍る前に、使用する製品が指定する条件でまきます。すでに凍っている場合は、融氷に使える製品かを確認してください。</p>
            <p><strong>25kgで何㎡まけるかは、25,000を製品の指定量（g/㎡）で割る</strong>と分かります。複数の店舗に届けるなら、在庫を引いてから店舗ごとに袋数を切り上げます。</p>
            <div className="ice-links">
              <a href="#order" className="ice-link">面積から発注袋数を計算 ↓</a>
              <SafetyGuideLink destination={winterBulk} article={guide.slug} placement="hero-winter" className="ice-copy">一括手配を相談 ↗</SafetyGuideLink>
            </div>
          </div>
          <SafetyGuideLink destination={products[0].url} article={guide.slug} placement="hero-1137100100" className="ice-feature">
            <Image src={guide.thumbnail} alt="グリーンクロスの粒状塩化カルシウム 25kg" width={430} height={430} sizes="(max-width:799px) 135px, 300px" preload />
            <span>塩化カルシウム 25kg袋<br />GCセレクトで見る ↗</span>
          </SafetyGuideLink>
        </header>
        <p className="rental-disclosure">2026年12月26日更新　作業用品ナビ編集部　｜　グリーンクロスの取扱商品・相談窓口をご紹介します。</p>
        <nav aria-label="目次" className="ice-menu">
          <a href="#howto">まく時間と場所</a><a href="#what">25kgで何㎡？</a><a href="#order">発注数の計算</a>
          <a href="#type">商品を比較</a><a href="#caution">塩害・保管</a><a href="#winter">除雪用品</a><a href="#faq">よくある質問</a>
        </nav>
        <section className="rental-section" id="howto">
          <h2>駐車場に凍結防止剤をまくタイミングと場所</h2>
          <p>開店前に駐車場を見回るなら、車の出入口、日陰の歩道、傾斜した搬入口を確認します。人や車が入る前に作業できる時間を確保して、通行の制限や迂回が必要な範囲を管理者と決めておきます。</p>
          <div className="ice-states">
            <div><h3>凍結が予想されるとき</h3><p>予防散布に対応した製品か、天気や路面が指定条件に合うかを確認します。晴れていても毎日一律にまくと、まき過ぎになりかねません。</p></div>
            <div><h3>雪が積もっているとき</h3><p>深く積もった雪に薬剤を足し続けず、先に雪を取り除きます。除雪後に残った水や雪、再凍結しそうな箇所を確認します。</p></div>
            <div><h3>すでに凍っているとき</h3><p>通行を制限し、融氷に対応する製品の表示に従います。作業後は再び路面を点検し、まいたことだけで通行再開を判断しないようにします。</p></div>
          </div>
          <p>「凍結防止」は凍る前の予防、「融氷・融雪」は既にある氷や雪を溶かす目的です。両方に使える製品でも、目的ごとに条件を確認しましょう。</p>
        </section>
        <section className="rental-section" id="what">
          <h2>25kgの融雪剤で何平米？ 面積と在庫の計算例</h2>
          <p>計算に使うのは駐車場全体の面積ではなく、実際にまく区画の面積です。たとえば、出入口が幅5m×長さ20m、歩行通路が幅2m×長さ50mで、重なりがなければ合計200㎡です。</p>
          <p><strong>試算例として、仮に指定量を100g/㎡、1袋を25kgとします。</strong>この条件なら1袋で250㎡分です。100g/㎡は計算用の仮定です。実際の適量は製品・用途・路面の状態によって異なります。</p>
          <div className="ice-ledger">
            <h3>2回分を別々の拠点に届ける例</h3>
            <p><b>A店</b>　200㎡ × 100g/㎡ × 2回 ＝ 40kg。在庫10kgを引くと、追加で30kg必要なので<strong>2袋</strong>。</p>
            <p><b>B店</b>　80㎡ × 100g/㎡ × 2回 ＝ 16kg。在庫がないので<strong>1袋</strong>。</p>
            <p>不足分は合計46kgです。袋を拠点間で分けられない場合、全体で2袋だけ注文するとA店かB店で不足します。納品先ごとに切り上げると<strong>合計3袋・75kg</strong>です。</p>
          </div>
          <p>指定量が違う製品を比べるときは、グリーンクロスの<SafetyGuideLink destination="https://gc-anzen.com/articles/yusetsuzai-25kg-menseki" article={guide.slug} placement="coverage">25kg袋の散布面積早見表 ↗</SafetyGuideLink>も参考にしてください。</p>
        </section>
        <section className="rental-section" id="order">
          <h2>駐車場ごとの融雪剤の発注袋数を計算する</h2>
          <p>同じ製品・指定量で準備する場所を入力します。余りを共有できる区画は、面積と回数を確認して納品先ごとにまとめます。別の製品や指定量の分は、分けて計算してください。</p>
          <OrderCalculator />
        </section>
        <section className="rental-section" id="type">
          <h2>粒状の塩化カルシウムと液体の凍結防止剤を比較</h2>
          <p>同じ25kgでも成分が異なります。買い足すときは袋の表示と品番を確認してください。液体の場合は、製品が指定する使用量の単位や希釈条件を確認し、必要な液量を容器の容量と比べます。</p>
          <h3>袋で購入する粒状品・混合品</h3>
          <Cards items={products.slice(0,3)} />
          <h3>缶で購入する液体と、容量による違い</h3>
          <Cards items={products.slice(3)} />
          <div className="ice-links">
            <SafetyGuideLink article={guide.slug} placement="shop" destination={deicerShop} className="ice-copy">GCセレクトで凍結対策用品を見る ↗</SafetyGuideLink>
            <SafetyGuideLink article={guide.slug} placement="products-bulk" destination={winterBulk} className="ice-link">複数拠点への納品を相談 ↗</SafetyGuideLink>
          </div>
        </section>
        <section className="rental-section" id="caution">
          <h2>コンクリート、車への塩害と、残った袋の保管</h2>
          <p>塩化カルシウムは、金属の腐食やコンクリートの劣化につながるおそれがあります。駐車場の床の材質、縁石、側溝、金属製のふた、植え込みの位置を確認し、散布を避ける場所を図面で共有しましょう。まき過ぎるとかえって滑りやすくなることがあります。</p>
          <p>取り扱う前にラベルと安全データシート（SDS）を読み、指定の手袋や保護眼鏡などを用意します。吸湿しやすい塩化カルシウムは製品の指示どおりに密封して保管し、開封日と残量を記録しておくと、次回の発注時に役立ちます。</p>
        </section>
        <section className="rental-section" id="winter">
          <h2>除雪用品と駐車場の目印も一緒に準備する</h2>
          <p>出入口から雪の置き場までの幅を測ります。次のスノーダンプは刃先の幅と本体の長さを見比べてください。狭い歩道は<Link href="/articles/snow-dump-shovel-selection">雪かきスコップとの使い分け</Link>も検討しましょう。</p>
          <Shelf campaign={guide.slug} items={tools.slice(0,4)} />
          <p>雪で見えにくくなる縁石は<Link href="/articles/snow-pole-parking-lot">スノーポールの設置場所</Link>を、迂回が必要なときは<Link href="/articles/temporary-parking-guidance-signs">誘導看板の位置</Link>を確認します。</p>
          <details id="wear" className="ice-extra">
            <summary>早朝の除雪に使う防寒着{workwear.length}点を比較する（楽天市場）</summary>
            <Cards items={workwear} mall />
          </details>
          <SafetyGuideLink article={guide.slug} destination={winterShop} placement="winter-shop" className="ice-copy">GCセレクトの防寒・除雪用品特集 ↗</SafetyGuideLink>
        </section>
        <section className="rental-section rental-faq" id="faq">
          <h2>駐車場の凍結対策でよくある質問</h2>
          {faq.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden>＋</span></summary><p>{a}</p></details>)}
        </section>
        <section className="rental-section" id="summary">
          <h2>見積もりには納品先と荷下ろし条件を添える</h2>
          <p>同じ3袋でも、1か所に届ける場合と2拠点に分ける場合で、送料や受け取りの手配が変わります。各拠点の希望納期、車両が入れる場所、荷下ろしや保管の条件を依頼文に書き足してください。</p>
          <p>グリーンクロスでは全国の営業拠点と物流網を通じて、冬の安全用品や作業者の防寒具も一緒に相談できます。納品可能な地域や分納条件は、見積もり時に確認しましょう。</p>
          <div className="ice-links">
            <SafetyGuideLink article={guide.slug} destination={winterBulk} placement="end-winter" className="ice-link">グリーンクロスにまとめて相談 ↗</SafetyGuideLink>
            <a href="#order" className="ice-copy">計算と依頼文に戻る ↑</a>
          </div>
        </section>
        <nav className="rental-related" id="related" aria-label="駐車場管理の関連記事">
          <h2>駐車場管理の関連記事</h2>
          <Link href="/articles/genba-boukan-taisaku">現場の防寒着と休憩所を準備する →</Link>
          <Link href="/articles/parking-lot-curve-mirror-installation-standards">駐車場のカーブミラーを確認する →</Link>
          <Link href="/articles/pipe-protector-parking-column-guard">柱まわりの保護用品を選ぶ →</Link>
          <Link href="/articles/safety-walkway-setup">歩行者の安全通路をつくる →</Link>
        </nav>
        <section className="rental-sources">
          <h2>出典と確認先</h2>
          <p>2026年12月26日確認。自治体の案内は道路の管理例です。私有地の散布条件は施設の管理者と製品表示に従ってください。発注例は編集部の試算です。商品の仕様・販売単位は各販売ページをご覧ください。</p>
          <ul>
            <li><a href="https://www.city.hachioji.tokyo.jp/kurashi/life/001/001/002/p006912.html">八王子市｜塩化カルシウムの散布方法</a></li>
            <li><a href="https://www.city.muko.kyoto.jp/soshiki/27/2860.html">向日市｜凍結防止剤の使い方と周囲への注意</a></li>
          </ul>
        </section>
      </article>
    </main>
    <SiteFooter />
  </>;
}
