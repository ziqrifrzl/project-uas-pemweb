import Link from "next/link";
import { Brand } from "./Brand";

const FOOTER_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/edukasi", label: "Edukasi" },
  { href: "/peta", label: "Peta" },
  { href: "/chat", label: "Chat" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang", label: "Tentang" },
];

export function Footer() {
  return (
    <footer className="mt-auto w-full bg-forest text-cream">
      <div className="page-container flex flex-col gap-3 py-7 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <Brand onDark />
          <p className="max-w-xs text-xs leading-relaxed text-cream/75">
            Panduan pilah sampah dan penyalur ke TPS atau bank sampah terdekat.
          </p>
        </div>
        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-cream/85">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 font-medium transition-colors duration-300 hover:bg-white/10 hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
