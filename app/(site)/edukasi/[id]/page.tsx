import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/ui/AppIcon";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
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
    <div className="pb-12 sm:pb-16">
      <div className="page-container pt-6 sm:pt-8">
        <Link
          href="/edukasi"
          className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-leaf transition-colors duration-200 hover:text-forest"
        >
          <AppIcon name="chevron-left" className="h-4 w-4" />
          Kembali ke Edukasi
        </Link>

        <div className="mt-5 max-w-3xl">
          <CategoryBadge category={article.category} />
          <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-forest sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="page-container mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <article className="max-w-3xl space-y-5 text-base leading-relaxed text-forest/85 sm:text-lg sm:leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>

        {article.key_stat ? (
          <aside className="h-fit rounded-[1.5rem] bg-fox/15 p-6">
            <AppIcon name="sparkles" className="h-5 w-5 text-fox-deep" />
            <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-forest">
              {article.key_stat}
            </p>
            {article.source_note ? (
              <p className="mt-3 text-xs leading-relaxed text-forest/70">
                {article.source_note}
              </p>
            ) : null}
          </aside>
        ) : null}
      </div>

      {article.source_note ? (
        <div className="page-container mt-8">
          <p className="max-w-3xl border-t border-forest/10 pt-4 text-xs leading-relaxed text-forest/70">
            Catatan sumber: {article.source_note}
          </p>
        </div>
      ) : null}
    </div>
  );
}
