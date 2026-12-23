"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type AccountStats = {
  tutorials: number;
  messages: number;
};

export function AkunClient() {
  const { user, loading, configured, signOut } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<AccountStats | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/masuk");
    }
  }, [loading, configured, user, router]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    let active = true;

    Promise.all([
      supabase
        .from("tutorial_progress")
        .select("tutorial_id", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("chat_messages")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
    ]).then(([progressResult, chatResult]) => {
      if (active) {
        setStats({
          tutorials: progressResult.count ?? 0,
          messages: chatResult.count ?? 0,
        });
      }
    });

    return () => {
      active = false;
    };
  }, [user]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    router.replace("/");
    router.refresh();
  };

  if (!configured) {
    return (
      <div className="page-container pb-10 pt-8 sm:pb-14 sm:pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-xl">
          <GlassPanel className="p-6 sm:p-8">
            <h1 className="font-sans text-2xl leading-tight text-forest sm:text-3xl">
              Akun Sirkula
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-forest/75">
              Fitur akun membutuhkan Supabase. Isi{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
              <code>.env.local</code>, lalu jalankan ulang server. Tanpa itu,
              progres tutorial dan riwayat chat tetap tersimpan di browser ini.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-forest/10 bg-cream/70 px-4 text-sm font-semibold text-forest transition-colors duration-300 hover:bg-cream"
            >
              <AppIcon name="chevron-left" className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </GlassPanel>
        </div>
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="page-container pb-10 pt-8 sm:pb-14 sm:pt-12 md:pt-16">
        <p className="text-center text-sm text-forest/75">
          {loading ? "Memuat akun..." : "Mengalihkan ke halaman masuk..."}
        </p>
      </div>
    );
  }

  const initial = user.email?.charAt(0).toUpperCase() ?? "S";
  const joinedAt = user.created_at
    ? new Date(user.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="page-container pb-10 pt-8 sm:pb-14 sm:pt-12 md:pt-16">
      <div className="mx-auto w-full max-w-xl">
        <GlassPanel className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
            Akun Sirkula
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-sans text-xl font-semibold text-cream"
            >
              {initial}
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-sans text-2xl leading-tight text-forest sm:text-3xl">
                {user.email}
              </h1>
              {joinedAt ? (
                <p className="mt-1 text-sm text-forest/70">
                  Bergabung {joinedAt}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4">
              <p className="font-sans text-3xl leading-none text-forest">
                {stats ? stats.tutorials : "..."}
              </p>
              <p className="mt-2 text-sm text-forest/75">
                Tutorial dengan progres tersimpan
              </p>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-cream/60 p-4">
              <p className="font-sans text-3xl leading-none text-forest">
                {stats ? stats.messages : "..."}
              </p>
              <p className="mt-2 text-sm text-forest/75">
                Pesan chat tersimpan
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-forest/75">
            Progres tutorial dan riwayat chat yang kamu buka saat masuk akan
            tersimpan ke akun ini dan bisa dilanjutkan dari perangkat lain.
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/galeri"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-fox-deep px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514]"
            >
              Lanjut belajar
              <AppIcon name="arrow-right" className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-forest/15 bg-cream/70 px-6 text-sm font-semibold text-forest transition-colors duration-300 hover:bg-cream disabled:opacity-60"
            >
              {signingOut ? "Keluar..." : "Keluar dari akun"}
            </button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
