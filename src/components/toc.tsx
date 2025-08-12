// components/TOC.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

type Item = { id: string; text: string; depth: number };

export default function TOC() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const root = document.querySelector("article");
    if (!root) return;
    const hs = Array.from(root.querySelectorAll("h2, h3")) as HTMLElement[];
    const next: Item[] = hs
      .filter((h) => h.id) // rehype-slug가 id 생성
      .map((h) => ({ id: h.id, text: h.textContent || "", depth: h.tagName === "H2" ? 2 : 3 }));
    setItems(next);

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.target as HTMLElement).offsetTop - (b.target as HTMLElement).offsetTop);
        if (visible[0]) setActive((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: [0, 1] }
    );
    hs.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, []);

  const tree = useMemo(() => items, [items]);
  if (tree.length === 0) return null;

  return (
    <nav className="rounded-2xl border border-gold-edge/30 bg-card/60 p-4">
      <h2 className="font-display text-sm tracking-wider text-muted">TABLE OF CONTENTS</h2>
      <ul className="mt-3 space-y-1 text-sm">
        {tree.map(({ id, text, depth }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={[
                "block truncate hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-edge",
                depth === 3 ? "pl-4 text-[13px]" : "",
                active === id ? "text-gold" : "text-muted",
              ].join(" ")}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
