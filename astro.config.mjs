// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// TODO: replace with the real production domain before launch.
export default defineConfig({
  site: "https://shifatahmed.example",
  integrations: [sitemap()],
  trailingSlash: "ignore",
  build: {
    inlineStylesheets: "auto",
  },
});
