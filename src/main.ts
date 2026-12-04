// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createApp } from 'vue'
import App from './App.vue'
import { initPwa } from './composables/usePwaInstall.ts'
import './style.css'

initPwa()
createApp(App).mount('#app')
