// components/Hero.tsx
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
      <div className="relative overflow-hidden rounded-2xl border border-gold-edge/30 bg-card/60 p-8 md:p-12">
        {/* 글로스 하이라이트 */}
        <div className="pointer-events-none absolute -top-24 right-[-10%] h-48 w-[28rem] rotate-12 bg-gradient-to-br from-fg/10 to-transparent blur-2xl" />
        {/* 레드 바텀 악센트 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red to-transparent" />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-edge/40 bg-bg/40 px-3 py-1 text-[12px] uppercase tracking-widest text-muted">
            {/* 작은 금 테두리 점 */}
            <i className="size-1.5 rounded-full bg-gold shadow-[0_0_0_1px_hsl(var(--color-gold-edge))]" />
            Frontend · Next.js · Vercel
          </span>

          <h1 className="mt-5 bg-gradient-to-r from-gold via-fg to-red bg-clip-text font-display text-4xl text-transparent md:text-6xl">
            Delivering Luxury-Grade Frontend
          </h1>
          <p className="mt-4 max-w-2xl text-[15px]/7 text-muted">
            10년차 프론트엔드. Next.js·Tailwind·TanStack Query·Vercel에 특화. 운영 품질과 배포 파이프라인까지 **끝맛 좋게** 마감합니다.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/resume"
              className="inline-flex items-center justify-center rounded-md border border-gold-edge/60 px-4 py-2 text-sm text-fg hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge"
            >
              View Resume
            </Link>
            <a
              href="https://github.com/yourname/ironfolio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-red to-gold px-4 py-2 text-sm font-semibold text-bg shadow-[0_0_0_1px_hsl(var(--color-gold-edge))] hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge"
            >
              GitHub Repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
