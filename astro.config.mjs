import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://divyansh.live",
  base: process.env.NODE_ENV === "production" ? "/builds/" : "/",
  server: { port: 4322 },
});
