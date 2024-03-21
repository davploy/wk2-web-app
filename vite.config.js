import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  build: {
    manifest: true,
    rollupOptions: {
      input: "./src/main.js",
    },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  assetsInclude: ['**/*.gh', '**/*.3dm'],

  server: {
    proxy: {
      "/grasshopper": {
        target: "https://compute.adv3dinc.com/",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/grasshopper/, ""),
      },
    },
  }

});
