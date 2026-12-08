import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 8080,
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
  plugins: [tanstackStart(), nitro(), viteReact(), tailwindcss()],
});
