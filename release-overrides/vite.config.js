import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "dist/client",
    emptyOutDir: true,
  },
});
