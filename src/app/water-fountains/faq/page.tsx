import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { faqs } from "@/data/faqs";
import { waterGuideBySlug } from "@/data/guides";
import { OPEN_GRAPH_IMAGE } from "@/lib/site";

export const metadata: Metadata = { title: "循環式ペット給水器のFAQ", description: "水交換、フィルター、ポンプ清掃、停電、材質、多頭飼いなど購入前の疑問。", alternates: { canonical: "/water-fountains/faq" }, openGraph: { url: "/water-fountains/faq", title: "循環式ペット給水器のFAQ", images: [OPEN_GRAPH_IMAGE] } };

const relatedGuides = ["filter-replacement", "pump-cleaning", "placement"].map((slug) => waterGuideBySlug(slug)).filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));

export default function FaqPage() {
  return <main><JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} /><section className="page-hero"><div className="narrow"><p className="eyebrow">FAQ</p><h1>購入前によくある疑問</h1></div></section><section className="section"><div className="narrow rich">{faqs.map(([q, a]) => <section key={q}><h2>{q}</h2><p>{a}</p></section>)}<section><h2>関連ガイド</h2><div className="condition-grid">{relatedGuides.map((guide) => <Link className="condition-card" href={`/water-fountains/guides/${guide.slug}`} key={guide.slug}><h3>{guide.title}</h3><p>{guide.description}</p><span>確認する →</span></Link>)}</div></section><p className="notice">健康状態に関する個別判断や診断は行いません。心配な症状がある場合は獣医師へ相談してください。</p></div></section></main>;
}
