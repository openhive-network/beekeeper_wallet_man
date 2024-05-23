import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createBeekeeper } from './helpers/beekeeperSession'

const app = createApp(App)

app.use(router)

createBeekeeper()
.then(beekeeperSession => {

app.config.globalProperties.$beekeeper = beekeeperSession

app.mount('#app')
})
.catch(error => {
console.error('Błąd podczas tworzenia sesji Beekeeper:', error)
})