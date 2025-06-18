import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import ResetPassword from './views/ResetPassword.vue'
import New from './views/NewPassword.vue'
import Layout from './components/Layout.vue'
import Dashboard from './views/Dashboard.vue'
import Asignaciones from './views/Asignaciones.vue'
import Requisito from './views/Requisito.vue'
import Reportes from './views/Reportes.vue'
import Usuarios from './views/Usuarios.vue'
import Seguridad from './views/Seguridad.vue'
import Evaluacion from './views/Evaluacion.vue'
import Norma from './views/Norma.vue' 
import NuevaAsignacion from './views/NuevaAsignacion.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/login', component: Login },
  { path: '/reset', component: ResetPassword },
  { path: '/new', component: New },
  {
    path: '/lex',
    component: Layout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'asignaciones', component: Asignaciones },
      { path: 'asignaciones/nueva', component: NuevaAsignacion },
      { path: 'requisito', component: Requisito },
      { path: 'requisito/:id', component: Norma }, 
      { path: 'reportes', component: Reportes },
      { path: 'usuarios', component: Usuarios },
      { path: 'seguridad', component: Seguridad },
      { path: 'evaluacion/:id', component: Evaluacion, props: true }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
