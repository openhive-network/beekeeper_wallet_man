import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import beekeeperFactory from '@hive/beekeeper'
import {createBeekeeper} from './helpers/beekeeperSession'

const app = createApp(App)
app.use(router)

const makeSession = async () => {
    try {
        const beekeeperSession = await createBeekeeper()
        app.mount('#app')
    }
    catch(error){
        console.error(error)
    }
}

makeSession()