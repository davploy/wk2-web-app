import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  assetsInclude: ['**/*.gh', '**/*.3dm'],


  server:
  {
    host: true,
    cors: true,

  },
  devServer: {
    proxy: "http://localhost:3000/",
    cors: true,

  },

  build: {
    outDir: '/var/www/adv3d-front/'
  }

})
