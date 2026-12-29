import { parsePost } from "@shared/blog";

// Every .md file in content/blog is a post, except names starting with "_"
const files = import.meta.glob<string>(
  ["../content/blog/*.md", "!../content/blog/_*.md"],
  { query: "?raw", import: "default", eager: true }
);

/** Newest first. Drafts only show while previewing locally. */
export const posts = Object.entries(files)
  .map(([path, source]) =>
    parsePost(path.split("/").pop()!.replace(/\.md$/, ""), source)
  )
  .filter(post => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC", // dates have no time, so don't shift them by time zone
});

export function formatPostDate(date: string): string {
  return dateFormat.format(new Date(date));
}

/** Keeps "G-d" from splitting across two lines (adds an invisible joiner). */
export function keepTogether(text: string): string {
  return text.replace(/G-d/g, "G-\u2060d");
}
