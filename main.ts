import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type PostList = {
  posts: string[];
};

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as Partial<PostList>;

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json needs a posts array");
}

const posts = parsed.posts;
const allowedCounts = [1, 2, 3, 4];

if (!allowedCounts.includes(posts.length)) {
  throw new Error(`Expected 1 to 4 posts, found ${posts.length}`);
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const unique = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`Not an X post address: ${String(post)}`);
  }
  if (unique.has(post)) {
    throw new Error(`Duplicate X post address: ${post}`);
  }
  unique.add(post);
}

const handles = new Set(posts.map((post) => post.split("/")[3]));

if (handles.size !== 1) {
  throw new Error("Every post must come from the same X account");
}

console.log("Boost X entry is ready");
console.log(`Account: @${[...handles][0]}`);
console.log(`Posts: ${posts.length}`);

for (const [index, post] of posts.entries()) {
  const statusId = post.split("/").at(-1);
  console.log(`${index + 1}. ${post} (status ${statusId})`);
}

console.log("All post addresses passed validation");
