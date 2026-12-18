"use client";

import { useEffect, useRef } from "react";
import { deskGuide, deskStores } from "@/lib/trusco-desk-case";
import { SafetyGuideLink } from "./safety-guide-link";

export function DeskShops({ placement }: { placement: "intro" | "end" | "sticky" }) {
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
    document.querySelectorAll("[data-case-links]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [sticky]);
  return <nav ref={bar} aria-label="卓上ツールケースとトラスコ商品を探す" hidden={sticky}
    data-case-links={sticky ? undefined : ""}
    className={sticky ? "fixed inset-x-0 bottom-0 z-50 bg-[#102f30] pb-[env(safe-area-inset-bottom)]" : "my-6"}>
    <div className={"mx-auto grid max-w-[1000px] grid-cols-3 gap-1.5 sm:gap-3" + (sticky ? " p-2" : "")}>
      {deskStores.map(shop => <SafetyGuideLink key={shop.key} article={deskGuide.slug} destination={shop.url} placement={placement + "-" + shop.key}
        className={"flex min-h-12 items-center justify-center rounded-lg px-1 text-center text-[12px] font-bold sm:text-base " + ({
          yahoo: "bg-[#bc0034] text-white hover:bg-[#99002b]",
          rakuten: "border border-red-800 bg-white text-red-800 hover:bg-red-50",
          catalog: "bg-[#ffd44a] text-gray-950 hover:bg-amber-300",
        })[shop.key]}>
        {shop.key !== "catalog" && <span className="sr-only">卓上ツールケース一覧 </span>}
        {shop.label}<span className="hidden sm:inline" aria-hidden="true">　↗</span>
      </SafetyGuideLink>)}
    </div>
  </nav>;
}
