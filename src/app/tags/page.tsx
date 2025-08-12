// app/tags/page.tsx
import Link from "next/link";
import { getAllTagSlugs } from "@/lib/tags";

export const metadata = {
  title: "Tags",
};

export default function TagsPage() {
  const tags = getAllTagSlugs(); // {tag, slug, count}

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl md:text-4xl">Tags</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {tags.map(({ tag, slug, count }) => (
          <Link
            key={slug}
            href={`/tags/${slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold-edge/40 bg-card/60 px-4 py-1.5 text-sm hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge"
          >
            <span>{tag}</span>
            <span className="rounded-full bg-bg/60 px-2 py-0.5 text-[12px] text-muted">{count}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
