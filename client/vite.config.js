import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // /api se shuru hone wali har request backend (port 5052) ko bhej do
    proxy: {
      "/api": "http://localhost:5052",
    },
  },
});
