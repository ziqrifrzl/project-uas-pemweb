"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

const STANDALONE_ROUTES = new Set(["/masuk", "/daftar"]);

export function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (STANDALONE_ROUTES.has(pathname)) {
    return (
      <main id="konten" className="h-dvh w-full overflow-hidden">
        {children}
      </main>
    );
  }

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Navbar />
      <main id="konten" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
