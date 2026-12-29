import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import PostMeta from "@/components/PostMeta";
import { pathFor } from "@/lib/basePath";
import { keepTogether, posts } from "@/lib/blog";

export default function Blog() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Blog | Gene Burke";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-24 px-6 md:px-12">
      <div className="container mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl md:text-7xl text-white mb-16 md:mb-24 uppercase"
        >
          Blog
        </motion.h1>

        {posts.length === 0 && (
          <p className="border-t border-white/10 pt-12 font-sans text-lg md:text-xl font-light text-muted-foreground">
            New writings are on the way. Please check back soon.
          </p>
        )}

        <div className="space-y-16">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: Math.min(0.2 + index * 0.1, 0.6),
              }}
              className="border-t border-white/10 pt-12 hover:border-accent/50 transition-colors"
            >
              <Link
                href={pathFor(`/blog/${post.slug}`)}
                className="group block space-y-5"
              >
                <PostMeta post={post} />
                <h2 className="font-display text-3xl md:text-4xl text-white group-hover:text-accent transition-colors uppercase">
                  {keepTogether(post.title)}
                </h2>
                {post.summary && (
                  <p className="max-w-3xl font-sans text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
                    {keepTogether(post.summary)}
                  </p>
                )}
                <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-white group-hover:text-accent transition-colors">
                  Read More{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
