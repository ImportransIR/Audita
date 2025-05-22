import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import ResetPassword from './views/ResetPassword.vue'

const routes = [
  { path: '/', component: Login },                  // También puedes dejar '/' como login inicial
  { path: '/login', component: Login },
  { path: '/reset', component: ResetPassword }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
