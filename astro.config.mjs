import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://shenconsultancy.com",
  trailingSlash: "always",
  integrations: [sitemap()],
});
