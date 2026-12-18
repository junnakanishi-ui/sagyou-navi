"use client";

import { useEffect, useRef } from "react";
import { pitaringGuide, pitaringStores } from "@/lib/pitaring";
import { SafetyGuideLink } from "./safety-guide-link";

export function PitaringLinks({ placement }: { placement: "intro" | "end" | "sticky" }) {
  const sticky = placement === "sticky";
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!sticky || !el) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      el.hidden = visible.size > 0;
    });
    document.querySelectorAll("[data-pitaring-links]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [sticky]);
  return <nav ref={bar} aria-label="ピタリングの購入・レンタル" hidden={sticky}
    data-pitaring-links={sticky ? undefined : ""}
    className={sticky ? "fixed inset-x-0 bottom-0 z-50 bg-[#102f30] pb-[env(safe-area-inset-bottom)]" : "my-6"}>
    <div className={"mx-auto grid max-w-[1000px] grid-cols-3 gap-1.5 sm:gap-3" + (sticky ? " p-2" : "")}>
      {pitaringStores.map(shop => <SafetyGuideLink key={shop.key} article={pitaringGuide.slug} destination={shop.url} placement={placement + "-" + shop.key}
        className={"flex min-h-12 items-center justify-center rounded-lg px-1 text-center text-[12px] font-bold sm:text-base " + ({
          product: "bg-[#126045] text-white hover:bg-[#0a4733]",
          list: "border border-emerald-800 bg-white text-emerald-950 hover:bg-emerald-50",
          consult: "bg-[#ffd44a] text-gray-950 hover:bg-amber-300",
        })[shop.key]}>
        {shop.key !== "list" && <span className="sr-only">ピタリング </span>}
        {shop.label}<span className="hidden sm:inline" aria-hidden="true">　↗</span>
      </SafetyGuideLink>)}
    </div>
  </nav>;
}
