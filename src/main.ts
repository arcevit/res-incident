import './assets/main.css'

import { createApp } from 'vue'
import vuetify from './plugins/vuetify'
import { VueQueryPlugin } from '@tanstack/vue-query'

import App from './App.vue'
import router from './router'
import { queryClient } from './core/apiUtils/queryHelper'

const app = createApp(App)

async function prepareApp() {
  const { worker } = await import('./assets/mocks/browser')
  return worker.start()
}

// start app only development mode with msw
prepareApp().then(() => {
  app.use(router)
  app.use(vuetify)
  app.use(VueQueryPlugin, { queryClient })

  app.mount('#app')
})
