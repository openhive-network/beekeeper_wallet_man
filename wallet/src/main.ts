import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createBeekeeper } from './helpers/beekeeperSession'

const app = createApp(App)

// Dodaj router do aplikacji
app.use(router)

// Utwórz sesję Beekeeper i przekaż ją jako plugin Vue
createBeekeeper()
.then(beekeeperSession => {
// Przekaż sesję Beekeeper jako plugin Vue
app.config.globalProperties.$beekeeper = beekeeperSession
// Zamontuj aplikację Vue, gdy sesja Beekeeper zostanie utworzona
app.mount('#app')
})
.catch(error => {
console.error('Błąd podczas tworzenia sesji Beekeeper:', error)
})