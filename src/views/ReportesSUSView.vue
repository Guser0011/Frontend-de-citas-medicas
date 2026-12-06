<template>
  <div class="min-h-screen flex bg-[#f0f4f5] font-sans">
    <!-- Menú Lateral -->
    <aside class="w-64 bg-[#1e6a77] text-white flex flex-col justify-between shadow-lg shrink-0">
      <div>
        <div class="p-4 flex items-center space-x-3 border-b border-teal-700/60">
          <div class="bg-white/15 p-1.5 rounded-lg">
            <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
            </svg>
          </div>
          <div class="leading-tight">
            <span class="block text-xs text-teal-100">Centro de Salud</span>
            <span class="block text-base font-bold">"Aurora"</span>
          </div>
        </div>

        <nav class="p-3 space-y-1 text-sm">
          <router-link to="/admin/dashboard" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>👥</span><span>Pacientes SUS</span>
          </router-link>
          <router-link to="/ventanilla/citas" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📝</span><span>Registrar Cita</span>
          </router-link>
          <router-link to="/admin/gestionar-citas" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📅</span><span>Gestionar Citas</span>
          </router-link>
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>🩺</span><span>Médicos y Horarios</span>
          </router-link>
          <router-link to="/admin/reportes" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-semibold">
            <span>📊</span><span>Reportes</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-teal-700/60">
        <button @click="cerrarSesion" class="w-full bg-red-600/90 hover:bg-red-700 text-white py-2 rounded-lg text-xs font-bold">
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <!-- Contenido Principal -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-slate-800">Reportes Estadísticos de Atención - SEDES / SUS</h1>
        <button
          @click="imprimirReporte"
          class="bg-[#1e6a77] hover:bg-[#15505a] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase"
        >
          Exportar Reporte PDF
        </button>
      </header>

      <main class="p-6 space-y-6">
        <!-- Resumen por Servicio (Barras Visuales en CSS) -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-base font-bold text-slate-800 mb-4">Demanda de Atenciones por Especialidad (Mes Actual)</h2>
          <div class="space-y-4">
            <div v-for="stat in estadisticasServicios" :key="stat.servicio">
              <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>{{ stat.servicio }}</span>
                <span>{{ stat.atendidos }} pacientes ({{ stat.porcentaje }}%)</span>
              </div>
              <div class="w-full bg-slate-200 rounded-full h-3">
                <div
                  class="bg-[#1e6a77] h-3 rounded-full transition-all duration-500"
                  :style="{ width: stat.porcentaje + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabla Consolidada para Dirección -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-base font-bold text-slate-800 mb-3">Consolidado Mensual de Eficiencia en Ventanilla</h2>
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b text-slate-600 text-xs uppercase">
                <th class="py-3 px-4">Área / Servicio</th>
                <th class="py-3 px-4">Citas Registradas</th>
                <th class="py-3 px-4">Atendidas</th>
                <th class="py-3 px-4">Tiempo Promedio Espera</th>
                <th class="py-3 px-4">Costo al Paciente</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="stat in estadisticasServicios" :key="stat.servicio">
                <td class="py-3 px-4 font-bold text-slate-800">{{ stat.servicio }}</td>
                <td class="py-3 px-4">{{ stat.registradas }}</td>
                <td class="py-3 px-4 text-emerald-700 font-bold">{{ stat.atendidos }}</td>
                <td class="py-3 px-4 text-slate-600">{{ stat.espera }}</td>
                <td class="py-3 px-4 font-bold text-[#1e6a77]">SUS: Bs. 0.00 · Particular: Bs. 10.00</td>
              </tr>
            </tbody>
          </table>
          <p class="mt-4 text-xs text-slate-500">
            La consulta es gratuita para pacientes adscritos al SUS. Los pacientes sin SUS abonan Bs. 10.00 por consulta.
          </p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

const estadisticasServicios = ref([
  { servicio: 'Medicina General', registradas: 420, atendidos: 405, porcentaje: 38, espera: '8 min' },
  { servicio: 'Pediatría', registradas: 260, atendidos: 252, porcentaje: 24, espera: '10 min' },
  { servicio: 'Ginecología y Obstetricia', registradas: 155, atendidos: 152, porcentaje: 14, espera: '9 min' },
  { servicio: 'Odontología', registradas: 130, atendidos: 126, porcentaje: 12, espera: '15 min' },
  { servicio: 'Laboratorio Clínico', registradas: 95, atendidos: 90, porcentaje: 8, espera: '12 min' },
  { servicio: 'Psicología', registradas: 45, atendidos: 44, porcentaje: 4, espera: '20 min' },
]);

const imprimirReporte = () => {
  window.print();
};

const cerrarSesion = () => {
  authStore.logout();
  router.push('/');
};
</script>