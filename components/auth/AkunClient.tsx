"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { AppIcon } from "@/components/ui/AppIcon";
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
      <div className="page-container pb-12 pt-6 sm:pb-16 sm:pt-8">
        <div className="mx-auto w-full max-w-xl">
          <div className="card-panel rounded-[1.75rem] p-6 sm:p-8">
            <h1 className="text-balance font-display text-3xl font-bold leading-tight text-forest sm:text-4xl">
              Akun Sirkula
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-forest/75">
              Simpan progres tutorial dan riwayat chat di satu tempat.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-forest/75">
              Fitur akun membutuhkan Supabase. Isi{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
              <code>.env.local</code>, lalu jalankan ulang server. Tanpa itu,
              progres tutorial dan riwayat chat tetap tersimpan di browser ini.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-forest/15 bg-white/60 px-4 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-white"
            >
              <AppIcon name="chevron-left" className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="page-container flex min-h-[70vh] items-center justify-center py-10">
        <p className="text-sm text-forest/75">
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
    <div className="page-container pb-12 pt-6 sm:pb-16 sm:pt-8">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <h1 className="text-balance font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-forest sm:text-4xl">
              Akun Sirkula
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest/75 sm:text-base">
              Progres tutorial dan riwayat chat yang kamu buka saat masuk
              tersimpan di akun ini.
            </p>
          </div>
          <Image
            src="/mascot/rubah-senang.svg"
            alt=""
            width={112}
            height={112}
            priority
            className="hidden h-24 w-24 justify-self-end sm:block"
          />
        </div>

          <div className="card-panel rounded-[2rem] p-6 sm:p-9">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-forest font-display text-2xl font-semibold text-cream"
              >
                {initial}
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-3xl">
                  {user.email}
                </h2>
                {joinedAt ? (
                  <p className="mt-1 text-sm text-forest/70">
                    Bergabung {joinedAt}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-forest p-5 text-cream">
                <p className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-cream">
                  {stats ? stats.tutorials : "..."}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  Tutorial dengan progres tersimpan
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-leaf/10 p-5">
                <p className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-forest">
                  {stats ? stats.messages : "..."}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">
                  Pesan chat tersimpan
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-forest/75">
              Progres tutorial dan riwayat chat yang kamu buka saat masuk akan
              tersimpan ke akun ini dan bisa dilanjutkan dari perangkat lain.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/galeri"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-fox-deep px-6 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px"
              >
                Lanjut belajar
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-forest/15 bg-white/60 px-6 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-white disabled:opacity-60"
              >
                {signingOut ? "Keluar..." : "Keluar dari akun"}
              </button>
            </div>
          </div>
        </div>
      </div>
  );
}
