// dependencies like `vite` and `@vitejs/plugin-react-swc` are dev-only
// and may not be installed in some inspection environments — silence
// TypeScript errors here while keeping types at runtime.
// @ts-ignore: Ignore missing dev dependency types in some inspection environments
import { defineConfig } from "vite";
// @ts-ignore: Ignore missing dev dependency types in some inspection environments
import react from "@vitejs/plugin-react-swc";
import path from "path";


export default defineConfig(({ mode }: { mode: string }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
