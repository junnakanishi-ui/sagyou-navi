"use client";

import { useEffect, useRef } from "react";
import { heatGuide } from "@/lib/construction-heatstroke";
import { SafetyGuideLink } from "./safety-guide-link";

export function HeatRentalBar({ article, name, shortcut }: {
  article: string;
  name: string;
  shortcut: string;
}) {
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      el.hidden = visible.size > 0;
    });
    document.querySelectorAll("[data-heat-links]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [article]);

  return <nav ref={bar} hidden aria-label={name + "の手配"}
    className="fixed inset-x-0 bottom-0 z-50 bg-[#0a344c] pb-[env(safe-area-inset-bottom)]">
    <div className="mx-auto grid max-w-[860px] grid-cols-[1.6fr_1fr] gap-2 p-2 text-center text-[13px] font-bold sm:text-base">
      <SafetyGuideLink article={article} destination={heatGuide.destination} placement="sticky-rental"
        className="flex min-h-12 items-center justify-center rounded-lg bg-[#ffda50] px-1 text-gray-950 hover:bg-amber-300">
        レンタルを相談する ↗
      </SafetyGuideLink>
      <a href="#quote" className="flex min-h-12 items-center justify-center rounded-lg bg-white px-1 text-sky-950 hover:bg-sky-50">
        {shortcut}
      </a>
    </div>
  </nav>;
}
