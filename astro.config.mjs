import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const siteUrl = process.env.PUBLIC_SITE_URL?.trim();

export default defineConfig({
  site: siteUrl || undefined,
  output: "static",
  trailingSlash: "always",
  integrations: [
    react(),
    ...(siteUrl ? [sitemap()] : []),
  ],
  image: {
    domains: [],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
