import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Dev server: `npm run dev` on http://localhost:5173. /api/tts is proxied to a Piper server at
// TTS_DEV_URL (default 127.0.0.1:5002) when one runs there; otherwise the app falls back to the
// browser's German voice.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  server: {
    proxy: {
      "/api/tts": {
        target: process.env.TTS_DEV_URL ?? "http://127.0.0.1:5002",
        rewrite: (p) => p.replace(/^\/api\/tts/, "/tts"),
      },
    },
  },
});
