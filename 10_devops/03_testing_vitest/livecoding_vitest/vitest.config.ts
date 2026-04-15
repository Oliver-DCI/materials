import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // Wichtig für React-Komponenten
    globals: true, // Erlaubt 'describe', 'test' etc. ohne Import
    setupFiles: "./vitest.setup.ts",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Damit deine @-Imports funktionieren
    },
  },
});
