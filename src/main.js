import { createApp } from 'vue'
import App from './App.vue'

/* Bootstrap */
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

/* Router */
import router from './router/index.js'

/* Mount App + Router */
createApp(App).use(router).mount('#app')
