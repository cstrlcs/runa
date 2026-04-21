import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      "/loader.js": resolve(import.meta.dirname, "../../packages/editor/dist/loader.js"),
    },
  },
});
