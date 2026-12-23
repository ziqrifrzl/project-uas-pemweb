"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { MAIN_NAV } from "@/lib/config/navigation";
import { Brand } from "./Brand";

function subscribeScroll(callback: () => void): () => void {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollSnapshot(): boolean {
  return window.scrollY > 16;
}

function getServerScrollSnapshot(): boolean {
  return false;
}

export function Navbar() {
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getServerScrollSnapshot
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading, configured, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleSignOut = async () => {
    await signOut();
    setMenuOpen(false);
    router.refresh();
  };

  const showAccount = !loading && configured && Boolean(user);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className="nav-header sticky top-0 z-[1200] h-16"
    >
      <div
        data-scrolled={scrolled ? "true" : "false"}
        className="nav-inner relative mx-auto h-full w-full"
      >
        <nav
          aria-label="Navigasi utama"
          className={`nav-bar glass-panel grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6 ${
            scrolled
              ? "rounded-full border border-forest/15 shadow-[0_18px_36px_-26px_rgba(23,58,42,0.5)]"
              : "rounded-none border-x-0 border-t-0 border-b border-forest/12"
          }`}
          style={{
            backgroundColor: scrolled
              ? "rgba(255, 253, 247, 0.94)"
              : "rgba(244, 238, 223, 0.92)",
          }}
        >
          <div className="col-start-1 row-start-1 justify-self-start">
            <Brand />
          </div>

          <ul className="col-start-2 row-start-1 hidden items-center gap-1 justify-self-center md:flex">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-semibold text-forest transition-colors duration-200 hover:bg-forest/5 hover:text-fox-deep xl:px-4 xl:text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="col-start-3 row-start-1 flex items-center gap-1 justify-self-end">
            {!loading ? (
              showAccount ? (
                <Link
                  href="/akun"
                  className="hidden min-h-11 items-center gap-2 rounded-full border border-forest/15 bg-white/70 pl-1.5 pr-4 text-sm font-semibold text-forest transition-colors duration-200 hover:border-fox/60 hover:text-fox-deep md:inline-flex"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-semibold text-cream"
                  >
                    {user?.email?.charAt(0).toUpperCase() ?? "S"}
                  </span>
                  <span className="max-w-[9rem] truncate">Akun</span>
                </Link>
              ) : (
                <Link
                  href="/masuk"
                  className="hidden min-h-11 items-center rounded-full bg-forest px-5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-leaf md:inline-flex"
                >
                  Masuk
                </Link>
              )
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-forest transition-colors duration-200 hover:text-fox-deep md:hidden"
            >
              {menuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {menuOpen ? (
          <div
            id="mobile-menu"
            className="glass-panel absolute left-0 right-0 top-[calc(100%+0.5rem)] z-10 rounded-[1.5rem] border border-forest/15 p-2 shadow-[0_24px_48px_-28px_rgba(23,58,42,0.45)] md:hidden"
            style={{ backgroundColor: "rgba(255, 253, 247, 0.97)" }}
          >
            <ul className="flex flex-col gap-1">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center rounded-2xl px-4 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-forest/5 hover:text-fox-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-1 border-t border-forest/10 pt-2">
              {showAccount ? (
                <div className="flex flex-col gap-1">
                  <Link
                    href="/akun"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-forest/5 hover:text-fox-deep"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-semibold text-cream"
                    >
                      {user?.email?.charAt(0).toUpperCase() ?? "S"}
                    </span>
                    <span className="max-w-[12rem] truncate">
                      Akun ({user?.email})
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex min-h-12 items-center rounded-2xl px-4 text-left text-sm font-semibold text-forest transition-colors duration-200 hover:bg-forest/5 hover:text-fox-deep"
                  >
                    Keluar
                  </button>
                </div>
              ) : (
                <div className="flex gap-2 p-2">
                  <Link
                    href="/masuk"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-forest px-4 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-leaf"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/daftar"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-forest/15 bg-white/70 px-4 text-sm font-semibold text-forest transition-colors duration-200 hover:border-fox/60 hover:text-fox-deep"
                  >
                    Daftar
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
