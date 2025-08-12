// app/posts/layout.tsx
import TOC from "@/components/toc";
import type { ReactNode } from "react";

export default function PostsLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[1fr_280px]">
      <article className="prose prose-invert max-w-none mdx-content">{children}</article>
      <aside className="md:sticky md:top-20 self-start">
        <TOC />
      </aside>
    </main>
  );
}
