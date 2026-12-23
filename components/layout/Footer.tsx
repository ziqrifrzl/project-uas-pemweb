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
      <div className="page-container grid gap-10 py-12 sm:py-16 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1fr)] md:gap-8">
        <div className="flex flex-col items-start gap-4">
          <Brand onDark />
          <p className="max-w-sm text-sm leading-relaxed text-cream/80">
            Sirkula membantu masyarakat memilah sampah rumah tangga dengan benar
            dan menemukan TPS atau bank sampah terdekat.
          </p>
          <p className="mt-1 max-w-sm text-balance font-display text-2xl leading-snug text-cream sm:text-3xl">
            Mulai dari rumah, berakhir di tempat yang tepat.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="font-display text-xl text-cream">Navigasi</p>
          <ul className="mt-3 flex flex-col items-start text-sm text-cream/80">
            {FOOTER_NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-9 items-center font-medium transition-colors duration-200 hover:text-fox"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-xl text-cream">Lokasi</p>
          <p className="mt-3 text-sm font-semibold text-cream">Sirkula</p>
          <p className="mt-1 max-w-xs text-sm leading-relaxed text-cream/80">
            Menara PLN Lt. 3, Jl. Lingkar Luar Barat, Duri Kosambi, Cengkareng,
            Jakarta Barat.
          </p>
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="page-container flex flex-col gap-2 py-5 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 iziqqxx project</p>
          <p>
            Developed by{" "}
            <span className="font-semibold text-cream/90">
              Muhammad Ziqri Farezal
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
