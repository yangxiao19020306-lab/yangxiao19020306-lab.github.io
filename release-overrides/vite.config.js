import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  build: {
    target: ["es2018", "safari12"],
    outDir: "dist/client",
    emptyOutDir: true,
  },
  plugins: [{
    name: "inline-portfolio-styles",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, { bundle }) {
        // Make the first screen independent of both CSS and JS requests.
        // Vite has already resolved asset URLs. Font CSS is loaded separately.
        return html.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g, (tag, file) => {
          const css = bundle[file];
          if (css?.type !== "asset" || !file.endsWith(".css")) return tag;
          return '<style>' + css.source + '</style>';
        });
      },
    },
  }],
});
