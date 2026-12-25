import { getCollection, type CollectionEntry } from "astro:content";
export const posts = async () =>
  (await getCollection("blog")).sort((a, b) => +b.data.date - +a.data.date);
export const minutes = (post: CollectionEntry<"blog">) =>
  Math.max(1, Math.ceil((post.body ?? "").split(/\s+/).length / 200));
export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });
