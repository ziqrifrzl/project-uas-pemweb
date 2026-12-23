import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun Sirkula untuk menyimpan progres tutorial dan riwayat chat.",
};

export default function DaftarPage() {
  return <AuthForm mode="daftar" />;
}
