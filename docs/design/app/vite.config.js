import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import frappeui from 'frappe-ui/vite'

// No Frappe site behind this build: the pages run on sample data.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    frappeui({ frappeProxy: false, jinjaBootData: false, buildConfig: false }),
    vue(),
  ],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  // `--mode artifact` makes one self-contained page out of the same app.
  build:
    mode === 'artifact'
      ? {
          outDir: 'dist-artifact',
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          modulePreload: false,
          rollupOptions: { output: { inlineDynamicImports: true } },
        }
      : {},
}))
