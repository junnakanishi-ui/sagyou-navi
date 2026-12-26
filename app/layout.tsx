import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { StickyShopBar } from "@/components/work/sticky-shop-bar";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sagyou-navi.com"),
  title: {
    default: "作業用品ナビ｜現場の安全用品・工具の選び方とレンタル",
    template: "%s | 作業用品ナビ",
  },
  description:
    "工事現場・工場・倉庫・イベントの安全用品や工具を、用途と寸法から比較。レンタル台数や備蓄量の試算、商品写真、法人の一括手配と購入の窓口をまとめました。",
  openGraph: {
    siteName: "作業用品ナビ",
    title: "作業用品ナビ｜現場の安全用品・工具の選び方とレンタル",
    description:
      "安全用品のレンタルから作業工具の比較まで。工場・倉庫・建設現場の担当者向けに、選び方・違い・使い方を解説します。",
    type: "website",
    images: ["/images/top/hero.jpg"],
    locale: "ja_JP",
    url: "https://www.sagyou-navi.com",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "作業用品ナビ",
  url: "https://www.sagyou-navi.com",
  description:
    "工場・倉庫・建設現場で使う作業用品の選び方・違い・使い方を解説するメディア",
  publisher: {
    "@type": "Organization",
    name: "株式会社トレード",
    url: "https://trade-sign.jp/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "株式会社トレード",
  url: "https://trade-sign.jp/",
  description:
    "看板・安全用品の販売実績を持つ事業会社。GCセレクト・楽天・Yahoo!ショッピングで作業用品を販売。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="pb-[96px] font-sans antialiased sm:pb-[112px]">
        {children}
        <StickyShopBar />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
