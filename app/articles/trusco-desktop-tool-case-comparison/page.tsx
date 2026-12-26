import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { DeskShops } from "@/components/article/desk-shops";
import { deskGuide as guide, deskStores } from "@/lib/trusco-desk-case";
import { cases, type DeskCase } from "./models";
import { FitCheck } from "./fit-check";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T16:30:00+09:00";
const catalogue = "https://trusco.meclib.jp/library/books/orangebook2025_10/book/pdf/0715.pdf#page=1";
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

function CaseCards({ items, featured = false }: { items: DeskCase[]; featured?: boolean }) {
  return <ul className="case-cards" data-case-links="">{items.map(item => {
    const yahoo = "https://store.shopping.yahoo.co.jp/signcity-yshop/" + item.id + ".html";
    const rakuten = "https://item.rakuten.co.jp/signcity2024/" + item.id + "/";
    return <li key={item.id} id={"item-" + item.id}>
      <SafetyGuideLink destination={yahoo} placement={"photo-" + item.model} article={guide.slug} className="case-photo">
        <div className="case-image">
          <Image src={"/images/articles/" + guide.slug + "/" + item.id + ".jpg"} fill
            alt={"トラスコ " + item.name + " " + item.model} loading={featured ? "eager" : "lazy"}
            sizes={featured ? "(max-width: 899px) 42vw, 250px" : "(max-width: 639px) 44vw, 350px"} />
        </div>
        <div className="case-description">
          <span>{item.name}</span>
          <strong>{item.model}</strong>
          <div>{item.width} × {item.depth} × {item.height} mm</div>
          <div>本体 {item.mass} kg</div>
          <p>{item.note}</p>
          <span className="sr-only">Yahoo!店で見る</span>
        </div>
      </SafetyGuideLink>
      <div className="case-buttons">
        {[yahoo,rakuten].map((href,i) => <SafetyGuideLink key={href} article={guide.slug} destination={href}
          placement={deskStores[i].key + "-" + item.model}>
          <span className="sr-only">{item.model}を</span>{deskStores[i].label}で見る ↗
        </SafetyGuideLink>)}
      </div>
    </li>;
  })}</ul>;
}

function DrawerDiagram() {
  return <figure className="case-drawing">
    <figcaption>引き出しを上から見た図 <small>横仕切りを一部だけ入れた例</small></figcaption>
    <div className="case-pair">{[2,3].map(cols => <div key={cols}>
      <b>{cols === 2 ? "標準型" : "ワイド型"} ／ {cols}列</b>
      <div className="case-tray" aria-hidden="true">
        {Array.from({length:cols},(_,i) => <span key={i}>107<small>mm</small></span>)}
      </div>
      <p>固定の縦仕切り {cols - 1}枚<br />可動の横仕切り {cols * 3}枚付き</p>
    </div>)}</div>
    <p>太い縦線は動かせない仕切り、横の破線は位置を変えられる仕切りです。各列の内寸は幅107 × 奥行307 mm。図は比較用の模式図です。</p>
  </figure>;
}

const faq = [
  ["ワイド型なら幅120 mmの部品ケースが入りますか？","縦仕切りは固定で、ワイド型も1列の幅は107 mmです。底面の短辺が120 mmある硬い箱は、底を下にして1列には収まりません。向きを変えられる場合は、取っ手やふたの出っ張りを含めて測り直してください。"],
  ["A4用紙を折らずに平置きできますか？","A4用紙は210 × 297 mmです。今回のT型・DT型は奥行307 mmでも横幅が1列107 mmなので、固定仕切りをまたがずに平らに置くことはできません。書類も保管したい場合は、仕切りのない引き出しの有効内寸を確認しましょう。"],
  ["6段から9段にすると深い引き出しも増えますか？","深型はどちらも1段です。浅型が5段から8段に増え、本体が126 mm高くなります。深型に入れたい物が多ければ、同じ高さの物を1段に並べられるか先に確認してください。"],
  ["幅の広いDT型は、1段に載せられる重さも増えますか？","今回のT型・DT型5品番は、いずれも1段あたりの均等積載量は5 kgです。本体全体の最大積載量は4段20 kg、6段30 kg、9段45 kgです。設置面にかかる重さを確認する際は、収納物にケース本体の質量も足してください。"],
  ["PT-36ENとPT-36ENSの違いは何ですか？","どちらも幅233 × 奥行410 × 高さ348 mmの5段です。PT-36ENには小・中・大のプラボックスが計80個付きます。末尾にSが付くPT-36ENSにはプラボックスが付きません。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide case-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="case-hero" id="products">
          <div>
            <p className="case-kicker">TRUSCO　／　作業台の工具・部品収納</p>
            <h1>トラスコの卓上ツールケース<span>標準とワイドの違いは？</span></h1>
            <p>6段の<strong>T-L1S5は2列、DT-L1S5は3列</strong>です。ワイド型を選ぶと小物を分ける列が1つ増えます。固定の仕切りがあるため、<strong>1列あたりの幅は107 mm</strong>です。</p>
            <p>作業台の幅を抑えるなら標準型。同じ高さで、ねじ・ナット・ワッシャーを横に並べて仕分けたいならワイド型が候補です。</p>
            <a className="rental-button rental-button-dark" href="#fit">置き場所の寸法で絞り込む ↓</a>
          </div>
          <CaseCards items={cases.slice(0,2)} featured />
        </header>
        <p className="rental-note"><time dateTime={guide.date}>2026年12月18日</time> 公開　／　<Link href="/about">作業用品ナビ編集部</Link>　運営は株式会社トレード（グリーンクロスグループ）です。グループの販売店を紹介しています。</p>
        <nav className="case-nav" aria-label="記事の目次">
          <a href="#inside">内寸と仕切り図</a><a href="#sizes">4・6・9段の比較</a><a href="#fit">外寸で探す</a><a href="#pt">PT型と付属品</a><a href="#faq">よくある質問</a>
        </nav>
        <section className="rental-section" id="inside">
          <h2>T-L1S5とDT-L1S5の違いを、引き出しの内寸と仕切りで比較</h2>
          <p>例えば、作業台に幅400 mmの空きがあれば、6段の標準型とワイド型はどちらも本体幅の条件に収まります。ここで選び分けるポイントは、入れたい物の幅と、ひと目で区別したい部品の種類です。</p>
          <DrawerDiagram />
          <p>標準型は幅264 mm、ワイド型は幅384 mm。外側では120 mmの差があります。内側では、標準型の各段に固定の縦仕切りが1枚、ワイド型には2枚入っています。横仕切りを動かせば奥行き方向の区画を変えられますが、隣の列とつなげて横幅を広げることはできません。</p>
          <div className="rental-note-box">
            <h3>実際に、幅95 × 長さ180 × 厚さ45 mmの箱を入れるなら</h3>
            <p>幅95 mmは1列の107 mm以内です。長さ180 mmも横仕切りを調整すれば、奥行307 mmの範囲に収まります。ところが厚さ45 mmは浅型の内寸39 mmを超えます。平置きするなら、内寸79 mmの深型が候補です。</p>
            <p>ふたの留め具、袋のふくらみ、取り出す指の分も考えてください。寸法がぎりぎりの物は、現物やメーカー図面で確かめると安心です。</p>
          </div>
          <h3>小ねじをサイズ別に並べるときの仕分け例</h3>
          <p>ワイド型なら、左から「ねじ・ナット・ワッシャー」と決め、手前から奥へM4・M5・M6の順に並べる方法があります。M5用の3種類が必要なときは、中央の横一列を見ればそろいます。標準型なら、ねじとナットを左右に分け、ワッシャー用に別の段を使う方法もあります。</p>
        </section>
        <section className="rental-section" id="sizes">
          <h2>4段・6段・9段の選び方。増えるのは浅型の引き出し</h2>
          <p>この5品番は奥行がすべて327 mmで、深型の引き出しは各1段です。厚みのある物が多いときは深型の列数を、種類の多い薄物を整理するときは浅型の段数を比べてください。品番から写真と販売店へ移動できます。</p>
          <div className="case-table">
            <table>
              <caption>卓上ツールケース5品番の本体寸法と引き出し構成</caption>
              <thead><tr><th>品番</th><th>段数</th><th>幅 × 高さ<br />（mm）</th><th>浅型<br />＋深型</th><th>列数</th></tr></thead>
              <tbody>{[cases[2],cases[0],cases[1],cases[3],cases[4]].map(c => {
                const count = c.height === 243 ? 4 : c.height === 327 ? 6 : 9;
                return <tr key={c.id}><th scope="row"><a href={"#item-" + c.id}>{c.model}</a></th><td>{count}段</td><td>{c.width} × {c.height}</td><td>{count-1}＋1</td><td>{c.width === 264 ? 2 : 3}列</td></tr>;
              })}</tbody>
            </table>
          </div>
          <p>意外に迷うのが、標準9段とワイド6段です。横仕切りで細かく分ける前の列を合計すると、どちらも18列。標準9段は浅型16列と深型2列、ワイド6段は浅型15列と深型3列です。深型に置きたい物が3種類あれば、ワイド6段なら1種類ずつ別の列に置けます。</p>
          <CaseCards items={cases.slice(2,5)} />
          <p className="rental-note">カードの外寸は幅 × 奥行 × 高さ。写真からはサインシティYahoo!店、ボタンからは各店舗の同じ品番へ進めます。</p>
          <DeskShops placement="intro" />
        </section>
        <section className="rental-section" id="fit">
          <h2>作業台や棚に置けるツールケースを外寸で絞り込む</h2>
          <p>置き場所の空き寸法をmm単位で入力してください。上に棚がない場合など、制限のない項目は空欄にできます。卓上型5品番と、下で紹介するPT型6品番を対象に、本体が入力値以下のものを表示します。</p>
          <FitCheck />
          <p>初期値の幅300 × 奥行350 × 高さ350 mmなら、標準4段と標準6段が残ります。幅233 mmのPT型も幅だけなら収まりますが、奥行が410 mmあるため、この置き場所では候補から外れます。</p>
          <p>この判定に、引き出しを開ける空間や設置面の耐荷重は含みません。前にバイスや測定器がある場合は引き出す経路を確認してください。本体と収納物の合計重量も、作業台や棚の仕様と照合しましょう。</p>
        </section>
        <section className="rental-section" id="pt">
          <h2>小箱で部品を分けたいときは、プラボックス付きのPT型も比較</h2>
          <p>たくさんの小物を箱ごとに分けたい場合は、別シリーズのPT型も候補です。卓上型より奥行が83 mm長く、付属するプラボックスの数は型番で異なります。</p>
          <h3>プラボックス付きの3品番</h3>
          <p>例えば、80種類の部品を1種類ずつ分けるとします。PT-36ENには合計80個の箱が付きますが、そのうち大きい箱は16個です。大きい箱が20個必要なら、合計数が足りても4個不足します。品目数と一緒に、大・中・小のどの箱が何個必要かを数えましょう。</p>
          <CaseCards items={cases.slice(5,8)} />
          <h3>プラボックスなしの3品番</h3>
          <p>手持ちのトレーを使う場合は、次の3品番も検討できます。販売店に記載された引き出しの内寸深さは59 mmです。本体の外寸からトレーの入る幅や奥行までは判断できないので、トレーの寸法を添えて販売店に確認してください。</p>
          <CaseCards items={cases.slice(8)} />
          <p className="rental-note">掲載品以外も探すときは、下のYahoo!店・楽天市場店の卓上ツールケース検索、またはYahoo!店のトラスコ販売一覧をご利用ください。</p>
          <DeskShops placement="end" />
        </section>
        <section id="faq" className="rental-section rental-faq">
          <h2>仕切り・収納サイズ・耐荷重でよくある質問</h2>
          {faq.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <nav className="rental-related" aria-label="工具収納の関連記事">
          <h2>作業台まわりの収納を見直す</h2>
          <Link href="/articles/workbench-tool-organization">作業台の工具を使いやすく整理する方法 →</Link>
          <Link href="/articles/parts-case-selection">ねじや小物を分けるパーツケースの選び方 →</Link>
        </nav>
        <section className="rental-sources">
          <h2>比較の根拠と確認先</h2>
          <p>2026年12月18日にトラスコ中山の公開資料と各販売ページを照合しました。列数は固定仕切りの枚数、箱の合計は各段の付属数から算出しています。収納例は公表寸法を使った試算です。最新の仕様、価格、在庫、送料は各販売店の商品ページでご確認ください。</p>
          <ul>
            <li><a href={catalogue}>トラスコ中山「オレンジブック」小型パーツケース・卓上ツールケース寸法表（PDF）</a></li>
            <li><a href="https://www.orange-book.com/ja/c/products/index.html?itemCd=TL1S3+++++++++++++++++++++++++8000">トラスコ中山 T-L1S3の内寸・付属品</a></li>
            <li><a href="https://www.orange-book.com/ja/c/products/index.html?itemCd=DTL1S5++++++++++++++++++++++++8000">トラスコ中山 DT-L1S5の内寸・積載量</a></li>
            <li><a href="https://www.orange-book.com/ja/c/products/index.html?itemCd=PT43EN++++++++++++++++++++++++8000">トラスコ中山 PT-43ENのプラボックス構成</a></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
