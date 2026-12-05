import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { studiedProjects } from "./src/data/projects";

const site = "https://sushildalavi.dev";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * GitHub Pages only serves files, so each case study gets its own copy of
 * index.html at /projects/<slug>/index.html, with its own title and
 * description for search results and link previews.
 */
const caseStudyPages = (): Plugin => ({
  name: "case-study-pages",
  apply: "build",
  // Runs after Vite has written index.html into the bundle.
  enforce: "post",
  generateBundle(_, bundle) {
    const index = bundle["index.html"];
    if (index?.type !== "asset") throw new Error("index.html missing from build");
    const html = String(index.source);
    const urls = [`${site}/`];
    const emit = (fileName: string, source: string) =>
      this.emitFile({ type: "asset", fileName, source });

    for (const project of studiedProjects) {
      const url = `${site}/projects/${project.slug}/`;
      const title = escapeHtml(`${project.title} — Sushil Dalavi`);
      const description = escapeHtml(project.summary);
      const page = html
        .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
        .replace(/(<meta\s+name="description"\s+content=")[^"]*/s, `$1${description}`)
        .replace(/(<meta\s+property="og:title"\s+content=")[^"]*/s, `$1${title}`)
        .replace(/(<meta\s+property="og:description"\s+content=")[^"]*/s, `$1${description}`)
        .replace(/(rel="canonical"\s+href=")[^"]*/, `$1${url}`)
        .replace(/(property="og:url"\s+content=")[^"]*/, `$1${url}`);
      emit(`projects/${project.slug}/index.html`, page);
      urls.push(url);
    }

    emit(
      "sitemap.xml",
      [
        `<?xml version="1.0" encoding="UTF-8"?>`,
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
        ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
        `</urlset>`,
        ``,
      ].join("\n")
    );
    // Unknown addresses get the app, which shows its own "not found" page.
    emit("404.html", html);
  },
});

export default defineConfig({
  plugins: [react(), caseStudyPages()],
  build: {
    rollupOptions: {
      output: {
        // React changes rarely, so a separate file stays cached across updates.
        manualChunks(id) {
          // Exact names only, so other packages with "react" in them are left out.
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return "react";
          }
        },
      },
    },
  },
});
