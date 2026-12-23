"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useAuth } from "./AuthProvider";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "Invalid login credentials": "Email atau kata sandi salah.",
  "Email not confirmed":
    "Email belum dikonfirmasi. Cek kotak masuk email kamu terlebih dahulu.",
  "User already registered": "Email ini sudah terdaftar. Silakan masuk.",
  "Password should be at least 6 characters":
    "Kata sandi minimal 6 karakter.",
  "Email rate limit exceeded":
    "Terlalu banyak email dikirim dalam waktu singkat. Tunggu beberapa menit, atau matikan Confirm email di Supabase untuk demo.",
  "Error sending confirmation email":
    "Email konfirmasi gagal dikirim. Cek pengaturan SMTP/Confirm email di Supabase.",
};

function translateAuthError(message: string): string {
  const mapped = AUTH_ERROR_MESSAGES[message];
  if (mapped) {
    return mapped;
  }

  if (/rate limit|security purposes|only request this after/i.test(message)) {
    return "Terlalu banyak percobaan dalam waktu singkat. Tunggu beberapa menit lalu coba lagi.";
  }

  return `Terjadi kendala saat memproses permintaan (${message}). Coba lagi.`;
}

const inputClass =
  "mt-1 min-h-11 w-full rounded-2xl border border-forest/10 bg-cream/70 px-3.5 text-sm text-forest placeholder:text-forest/50 focus:bg-white disabled:opacity-60";

export function AuthForm({ mode }: { mode: "masuk" | "daftar" }) {
  const isRegister = mode === "daftar";
  const router = useRouter();
  const { user, loading, configured } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const skipAuthRedirectRef = useRef(false);

  useEffect(() => {
    if (!loading && user && !skipAuthRedirectRef.current) {
      router.replace("/akun");
    }
  }, [loading, user, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local."
      );
      return;
    }

    if (isRegister && username.trim().length < 2) {
      setError("Nama pengguna minimal 2 karakter.");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak sama.");
      return;
    }

    setSubmitting(true);

    try {
      if (isRegister) {
        skipAuthRedirectRef.current = true;
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
            data: { display_name: username.trim() },
          },
        });

        if (signUpError) {
          skipAuthRedirectRef.current = false;
          setError(translateAuthError(signUpError.message));
          return;
        }

        if (data.session) {
          await supabase.auth.signOut();
        }
        skipAuthRedirectRef.current = false;

        setNotice(
          data.session
            ? "Pendaftaran berhasil. Silakan masuk dengan akun yang baru dibuat."
            : "Pendaftaran berhasil. Cek email kamu untuk tautan konfirmasi, lalu masuk."
        );
        setPassword("");
        setConfirmPassword("");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (signInError) {
          setError(translateAuthError(signInError.message));
          return;
        }

        router.replace("/akun");
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex h-dvh w-full items-center justify-center overflow-hidden bg-cream px-3 sm:px-6">
      <div className="w-full max-w-md">
        <GlassPanel className="max-h-[calc(100dvh-0.75rem)] overflow-y-auto p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1 rounded-full border border-forest/10 bg-cream/70 px-3 text-xs font-semibold text-forest transition-colors duration-300 hover:bg-cream"
            >
              <AppIcon name="chevron-left" className="h-3.5 w-3.5" />
              Kembali
            </Link>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
              Akun Sirkula
            </p>
          </div>

          <h1 className="mt-2 font-sans text-xl leading-tight text-forest sm:text-2xl">
            {isRegister ? "Buat akun baru" : "Masuk ke akunmu"}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-forest/75 sm:text-sm">
            {isRegister
              ? "Simpan progres tutorial dan riwayat chat kamu supaya bisa dilanjutkan kapan saja."
              : "Lanjutkan progres tutorial dan riwayat chat yang tersimpan di akunmu."}
          </p>

          {!configured ? (
            <div
              className="mt-3 rounded-xl border border-fox/25 bg-fox/10 px-3 py-2 text-xs leading-relaxed text-[#8a4412] sm:text-sm"
              role="status"
            >
              Login membutuhkan Supabase. Isi <code>NEXT_PUBLIC_SUPABASE_URL</code>{" "}
              dan <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
              <code>.env.local</code>, lalu jalankan ulang server.
            </div>
          ) : null}

          {notice ? (
            <div
              className="mt-3 rounded-xl border border-leaf/25 bg-leaf/15 px-3 py-2 text-xs leading-relaxed text-forest sm:text-sm"
              role="status"
            >
              {notice}
            </div>
          ) : null}

          {error ? (
            <div
              className="mt-3 rounded-xl border border-fox/25 bg-fox/10 px-3 py-2 text-xs leading-relaxed text-[#8a4412] sm:text-sm"
              role="alert"
            >
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2.5">
            {isRegister ? (
              <div>
                <label
                  htmlFor="auth-username"
                  className="text-xs font-semibold text-forest sm:text-sm"
                >
                  Nama pengguna
                </label>
                <input
                  id="auth-username"
                  type="text"
                  required
                  minLength={2}
                  maxLength={30}
                  autoComplete="nickname"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Nama panggilanmu"
                  disabled={submitting || !configured}
                  className={inputClass}
                />
              </div>
            ) : null}

            <div>
              <label
                htmlFor="auth-email"
                className="text-xs font-semibold text-forest sm:text-sm"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@contoh.com"
                disabled={submitting || !configured}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="text-xs font-semibold text-forest sm:text-sm"
              >
                Kata sandi
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                autoComplete={isRegister ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimal 6 karakter"
                disabled={submitting || !configured}
                className={inputClass}
              />
            </div>

            {isRegister ? (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="text-xs font-semibold text-forest sm:text-sm"
                >
                  Ulangi kata sandi
                </label>
                <input
                  id="auth-confirm-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Tulis ulang kata sandi"
                  disabled={submitting || !configured}
                  className={inputClass}
                />
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting || !configured}
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-fox-deep px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(181,84,25,0.8)] transition-colors duration-300 hover:bg-[#964514] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Memproses..."
                : isRegister
                  ? "Daftar"
                  : "Masuk"}
            </button>
          </form>

          <p className="mt-3 text-center text-xs text-forest/75 sm:text-sm">
            {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
            <Link
              href={isRegister ? "/masuk" : "/daftar"}
              className="font-semibold text-leaf underline-offset-4 hover:underline"
            >
              {isRegister ? "Masuk" : "Daftar sekarang"}
            </Link>
          </p>
        </GlassPanel>
      </div>
    </div>
  );
}
