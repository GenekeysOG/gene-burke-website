/** Blog post parsing, shared by the site and the build (see vite.config.ts). */

export type BlogPost = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** e.g. Devotion, Article, Writing */
  category?: string;
  summary: string;
  draft: boolean;
  /** Markdown */
  body: string;
};

/**
 * Reads a post file: "key: value" lines between two "---" lines, then the
 * writing itself. Throws on a missing title or bad date so that a mistake
 * stops the build instead of reaching the live site.
 */
export function parsePost(slug: string, source: string): BlogPost {
  const match = source
    .replace(/^\uFEFF/, "")
    .match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!match) {
    throw new Error(`Blog post "${slug}" must start with a --- details block`);
  }

  const details: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const value = line.slice(colon + 1).trim();
    details[line.slice(0, colon).trim().toLowerCase()] = value.replace(
      /^(["'])(.*)\1$/,
      "$2"
    );
  }

  const { title, date = "", category, summary = "", draft } = details;
  if (!title) throw new Error(`Blog post "${slug}" needs a title`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    throw new Error(`Blog post "${slug}" needs a date like 2026-01-31`);
  }

  return {
    slug,
    title,
    date,
    category: category || undefined,
    summary,
    draft: draft?.toLowerCase() === "true",
    body: match[2].trim(),
  };
}
