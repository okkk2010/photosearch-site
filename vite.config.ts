import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./": GitHub Pages 하위 경로(/photosearch-site/)와 로컬 모두에서 동작합니다.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
