import { createApp } from 'vue'

import App from './App.vue'
import router from './router'

// Import styles
import '@/styles/button-styles.css'
import '@/styles/styles.css'
import '@/styles/toggle-styles.css'


createApp(App).use(router).mount('#app')
