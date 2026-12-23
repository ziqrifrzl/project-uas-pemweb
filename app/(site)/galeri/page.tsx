import type { Metadata } from "next";
import { GaleriClient } from "@/components/galeri/GaleriClient";
import { getTutorials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Galeri dan Tutorial Daur Ulang",
  description:
    "Kumpulan tutorial daur ulang langkah demi langkah dari sampah plastik, kertas, kaca, logam, organik, dan elektronik.",
};

export default async function GaleriPage() {
  const tutorials = await getTutorials();
  return <GaleriClient tutorials={tutorials} />;
}
