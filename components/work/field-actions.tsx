"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { fieldGuide, followUp } from "@/lib/field-guides";

function Actions({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const topic = fieldGuide(slug);
  if (!topic) return null;
  const slot = compact ? "bar" : "next";
  const button = "inline-flex min-h-12 flex-1 items-center justify-center rounded-lg px-2 text-center text-[13px] font-bold leading-5 sm:px-5 sm:text-sm md:flex-none";
  return <div className="flex items-stretch gap-2">
    <SafetyGuideLink article={slug} destination={topic.destination} sponsored={!!topic.storeLabel} placement={slot + (topic.storeLabel ? "-store" : "-consult")}
      className={button + " bg-yellow-400 text-gray-950 hover:bg-yellow-300"}>
      {topic.action} ↗
    </SafetyGuideLink>
    {topic.shop && <SafetyGuideLink article={slug} destination={topic.shop[1]} placement={slot + "-shop"}
      className={button + " bg-white text-emerald-950 hover:bg-emerald-50"}>
      {compact ? topic.shop[0] + "を買う" : "GCセレクトで購入"} ↗
    </SafetyGuideLink>}
  </div>;
}

export function FieldNextSteps() {
  const slug = usePathname().split("/")[2];
  const topic = fieldGuide(slug);
  const next = followUp[slug];
  if (!topic && !next) return null;
  const related = [...(topic?.related ?? [])];
  if (next) related.unshift(next);
  return <aside data-field-panel="" aria-label="次に役立つ記事と手配先" className="mx-auto max-w-6xl px-4 pb-12 pt-6 md:px-6">
    <div className="rounded-2xl bg-[#133f35] p-5 text-white md:p-8">
      {topic ? <>
      <p className="text-sm font-semibold text-emerald-100">{topic.storeLabel ?? ("グリーンクロスの法人窓口" + (topic.shop ? "・オンラインストア" : ""))}</p>
      <h2 className="mt-2 text-xl font-black leading-relaxed md:text-2xl">{topic.title}</h2>
      <div className="my-5"><Actions slug={slug} /></div>
      </> : <h2 className="mb-4 text-lg font-bold">あわせて読みたい記事</h2>}
      <nav aria-label="あわせて読みたい記事" className="grid gap-x-7 border-t border-white/25 pt-2 md:grid-cols-2">
        {related.filter(([id]) => id !== slug).map(([id, label]) =>
          <Link key={id} href={"/articles/" + id} className="py-3 text-sm font-bold leading-6 hover:underline">{label} →</Link>)}
      </nav>
    </div>
  </aside>;
}

export function useFieldBarVisibility(slug: string | null) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = ref.current;
    if (!bar || !slug) return;
    const blockers = new Set<Element>();
    // Keep purchase controls, forms, and the inline links accessible while scrolling.
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) blockers.add(e.target);
        else blockers.delete(e.target);
      }
      bar.hidden = blockers.size > 0;
    });
    const targets = "h1, [data-field-panel], footer, :is(.safety-guide-fence,.safety-guide-parking,.safety-guide-camera,.safety-guide-queue,.safety-guide-signs) :is(.camera-calculator,.camera-models,.rental-product-grid,.rental-button,.rental-template,.rental-hero), article form, article textarea, :is(article, main) a[href^='http']:has(img), :is(article, main) a[href^='http'][class*='rounded']";
    document.querySelectorAll(targets).forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [slug]);
  return ref;
}

export function FieldBar({ slug }: { slug: string }) {
  const ref = useFieldBarVisibility(slug);
  const topic = fieldGuide(slug);
  if (!topic) return null;
  return <nav hidden ref={ref} aria-label="この記事に関連する手配先" className="fixed inset-x-0 bottom-0 z-40 bg-[#133f35] pb-[env(safe-area-inset-bottom)] text-white shadow-lg">
    <div className="mx-auto max-w-6xl gap-6 p-2 md:flex md:items-center md:justify-between md:px-6">
      <p className="hidden font-bold md:block">{topic.title}</p>
      <Actions slug={slug} compact />
    </div>
  </nav>;
}
