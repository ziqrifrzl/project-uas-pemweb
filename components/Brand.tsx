import Image from "next/image";
import Link from "next/link";

export function Brand({
  onDark = false,
  showText = true,
}: {
  onDark?: boolean;
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Sirkula, kembali ke Beranda"
      className={`inline-flex min-h-11 items-center gap-2 rounded-full ${
        showText ? "pr-2" : ""
      } ${onDark ? "text-cream" : "text-forest"}`}
    >
      <Image
        src="/mascot/rubah-sapa.svg"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9"
      />
      {showText ? (
        <span className="font-sans text-xl font-semibold tracking-tight">
          Sirkula
        </span>
      ) : null}
    </Link>
  );
}
