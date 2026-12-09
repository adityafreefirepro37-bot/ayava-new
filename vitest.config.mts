import path from "node:path";
import { defineConfig, type Plugin } from "vitest/config";

/**
 * Static image imports resolve to { src, width, height } in Next.js. Vitest
 * mirrors that shape so components that import design/brand files render.
 */
function staticImages(): Plugin {
  return {
    name: "ayava-static-images",
    enforce: "pre",
    load(id) {
      const clean = id.split("?")[0] ?? id;
      if (!/\.(png|jpe?g|webp|avif)$/i.test(clean)) return null;
      const name = path.basename(clean);
      return `export default { src: "/_test/${name}", width: 1280, height: 550 };`;
    },
  };
}

export default defineConfig({
  plugins: [staticImages()],
  resolve: {
    alias: {
      "@brand": path.resolve(import.meta.dirname, "design/brand"),
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.{ts,mts}"],
    css: false,
    restoreMocks: true,
  },
});
