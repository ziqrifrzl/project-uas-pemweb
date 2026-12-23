import type { Metadata } from "next";
import { AkunClient } from "@/components/auth/AkunClient";

export const metadata: Metadata = {
  title: "Akun",
  description: "Kelola akun Sirkula dan lihat ringkasan progres belajar kamu.",
};

export default function AkunPage() {
  return <AkunClient />;
}
