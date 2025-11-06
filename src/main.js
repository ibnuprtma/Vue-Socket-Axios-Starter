import { createApp } from 'vue'
import App from './App.vue'
import { socketPlugin } from './plugins/socket'
import { apiPlugin } from './plugins/api'

const app = createApp(App)

// Install plugins
app.use(socketPlugin)
app.use(apiPlugin)

app.mount('#app')

