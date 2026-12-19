import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import node from "@astrojs/node";

export default defineConfig({
  site: import.meta.env.PUBLIC_SITE_URL ?? "https://example.com",
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  output: "server",
  vite: {
    build: {
      // DaisyUI emits legacy `:focusa` selectors in its prose styles, which
      // crash lightningcss during CSS minification.
      cssMinify: false,
    },
  },
  // TODO: re-enable once ingress propagates correct Origin/Host headers
  security: {
    checkOrigin: false,
  },
  adapter: node({
    mode: "standalone",
  }),
  telemetry: false,
});
