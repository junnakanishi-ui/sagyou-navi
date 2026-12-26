import { SafetyGuideLink } from "./safety-guide-link";
import { fieldGuide } from "@/lib/field-guides";

export function FieldConsult({ slug, title, text, label }: {
  slug: string; title: string; text: string; label: string;
}) {
  const topic = fieldGuide(slug);
  if (!topic) return null;
  return (
    <aside data-field-panel="" className="my-7 rounded-xl border border-emerald-800/20 bg-[#f2f7f4] p-5 text-emerald-950 sm:p-6">
      <p className="text-xs font-bold tracking-wide text-emerald-800">グリーンクロスの法人向けサービス</p>
      <p className="mt-2 text-xl font-black leading-relaxed">{title}</p>
      <p className="mt-2 text-base leading-7">{text}</p>
      <SafetyGuideLink article={slug} destination={topic.destination} placement="guide-consult"
        className="mt-4 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#104637] px-5 py-3 text-center text-base font-bold text-white no-underline hover:bg-emerald-800">
        {label} ↗
      </SafetyGuideLink>
    </aside>
  );
}
