import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './core/router'
import { onUnauthorized } from './core/api/http'
import { useAuthStore } from './stores/auth.store'
import { alertSessionExpired } from './composables/useAlert'
import 'sweetalert2/dist/sweetalert2.min.css'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

let expiredShown = false
onUnauthorized(async () => {
  if (expiredShown) return
  expiredShown = true
  const next = router.currentRoute.value.fullPath
  useAuthStore().logout()
  await alertSessionExpired()
  expiredShown = false
  router.push({ name: 'login', query: { next } })
})

app.mount('#app')
