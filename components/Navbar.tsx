"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { MAIN_NAV } from "@/lib/navigation";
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
              ? "rounded-[1.6rem] border-[0.5px] border-forest/20"
              : "rounded-none border-x-0 border-t-0 border-b-[0.5px] border-forest/15"
          }`}
          style={{ backgroundColor: "rgba(234, 226, 210, 0.82)" }}
        >
          <div className="col-start-1 row-start-1 justify-self-start">
            <Brand />
          </div>

          <ul className="col-start-2 row-start-1 hidden items-center gap-1 justify-self-center md:flex">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-bold text-forest transition-colors duration-300 hover:text-fox xl:px-4 xl:text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="col-start-3 row-start-1 inline-flex h-11 w-11 shrink-0 items-center justify-center justify-self-end rounded-full text-forest transition-colors duration-300 hover:text-fox md:hidden"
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
        </nav>

        {menuOpen ? (
          <div
            id="mobile-menu"
            className="glass-panel absolute left-0 right-0 top-[calc(100%+0.5rem)] z-10 rounded-[1.2rem] border-[0.5px] border-forest/20 p-2 md:hidden"
            style={{ backgroundColor: "rgba(234, 226, 210, 0.94)" }}
          >
            <ul className="flex flex-col gap-1">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center rounded-2xl px-4 text-sm font-bold text-forest transition-colors duration-300 hover:text-fox"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}
