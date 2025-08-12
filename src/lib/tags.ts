// lib/tags.ts
import { getAllTags } from "./posts";

export const tagToSlug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function getAllTagSlugs() {
  return getAllTags().map(({ tag, count }) => ({ tag, slug: tagToSlug(tag), count }));
}
