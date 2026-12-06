<template>
  <div class="min-h-screen flex bg-[#f0f4f5] font-sans relative">
    <!-- Menú Lateral Médico (Idéntico a Figura 10) -->
    <aside class="w-60 bg-[#1e6a77] text-white flex flex-col justify-between shadow-lg">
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

        <div class="px-4 pt-4 pb-2 text-xs uppercase tracking-wider text-teal-200 font-semibold">
          MenuMedico
        </div>

        <nav class="px-2 space-y-1 text-sm">
          <router-link
            to="/medico/cola"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-medium"
          >
            <span>📋</span>
            <span>ColaCitasMedicas</span>
          </router-link>
          <router-link
            v-if="authStore.puedeVer('HistorialPacienteSUS')"
            to="/admin/historial-paciente"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition"
          >
            <span>📁</span>
            <span>Historial SUS</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-teal-700/60">
        <button @click="cerrarSesion" class="w-full bg-red-600/90 hover:bg-red-700 text-white py-2 rounded-lg text-xs font-bold">
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <!-- Contenido Principal Médico -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white border-b border-slate-200 px-6 py-3.5 flex justify-between items-center">
        <h1 class="text-xl font-bold text-slate-800">ColaCitasMedicas</h1>
        <span class="text-sm font-semibold text-slate-600">Médico ▾</span>
      </header>

      <main class="p-6">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-bold text-slate-800 mb-4">Pacientes Asignados para Atender</h2>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-y border-slate-200 text-slate-600 text-xs">
                  <th class="py-3 px-4">Paciente</th>
                  <th class="py-3 px-4">Turn Code</th>
                  <th class="py-3 px-4">Estado Cola</th>
                  <th class="py-3 px-4">Cobertura</th>
                  <th class="py-3 px-4 text-center">Acción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="cita in colaCitas" :key="cita.idCita" class="hover:bg-slate-50">
                  <td class="py-3.5 px-4">
                    <p class="font-bold text-slate-800">{{ cita.nombrePaciente }}</p>
                    <p class="text-xs text-slate-500">{{ cita.consultorio }}</p>
                  </td>
                  <td class="py-3.5 px-4 font-bold text-slate-700">{{ cita.turnCode }}</td>
                  <td class="py-3.5 px-4">
                    <span
                      :class="cita.estado === 'Habilitada' ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'"
                      class="text-xs font-bold px-3 py-1 rounded-full"
                    >
                      {{ cita.estado }}
                    </span>
                  </td>
                  <td class="py-3.5 px-4">
                    <span
                      :class="cita.adscritoSUS ? 'bg-[#247a89] text-white' : 'bg-amber-600 text-white'"
                      class="text-xs font-bold px-3 py-1 rounded-full"
                    >
                      {{ cita.adscritoSUS ? 'SUS - Gratuita' : 'Particular - Bs. 10.00' }}
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-center space-x-2">
                    <button
                      @click="habilitarCitaYNotificar(cita)"
                      class="bg-[#1b7a5c] hover:bg-[#145e47] text-white px-3.5 py-1.5 rounded text-xs font-bold transition"
                    >
                      Habilitar Cita Médica
                    </button>
                    <button
                      @click="finalizarAtencion(cita)"
                      class="bg-slate-600 hover:bg-slate-700 text-white px-3.5 py-1.5 rounded text-xs font-bold transition"
                    >
                      Finalizar Atención
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>

    <!-- Alerta Flotante Inferior Derecha: Notificación API (Idéntica a Figura 10) -->
    <div
      v-if="notificacionFlotante.visible"
      class="fixed bottom-5 right-5 bg-white border-l-4 border-[#1e6a77] shadow-2xl rounded-xl p-4 max-w-sm flex items-start space-x-3 z-50"
    >
      <span class="text-xl text-[#1e6a77]">✉️</span>
      <div class="flex-1 text-xs">
        <div class="flex justify-between items-center">
          <p class="font-bold text-slate-800">Notificación API</p>
          <button @click="notificacionFlotante.visible = false" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
        </div>
        <p class="text-slate-600 mt-1">{{ notificacionFlotante.mensaje }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import api, { apiHabilitada } from '../services/api';

const router = useRouter();
const authStore = useAuthStore();

const colaCitas = ref([
  { idCita: 1, nombrePaciente: 'Carlos Mamani Quispe', consultorio: 'Consultorio 2', turnCode: 'AUR-014', estado: 'En Espera', adscritoSUS: true },
  { idCita: 2, nombrePaciente: 'María Elena Choque', consultorio: 'Consultorio 2', turnCode: 'AUR-015', estado: 'En Espera', adscritoSUS: true },
  { idCita: 3, nombrePaciente: 'José Luis Condori', consultorio: 'Consultorio 2', turnCode: 'AUR-016', estado: 'Habilitada', adscritoSUS: false },
]);

const notificacionFlotante = ref({
  visible: true,
  mensaje: 'API - WhatsApp/SMS: Su cita en Consultorio 2 está HABILITADA.',
});

const habilitarCitaYNotificar = async (cita) => {
  cita.estado = 'Habilitada';
  notificacionFlotante.value = {
    visible: true,
    mensaje: `API - WhatsApp/SMS: Su cita (${cita.turnCode}) para ${cita.nombrePaciente} en ${cita.consultorio} está HABILITADA.`,
  };

  if (apiHabilitada) {
    try {
      await api.patch(`/citas/${cita.idCita}/habilitar`);
    } catch {
    }
  }
};

const finalizarAtencion = (cita) => {
  colaCitas.value = colaCitas.value.filter((c) => c.idCita !== cita.idCita);
};

const cerrarSesion = () => {
  authStore.logout();
  router.push('/');
};
</script>
