import Image from "next/image";
import { NextGuide } from "@/components/article/field-planning";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";

// ============================================================================
// 作業用品ナビ 記事コンポーネント
// 狙いキーワード: 運搬台車 業務用 選び方
// ハウスルール: max-w-4xl / gray-900 / utm_source=sagyou_navi / 自己完結(共有libなし)
// 送客先(自社): Yahoo!店 サインシティ(signcity-yshop)
// ----------------------------------------------------------------------------
// 【画像について】
//  ・商品サムネ … 保存済み {商品コード}.jpg を /products/ に配置。
//  ・アイキャッチ/イメージ画像 … /images/carts/eyecatch.webp・casters.webp
// ============================================================================

const SLUG = "commercial-cart-selection-guide";
const SITE_URL = "https://www.sagyou-navi.com";

export const metadata: Metadata = {
  title:
    "業務用の運搬台車の選び方｜用途別のおすすめタイプと失敗しないポイント",
  description:
    "業務用の運搬台車の選び方を用途別に解説。営業車への積み込みが多いなら折りたたみ、板ものなら平台車、静かに運ぶなら樹脂の静音タイプなど、コンテナ台車は枠内寸法の見方を解説。品番と写真から耐荷重、キャスター、材質の違いを比較できます。",
  alternates: { canonical: `${SITE_URL}/articles/${SLUG}` },
  openGraph: {
    url: `${SITE_URL}/articles/${SLUG}`,
    title:
      "業務用の運搬台車の選び方｜用途別のおすすめタイプと失敗しないポイント",
    description:
      "業務用の運搬台車の選び方を用途別に解説。折りたたみ・平台車・樹脂静音・鋼鉄製・リフターまで、運ぶ物・現場に合わせた失敗しないポイントを網羅。",
    type: "article",
    images: ["/images/carts/eyecatch.webp"],
  },
};

const UTM = "utm_source=sagyou_navi";
const IMG_BASE = "/images/carts/";
const PRODUCT_IMG = "/products/";

function withUtm(url: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return url + sep + UTM;
}
function imgUrl(code: string): string {
  return PRODUCT_IMG + code + ".jpg";
}

type Cat = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "I";
type Product = { code: string; name: string; url: string; cat: Cat; tag: string };

const PRODUCTS: Product[] = [
  { code: "167468", name: "台車 カルティオ 新型 ブラック MPK-780-BK", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/167468.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "B", tag: "樹脂・静音" },
  { code: "190475", name: "台車 カルティオ 新型 ブラック スチールストッパー付 MPK780BKSS", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/190475.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "G", tag: "ストッパー付" },
  { code: "159749", name: "カルティオビッグ 固定ハンドルタイプ ブラック MPK-900-BK", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159749.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "B", tag: "樹脂・静音" },
  { code: "160037", name: "プレス製運搬車 ハイグレード運搬車 折りたたみハンドル 301EBNU", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160037.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159936", name: "プレス製運搬車 ドンキカート 折畳ハンドル 101NJ", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159936.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "228333", name: "こまわり君（新型） 600X390 アーセナルグレー MPK-6039-DG", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/228333.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "B", tag: "樹脂・静音" },
  { code: "159715", name: "小型 カルティオミニweego 伸縮折りたたみハンドル ピンク WP-2G-P", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159715.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159755", name: "カルティオビッグ 折りたたみ回転ハンドル ブラック MPK-906F2-BK", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159755.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159719", name: "小型 カルティオミニweego 伸縮折りたたみハンドル ブルー WP-2G-B-JS", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159719.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159718", name: "小型 カルティオミニweego 伸縮折畳みハンドル ブラック WP-2G-BK-JS", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159718.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159790", name: "折りたたみ MKP樹脂製運搬車 折りたたみハンドル ブラック MKP-151U", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159790.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159789", name: "折りたたみ MKP樹脂製運搬車 折りたたみハンドル ブルー MKP-301AC-B", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159789.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159784", name: "折りたたみ MKP樹脂製運搬車 折りたたみハンドル ブラック MKP-301", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159784.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159799", name: "MKP樹脂製運搬車 片袖2段タイプ ブルー MKP-154P-B", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159799.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "C", tag: "棚付き/金網" },
  { code: "159796", name: "MKP樹脂製運搬車 片袖3段タイプ ブラック MKP-308", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159796.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "C", tag: "棚付き/金網" },
  { code: "159802", name: "MKP樹脂製運搬車 金網付両袖タイプ ブラック MKP-157", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159802.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "C", tag: "棚付き/金網" },
  { code: "159803", name: "MKP樹脂製運搬車 金網付両袖タイプ ブルー MKP-157-B", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159803.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "C", tag: "棚付き/金網" },
  { code: "159842", name: "ストッパー付き グランカート 4輪リング式ストッパー付 TP-704JKRS-4", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159842.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "G", tag: "ストッパー付" },
  { code: "159824", name: "折りたたみ グランカート 折りたたみハンドル TP-701U", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159824.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159932", name: "樹脂台車 アクロキャリー 折畳収納BOX付 ピンク AC-1-P-THB", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159932.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159931", name: "樹脂台車 アクロキャリー 折畳収納BOX付 ブラック AC-1-BK-THB", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159931.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159945", name: "プレス製運搬車 ドンキカート 折畳ハンドル 301NKB", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159945.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "159946", name: "プレス製運搬車 ドンキカート 折畳ハンドル 101NJKHB4S", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/159946.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "160039", name: "プレス製運搬車 ハイグレード運搬車 固定ハンドルストッパー付 316SEBN", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160039.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "G", tag: "ストッパー付" },
  { code: "160041", name: "プレス製運搬車 ハイグレード省音運搬車 折りたたみハンドル T101SGY", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160041.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "A", tag: "折りたたみ" },
  { code: "160117", name: "鋼鉄製運搬車 固定ハンドルタイプ OH-3", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160117.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "F", tag: "鋼鉄製" },
  { code: "160118", name: "鋼鉄製運搬車 固定ハンドルタイプ OH-2", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160118.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "F", tag: "鋼鉄製" },
  { code: "160109", name: "樹脂製運搬車 グランカート サイレント サイドハンドルタイプ TPX-710", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160109.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "B", tag: "樹脂・静音" },
  { code: "160110", name: "樹脂製運搬車 グランカート サイレント サイドハンドルタイプ TPX-810", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160110.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "B", tag: "樹脂・静音" },
  { code: "160128", name: "鋼鉄製運搬車 固定ハンドルタイプ OH-1LR", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160128.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "F", tag: "鋼鉄製" },
  { code: "160127", name: "鋼鉄製運搬車 固定ハンドルタイプ OH-1R", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160127.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "F", tag: "鋼鉄製" },
  { code: "160129", name: "鋼鉄製運搬車 固定ハンドルタイプ OH-23P", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160129.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "F", tag: "鋼鉄製" },
  { code: "213545", name: "伸縮式コンテナ台車 枠内長さ595〜695×幅395〜495mm スチール製 FCD-4060", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/213545.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "D", tag: "コンテナ" },
  { code: "213533", name: "伸縮式コンテナ台車 枠内長さ495〜595×幅295〜395mm ストッパー付 FCD-3050-S", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/213533.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "D", tag: "コンテナ" },
  { code: "160271", name: "折りたたみコンテナ用ドーリー OCドーリー OCD-50AN-B", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160271.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "D", tag: "コンテナ" },
  { code: "160518", name: "平台車 樹脂製平台車 グランカート 4輪自在タイプ TP-715J", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160518.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "E", tag: "平台車" },
  { code: "160159", name: "ストッパー付き 平台車 鋼鉄製 ロックストッパー付 PHT-8045H-150SS", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160159.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "E", tag: "平台車" },
  { code: "160341", name: "平台車 樹脂製平台車 ルートバン オール自在タイプ グリーン MP-500J", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/160341.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "E", tag: "平台車" },
  { code: "168790", name: "ハンドパレットトラック 1.5t用 L850×W520mm 軽量 THPT15-85-52S", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/168790.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
  { code: "168806", name: "ハンドパレットトラック 3t用 L1220×W680mm THP-30-612", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/168806.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
  { code: "168636", name: "コゾウリフター フォーク式 500kg H50〜1470mm BEA-H500-15-5H", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/168636.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
  { code: "168565", name: "ハンドリフター 手動 80kg 400×720 高揚程型 オレンジ HLFA-S80W", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/168565.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
  { code: "168558", name: "作業台リフター 手動 120kg 350×570 ハンドルレス オレンジ HLLA-S120", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/168558.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
  { code: "216490", name: "ドラム缶運搬車 300kg 600X328XH1550 HT-67N", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/216490.html?sc_i=shopping-pc-web-category-storeitm-rsltlst-img&ea=", cat: "I", tag: "重量/パレット" },
];
const byCat = (c: Cat) => PRODUCTS.filter((p) => p.cat === c);

const CTA = {
  main:      { label: "運搬台車の一覧を見る",           url: "https://store.shopping.yahoo.co.jp/signcity-yshop/b1bfc8c2c2.html" },
  fold:      { label: "折りたたみ台車の一覧を見る",     url: "https://store.shopping.yahoo.co.jp/signcity-yshop/c0dea4eaa4.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  resin:     { label: "樹脂製台車の一覧を見る",         url: "https://store.shopping.yahoo.co.jp/signcity-yshop/bcf9bbe9c0.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  mesh:      { label: "金網台車（カゴ）の一覧を見る",   url: "https://store.shopping.yahoo.co.jp/signcity-yshop/b6e2ccd6c2.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  container: { label: "コンテナ台車の一覧を見る",       url: "https://store.shopping.yahoo.co.jp/signcity-yshop/25a53a5fa3b.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  flat:      { label: "平台車の一覧を見る",             url: "https://store.shopping.yahoo.co.jp/signcity-yshop/cabfc2e6bc.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  steel:     { label: "鋼鉄製台車の一覧を見る",         url: "https://store.shopping.yahoo.co.jp/signcity-yshop/b9ddc5b4c0.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  stopper:   { label: "ストッパー付き台車の一覧を見る", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/a5b9a5c8a5.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  caster:    { label: "キャスター・オプションの一覧を見る", url: "https://store.shopping.yahoo.co.jp/signcity-yshop/3aa25e5a5da.html?view=grid&prom=1&sc_i=shopping-pc-web-category-storeitm-cat_nrw-slctc" },
  handpallet:{ label: "ハンドパレットの一覧を見る",     url: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?aq=&oq=&storeid=signcity-yshop&strcid=c8c2c1f7b5&p=%E3%83%8F%E3%83%B3%E3%83%89%E3%83%91%E3%83%AC%E3%83%83%E3%83%88&sc_i=shopping-pc-web-category-storesg-h_srch-srchbtn-sgstfrom-category-storeitm-h_srch-srchbox" },
  handlifter:{ label: "ハンドリフターの一覧を見る",     url: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?aq=&oq=&storeid=signcity-yshop&strcid=c8c2c1f7b5&p=%E3%83%8F%E3%83%B3%E3%83%89%E3%83%AA%E3%83%95%E3%82%BF%E3%83%BC&sc_i=shopping-pc-web-category-storesg-h_srch-srchbtn-sgstfrom-category-storeitm-h_srch-srchbox" },
  kozou:     { label: "コゾウリフターの一覧を見る",     url: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?aq=&oq=&storeid=signcity-yshop&strcid=c8c2c1f7b5&p=%E3%82%B3%E3%82%BE%E3%82%A6%E3%83%AA%E3%83%95%E3%82%BF%E3%83%BC&sc_i=shopping-pc-web-category-storesg-h_srch-srchbtn-sgstfrom-category-storeitm-h_srch-srchbox" },
};

function ProductCard({ p }: { p: Product }) {
  const destination = p.url.split("?")[0];
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
      <SafetyGuideLink article={SLUG} placement={"image-yahoo-"+p.code} destination={destination} sponsored
        className="group relative block aspect-square w-full overflow-hidden bg-white">
        <Image src={imgUrl(p.code)} alt={p.name+"をYahoo!店で見る"} fill sizes="(min-width:1024px) 264px, (min-width:640px) 30vw, 45vw"
          className="object-contain p-2 transition-transform duration-200 group-hover:scale-105" />
        <span className="absolute left-1.5 top-1.5 rounded bg-gray-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white">{p.tag}</span>
      </SafetyGuideLink>
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
        <h4 className="text-sm font-bold leading-6 text-gray-900 [overflow-wrap:anywhere]">{p.name}</h4>
        <SafetyGuideLink article={SLUG} placement={"button-yahoo-"+p.code} destination={destination} sponsored
          className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-yellow-400 px-1 py-2 text-center text-[13px] font-bold text-gray-950 hover:bg-yellow-300">
          Yahoo!店で見る ↗
        </SafetyGuideLink>
      </div>
    </div>
  );
}
function CatGrid({ cat }: { cat: Cat }) {
  return (
    <div data-field-panel="" className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {byCat(cat).map((p) => (<ProductCard key={p.code} p={p} />))}
    </div>
  );
}
function PrimaryCta({ label, url }: { label: string; url: string }) {
  return (
    <a href={withUtm(url)} target="_blank" rel="noopener noreferrer sponsored"
       className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-4 text-base font-bold text-white shadow-sm transition-colors hover:bg-gray-700 sm:w-auto">
      {label}<span aria-hidden className="text-lg">→</span>
    </a>
  );
}
function SubCta({ label, url }: { label: string; url: string }) {
  return (
    <a href={withUtm(url)} target="_blank" rel="noopener noreferrer sponsored"
       className="inline-flex items-center justify-center gap-1 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900 hover:bg-gray-50">
      {label}<span aria-hidden>›</span>
    </a>
  );
}
function UseCase({ id, title, children, cat, cta }: { id: string; title: string; children: ReactNode; cat: Cat; cta: { label: string; url: string } }) {
  return (
    <div className="mt-8">
      <h3 id={id} className="scroll-mt-24 text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">{children}</p>
      <CatGrid cat={cat} />
      <div className="mt-4"><SubCta label={cta.label} url={cta.url} /></div>
    </div>
  );
}
function SectionH2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-24 border-l-4 border-gray-900 pl-3 text-xl font-bold text-gray-900 sm:text-2xl">{children}</h2>
  );
}

const FAQ = [
  {q:"4輪とも同じキャスターを買えば交換できますか？",a:"台車によっては自在輪と固定輪を組み合わせています。本体の型式と前後左右の位置、取付寸法、ストッパーの有無を確認します。"},
  { q: "50Lのオリコンなら、どのコンテナ台車にも載りますか？", a: "容量が同じでも底の形が異なります。専用品は適合品番で、伸縮式は箱の底の外寸と枠内寸法で選び、四隅の収まりを確認します。" },
  { q: "運搬台車の耐荷重はどう選べばよいですか？", a: "荷物と容器の重さを合わせて、メーカーの許容荷重と使用条件を確認します。均等荷重の数値だけでは、偏った積載や段差での衝撃に耐えられるかは判断できません。" },
  { q: "樹脂製と鋼鉄製、どちらがいいですか？", a: "軽くて静かで錆びにくい樹脂製は、屋内・店舗・オフィス・食品や医療現場に向きます。強度・耐久を最優先する屋外作業や重量物には鋼鉄製が向きます。運ぶ物・使う場所・静音性の優先度で選び分けてください。" },
  { q: "静かに運びたい場合のポイントは？", a: "キャスターの材質が重要です。ウレタンや弾性樹脂のキャスター、静音設計(サイレント)の台車を選ぶと走行音を抑えられます。夜間作業やオフィス・病院など静音性が求められる現場では『サイレント』表記の樹脂台車が適しています。" },
  { q: "折りたたみ台車のメリットは？", a: "ハンドルを畳めるため、営業車やワゴンへの積み込み・降ろしが多い用途や、使わないときの収納に便利です。伸縮ハンドルや小型タイプなら、車載や狭い通路での取り回しも快適です。" },
  { q: "パレットや重量物を持ち上げて運ぶには？", a: "パレット荷物にはハンドパレットトラック、作業台への高さ合わせにはハンドリフター・コゾウリフターが適します。ドラム缶専用の運搬車もあります。荷姿と重量、必要な揚程(持ち上げ高さ)で選びましょう。" },
  { q: "キャスターは後から交換できますか？", a: "機種によります。メーカー指定の対応品番を確認し、取付穴の間隔、車輪径、全高、ストッパーの有無を照合してください。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: `${SITE_URL}/articles` },
    {
      "@type": "ListItem",
      position: 3,
      name: "業務用の運搬台車の選び方",
      item: `${SITE_URL}/articles/${SLUG}`,
    },
  ],
};

export default function CartSelectionArticle() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 text-gray-900 sm:px-6">
      <article className="[overflow-wrap:anywhere] [line-break:strict]">
        <nav aria-label="パンくず" className="mb-4 text-xs text-gray-500">
          <Link href="/" className="hover:underline">
            作業用品ナビ
          </Link>
          {" ＞ "}
          <Link href="/articles" className="hover:underline">
            記事一覧
          </Link>
          {" ＞ "}
          <span>運搬台車の選び方</span>
        </nav>

        <header>
          <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
            業務用の運搬台車の選び方｜用途別のおすすめタイプと失敗しないポイント
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            台車選びで最初に確かめたいのは、いちばん重い荷物と、いちばん大きい荷物です。
            同じ箱を繰り返し運ぶなら底の四隅を支えるコンテナ台車、段ボールと資材を一緒に運ぶなら平らな荷台と持ち手がある台車が候補です。
            そのうえで、通路の曲がり角、床の継ぎ目、車に載せるときの収納寸法を確認します。
          </p>
          <p className="mt-2 text-xs text-gray-400">2027年1月2日更新</p>
        </header>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
          <Image width={1600} height={900} sizes="(min-width:1152px) 1104px, 100vw" preload src={IMG_BASE + "eyecatch.webp"} alt="業務用運搬台車の選び方（用途別）" className="aspect-[16/9] w-full object-cover" />
        </div>

        <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-semibold text-gray-900">品番が決まっている方は、グループ運営のサインシティYahoo!店で探せます。</p>
          <div className="mt-3"><PrimaryCta label={CTA.main.label} url={CTA.main.url} /></div>
        </div>

        <nav className="mt-8 rounded-lg border border-gray-200 bg-white p-4">
          <p className="mb-2 text-sm font-bold text-gray-900">この記事でわかること</p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-gray-700">
            <li><a className="hover:underline" href="#types">運搬台車の主なタイプ（全体像）</a></li>
            <li><a className="hover:underline" href="#usecase">運ぶ物と使う場所から台車を選ぶ</a></li>
            <li><a className="hover:underline" href="#lifter">重量物・パレットにはリフター系</a></li>
            <li><a className="hover:underline" href="#points">選び方の5つのチェックポイント</a></li>
            <li><a className="hover:underline" href="#faq">よくある質問（FAQ）</a></li>
          </ol>
        </nav>

        <SectionH2 id="types">運搬台車の主なタイプ（全体像）</SectionH2>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          業務用の運搬台車は、大きく次のタイプに分かれます。まずは全体像をつかみ、次章の用途別ガイドで自分に合うものを絞り込みましょう。
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-900 text-white">
              <tr><th className="px-3 py-2 font-semibold">タイプ</th><th className="px-3 py-2 font-semibold">特徴</th><th className="px-3 py-2 font-semibold">向いている用途</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
              <tr><td className="px-3 py-2 font-bold">折りたたみ台車</td><td className="px-3 py-2">ハンドルを畳めて収納・車載しやすい</td><td className="px-3 py-2">営業車で現場を回る／積み込みが多い</td></tr>
              <tr><td className="px-3 py-2 font-bold">樹脂・静音台車</td><td className="px-3 py-2">軽量・静か・錆びにくい</td><td className="px-3 py-2">店舗・オフィス・屋内・夜間</td></tr>
              <tr><td className="px-3 py-2 font-bold">棚付き・金網台車</td><td className="px-3 py-2">段・かごで小物や部品を仕分け</td><td className="px-3 py-2">部品搬送・ピッキング・落下防止</td></tr>
              <tr><td className="px-3 py-2 font-bold">コンテナ台車</td><td className="px-3 py-2">折コン・箱をのせて運ぶ土台</td><td className="px-3 py-2">箱物・折りたたみコンテナの運搬</td></tr>
              <tr><td className="px-3 py-2 font-bold">平台車</td><td className="px-3 py-2">低床・ハンドルなしで自在に押し引き</td><td className="px-3 py-2">板もの・長尺・大きな面のもの</td></tr>
              <tr><td className="px-3 py-2 font-bold">鋼鉄製台車</td><td className="px-3 py-2">高強度・高耐久</td><td className="px-3 py-2">屋外・重量物・ハードな現場</td></tr>
              <tr><td className="px-3 py-2 font-bold">リフター/パレット系</td><td className="px-3 py-2">パレットの移動・高さ合わせ</td><td className="px-3 py-2">パレット・重量物・段積み</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-5"><PrimaryCta label={CTA.main.label} url={CTA.main.url} /></div>

        <SectionH2 id="usecase">運ぶ物と使う場所から台車を選ぶ</SectionH2>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          ここからは「こんな使い方ならこれ」という具体例で選び方を紹介します。あてはまるシーンから読んでみてください。
        </p>

        <UseCase id="uc-fold" title="① 営業車への積み込みが多い・収納したい → 折りたたみ台車" cat="A" cta={CTA.fold}>
          現場を車で回る職人さんや、使わないときはコンパクトに片付けたい方には、ハンドルを畳める折りたたみ台車が最適です。
          伸縮ハンドルや小型タイプなら車載も省スペースで、狭い通路の取り回しも快適。積み降ろしの多い業務ほど効いてきます。
        </UseCase>

        <UseCase id="uc-resin" title="② 店舗・オフィス・屋内で静かに運びたい → 樹脂・静音台車" cat="B" cta={CTA.resin}>
          軽くて静かで錆びにくい樹脂製は、屋内・バックヤード・オフィス移動や、夜間・早朝の作業に向きます。
          走行音を抑えたい現場では「サイレント」設計のタイプを選ぶと、周囲に配慮しながらスムーズに運べます。
        </UseCase>

        <UseCase id="uc-shelf" title="③ 部品・小物を仕分けて運ぶ → 棚付き・金網台車" cat="C" cta={CTA.mesh}>
          袖（棚）付きや金網付きのタイプは、部品や小物を段ごとに整理でき、金網が荷崩れ・落下を防ぎます。
          ピッキングや工程間の部品搬送など、複数の物をまとめて安全に運びたい場面で活躍します。
        </UseCase>

        <UseCase id="uc-container" title="④ 箱・折りたたみコンテナを運ぶ → コンテナ台車" cat="D" cta={CTA.container}>
          箱の型番が決まっていれば専用ドーリー、複数の大きさに合わせて調整したい場合は伸縮式を比較します。
          商品名の寸法と、実際に箱が入る「枠内寸法」は異なる場合があります。例えばFCD-3050-Sの枠内幅は最大395mm。幅400mmの底は入りません。
          <Link href="/articles/container-dolly-inner-size" className="mt-3 block font-bold text-emerald-900 underline">底の測り方と、伸縮式16品番の枠内寸法を見る →</Link>
          <SafetyGuideLink article={SLUG} sponsored placement="field-read-14" destination="https://search.rakuten.co.jp/search/mall/%E4%BC%B8%E7%B8%AE%E5%BC%8F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E5%8F%B0%E8%BB%8A/?sid=431961" className="mt-3 inline-block rounded-lg border border-red-800 p-3 font-bold text-red-900">楽天市場店で伸縮式台車を比較する ↗</SafetyGuideLink>
        </UseCase>

        <UseCase id="uc-flat" title="⑤ 板もの・長尺・大きな面のものを運ぶ → 平台車" cat="E" cta={CTA.flat}>
          合板・パネル・建材などの板ものや長尺物には、低床でハンドルのない平台車が向きます。
          4輪自在タイプなら方向転換も自在で、大きくかさばる荷物を安定して押し引きできます。
        </UseCase>

        <UseCase id="uc-steel" title="⑥ 屋外・重量物・ハードな現場 → 鋼鉄製台車" cat="F" cta={CTA.steel}>
          強度と耐久を最優先するなら鋼鉄製。屋外作業や重量物の運搬、酷使される現場でも安心して使えます。
          固定ハンドルタイプはシンプルで頑丈。長く使い込む定番として選ばれています。
        </UseCase>

        <UseCase id="uc-stopper" title="⑦ 平らな場所で荷物を積み下ろす → ストッパー付き台車" cat="G" cta={CTA.stopper}>
          ストッパーを使う場合も、台車が勝手に動き出さない平らで安定した場所を選びます。傾斜や凹凸がある場所で停めるための装置としては使わないでください。
          例えば、<a className="underline" href="https://image.trusco-sterra2.com/pdf/torisetsu/MPK780SS_8000__TS.pdf">カルティオ用スチールストッパーの取扱説明書（PDF）</a>でも、坂道など不安定な路面での使用は認められていません。
        </UseCase>

        <SectionH2 id="lifter">重量物・パレットには「持ち上げて運ぶ」リフター系</SectionH2>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          パレットごと移動する場合はフォークの幅や長さを、作業台の高さまで上げる場合は必要な揚程を確認します。
          使用可能な床面や、荷物を上げた状態で移動できるかどうかは機種の取扱説明書で確認してください。
        </p>
        <CatGrid cat="I" />
        <div className="mt-5 flex flex-wrap gap-2">
          <SubCta label={CTA.handpallet.label} url={CTA.handpallet.url} />
          <SubCta label={CTA.handlifter.label} url={CTA.handlifter.url} />
          <SubCta label={CTA.kozou.label} url={CTA.kozou.url} />
        </div>

        <SectionH2 id="points">選び方の5つのチェックポイント</SectionH2>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          用途のイメージが固まったら、次の5点で具体的な機種を絞り込みます。ここを外すと「重い物が載らない」「うるさい」「段差で使えない」といった失敗につながります。
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
          <Image width={1600} height={900} sizes="(min-width:1152px) 1104px, 100vw" src={IMG_BASE + "casters.webp"} alt="台車のキャスターの種類（自在・固定・材質・径）" className="aspect-[16/9] w-full object-cover" />
        </div>

        <div className="mt-6 space-y-3">
          <div className="rounded-lg border border-gray-200 bg-white p-4"><p className="text-sm font-bold text-gray-900">1. 耐荷重</p><p className="mt-1 text-sm leading-relaxed text-gray-700">箱を含めた総重量を確認。均等荷重は、荷台に重さを均一にかけた場合の値です。荷物を片側に寄せないでください。</p></div>
          <div className="rounded-lg border border-gray-200 bg-white p-4"><p className="text-sm font-bold text-gray-900">2. 材質（樹脂／鋼鉄）</p><p className="mt-1 text-sm leading-relaxed text-gray-700">屋内・静音・軽量なら樹脂、屋外・重量・耐久なら鋼鉄。食品・医療は錆びにくい樹脂が無難。</p></div>
          <div className="rounded-lg border border-gray-200 bg-white p-4"><p className="text-sm font-bold text-gray-900">3. キャスター（材質・径・自在/固定・静音）</p><p className="mt-1 text-sm leading-relaxed text-gray-700">ウレタン等は静かで床を傷つけにくい。径が大きいほど段差に強い。自在＋固定の組合せで直進安定。摩耗時は交換も可能。</p></div>
          <div className="rounded-lg border border-gray-200 bg-white p-4"><p className="text-sm font-bold text-gray-900">4. ハンドル形状（固定／折りたたみ／なし）</p><p className="mt-1 text-sm leading-relaxed text-gray-700">積み込み・収納が多いなら折りたたみ、板ものはハンドルなしの平台車が使いやすい。</p></div>
          <div className="rounded-lg border border-gray-200 bg-white p-4"><p className="text-sm font-bold text-gray-900">5. サイズ・安全機構</p><p className="mt-1 text-sm leading-relaxed text-gray-700">荷物が収まる荷台寸法と、通路を曲がれる車体寸法の両方を確認します。積み下ろしは平らで安定した場所で行います。</p></div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-gray-700 sm:text-base">
          キャスターの交換では、台車の型番とメーカー指定の交換品番を先に確認します。車輪径が同じでも取付穴の間隔や取付高さが違うと使えません。ストッパーの有無と、自在輪か固定輪かも照合してください。
        </p>
        <p className="my-4 leading-8">例えば直径100mmの車輪でも、プレス製台車用の100JCは取付穴が70×70mmの正方形、MKP樹脂台車用のEJS-100は82×40mmの長方形です。車輪の横からの写真だけで選びにくいときは、荷台の型式から交換部品の図面を探します。</p>
        <NextGuide slug="cart-caster-hole-pitch">交換用キャスター12品番と取付穴の測り方を見る</NextGuide>
        <div className="mt-4"><SubCta label={CTA.caster.label} url={CTA.caster.url} /></div>

        <SectionH2 id="faq">よくある質問（FAQ）</SectionH2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f, i) => (
            <details key={i} className="group rounded-lg border border-gray-200 bg-white p-4">
              <summary className="cursor-pointer list-none text-sm font-bold text-gray-900 marker:hidden"><span className="mr-2 text-gray-500">Q.</span>{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-gray-700"><span className="mr-2 font-bold text-gray-500">A.</span>{f.a}</p>
            </details>
          ))}
        </div>

        <SectionH2 id="summary">まとめ</SectionH2>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          業務用の運搬台車は、<strong className="font-bold">「運ぶ物」と「使う場所」から用途を決め、耐荷重・材質・キャスター・ハンドルで絞り込む</strong>のが失敗しないコツです。
          コンテナを運ぶときは、商品名の数字だけで選ばず、箱の底と枠内の寸法まで照合します。

        </p>
        <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="text-base font-bold text-gray-900">用途に合う運搬台車を探す</p>
          <div className="mt-4"><PrimaryCta label={CTA.main.label} url={CTA.main.url} /></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <SubCta label={CTA.fold.label} url={CTA.fold.url} />
            <SubCta label={CTA.flat.label} url={CTA.flat.url} />
            <SubCta label={CTA.container.label} url={CTA.container.url} />
            <SubCta label={CTA.steel.label} url={CTA.steel.url} />
            <SubCta label={CTA.resin.label} url={CTA.resin.url} />
            <SubCta label={CTA.caster.label} url={CTA.caster.url} />
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context":"https://schema.org","@type":"Article", headline:metadata.title, description:metadata.description,
          datePublished:"2026-08-03", dateModified:"2027-01-02", image:SITE_URL+"/images/carts/eyecatch.webp",
          mainEntityOfPage:SITE_URL+"/articles/"+SLUG, author:{"@type":"Organization",name:"作業用品ナビ編集部"},
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      </article>
      </main>
      <SiteFooter />
    </>
  );
}
