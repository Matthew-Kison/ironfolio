// components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-gold to-red font-display text-[11px] font-bold text-bg shadow-[0_0_0_1px_hsl(var(--color-gold-edge))]">
            IF
          </span>
          <span className="font-display text-lg tracking-tight group-hover:text-gold">IRONFOLIO</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link href="/posts" className="hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge">
            Posts
          </Link>
          <Link href="/tags" className="hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge">
            Tags
          </Link>
          <Link href="/about" className="hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge">
            About
          </Link>
          <Link href="/resume" className="hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge">
            Resume
          </Link>
        </nav>
      </div>

      {/* 골드 포인트 라인 */}
      <div className="h-px w-full bg-gradient-to-r from-red via-gold to-red" />
    </header>
  );
}
