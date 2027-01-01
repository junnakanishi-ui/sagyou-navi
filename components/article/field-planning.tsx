import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ARTICLES } from "@/lib/articles";
import { ArticleLayout } from "./ArticleLayout";
import { SafetyGuideLink } from "./safety-guide-link";
import type { FaqItem } from "./types";

const host = "https://www.sagyou-navi.com";
const gc = "https://gc-anzen.com";
function destination(path: string) {
  return path.startsWith("/") ? gc + path : path;
}

const byline = "作業用品ナビ編集部";

function getArticle(slug: string) {
  const article = ARTICLES.find(item => item.slug === slug);
  if (!article) throw new Error("Missing article " + slug);
  return article;
}

export function planningMetadata(slug: string): Metadata {
  const { title, description, thumbnail, path, date, updated } = getArticle(slug);
  const images = [thumbnail];
  return {
    title, description, alternates: { canonical: path },
    openGraph: {
      type: "article", siteName: "作業用品ナビ", locale: "ja_JP",
      title, description, url: path, images, publishedTime: date, modifiedTime: updated || date,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

type Action = { href: string; label: string; shop?: boolean; store?: string; contain?: boolean };
type Section = { id: string; heading: string; body: ReactNode };

export function planningSchema(slug: string) {
  const { path, title, shortTitle, thumbnail, date, updated, description } = getArticle(slug);
  const crumbs = [["ホーム", "/"], ["記事一覧", "/articles"], [shortTitle, path]];
  return {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "Article", headline: title, description, mainEntityOfPage: host + path,
      datePublished: date, dateModified: updated || date, image: host + thumbnail, inLanguage: "ja",
      author: { "@type": "Organization", name: byline, url: host },
      publisher: { "@type": "Organization", name: "株式会社トレード" },
    }, {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, url], i) => ({
        "@type": "ListItem", position: i + 1, name, item: host + url,
      })),
    }],
  };
}

export function PlanningPage({ slug, wrapBefore, lead, heroAlt, action, sections, faq, sources }: {
  slug: string; wrapBefore: string; lead: ReactNode; heroAlt: string; action: Action;
  sections: Section[]; faq: FaqItem[]; sources: Action[];
}) {
  const { path, title, shortTitle, thumbnail, date, updated, categoryLabel, readTime } = getArticle(slug);
  const [heading, subtitle] = title.split("｜");
  const headingSize = heading.length >= 15
    ? "text-[clamp(1.1875rem,6vw,2.5rem)]"
    : heading.length === 14 ? "text-[clamp(1.25rem,6.4vw,2.5rem)]" : "text-[clamp(1.375rem,7.1vw,2.5rem)]";
  const split = Math.max(0, subtitle.indexOf(wrapBefore));
  const crumbs = [["ホーム", "/"], ["記事一覧", "/articles"], [shortTitle, path]];
  const json = planningSchema(slug);
  const contents = [...sections, { id: "faq", heading: "よくある質問" }];
  return <ArticleLayout faq={faq} articleJsonLd={json}>
    <article className="mx-auto max-w-6xl px-4 pb-8 pt-5 text-foreground [line-break:strict] [overflow-wrap:anywhere] sm:px-6">
      <nav aria-label="パンくず" className="mb-7 flex flex-wrap gap-2 text-xs leading-6 text-emerald-900">
        {crumbs.slice(0, 2).map(([name, url]) => <Link key={url} href={url} className="hover:underline">{name}　/</Link>)}
        <span aria-current="page">{shortTitle}</span>
      </nav>
      <header data-field-panel="">
        <p className="text-sm font-bold text-emerald-800">{categoryLabel}　<span className="font-normal">{readTime}</span></p>
        <h1 className="my-3 font-black leading-[1.45] tracking-tight">
          <span className={"block text-balance " + headingSize}>{heading}</span><span className="sr-only">｜</span>
          <span className="mt-1 block text-[clamp(1.1rem,5vw,1.65rem)] font-bold text-emerald-950">
            <span className="inline-block">{subtitle.slice(0, split)}</span><span className="inline-block">{subtitle.slice(split)}</span>
          </span>
        </h1>
        <p className="text-sm text-gray-600">{byline}　<time dateTime={updated || date}>{(updated || date).replaceAll("-", ".")}</time> {updated ? "更新" : "公開"}</p>
        <div className="mt-6 grid items-center gap-5 rounded-2xl bg-[#eef5f1] p-4 sm:p-6 md:grid-cols-[.85fr_1.15fr] md:gap-8">
          <SafetyGuideLink article={slug} placement="image-hero" destination={destination(action.href)} sponsored={action.shop}
            className="relative block aspect-[2.3] overflow-hidden rounded-xl md:aspect-[1.5]">
            <Image src={thumbnail} alt={heroAlt + "｜" + action.label} fill preload className={(action.contain ?? action.shop) ? "bg-white object-contain" : "object-cover"} sizes="(min-width: 768px) 460px, 95vw" />
          </SafetyGuideLink>
          <div>
            <div className="text-base leading-[1.9] md:text-lg">{lead}</div>
            <p className="mb-2 mt-4 text-xs font-bold text-emerald-900">{action.shop ? (action.store ?? "看板のサインシティ") : "グリーンクロスの取扱情報"}</p>
            <Call slug={slug} action={action} placement="hero" />
          </div>
        </div>
        <p className="mt-3 text-xs leading-6 text-gray-600">当サイトではグループ企業のグリーンクロスや自社の販売サービスをご案内しています。</p>
      </header>
      <nav className="mt-7 grid gap-x-8 border-y border-emerald-900/20 py-3 md:grid-cols-2" aria-label="この記事の目次">
        {contents.map(({ id, heading }, i) => <a key={id} href={"#" + id}
          className="flex items-baseline gap-3 py-2 text-sm font-bold leading-6 text-emerald-950 hover:underline sm:text-base">
          <span className="shrink-0 whitespace-nowrap font-mono text-sm text-emerald-700">0{i + 1}</span>{heading}
        </a>)}
      </nav>
      {sections.map(({ id, heading, body }) => <section id={id} key={id} className="mt-12 scroll-mt-24 sm:mt-16">
        <h2 className="mb-6 border-l-4 border-emerald-700 pl-4 text-[1.35rem] font-black leading-relaxed text-balance sm:text-[1.7rem]">{heading}</h2>
        <div className="space-y-5 text-[1.03rem] leading-[1.95] md:text-lg [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold">{body}</div>
      </section>)}
      <section id="faq" className="mt-14 scroll-mt-24">
        <h2 className="mb-5 text-2xl font-black">よくある質問</h2>
        {faq.map(({ q, a }) => <div key={q} className="border-t border-emerald-900/15 py-5">
          <h3 className="text-lg font-bold text-emerald-900">{q}</h3>
          <p className="mt-2 text-base leading-8 md:text-[17px]">{a}</p>
        </div>)}
      </section>
      <aside className="mt-6 rounded-xl bg-stone-50 p-5 text-sm leading-7">
        <h2 className="font-bold">参考資料・製品仕様</h2>
        <ul className="list-disc pl-5">
          {sources.map(({ href, label }) => <li key={href}>{href.startsWith("/") || href.startsWith("https://gc-sign.com/") ?
            <SafetyGuideLink article={slug} destination={destination(href)} placement={"source-" + href.split("/").pop()} className="underline underline-offset-4">{label}</SafetyGuideLink> :
            <a href={href} className="underline underline-offset-4">{label}</a>}</li>)}
        </ul>
        <p className="mt-2">仕様・取扱条件は記事掲載時点のものです。発注前に対象の品番と最新の条件をご確認ください。</p>
      </aside>
    </article>
  </ArticleLayout>;
}

export function Call({ slug, action, placement }: { slug: string; action: Action; placement: string }) {
  return <SafetyGuideLink article={slug} destination={destination(action.href)} sponsored={action.shop} placement={"field-" + placement}
    className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#115143] gap-2 px-4 py-3 text-center text-sm font-bold leading-6 text-white sm:text-base hover:bg-emerald-900">
    <span className="text-balance">{action.label}</span><span aria-hidden="true">↗</span>
  </SafetyGuideLink>;
}

export function NextGuide({ slug, children }: { slug: string; children: ReactNode }) {
  return <Link className="block rounded-lg border border-emerald-800/20 bg-emerald-50 px-4 py-3 font-bold text-emerald-900 hover:underline"
    href={"/articles/" + slug}>{children} →</Link>;
}

export function Compare({ columns, rows }: { columns: [string, string, string]; rows: [string, string, string][] }) {
  return <table className="w-full table-fixed overflow-hidden rounded-xl text-left text-[13px] leading-[1.75] sm:text-base">
    <thead className="bg-[#164638] text-white"><tr>
      {columns.map(label => <th key={label} scope="col" className="p-2 first:w-[25%] sm:p-4">{label}</th>)}
    </tr></thead>
    <tbody>{rows.map(([key, a, b]) => <tr key={key} className="border-b border-emerald-900/10 align-top odd:bg-[#eff5f1] even:bg-stone-50">
      <th scope="row" className="p-2 sm:p-4">{key}</th><td className="p-2 sm:p-4">{a}</td><td className="p-2 sm:p-4">{b}</td>
    </tr>)}</tbody>
  </table>;
}

export function Example({ children }: { children: ReactNode }) {
  return <div className="space-y-2 rounded-r-xl border-l-4 border-amber-500 bg-amber-50 px-5 py-4">{children}</div>;
}

type Choice = { code: string; image: string; name: string; detail: string; path: string; label: string };

export function Options({ slug, items }: { slug: string; items: Choice[] }) {
  return <div data-field-panel="" className={"grid grid-cols-2 gap-3 md:gap-5 " + (items.length === 2 ? "mx-auto max-w-2xl" : "lg:grid-cols-4")}>
    {items.map(({ code, image, name, detail, path, label }) =>
      <div className="flex min-w-0 flex-col rounded-xl border border-emerald-900/20 bg-white p-3 sm:p-4" key={code}>
        <SafetyGuideLink article={slug} destination={destination(path)} placement={"image-" + code} className="relative block aspect-[1.5]">
          <Image src={image.startsWith("/") ? image : "/images/field-planning/" + image} alt={name + "の仕様を見る"} fill className="object-contain" sizes="(max-width: 1023px) 45vw, 230px" />
        </SafetyGuideLink>
        <p className="mt-3 text-base font-bold leading-6 sm:text-lg">{name}</p>
        <p className="mb-4 mt-1 flex-1 text-sm leading-6">{detail}</p>
        <SafetyGuideLink article={slug} destination={destination(path)} placement={"button-" + code} className="flex min-h-11 items-center justify-center rounded-lg bg-yellow-400 px-2 py-2 text-center text-sm font-bold leading-5 text-gray-950 hover:bg-yellow-300">
          <span className="text-balance">{label} ↗</span>
        </SafetyGuideLink>
      </div>)}
  </div>;
}

export function Buy({ slug, items }: { slug: string; items: [string, string, string][] }) {
  return <div data-field-panel="" className={items.length > 2 ? "grid grid-cols-2 gap-3 lg:grid-cols-4" : "grid max-w-xl grid-cols-2 gap-3"}>
    {items.map(([id, model, desc]) => {
      const url = "https://store.shopping.yahoo.co.jp/signcity-yshop/" + id + ".html";
      return <div key={id} className="flex min-w-0 flex-col rounded-xl border border-stone-200 bg-white p-3">
        <SafetyGuideLink article={slug} destination={url} sponsored placement={"image-yahoo-" + id} className="relative block aspect-[1.5]">
          <Image src={"/products/" + id + ".jpg"} alt={desc + " " + model + "の商品詳細"} fill className="object-contain" sizes="(max-width: 1023px) 45vw, 230px" />
        </SafetyGuideLink>
        <p className="mt-3 text-sm font-semibold leading-5 text-emerald-900">{model}</p>
        <p className="mb-3 mt-1 flex-1 text-[15px] font-bold leading-6">{desc}</p>
        <SafetyGuideLink article={slug} destination={url} sponsored placement={"button-yahoo-" + id} className="flex min-h-11 items-center justify-center rounded-lg bg-stone-100 p-2 text-center text-[13px] font-bold leading-5 hover:bg-stone-200">
          Yahoo!店で見る ↗
        </SafetyGuideLink>
      </div>;
    })}
  </div>;
}
