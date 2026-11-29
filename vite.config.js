import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  root: "site",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "site/index.html"),
        projects: resolve(__dirname, "site/projects.html"),
        experience: resolve(__dirname, "site/experience.html"),
      },
    },
  },
});
