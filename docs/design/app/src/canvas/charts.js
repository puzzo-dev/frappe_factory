// ECharts and Vue for the canvas build, as a script of its own: the canvas takes a file
// of up to 2 MB into an open canvas, and a larger one only after a reload. The
// names are the ones frappe-ui's charts use here; `scripts/canvas.mjs` fails
// when one is missing.
export { init, setPlatformAPI, use } from 'echarts/core'
export { BarChart, LineChart } from 'echarts/charts'
export { GridComponent, MarkLineComponent, TooltipComponent } from 'echarts/components'
export { LabelLayout } from 'echarts/features'
export { SVGRenderer } from 'echarts/renderers'
export * as Vue from 'vue'
