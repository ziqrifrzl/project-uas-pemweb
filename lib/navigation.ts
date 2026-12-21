export type NavIconName =
  | "home"
  | "edukasi"
  | "peta"
  | "chat"
  | "galeri"
  | "tentang";

export type NavItem = {
  href: string;
  label: string;
  icon: NavIconName;
};

export const MAIN_NAV: NavItem[] = [
  { href: "/", label: "Beranda", icon: "home" },
  { href: "/edukasi", label: "Edukasi", icon: "edukasi" },
  { href: "/peta", label: "Peta", icon: "peta" },
  { href: "/chat", label: "Chat", icon: "chat" },
  { href: "/galeri", label: "Galeri", icon: "galeri" },
];

export const ABOUT_NAV: NavItem = {
  href: "/tentang",
  label: "Tentang",
  icon: "tentang",
};

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
