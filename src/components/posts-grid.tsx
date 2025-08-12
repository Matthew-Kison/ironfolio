// components/PostsGrid.tsx
import Link from "next/link";
import { posts } from "@/lib/posts";

export default function PostsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-display text-2xl md:text-3xl">Latest Posts</h2>
        <Link href="/posts" className="text-sm text-gold hover:underline">
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/posts/${p.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-gold-edge/30 bg-card/60 p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-10px_hsl(var(--color-gold)/0.25)] focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge"
          >
            <div className="flex items-center gap-2 text-[12px] text-muted">
              <i className="size-1.5 rounded-full bg-gold shadow-[0_0_0_1px_hsl(var(--color-gold-edge))]" />
              <time>{p.date}</time>
              <span aria-hidden>•</span>
              <ul className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-gold-edge/40 px-2 py-0.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="mt-3 font-display text-lg tracking-tight group-hover:text-gold">{p.title}</h3>

            <p className="mt-2 line-clamp-2 text-[14px]/6 text-muted">{p.excerpt}</p>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red to-transparent" />
          </Link>
        ))}
      </div>
    </section>
  );
}
