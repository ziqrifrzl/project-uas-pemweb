import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/ui/AppIcon";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { getArticleById } from "@/lib/data";

type ArticlePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticleById(id);

  return {
    title: article ? article.title : "Artikel tidak ditemukan",
  };
}

export default async function ArtikelDetailPage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = await getArticleById(id);

  if (!article) {
    notFound();
  }

  const paragraphs = article.body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8 md:pt-10">
      <Link
        href="/edukasi"
        className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-leaf transition-colors duration-300 hover:text-forest"
      >
        <AppIcon name="chevron-left" className="h-4 w-4" />
        Kembali ke Edukasi
      </Link>

      <GlassPanel className="mt-4 p-6 sm:p-10">
        <CategoryBadge category={article.category} />
        <h1 className="mt-3 max-w-3xl font-sans text-3xl leading-tight text-forest sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest/80">
          {article.summary}
        </p>

        {article.key_stat ? (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream/60 p-4">
            <AppIcon
              name="sparkles"
              className="mt-0.5 h-5 w-5 shrink-0 text-leaf"
            />
            <div>
              <p className="text-sm font-semibold leading-relaxed text-forest">
                {article.key_stat}
              </p>
              {article.source_note ? (
                <p className="mt-1 text-xs leading-relaxed text-forest/75">
                  {article.source_note}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </GlassPanel>

      <GlassPanel className="mt-4 p-6 sm:p-10">
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-forest/85">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {article.source_note ? (
          <p className="mt-6 border-t border-forest/10 pt-4 text-xs leading-relaxed text-forest/75">
            Catatan sumber: {article.source_note}
          </p>
        ) : null}
      </GlassPanel>
    </div>
  );
}
