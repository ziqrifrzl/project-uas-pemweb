export type AppIconName =
  | "arrow-right"
  | "chevron-left"
  | "search"
  | "route"
  | "clock"
  | "check"
  | "send"
  | "refresh"
  | "sparkles"
  | "leaf"
  | "recycle"
  | "alert"
  | "calculator"
  | "pin"
  | "info"
  | "lightbulb"
  | "tools"
  | "location-arrow"
  | "trash"
  | "users";

type AppIconProps = {
  name: AppIconName;
  className?: string;
};

export function AppIcon({ name, className = "h-5 w-5" }: AppIconProps) {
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
      {name === "arrow-right" ? (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      ) : null}

      {name === "chevron-left" ? <path d="m15 6-6 6 6 6" /> : null}

      {name === "search" ? (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </>
      ) : null}

      {name === "route" ? (
        <>
          <circle cx="6" cy="19" r="2.5" />
          <circle cx="18" cy="5" r="2.5" />
          <path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" />
        </>
      ) : null}

      {name === "clock" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      ) : null}

      {name === "check" ? <path d="m5 12 4.5 4.5L19 7" /> : null}

      {name === "send" ? (
        <>
          <path d="M21 3 10 14" />
          <path d="m21 3-7 18-4-7-7-4 18-7Z" />
        </>
      ) : null}

      {name === "refresh" ? (
        <>
          <path d="M20 11a8 8 0 0 0-14.7-3.5L4 9" />
          <path d="M4 4v5h5" />
          <path d="M4 13a8 8 0 0 0 14.7 3.5L20 15" />
          <path d="M20 20v-5h-5" />
        </>
      ) : null}

      {name === "sparkles" ? (
        <>
          <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
          <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
          <path d="m5 15 .7 1.8L7.5 17.5 5.7 18.2 5 20l-.7-1.8L2.5 17.5l1.8-.7L5 15Z" />
        </>
      ) : null}

      {name === "leaf" ? (
        <>
          <path d="M20 4C11 4 5 8 5 15c0 2.5 2 4.5 4.5 4.5C16.5 19.5 20 13 20 4Z" />
          <path d="M4 20c2-5 6-8 11-10" />
        </>
      ) : null}

      {name === "recycle" ? (
        <>
          <path d="m7 19-2.5-4.3 3-1.8" />
          <path d="M4.5 14.7 8 8.5a3 3 0 0 1 2.6-1.5h1.2" />
          <path d="m11.8 7 3.2-5.5 3.2 5.5" />
          <path d="M15 1.5v6.5" />
          <path d="M18.2 7l3.2 5.5a3 3 0 0 1 0 3l-.6 1" />
          <path d="m20.8 16.5 1.6 3.5" />
          <path d="M22.4 20H15" />
          <path d="m6.5 19 3.3 1.8L9 24" />
        </>
      ) : null}

      {name === "alert" ? (
        <>
          <path d="M12 3 2.5 20h19L12 3Z" />
          <path d="M12 9v5" />
          <path d="M12 17h.01" />
        </>
      ) : null}

      {name === "calculator" ? (
        <>
          <rect x="5" y="2.5" width="14" height="19" rx="3" />
          <rect x="8" y="6" width="8" height="3" rx="1" />
          <path d="M9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01" />
        </>
      ) : null}

      {name === "pin" ? (
        <>
          <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}

      {name === "info" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </>
      ) : null}

      {name === "lightbulb" ? (
        <>
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.7-1 1.4-1 2.5h-5c0-1.1-.2-1.8-1-2.5Z" />
        </>
      ) : null}

      {name === "tools" ? (
        <>
          <path d="M14.5 6.5a4 4 0 1 0 3 6.9L20 16l-2 2-2.6-2.5a4 4 0 0 1-6.9-3" />
          <path d="M4 20 12 12" />
        </>
      ) : null}

      {name === "location-arrow" ? (
        <>
          <path d="m3 11 19-8-8 19-2.5-8.5L3 11Z" />
          <path d="m11.5 13.5 4-4" />
        </>
      ) : null}

      {name === "trash" ? (
        <>
          <path d="M4 7h16" />
          <path d="M9 7V4h6v3" />
          <path d="m6 7 1 14h10l1-14" />
          <path d="M10 11v6M14 11v6" />
        </>
      ) : null}

      {name === "users" ? (
        <>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 21a6.5 6.5 0 0 1 13 0" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M17 14a5 5 0 0 1 4.5 3" />
        </>
      ) : null}
    </svg>
  );
}
