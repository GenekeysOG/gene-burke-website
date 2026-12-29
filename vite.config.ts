import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
import { parsePost } from "./shared/blog";
import { fetchCalendar } from "./shared/calendar";
import { pages } from "./shared/pages";


const plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime(), staticPages(), schedule()];

/**
 * GitHub Pages only finds addresses that have a file behind them, and answers
 * "404 not found" for the rest even though the app then shows the right page.
 * So after a build, this writes an HTML file for every page and published post
 * (with its own title and link preview), plus a sitemap for search engines.
 */
function staticPages(): Plugin {
  const site = "https://geneburke.com";
  const postsDir = path.resolve(import.meta.dirname, "client/src/content/blog");
  const escape = (text: string) =>
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  let outDir = "";

  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      const posts = fs
        .readdirSync(postsDir)
        .filter(file => file.endsWith(".md") && !file.startsWith("_"))
        .map(file =>
          parsePost(
            file.replace(/\.md$/, ""),
            fs.readFileSync(path.join(postsDir, file), "utf8")
          )
        )
        .filter(post => !post.draft)
        .map(post => ({
          path: `/blog/${post.slug}`,
          title: `${post.title} | Gene Burke`,
          description:
            post.summary || "Writings, articles, and devotions by Gene Burke.",
          type: "article",
        }));
      const all = [
        ...pages.map(page => ({ ...page, type: "website" })),
        ...posts,
      ];

      const urls = [`${site}/`];
      for (const page of all) {
        // A page with others beneath it (/projects) has to be a folder, which
        // GitHub Pages serves with a slash on the end
        const isFolder =
          page.path === "/blog" ||
          all.some(other => other.path.startsWith(`${page.path}/`));
        const url = site + page.path + (isFolder ? "/" : "");
        urls.push(url);

        let html = template.replace(
          /<title>[^<]*<\/title>/,
          () => `<title>${escape(page.title)}</title>`
        );
        for (const [attr, value] of [
          ['name="description"', page.description],
          ['property="og:type"', page.type],
          ['property="og:url"', url],
          ['property="og:title"', page.title],
          ['property="og:description"', page.description],
          ['name="twitter:url"', url],
          ['name="twitter:title"', page.title],
          ['name="twitter:description"', page.description],
        ]) {
          html = html.replace(
            new RegExp(`(<meta ${attr} content=")[^"]*`),
            (_, start) => start + escape(value)
          );
        }

        const file = path.join(
          outDir,
          page.path + (isFolder ? "/index.html" : ".html")
        );
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }

      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${escape(url)}</loc></url>`).join("\n")}
</urlset>
`
      );
      fs.writeFileSync(
        path.join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
      );
    },
  };
}

/**
 * Saves the upcoming dates from Gene's public Google Calendar as schedule.json
 * for the Schedule page. The deploy workflow rebuilds hourly to pick up
 * changes. If Google can't be reached the build fails, which leaves the
 * current site, and its last good schedule, in place.
 */
function schedule(): Plugin {
  return {
    name: "schedule",
    configureServer(server) {
      server.middlewares.use("/schedule.json", (_req, res, next) => {
        fetchCalendar().then(events => {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(events));
        }, next);
      });
    },
    async generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "schedule.json",
        source: JSON.stringify(await fetchCalendar()),
      });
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
