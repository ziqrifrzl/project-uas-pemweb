import type { NavIconName } from "@/lib/config/navigation";

type NavIconProps = {
  name: NavIconName;
  className?: string;
};

export function NavIcon({ name, className = "h-5 w-5" }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {name === "home" ? (
        <>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </>
      ) : null}

      {name === "edukasi" ? (
        <>
          <path d="M2 5h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H2z" />
          <path d="M22 5h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7z" />
        </>
      ) : null}

      {name === "peta" ? (
        <>
          <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}

      {name === "chat" ? (
        <path d="M21 12a8 8 0 0 1-8 8H5l-2 2v-6.5A8 8 0 1 1 21 12z" />
      ) : null}

      {name === "galeri" ? (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
      ) : null}

      {name === "tentang" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </>
      ) : null}
    </svg>
  );
}
