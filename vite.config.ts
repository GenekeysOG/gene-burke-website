import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
import { parsePost } from "./shared/blog";


const plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime(), blogPages()];

/**
 * After a build, writes an HTML page for the blog and each published post, so
 * shared links show that post's own title and summary. The page contents still
 * come from the app.
 */
function blogPages(): Plugin {
  const postsDir = path.resolve(import.meta.dirname, "client/src/content/blog");
  const escape = (text: string) =>
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  let outDir = "";

  return {
    name: "blog-pages",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const write = (
        file: string,
        page: { url: string; title: string; description: string; type: string }
      ) => {
        const set = (html: string, attr: string, value: string) =>
          html.replace(
            new RegExp(`(<meta ${attr} content=")[^"]*`),
            (_, start) => start + escape(value)
          );
        let html = template.replace(
          /<title>[^<]*<\/title>/,
          () => `<title>${escape(page.title)}</title>`
        );
        for (const [attr, value] of [
          ['name="description"', page.description],
          ['property="og:type"', page.type],
          ['property="og:url"', page.url],
          ['property="og:title"', page.title],
          ['property="og:description"', page.description],
          ['name="twitter:url"', page.url],
          ['name="twitter:title"', page.title],
          ['name="twitter:description"', page.description],
        ]) {
          html = set(html, attr, value);
        }
        fs.mkdirSync(path.join(outDir, "blog"), { recursive: true });
        fs.writeFileSync(path.join(outDir, "blog", file), html);
      };

      const site = "https://geneburke.com";
      const blogDescription =
        "Writings, articles, and devotions by Gene Burke.";
      write("index.html", {
        url: `${site}/blog/`,
        title: "Blog | Gene Burke",
        description: blogDescription,
        type: "website",
      });
      for (const file of fs.readdirSync(postsDir)) {
        if (!file.endsWith(".md") || file.startsWith("_")) continue;
        const slug = file.replace(/\.md$/, "");
        const post = parsePost(
          slug,
          fs.readFileSync(path.join(postsDir, file), "utf8")
        );
        if (post.draft) continue;
        write(`${slug}.html`, {
          url: `${site}/blog/${slug}`,
          title: `${post.title} | Gene Burke`,
          description: post.summary || blogDescription,
          type: "article",
        });
      }
    },
  };
}

// GitHub Pages serves from https://<user>.github.io/<repo>/ so we need a base path.
// Set VITE_BASE_PATH=/repo-name/ when building for GitHub Pages (e.g. in CI).
const base = process.env.VITE_BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
