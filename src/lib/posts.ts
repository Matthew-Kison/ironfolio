// lib/posts.ts
export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  tags: string[];
};

export const posts: PostMeta[] = [
  {
    slug: "vercel-deploy-strategy",
    title: "Vercel 브랜치 배포 전략: main·dev·stage 운영 모범사례",
    excerpt: "자동 배포 제어, 보호 규칙, 프리뷰 도메인 네이밍까지 한 번에 정리.",
    date: "2025-08-10",
    tags: ["Vercel", "DevOps"],
  },
  {
    slug: "next15-tailwind4-migration",
    title: "Next.js 15 + Tailwind v4 마이그레이션 체크리스트",
    excerpt: "v4 @theme, @custom-variant, 글로벌 토큰 이전 포인트.",
    date: "2025-08-09",
    tags: ["Next.js", "Tailwind"],
  },
  {
    slug: "react-query-ssr-cookie-auth",
    title: "TanStack Query v5 + SSR + 쿠키 인증 패턴",
    excerpt: "미들웨어 토큰 검증과 프리패칭의 안전한 결합.",
    date: "2025-08-07",
    tags: ["React Query", "Auth"],
  },
];

// 태그 유틸(다음 단계에서 사용)
export function getAllTags() {
  const map = new Map<string, number>();
  for (const p of posts) for (const t of p.tags) map.set(t, (map.get(t) || 0) + 1);
  return [...map.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostsByTag(tag: string) {
  return posts.filter((p) => p.tags.includes(tag));
}
