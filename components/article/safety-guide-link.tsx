"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";
import { safetyGuideUrl } from "@/lib/safety-guides";

const sites: Record<string, string> = {
  "gc-sign.com": "gc_sign",
  "gc-anzen.com": "gc_anzen",
  "www.gc-select.com": "gc_select",
  "store.shopping.yahoo.co.jp": "yahoo",
  "search.rakuten.co.jp": "rakuten",
  "item.rakuten.co.jp": "rakuten",
};

export function SafetyGuideLink({ destination, article, placement, className, sponsored, children }: {
  destination: string;
  article: string;
  placement: string;
  className?: string;
  sponsored?: boolean;
  children: ReactNode;
}) {
  return <a href={safetyGuideUrl(destination, article, placement)} className={className}
    rel={sponsored ? "nofollow sponsored noopener noreferrer" : undefined}
    target={sponsored ? "_blank" : undefined} onClick={() => {
    if (process.env.NODE_ENV === "production") {
      const url = new URL(destination);
      track("safety_guide_outbound_click", {
        article, placement, destination: url.pathname,
        site: sites[url.hostname] ?? url.hostname,
      });
    }
  }}>{children}</a>;
}
