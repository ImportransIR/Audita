import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import ResetPassword from './views/ResetPassword.vue'
import New from './views/NewPassword.vue'
import Layout from './components/Layout.vue'
import Dashboard from './views/Dashboard.vue'
import Asignaciones from './views/Asignaciones.vue'
import Requisito from './views/Requisito.vue'
import Reportes from './views/Reportes.vue'
import Clientes from './views/Usuarios.vue'
import Seguridad from './views/Seguridad.vue'
import Evaluacion from './views/Evaluacion.vue'
import Norma from './views/Norma.vue' 
import NuevaAsignacion from './views/NuevaAsignacion.vue'
import ImportarExcel from './views/ImportarExcel.vue'
import { isAuthenticated, isAdmin } from './auth'

const routes = [
  { path: '/', component: Login },
  { path: '/login', component: Login },
  { path: '/reset', component: ResetPassword },
  { path: '/new', component: New },
  {
    // TODO: revisar rename manual de LEX a Audita
    path: '/lex',
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'asignaciones', component: Asignaciones },
      { path: 'asignaciones/nueva', component: NuevaAsignacion },
      { path: 'importar', component: ImportarExcel },
      { path: 'requisito', component: Requisito },
      { path: 'requisito/:id', component: Norma }, 
      { path: 'reportes', component: Reportes },
      { path: 'clientes', component: Clientes },
      { path: 'usuarios', component: Seguridad, meta: { requiresAdmin: true } },
      { path: 'seguridad', component: Seguridad, meta: { requiresAdmin: true } },
      { path: 'evaluacion/:id', component: Evaluacion, props: true }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  if (to.meta?.requiresAuth && !isAuthenticated()) {
    return next('/login')
  }

  if (to.meta?.requiresAdmin && !isAdmin()) {
    return next('/lex/dashboard')
  }

  if ((to.path === '/login' || to.path === '/') && isAuthenticated()) {
    return next('/lex/dashboard')
  }

  return next()
})

export default router
