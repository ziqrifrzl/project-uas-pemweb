import Link from "next/link";
import { MAIN_NAV } from "@/lib/config/navigation";
import { Brand } from "./Brand";

const FOOTER_NAV = [
  { href: "/tentang", label: "Tentang Sirkula" },
  ...MAIN_NAV.filter((link) => link.href !== "/"),
];

export function Footer() {
  return (
    <footer className="mt-auto w-full bg-forest text-cream">
      <div className="page-container flex flex-col gap-10 py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1fr)] md:gap-8">
          <div className="flex flex-col gap-4">
            <Brand onDark />
            <p className="max-w-sm text-sm leading-relaxed text-cream/75">
              Sirkula membantu masyarakat memilah sampah rumah tangga dengan
              benar dan menemukan TPS atau bank sampah terdekat.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="text-sm font-semibold uppercase tracking-[0.06em] text-cream">
              Navigasi
            </p>
            <ul className="mt-2 flex flex-col items-start text-sm text-cream/85">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-8 items-center font-medium transition-colors duration-300 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.06em] text-cream">
              Lokasi
            </p>
            <p className="mt-2 text-sm font-medium text-cream">Sirkula</p>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-cream/75">
              Menara PLN Lt. 3, Jl. Lingkar Luar Barat, Duri Kosambi,
              Cengkareng, Jakarta Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 iziqqxx project</p>
          <p>
            Developed by{" "}
            <span className="font-semibold text-cream">
              Muhammad Ziqri Farezal
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
