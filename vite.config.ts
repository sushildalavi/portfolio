import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change rarely, so separate files stay cached across updates.
        manualChunks(id) {
          // Exact names only, so other packages with "react" in them are left out.
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return "react";
          }
          if (id.includes("node_modules/gsap")) return "gsap";
          if (id.includes("node_modules/three/")) return "three";
        },
      },
    },
    // three.js alone is larger than the default warning limit.
    chunkSizeWarningLimit: 700,
  },
});
