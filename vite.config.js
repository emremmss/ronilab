import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages için repository adını buraya yazın
// Örnek: https://github.com/kullaniciadi/ronilab -> base: '/ronilab/'
// Eğer custom domain kullanıyorsanız: base: '/'

export default defineConfig({
  plugins: [react()],
  base: '/ronilab/', // REPO ADI İLE DEĞİŞTİRİN!
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
