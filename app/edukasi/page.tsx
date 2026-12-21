import type { Metadata } from "next";
import { EdukasiClient } from "@/components/edukasi/EdukasiClient";
import { getArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Edukasi",
  description:
    "Artikel dan fakta interaktif tentang pemilahan sampah organik, anorganik, dan B3, lengkap dengan kalkulator timbulan sampah.",
};

export default async function EdukasiPage() {
  const articles = await getArticles();
  return <EdukasiClient articles={articles} />;
}
