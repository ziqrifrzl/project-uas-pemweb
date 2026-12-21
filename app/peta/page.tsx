import type { Metadata } from "next";
import { PetaClient } from "@/components/peta/PetaClient";
import { getLocations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Peta TPS dan Bank Sampah",
  description:
    "Temukan TPS dan bank sampah terdekat di Jabodetabek, lihat detail, lalu buka rute ke lokasi.",
};

export default async function PetaPage() {
  const locations = await getLocations();
  return <PetaClient locations={locations} />;
}
