// app/tags/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTagSlugs } from "@/lib/tags";
import { getPostsByTag } from "@/lib/posts";

export function generateStaticParams() {
  return getAllTagSlugs().map(({ slug }) => ({ slug }));
}

// ✅ params 를 await
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getAllTagSlugs().find((x) => x.slug === slug);
  return { title: t ? `Tag: ${t.tag}` : "Tag" };
}

// ✅ 페이지에서도 params 를 await
export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const entry = getAllTagSlugs().find((x) => x.slug === slug);
  if (!entry) notFound();

  const posts = getPostsByTag(entry.tag);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl md:text-4xl">#{entry.tag}</h1>
      <p className="mt-2 text-[14px] text-muted">{posts.length} post(s)</p>

      <ul className="mt-6 space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-2xl border border-gold-edge/30 bg-card/60 p-5 transition-colors hover:border-gold">
            <div className="flex items-center gap-2 text-[12px] text-muted">
              <i className="size-1.5 rounded-full bg-gold shadow-[0_0_0_1px_hsl(var(--color-gold-edge))]" />
              <time>{p.date}</time>
            </div>
            <Link href={`/posts/${p.slug}`} className="mt-2 block font-display text-lg tracking-tight hover:text-gold">
              {p.title}
            </Link>
            <p className="mt-1 text-[14px]/6 text-muted">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
