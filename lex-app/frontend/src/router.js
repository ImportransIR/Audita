import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import ResetPassword from './views/ResetPassword.vue'
import New from './views/NewPassword.vue'

const routes = [
  { path: '/', component: Login },                  // También puedes dejar '/' como login inicial
  { path: '/login', component: Login },
  { path: '/reset', component: ResetPassword },
  { path: '/new', component: New }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
