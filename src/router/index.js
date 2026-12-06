import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore, rolesPorRuta } from '../stores/authStore'

import HomeView from '../views/HomeView.vue'
import ServiciosSUSView from '../views/ServiciosSUSView.vue'
import ConsultarFichaView from '../views/ConsultarFichaView.vue'
import CrearCuentaView from '../views/CrearCuentaView.vue'
import SobreNosotrosView from '../views/ServiciosHorarioUbicacionView.vue'
import DashboardAdminView from '../views/DashboardAdminView.vue'
import VentanillaCitaView from '../views/VentanillaCitaView.vue'
import ColaMedicaView from '../views/ColaMedicaView.vue'
import GestionarCitasView from '../views/GestionarCitasView.vue'
import MedicosHorariosView from '../views/MedicosHorariosView.vue'
import ReportesSUSView from '../views/ReportesSUSView.vue'
import RegistrarPacienteSUSView from '../views/RegistrarPacienteSUSView.vue'
import HistorialPacientesSUSView from '../views/HistorialPacientesSUSView.vue'

const inicioPorRol = {
  Administrador: { name: 'DashboardAdmin' },
  Secretaria: { name: 'VentanillaCitas' },
  Medico: { name: 'ColaMedica' },
}

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/servicios-sus', name: 'ServiciosSUS', component: ServiciosSUSView },
  { path: '/sobre-nosotros', name: 'SobreNosotros', component: SobreNosotrosView },
  { path: '/servicios-horarios', redirect: { name: 'SobreNosotros' } },
  { path: '/consultar-ficha', name: 'ConsultarFicha', component: ConsultarFichaView },
  { path: '/crear-cuenta', name: 'CrearCuenta', component: CrearCuentaView },
  { path: '/admin', redirect: { name: 'DashboardAdmin' } },
  { path: '/ventanilla', redirect: { name: 'VentanillaCitas' } },
  { path: '/cola', redirect: { name: 'ColaMedica' } },
  {
    path: '/admin/dashboard',
    name: 'DashboardAdmin',
    component: DashboardAdminView,
    meta: { requiresAuth: true, roles: rolesPorRuta.DashboardAdmin },
  },
  {
    path: '/admin/registrar-paciente',
    name: 'RegistrarPacienteSUS',
    component: RegistrarPacienteSUSView,
    meta: { requiresAuth: true, roles: rolesPorRuta.RegistrarPacienteSUS },
  },
  {
    path: '/admin/historial-paciente',
    name: 'HistorialPacienteSUS',
    component: HistorialPacientesSUSView,
    meta: { requiresAuth: true, roles: rolesPorRuta.HistorialPacienteSUS },
  },
  {
    path: '/ventanilla/citas',
    name: 'VentanillaCitas',
    component: VentanillaCitaView,
    meta: { requiresAuth: true, roles: rolesPorRuta.VentanillaCitas },
  },
  {
    path: '/admin/gestionar-citas',
    name: 'GestionarCitas',
    component: GestionarCitasView,
    meta: { requiresAuth: true, roles: rolesPorRuta.GestionarCitas },
  },
  {
    path: '/admin/medicos-horarios',
    name: 'MedicosHorarios',
    component: MedicosHorariosView,
    meta: { requiresAuth: true, roles: rolesPorRuta.MedicosHorarios },
  },
  {
    path: '/admin/reportes',
    name: 'ReportesSUS',
    component: ReportesSUSView,
    meta: { requiresAuth: true, roles: rolesPorRuta.ReportesSUS },
  },
  {
    path: '/medico/cola',
    name: 'ColaMedica',
    component: ColaMedicaView,
    meta: { requiresAuth: true, roles: rolesPorRuta.ColaMedica },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: 'Home' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'Home' }
  }

  if (to.meta.roles?.length && !to.meta.roles.includes(auth.userRole)) {
    return inicioPorRol[auth.userRole] || { name: 'Home' }
  }

  return true
})

export default router
