import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// reveal styles hide content only once script is known to run (Hallmark 62)
document.documentElement.classList.add('js')

createApp(App).use(router).mount('#app')
