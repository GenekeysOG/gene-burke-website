import type { BlogPost } from "@shared/blog";
import { formatPostDate } from "@/lib/blog";

/** The small "Devotion · January 31, 2026" line above a post's title. */
export default function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="font-mono text-sm text-muted-foreground">
      {post.category && (
        <>
          <span className="text-accent">{post.category}</span>
          {" · "}
        </>
      )}
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      {post.draft && " · Draft"}
    </p>
  );
}
