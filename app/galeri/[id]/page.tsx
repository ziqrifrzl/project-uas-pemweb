import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TutorialDetail } from "@/components/galeri/TutorialDetail";
import { getTutorialById } from "@/lib/data";

type TutorialPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: TutorialPageProps): Promise<Metadata> {
  const { id } = await params;
  const tutorial = await getTutorialById(id);

  return {
    title: tutorial ? tutorial.title : "Tutorial tidak ditemukan",
  };
}

export default async function TutorialPage({ params }: TutorialPageProps) {
  const { id } = await params;
  const tutorial = await getTutorialById(id);

  if (!tutorial) {
    notFound();
  }

  return <TutorialDetail tutorial={tutorial} />;
}
