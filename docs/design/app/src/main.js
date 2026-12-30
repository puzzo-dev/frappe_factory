import { Button } from 'frappe-ui'
import { createApp } from 'vue'
import { router } from './router'
import './index.css'
import App from './App.vue'

const app = createApp(App)
// frappe-ui 1.3.0's ListFooter uses Button without importing it.
app.component('Button', Button)
app.use(router)
app.mount('#app')
