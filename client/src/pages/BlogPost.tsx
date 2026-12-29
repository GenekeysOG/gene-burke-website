import { useEffect, useMemo } from "react";
import { marked } from "marked";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "wouter";
import PostMeta from "@/components/PostMeta";
import { pathFor } from "@/lib/basePath";
import { keepTogether, posts } from "@/lib/blog";
import NotFound from "@/pages/NotFound";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find(p => p.slug === slug);
  const html = useMemo(
    () => (post ? keepTogether(marked.parse(post.body, { async: false })) : ""),
    [post]
  );

  useEffect(() => {
    if (!post) return;
    const previousTitle = document.title;
    document.title = `${post.title} | Gene Burke`;
    return () => {
      document.title = previousTitle;
    };
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-24 px-6 md:px-12">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container mx-auto max-w-3xl"
      >
        <Link
          href={pathFor("/blog")}
          className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blog
        </Link>
        <header className="mt-10 mb-12 space-y-5">
          <PostMeta post={post} />
          <h1 className="font-display text-4xl md:text-6xl leading-tight text-white uppercase [overflow-wrap:anywhere]">
            {keepTogether(post.title)}
          </h1>
        </header>
        {/* Safe to inject: posts are files in this repo, never visitor input */}
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </motion.article>
    </div>
  );
}
