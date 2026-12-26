import Link from "next/link";
import { Search } from "lucide-react";

export function ArticleFinder({ query = "", category = "all", home = false }: {
  query?: string; category?: string; home?: boolean;
}) {
  return <div>
    <form role="search" action="/articles#find" method="get" className="flex gap-2">
      {category !== "all" && <input type="hidden" name="category" value={category} />}
      <input name="q" type="search" aria-label="用品名や用途で記事を検索" maxLength={80} defaultValue={query}
        placeholder="例　融雪剤、工場扇、台車"
        className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-950 focus:outline-2 focus:outline-emerald-700" />
      <button className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-foreground px-4 font-bold text-brand hover:bg-emerald-900">
        <Search size={18} aria-hidden />検索
      </button>
    </form>
    <nav aria-label="用途から記事を絞る" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm leading-6">
      {(home ? ["融雪剤", "防寒", "レンタル", "熱中症"] : ["融雪剤", "防寒", "レンタル", "熱中症", "安全靴", "防災", "台車"]).map(q =>
        <Link key={q} prefetch={false} className="font-semibold text-emerald-800 underline underline-offset-4" href={"/articles?q=" + encodeURIComponent(q) + "#find"}>{q}</Link>)}
    </nav>
  </div>;
}
