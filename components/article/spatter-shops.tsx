"use client";

import { useEffect, useRef } from "react";
import { spatterGuide, spatterShops } from "@/lib/spatter-guide";
import { SafetyGuideLink } from "./safety-guide-link";

const colors = {
  yahoo: "bg-[#b90030] hover:bg-[#950026]",
  rakuten: "bg-[#921219] hover:bg-[#761017]",
  select: "bg-[#096249] hover:bg-[#074832]",
};

export function SpatterShops({ placement }: { placement: "sticky" | "hero" | "comparison" }) {
  const sticky = placement === "sticky";
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!sticky || !element) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      element.hidden = visible.size > 0;
    });
    document.querySelectorAll("[data-spatter-inline]").forEach(nav => observer.observe(nav));
    return () => observer.disconnect();
  }, [sticky]);

  return (
    <nav ref={bar} hidden={sticky} data-spatter-inline={sticky ? undefined : ""} aria-label="スパッタシートの販売店別一覧"
      className={sticky ? "fixed inset-x-0 bottom-0 z-50 bg-[#112e29] pb-[env(safe-area-inset-bottom)] shadow-lg" : "mt-6"}>
      <div className={sticky ? "mx-auto flex max-w-[1200px] items-center gap-6 px-3 py-3 sm:px-6" : ""}>
        <p className={sticky ? "hidden font-bold text-white lg:block" : "mb-3 text-sm font-bold"}>
          スパッタシートの価格・在庫を見る
        </p>
        <div className="grid flex-1 grid-cols-3 gap-1.5 sm:gap-3">
          {spatterShops.map(shop => (
            <SafetyGuideLink key={shop.key} article={spatterGuide.slug} destination={shop.url}
              placement={placement + "-" + shop.key}
              className={"flex min-h-12 items-center justify-center rounded-lg border border-white/40 px-1 py-2 text-center text-[12px] font-bold text-white sm:text-sm " + colors[shop.key]}>
              <span className="sr-only">{shop.label}でスパッタシート一覧を開く</span>
              <span aria-hidden="true">{shop.short}</span><span className="ml-1 hidden sm:inline" aria-hidden="true">↗</span>
            </SafetyGuideLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
