import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: { port: 5190 },
  preview: { port: 5190 },
  build: { assetsDir: "static" }, // "assets/" fica para as imagens de public/assets
});
