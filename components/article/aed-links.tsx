"use client";

import { useEffect, useRef } from "react";
import { aedGuide, aedRental, aedShop } from "@/lib/aed";
import { SafetyGuideLink } from "./safety-guide-link";

export function AedLinks({ placement }: { placement: "end" | "sticky" }) {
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
    document.querySelectorAll("[data-aed-links]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [sticky]);
  return <nav ref={bar} hidden={sticky} aria-label="AEDレンタルと表示用品の購入"
    data-aed-links={sticky ? undefined : ""}
    className={sticky ? "fixed inset-x-0 bottom-0 z-50 bg-[#113c36] pb-[env(safe-area-inset-bottom)]" : "my-6"}>
    <div className={"mx-auto grid max-w-[940px] grid-cols-[1.6fr_1fr] gap-2 text-center text-[13px] font-bold sm:gap-4 sm:text-base" + (sticky ? " p-2" : "")}>
      <SafetyGuideLink article={aedGuide.slug} destination={aedRental} placement={placement + "-rental"}
        className="flex min-h-12 items-center justify-center rounded-lg bg-[#ffd44a] px-1 text-gray-950 hover:bg-amber-300">
        AEDレンタルの相談 ↗
      </SafetyGuideLink>
      <SafetyGuideLink article={aedGuide.slug} destination={aedShop} placement={placement + "-shop"}
        className="flex min-h-12 items-center justify-center rounded-lg border border-emerald-800 bg-white px-1 text-emerald-950 hover:bg-emerald-50">
        標識を購入 ↗
      </SafetyGuideLink>
    </div>
  </nav>;
}
