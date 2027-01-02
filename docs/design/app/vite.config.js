import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import frappeui from 'frappe-ui/vite'

// The canvas has Inter already, so its build leaves out the 4.5 MB of font files
// that frappe-ui carries.
const canvasFont = {
  name: 'canvas-font',
  enforce: 'post',
  generateBundle(_, files) {
    for (const f of Object.values(files)) {
      if (f.type === 'asset' && f.fileName.endsWith('.css'))
        f.source = String(f.source).replace(/@font-face\s*\{[^}]*\}/g, '').replaceAll('InterVar', 'Inter')
      if (f.type === 'chunk') f.code = f.code.replaceAll('InterVar', 'Inter').replaceAll('</script', '<\\/script')
    }
  },
}

// No Frappe site behind this build: the pages run on sample data.
export default defineConfig(({ mode }) => {
  const canvas = mode.startsWith('canvas')
  return {
  base: './',
  plugins: [
    frappeui({ frappeProxy: false, jinjaBootData: false, buildConfig: false }),
    vue(),
    canvas && canvasFont,
  ],
  define: canvas ? { 'process.env.NODE_ENV': '"production"' } : {},
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
      // frappe-gantt lets only CSS files ask for its style sheet; Vite asks from JS.
      'frappe-gantt.css': new URL('./node_modules/frappe-gantt/dist/frappe-gantt.css', import.meta.url).pathname,
    },
  },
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
      : canvas
        ? {
            outDir: 'dist-canvas',
            emptyOutDir: false,
            assetsInlineLimit: 100_000_000,
            cssCodeSplit: false,
            lib: {
              entry: mode === 'canvas' ? 'src/canvas/index.js' : 'src/canvas/charts.js',
              name: mode === 'canvas' ? 'FrappeFactory' : 'FactoryCharts',
              formats: ['iife'],
              fileName: () => (mode === 'canvas' ? 'factory.js' : 'charts.js'),
              cssFileName: 'factory',
            },
            rollupOptions:
              mode === 'canvas' ? { external: /^(echarts\/.*|vue)$/, output: { globals: (id) => (id === 'vue' ? 'FactoryCharts.Vue' : 'FactoryCharts') } } : {},
          }
        : {},
}
})
