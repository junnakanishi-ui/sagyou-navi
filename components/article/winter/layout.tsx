import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { snowImages, snowLinks, winterGuides, type WinterTopic } from "@/lib/winter-guides";
import { SafetyGuideLink } from "../safety-guide-link";
import type { Pole, Tool } from "./products";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./winter.css";

const base = "https://www.sagyou-navi.com";
const published = "2026-12-18T12:55:00+09:00";

export function winterMetadata(topic: WinterTopic): Metadata {
  const { title, description, path, thumbnail } = winterGuides[topic];
  const url = base + path;
  return {
    title: { absolute: title + "｜作業用品ナビ" }, description, alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, siteName: "作業用品ナビ", locale: "ja_JP", publishedTime: published, images: [base + thumbnail] },
    twitter: { card: "summary_large_image", title, description, images: [base + thumbnail] },
  };
}

export function Stores({ group, placement }: { group: "poles" | "dump" | "shovel"; placement: string }) {
  const article = winterGuides[group === "poles" ? "poles" : "tools"].slug;
  const name = group === "dump" ? "スノーダンプ" : "雪スコ";
  return <div className="winter-stores" data-winter-links="">
    {group === "poles" ?
      <SafetyGuideLink article={article} placement={placement + "-poles"} destination={snowLinks.poles} className="winter-button winter-select">GCセレクトでスノーポール一覧を見る ↗</SafetyGuideLink>
      : <>
        <SafetyGuideLink article={article} placement={placement + "-yahoo"} destination={group === "dump" ? snowLinks.dumpYahoo : snowLinks.shovelYahoo} className="winter-button winter-yahoo">Yahoo!店で{name}を見る ↗</SafetyGuideLink>
        <SafetyGuideLink article={article} placement={placement + "-rakuten"} destination={group === "dump" ? snowLinks.dumpRakuten : snowLinks.shovelRakuten} className="winter-button winter-rakuten">{group === "dump" ? "楽天市場店でダンプを見る" : "楽天市場全体で雪スコを探す"} ↗</SafetyGuideLink>
      </>}
  </div>;
}

export function Shelf({ items, campaign }: {items: Pole[] | Tool[]; campaign?: string}) {
  return <ul className="winter-shelf" data-winter-links="">{items.map(p => {
    const pole = "unit" in p;
    const article = campaign ?? winterGuides[pole ? "poles" : "tools"].slug;
    const href = pole ? "https://www.gc-select.com/products/" + p.id : "https://store.shopping.yahoo.co.jp/signcity-yshop/" + p.id + ".html";
    const shop = pole ? "GCセレクト" : "Yahoo!店";
    return <li id={"item-" + p.id} key={p.id}>
      <SafetyGuideLink article={article} placement={"photo-" + p.id} destination={href} className="winter-detail">
        <div className="winter-photo">
          <Image src={snowImages + p.id + ".jpg"} alt={p.name + " " + p.model} fill sizes="(max-width: 899px) 44vw, 265px" />
          <span>{pole ? p.unit : p.weight + " kg"}</span>
        </div>
        <div className="winter-info">
          <strong>{pole ? p.detail : "刃先幅 " + p.width + " mm"}</strong>
          <h3>{p.name.split(" ").map((word, index) => <span key={word}>{index > 0 && " "}{word}</span>)}</h3>
          <div>{p.model}{pole ? " ／ " + p.id : " ／ 全長" + p.length/10 + "cm"}</div>
          <p>{p.note}</p><span className="sr-only">{shop}で確認する</span>
        </div>
      </SafetyGuideLink>
      <div className="winter-buy">
        <SafetyGuideLink article={article} destination={href} placement={"buy-" + p.id + (pole ? "-select" : "-yahoo")} className={"winter-button " + (pole ? "winter-select" : "winter-yahoo")}><span className="sr-only">{p.model}を</span>{shop}で見る ↗</SafetyGuideLink>
        {!pole && <SafetyGuideLink article={article} destination={"https://item.rakuten.co.jp/signcity2024/" + p.id + "/"} placement={"buy-" + p.id + "-rakuten"} className="winter-button winter-rakuten"><span className="sr-only">{p.model}を</span>楽天市場で見る ↗</SafetyGuideLink>}
      </div>
    </li>;
  })}</ul>;
}

type GuideProps = {
  topic: WinterTopic; lead: ReactNode; children: ReactNode;
  links: string[][]; faq: string[][]; sources: string[][];
};

export function WinterArticle({ topic, lead, children, links, faq, sources }: GuideProps) {
  const guide = winterGuides[topic];
  const isPole = topic === "poles";
  const related = winterGuides[isPole ? "tools" : "poles"];
  const url = base + guide.path;
  const author = { "@type": "Organization", name: "作業用品ナビ編集部", url: base + "/about" };
  const schema = [
    { "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description,
      mainEntityOfPage: url, image: base + guide.thumbnail, inLanguage: "ja-JP", datePublished: published, dateModified: published, author,
      publisher: { "@type": "Organization", name: "株式会社トレード", url: "https://trade-sign.jp/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement:
      [["ホーム", base], ["記事一覧", base + "/articles"], [guide.shortTitle, url]].map(([name,item],i) => ({ "@type": "ListItem", position: i+1, name, item })) },
  ];
  return <><SiteHeader /><main className="rental-guide winter-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <nav className="rental-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}</nav>
    <article>
      <header className="winter-hero">
        <div>
          <div className="winter-kicker">冬の現場用品　／　{isPole ? "除雪の目印" : "雪かき道具"}</div>
          <h1>{isPole ? <><b>駐車場で使う</b><b>スノーポールの選び方</b></> : <><b>スノーダンプの</b><b>大きさはどう選ぶ？</b></>}<span>{isPole ? "長さ・設置間隔・必要本数の決め方" : <><b>雪かきスコップとの違い</b><b>・12商品比較</b></>}</span></h1>
          <p>{lead}</p>
          <Stores group={isPole ? "poles" : "dump"} placement="hero" />
        </div>
        <nav aria-label="写真で選ぶ記事内メニュー" className="winter-menu">
          {links.map(([link,label,pic]) => <a href={"#" + link} key={link}>
            <Image src={snowImages + pic + ".jpg"} width={230} height={134} sizes="(max-width: 899px) 40vw, 230px" alt="" loading="eager" />
            <span>{label} ↓</span>
          </a>)}
        </nav>
      </header>
      <p className="rental-note"><time dateTime={guide.date}>2026年12月18日</time> 公開　／　<Link href="/about">作業用品ナビ編集部</Link>　運営は株式会社トレード（グリーンクロスグループ）です。グループの販売店を紹介しています。</p>
      {children}
      <aside className="winter-feature" data-winter-links="">
        <h2>除雪の道具と一緒に、防寒着や手袋もチェック</h2>
        <p>グリーンクロスの防寒対策特集では、屋外作業の防寒用品や雪対策用品をまとめて探せます。</p>
        <SafetyGuideLink article={guide.slug} placement="winter-banner" destination={snowLinks.winter}>
          <Image src={snowImages + "winter.jpg"} width={1400} height={412} sizes="(max-width: 1200px) 94vw, 1152px" alt="GCセレクト 防寒対策用品 2026-2027" />
          <span>防寒対策特集で商品を見る ↗</span>
        </SafetyGuideLink>
      </aside>
      <section className="rental-section rental-faq" id="faq">
        <h2>購入前によくある質問</h2>
        {faq.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
      </section>
      <nav className="rental-related" aria-label="冬の関連記事">
        <h2>駐車場と現場の冬支度</h2>
        <Link href={related.path}>{related.title} →</Link>
        <Link href="/articles/deicer-parking-howto">駐車場の凍結防止剤の使い方 →</Link>
        <Link href="/articles/genba-boukan-taisaku">工事現場の防寒対策と防寒用品の選び方 →</Link>
      </nav>
      <section className="rental-sources"><h2>参考資料と比較の条件</h2>
        <p>2026年12月18日に販売店の公開情報をもとに編集しました。掲載順は用途別です。商品写真には同シリーズの共通画像もあります。価格、在庫、送料、納期、最新の仕様は各商品リンクからご確認ください。</p>
        <ul>{sources.map(([name,href]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
      </section>
    </article>
  </main><SiteFooter /></>;
}
