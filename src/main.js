import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { VueForceGraph2D, VueForceGraph3D } from 'vue-force-graph';

const app = createApp(App)
app.use(router)
app.use(VueForceGraph3D)
app.mount('#app')