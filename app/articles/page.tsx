import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { fieldGuide } from "@/lib/field-guides";
import { ArticleFinder } from "@/components/work/article-finder";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
} from "lucide-react";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { ARTICLES, type Article } from "@/lib/articles";

const listMetadata: Metadata = {
  alternates: { canonical: "/articles" },
  title: "記事一覧｜作業用品の選び方・比較・使い方",
  description:
    "安全用品や工具、台車、防災備蓄、暑さ・寒さ対策の記事を用途や品名から検索できます。工場、倉庫、工事現場、イベントの手配担当者向け。",
  openGraph: {
    url: "/articles",
    images: ["/images/top/hero.jpg"],
    title: "記事一覧｜作業用品の選び方・比較・使い方",
    description:
      "作業用品の選び方・違い・使い方を解説する記事一覧です。",
    type: "website",
  },
};

const categoryStyles: Record<
  Article["category"],
  { badge: string; filter: string }
> = {
  guide: {
    badge: "bg-category-guide-bg text-category-guide",
    filter: "bg-foreground text-brand",
  },
  compare: {
    badge: "bg-category-compare-bg text-category-compare",
    filter: "bg-foreground text-white",
  },
  howto: {
    badge: "bg-category-howto-bg text-accent-amber-foreground",
    filter: "bg-brand text-foreground",
  },
};

const categoryFilters: { key: "all" | Article["category"]; label: string }[] =
  [
    { key: "all", label: "すべて" },
    { key: "guide", label: "選び方ガイド" },
    { key: "compare", label: "比較・違い" },
    { key: "howto", label: "使い方・コツ" },
  ];

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    if (a.available !== b.available) return a.available ? -1 : 1;
    if (a.date && b.date) return (b.updated || b.date).localeCompare(a.updated || a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });
}

function ArticleListCard({ article }: { article: Article }) {
  const styles = categoryStyles[article.category];
  const isAvailable = article.available;

  const cardInner = (
    <>
      <div className="relative h-48 w-full overflow-hidden bg-primary-light">
        {article.thumbnail ? (
          <Image
            src={article.thumbnail}
            alt={article.shortTitle}
            fill
            className={`object-cover transition ${isAvailable ? "group-hover:scale-105" : ""}`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <BookOpen className="h-12 w-12 text-primary-muted" />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${styles.badge}`}
          >
            {article.categoryLabel}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="mb-2 text-base font-bold leading-snug text-foreground group-hover:text-primary">
          {article.shortTitle}
        </h2>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.description}
        </p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {article.date && <span>{formatDate(article.updated || article.date)}{article.updated && " 更新"}</span>}
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime}で読める
            </span>
          </div>
          {isAvailable ? (
            <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-primary">
              読む
              <ArrowRight className="h-3 w-3" />
            </span>
          ) : (
            <span className="shrink-0 text-xs font-bold text-muted-foreground">
              準備中
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (!isAvailable) {
    return (
      <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-muted opacity-75">
        {cardInner}
      </article>
    );
  }

  return (
    <Link
      href={article.path}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      {cardInner}
    </Link>
  );
}

type PageProps = { searchParams: Promise<{ category?: string; q?: string | string[] }> };

function queryText(q: string | string[] | undefined) {
  return (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 80) || "";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  if (!queryText((await searchParams).q)) return listMetadata;
  return { ...listMetadata, title: "記事の検索結果", robots: { index: false, follow: true } };
}

function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase()
    .replace(/(?:パーキング|駐車場)の?案内(?:看板|板)/g, "駐車場案内板")
    .replace(/h(?:形|型)?鋼(?:一体型)?(?:付(?:き)?)?(?:仮設)?ガードレール/g, "仮設ガードレール")
    .replace(/重さ/g, "重量").replace(/交通整理灯/g, "誘導棒")
    .replace(/歩車道?分離柵/g, "歩車分離柵")
    .replace(/屋内外用|屋外用/g, "屋外").replace(/屋外(?=ケーブル|コードプロテクター)/g, "屋外 ")
    .replace(/ケーブル養生マット|コードプロテクター|ケーブルガードマット/g, "ケーブルプロテクター")
    .replace(/案内板スタンド|フロアサインスタンド|サインスタンド/g, "案内板スタンド")
    .replace(/(?:タイヤストッパー|車輪止め|輪留め)/g, "輪止め")
    .replace(/車止めステッカー/g, "車止めシール").replace(/車止めブロック/g, "車止め")
    .replace(/オイル吸着(?:マット|シート)|油吸着シート/g, "油吸着マット")
    .replace(/荷台用はしご|荷台梯子/g, "荷台はしご").replace(/トラック昇降ステップ/g, "トラックステップ")
    .replace(/踏み台/g, "踏台").replace(/泥おとし/g, "泥落とし")
    .replace(/見学ルート/g, "見学順路").replace(/シューズカバー/g, "靴カバー")
    .replace(/荷締め?ベルト|ベルト荷締機/g, "ラッシングベルト")
    .replace(/差込式/g, "差し込み式").replace(/スタッフ用ベスト/g, "スタッフベスト")
    .replace(/磁石/g, "マグネット").replace(/マグネットトレイ/g, "マグネットトレー")
    .replace(/プラスチックチェーン/g, "プラチェーン").replace(/連結パーツ/g, "ジョイント")
    .replace(/ポスター看板/g, "ポスタースタンド")
    .replace(/コーン(?:重し|ウ[ェエ]イト|ベッ[ドト])/g, "コーンベース")
    .replace(/フレコンホルダー|トン袋スタンド/g, "フレコンスタンド")
    .replace(/日よけ幕|ひよけ幕/g, "日除け幕")
    .replace(/ウェイト|ウエイト|重り|おもり/g, "重し")
    .replace(/サインキーパ(?!ー)/g, "サインキーパー")
    .replace(/空き有り?|空有り?|空あり/g, "空きあり").replace(/月ぎめ|月決め/g, "月極")
    .replace(/ホースクランプ/g, "ホースバンド").replace(/締め付け|締付け/g, "締付")
    .replace(/測量用スタッフ/g, "測量スタッフ").replace(/逆目盛り/g, "逆目盛")
    .replace(/虎テープ|トラ柄テープ/g, "トラテープ")
    .replace(/コーンバ(?!ー|[ァ-ヶ])|コーン用バー|カラーコーンバー/g, "コーンバー")
    .replace(/吊り?輪|つり輪/g, "リング").replace(/差し込み口/g, "差込口")
    .replace(/バースno\.?|バースナンバー/g, "バース番号")
    .replace(/シャッタ(?!ー)/g, "シャッター").replace(/荷捌き場|荷さばき場/g, "搬入口")
    .replace(/折り?畳みコンテナ|折りたたみコンテナ|折り?コン/g, "オリコン")
    .replace(/伸縮コンテナ台車|コンテナドーリー/g, "伸縮式コンテナ台車")
    .replace(/シェブロン板|シェブロン標示板/g, "シェブロン表示板")
    .replace(/館名板|館名看板/g, "館銘板").replace(/箱形/g, "箱型")
    .replace(/キャスタ(?!ー)/g, "キャスター").replace(/取付け?穴のピッチ|取付ピッチ/g, "取付穴ピッチ")
    .replace(/ゴミ箱/g, "ごみ箱").replace(/給水ポイント/g, "給水所")
    .replace(/六角棒レンチ|ヘックスレンチ/g, "六角レンチ")
    .replace(/コネクタ(?!ー)/g, "コネクター").replace(/穴間隔|穴の間隔|穴の中心距離/g, "穴ピッチ")
    .replace(/取付け?|取りつけ/g, "取り付け").replace(/保安燈/g, "保安灯")
    .replace(/社名入り|社名入れ/g, "社名").replace(/社用車両/g, "社用車")
    .replace(/タンカンバリケード|単管バリケート/g, "単管バリケード")
    .replace(/ウィンド(?:ー|ウ)サイン|ウインドーサイン/g, "ウインドウサイン")
    .replace(/内張り|内貼(?!り)/g, "内貼り").replace(/外張り|外貼(?!り)/g, "外貼り")
    .replace(/b山マット/g, "b山ゴムマット").replace(/タテ筋/g, "縦筋").replace(/ヨコ筋/g, "横筋")
    .replace(/スキージィ|スキージ(?!ー)/g, "スキージー").replace(/水張り/g, "水貼り")
    .replace(/工具の整理/g, "工具整理").replace(/カッティング文字/g, "切り文字")
    .replace(/虎ロープ|標識ロープ/g, "トラロープ")
    .replace(/幟旗?|のぼり旗/g, "のぼり").replace(/のぼり竿/g, "のぼりポール")
    .replace(/草刈機|草刈り機/g, "刈払機").replace(/飛石/g, "飛び石")
    .replace(/ケーブルタイ|タイラップ|インシュロック/g, "結束バンド")
    .replace(/パンチングボード/g, "パンチングパネル")
    .replace(/グリース(ニップル|ガン|ポンプ)/g, "グリス$1")
    .replace(/オール自在|四輪自在/g, "4輪自在")
    .replace(/ソケットレール/g, "ソケットホルダー")
    .replace(/工事写真用黒板|工事黒板/g, "工事用黒板").replace(/ひとり|1人/g, "一人")
    .replace(/棚番号|棚ばん/g, "棚番").replace(/棚ラベル/g, "棚札")
    .replace(/屋内安全ミラー|屋内ミラー/g, "安全ミラー").replace(/丁字路/g, "t字路")
    .replace(/すべり止めテープ|ノンスリップテープ/g, "滑り止めテープ")
    .replace(/危険予知ボード/g, "kyボード")
    .replace(/区画テープ|床用テープ/g, "ラインテープ")
    .replace(/防犯カメラ|監視カメラ/g, "監視カメラ")
    .replace(/パイロン|三角コーン|カラーコーン/g, "コーン")
    .replace(/ルーメン/g, "lm")
    .replace(/雪スコップ|雪かきスコップ/g, "雪スコ")
    .replace(/融雪剤|塩カル/g, "凍結防止剤")
    .replace(/工業扇|大型扇風機/g, "工場扇")
    .replace(/暑さ指数/g, "wbgt").replace(/熱中症/g, "暑さ")
    .replace(/ローテーティングレーザー|回転レーザー(?:レベル)?/g, "レーザーレベル")
    .replace(/グラインダ(?!ー)/g, "グラインダー").replace(/ハンドリフト/g, "ハンドパレット")
    .replace(/トラスコ/g, "trusco").replace(/工事現場|建設現場/g, "現場");
}

export default async function ArticlesIndexPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = queryText(params.q);
  const words = normalize(query).split(/\s+/);
  const filterKey = categoryFilters.find(item => item.key === params.category)?.key ?? "all";
  const available = ARTICLES.filter(a => a.available);
  const filtered = available.filter(a => {
    if (filterKey !== "all" && filterKey !== a.category) return false;
    const text = normalize([a.title, a.shortTitle, a.description, a.categoryLabel, a.slug].join(" "));
    return words.every(word => text.includes(word));
  });
  const sortedArticles = sortArticles(filtered);
  const topic = sortedArticles.length === 1 ? fieldGuide(sortedArticles[0].slug) : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1 bg-gradient-to-b from-primary-light/30 via-background to-background">
        <nav className="mx-auto max-w-6xl px-4 pt-8 pb-4 text-sm text-muted-foreground md:px-6">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary">
                トップ
              </Link>
            </li>
            <li>
              <ChevronRight className="inline h-4 w-4" />
            </li>
            <li className="text-foreground">記事一覧</li>
          </ol>
        </nav>

        <header id="find" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-5 md:px-6">
          <h1 className="mb-5 text-2xl font-black tracking-tight text-foreground md:text-4xl">作業用品ガイド・記事一覧</h1>
          <div className="max-w-2xl"><ArticleFinder query={query} category={filterKey} /></div>
        </header>

        <section aria-label="記事の種類" className="mx-auto max-w-6xl px-4 pb-6 md:px-6">
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((item) => {
              const filter = new URLSearchParams();
              if (query) filter.set("q", query);
              if (item.key !== "all") filter.set("category", item.key);
              const href = "/articles" + (filter.size ? "?" + filter : "") + "#find";
              const isActive = filterKey === item.key;
              const filterStyle =
                item.key !== "all"
                  ? categoryStyles[item.key].filter
                  : "bg-primary text-primary-foreground";
              return (
                <Link
                  key={item.key}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    isActive
                      ? `${filterStyle} shadow-sm`
                      : "border border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
          <div className="mb-5 flex flex-wrap items-baseline gap-3 leading-7">
            <p className="break-all font-bold">{query && "「" + query + "」の検索結果　"}{sortedArticles.length}件 <span className="text-sm font-normal text-slate-600">／ 全{available.length}件</span></p>
            {(query || filterKey !== "all") && <Link className="text-sm text-emerald-800 underline" href="/articles#find">条件をクリア</Link>}
          </div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-emerald-950">
            <span className="text-sm font-semibold">{topic?.title ?? "数量や納期をまとめて相談したい方へ"}</span>
            <SafetyGuideLink destination={topic?.destination ?? "https://gc-anzen.com/"} article="articles" sponsored={!!topic?.storeLabel}
              placement={topic ? "result-" + sortedArticles[0].slug : "index-consult"}
              className="inline-flex min-h-11 items-center rounded-lg bg-[#104637] px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800">
              {topic?.action ?? "グリーンクロスの相談窓口を見る"} ↗
            </SafetyGuideLink>
          </div>
          {sortedArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sortedArticles.map((article) => (
                <ArticleListCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card/80 px-6 py-16 text-center">
              <BookOpen className="mx-auto mb-3 h-10 w-10 text-primary-muted" />
              <p className="text-sm text-muted-foreground">
                条件に合う記事が見つかりませんでした。品名だけにするか、記事の種類を「すべて」にしてお試しください。
              </p>
              <Link
                href="/articles"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                すべての記事を見る
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
