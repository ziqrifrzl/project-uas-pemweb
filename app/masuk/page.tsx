import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke akun Sirkula untuk melanjutkan progres tutorial dan riwayat chat.",
};

export default function MasukPage() {
  return <AuthForm mode="masuk" />;
}
