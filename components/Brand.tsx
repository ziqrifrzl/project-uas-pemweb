import Image from "next/image";
import Link from "next/link";

export function Brand({
  onDark = false,
}: {
  onDark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Sirkula, kembali ke Beranda"
      className={`inline-flex min-h-11 items-center rounded-full pr-1 ${
        onDark ? "text-cream" : "text-forest"
      }`}
    >
      <Image
        src="/logo-sirkula.png"
        alt="Sirkula"
        width={869}
        height={330}
        priority={!onDark}
        className={
          onDark
            ? "h-9 w-auto brightness-0 invert sm:h-10"
            : "h-8 w-auto sm:h-9"
        }
      />
    </Link>
  );
}
