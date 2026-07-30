import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import { router } from "./router";
import './styles/reset.css'

try {
    const app = createApp(App)

    // Use router
    app.use(router)

    // Use store
    app.use(createPinia())

    // Mount
    app.mount('#app')

} catch (error) {
    console.error('error')
    console.log(error)
}