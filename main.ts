import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as { posts?: unknown };
const posts = data.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/") || !post.includes("/status/")) {
    throw new Error(`Invalid post URL: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate post URL: ${post}`);
  }
  seen.add(post);
}

console.log(`make.fun Boost X entry: ${posts.length} post(s) listed in POSTS.json`);
for (const post of posts) {
  console.log(post);
}
