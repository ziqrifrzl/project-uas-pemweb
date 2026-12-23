"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AuthVisual } from "@/components/auth/AuthVisual";
import { Brand } from "@/components/layout/Brand";
import { AppIcon } from "@/components/ui/AppIcon";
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

const inputBase =
  "min-h-11 w-full rounded-2xl border bg-white/75 px-3.5 text-sm text-forest placeholder:text-forest/70 focus:bg-white disabled:opacity-60";

function inputTone(invalid: boolean): string {
  return `${inputBase} ${invalid ? "border-fox-deep" : "border-forest/15"}`;
}

type FieldName = "username" | "confirm";

type PasswordFieldProps = {
  id: string;
  label: string;
  autoComplete: string;
  value: string;
  placeholder: string;
  disabled: boolean;
  error?: string | null;
  onChange: (value: string) => void;
};

function PasswordField({
  id,
  label,
  autoComplete,
  value,
  placeholder,
  disabled,
  error,
  onChange,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-semibold text-forest sm:text-sm"
      >
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          type={visible ? "text" : "password"}
          required
          minLength={6}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputTone(Boolean(error))} pr-28`}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-pressed={visible}
          aria-label={visible ? `Sembunyikan ${label}` : `Tampilkan ${label}`}
          disabled={disabled}
          className="absolute inset-y-1 right-1 inline-flex items-center rounded-full px-3 text-xs font-semibold text-leaf transition-colors duration-200 hover:bg-leaf/10 hover:text-forest disabled:opacity-60"
        >
          {visible ? "Sembunyikan" : "Tampilkan"}
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-[#8a4412]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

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
  const [fieldError, setFieldError] = useState<{
    field: FieldName;
    message: string;
  } | null>(null);
  const skipAuthRedirectRef = useRef(false);

  useEffect(() => {
    if (!loading && user && !skipAuthRedirectRef.current) {
      router.replace("/akun");
    }
  }, [loading, user, router]);

  const clearFieldError = (field: FieldName) => {
    if (fieldError?.field === field) {
      setFieldError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setFieldError(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local."
      );
      return;
    }

    if (isRegister && username.trim().length < 2) {
      setFieldError({
        field: "username",
        message: "Nama pengguna minimal 2 karakter.",
      });
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setFieldError({
        field: "confirm",
        message: "Konfirmasi kata sandi tidak sama.",
      });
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
    } catch {
      setError(
        "Tidak bisa terhubung ke layanan akun. Periksa koneksi lalu coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-cream">
      <AuthVisual mode={mode} />

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-4 py-1.5 sm:px-8 sm:py-6 lg:px-12">
          <div className="auth-rise w-full max-w-md">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-forest/10 bg-white/60 px-3 text-xs font-semibold text-forest transition-colors duration-200 hover:bg-white"
              >
                <AppIcon name="chevron-left" className="h-3.5 w-3.5" />
                Kembali
              </Link>
              <div className="lg:hidden">
                <Brand />
              </div>
            </div>

            <h1 className="mt-3 text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:mt-6 sm:text-3xl">
              {isRegister ? "Buat akun baru" : "Masuk ke akunmu"}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-forest/75 sm:text-base">
              {isRegister
                ? "Simpan progres belajar dan riwayat chat."
                : "Lanjutkan progres belajar dan riwayat chat."}
            </p>

            {!configured ? (
              <div
                className="mt-3 flex items-start gap-2 rounded-2xl border border-fox/25 bg-fox/10 px-3 py-2.5 text-xs leading-relaxed text-[#8a4412] sm:text-sm"
                role="status"
              >
                <AppIcon
                  name="alert"
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <span>
                  Login membutuhkan Supabase. Isi{" "}
                  <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                  <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
                  <code>.env.local</code>, lalu jalankan ulang server.
                </span>
              </div>
            ) : null}

            {notice ? (
              <div
                className="mt-3 flex items-start gap-2 rounded-2xl border border-leaf/25 bg-leaf/15 px-3 py-2.5 text-xs leading-relaxed text-forest sm:text-sm"
                role="status"
              >
                <AppIcon
                  name="check"
                  className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                />
                <span>{notice}</span>
              </div>
            ) : null}

            {error ? (
              <div
                className="mt-3 flex items-start gap-2 rounded-2xl border border-fox/25 bg-fox/10 px-3 py-2.5 text-xs leading-relaxed text-[#8a4412] sm:text-sm"
                role="alert"
              >
                <AppIcon
                  name="alert"
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <span>{error}</span>
              </div>
            ) : null}

            <form
              onSubmit={handleSubmit}
              className="mt-3 flex flex-col gap-2 sm:mt-5 sm:gap-3"
            >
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
                    onChange={(event) => {
                      setUsername(event.target.value);
                      clearFieldError("username");
                    }}
                    placeholder="Nama panggilanmu"
                    disabled={submitting || !configured}
                    aria-invalid={fieldError?.field === "username"}
                    aria-describedby={
                      fieldError?.field === "username"
                        ? "auth-username-error"
                        : undefined
                    }
                    className={`mt-1 ${inputTone(fieldError?.field === "username")}`}
                  />
                  {fieldError?.field === "username" ? (
                    <p
                      id="auth-username-error"
                      className="mt-1 text-xs text-[#8a4412]"
                    >
                      {fieldError.message}
                    </p>
                  ) : null}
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
                  className={`mt-1 ${inputTone(false)}`}
                />
              </div>

              <PasswordField
                id="auth-password"
                label="Kata sandi"
                autoComplete={isRegister ? "new-password" : "current-password"}
                value={password}
                placeholder="Minimal 6 karakter"
                disabled={submitting || !configured}
                onChange={setPassword}
              />

              {isRegister ? (
                <PasswordField
                  id="auth-confirm-password"
                  label="Ulangi kata sandi"
                  autoComplete="new-password"
                  value={confirmPassword}
                  placeholder="Tulis ulang kata sandi"
                  disabled={submitting || !configured}
                  error={
                    fieldError?.field === "confirm"
                      ? fieldError.message
                      : null
                  }
                  onChange={(next) => {
                    setConfirmPassword(next);
                    clearFieldError("confirm");
                  }}
                />
              ) : null}

              <button
                type="submit"
                disabled={submitting || !configured}
                aria-busy={submitting}
                className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-fox-deep px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(181,84,25,0.8)] transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Memproses..."
                  : isRegister
                    ? "Daftar"
                    : "Masuk"}
              </button>
            </form>

            <p className="mt-2 text-left text-xs text-forest/75 sm:mt-4 sm:text-sm">
              {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
              <Link
                href={isRegister ? "/masuk" : "/daftar"}
                className="inline-flex min-h-11 items-center font-semibold text-leaf underline-offset-4 hover:underline"
              >
                {isRegister ? "Masuk" : "Daftar sekarang"}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
