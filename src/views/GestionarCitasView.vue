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
          <router-link to="/admin/gestionar-citas" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-semibold">
            <span>📅</span><span>Gestionar Citas</span>
          </router-link>
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>🩺</span><span>Médicos y Horarios</span>
          </router-link>
          <router-link to="/admin/reportes" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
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

    <!-- Área Principal -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-slate-800">Gestionar Citas e Historial de Atenciones</h1>
        <span class="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
          SUS gratuito · Particular Bs. 10.00
        </span>
      </header>

      <main class="p-6 space-y-5">
        <!-- Filtros de Búsqueda -->
        <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-wrap gap-3 items-center justify-between">
          <div class="flex flex-wrap gap-3 flex-1">
            <input
              v-model="filtroTexto"
              type="text"
              placeholder="Buscar por Turn Code, CI o Paciente..."
              class="border border-slate-300 rounded-lg px-3.5 py-2 text-sm w-64 focus:outline-none focus:border-[#1e6a77]"
            />
            <select v-model="filtroEstado" class="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
              <option value="">Todos los Estados</option>
              <option value="Registrada">Registrada</option>
              <option value="Habilitada">Habilitada</option>
              <option value="Atendida">Atendida</option>
              <option value="Cancelada">Cancelada</option>
            </select>
          </div>

          <router-link
            to="/ventanilla/citas"
            class="bg-[#1e6a77] hover:bg-[#15505a] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide"
          >
            + Nueva Cita Ventanilla
          </router-link>
        </div>

        <!-- Tabla de Citas -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs uppercase">
                <th class="py-3 px-4">Ficha</th>
                <th class="py-3 px-4">Paciente (CI)</th>
                <th class="py-3 px-4">Servicio / Médico</th>
                <th class="py-3 px-4">Fecha y Hora</th>
                <th class="py-3 px-4">Estado</th>
                <th class="py-3 px-4">Costo</th>
                <th class="py-3 px-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="cita in citasFiltradas" :key="cita.idCita" class="hover:bg-slate-50">
                <td class="py-3 px-4 font-extrabold text-[#1e6a77]">{{ cita.turnCode }}</td>
                <td class="py-3 px-4">
                  <p class="font-bold text-slate-800">{{ cita.paciente }}</p>
                  <p class="text-xs text-slate-500">CI: {{ cita.ci }}</p>
                </td>
                <td class="py-3 px-4">
                  <p class="font-medium text-slate-700">{{ cita.servicio }}</p>
                  <p class="text-xs text-slate-500">{{ cita.medico }}</p>
                </td>
                <td class="py-3 px-4 text-slate-600 text-xs">{{ cita.fecha }} • {{ cita.hora }}</td>
                <td class="py-3 px-4">
                  <span :class="claseEstado(cita.estado)" class="text-xs font-bold px-2.5 py-1 rounded-full">
                    {{ cita.estado }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span :class="cita.adscritoSUS ? 'text-emerald-700' : 'text-amber-700'" class="text-xs font-bold">
                    {{ cita.adscritoSUS ? 'Bs. 0.00 (SUS)' : 'Bs. 10.00' }}
                  </span>
                </td>
                <td class="py-3 px-4 text-center space-x-2">
                  <button
                    v-if="cita.estado !== 'Atendida' && cita.estado !== 'Cancelada'"
                    @click="abrirModalReprogramar(cita)"
                    class="bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1 rounded text-xs font-semibold"
                  >
                    Reprogramar
                  </button>
                  <button
                    v-if="cita.estado !== 'Atendida' && cita.estado !== 'Cancelada'"
                    @click="cancelarCita(cita)"
                    class="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    @click="verFicha(cita)"
                    class="bg-[#247a89] hover:bg-[#1e6a77] text-white px-2.5 py-1 rounded text-xs font-semibold"
                  >
                    Ficha
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>

    <!-- Modal Reprogramar Cita -->
    <div v-if="citaSeleccionada" class="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <h3 class="text-lg font-bold text-slate-800 mb-3">
          Reprogramar Cita ({{ citaSeleccionada.turnCode }})
        </h3>
        <p class="text-xs text-slate-500 mb-4">Paciente: {{ citaSeleccionada.paciente }}</p>

        <div class="space-y-3 text-sm">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nueva Fecha</label>
            <input v-model="nuevaFecha" type="date" class="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nuevo Horario</label>
            <select v-model="nuevaHora" class="w-full border rounded-lg px-3 py-2 bg-white">
              <option value="08:30">08:30 AM</option>
              <option value="09:30">09:30 AM</option>
              <option value="10:30">10:30 AM</option>
              <option value="14:30">14:30 PM</option>
            </select>
          </div>
        </div>

        <div class="mt-5 flex justify-end space-x-2">
          <button @click="citaSeleccionada = null" class="px-4 py-2 text-xs font-bold text-slate-600">Cerrar</button>
          <button @click="guardarReprogramacion" class="bg-[#1e6a77] text-white px-4 py-2 rounded-lg text-xs font-bold">
            Guardar y Notificar API
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

const filtroTexto = ref('');
const filtroEstado = ref('');
const citaSeleccionada = ref(null);
const nuevaFecha = ref('2026-11-19');
const nuevaHora = ref('09:30');

const listaCitas = ref([
  { idCita: 1, turnCode: 'AUR-014', paciente: 'Carlos Mamani Quispe', ci: '5533642918', servicio: 'Medicina General', medico: 'Dr. Pérez', fecha: '2026-11-18', hora: '08:30', estado: 'Habilitada', adscritoSUS: true },
  { idCita: 2, turnCode: 'AUR-015', paciente: 'María Elena Choque', ci: '5923535553', servicio: 'Pediatría', medico: 'Dra. Gómez', fecha: '2026-11-18', hora: '09:00', estado: 'Registrada', adscritoSUS: true },
  { idCita: 3, turnCode: 'AUR-016', paciente: 'José Luis Condori', ci: '4058123', servicio: 'Odontología', medico: 'Dra. Cruz', fecha: '2026-11-18', hora: '09:30', estado: 'Atendida', adscritoSUS: true },
  { idCita: 4, turnCode: 'AUR-017', paciente: 'Ana Rosa Flores', ci: '7312984', servicio: 'Laboratorio Clínico', medico: 'Dr. Vargas', fecha: '2026-11-18', hora: '10:00', estado: 'Cancelada', adscritoSUS: true },
  { idCita: 5, turnCode: 'AUR-018', paciente: 'Luis Fernando Apaza', ci: '6845120', servicio: 'Psicología', medico: 'Lic. Siles', fecha: '2026-11-18', hora: '10:30', estado: 'Registrada', adscritoSUS: false },
  { idCita: 6, turnCode: 'AUR-019', paciente: 'Silvia Rojas Ticona', ci: '9251478', servicio: 'Ginecología y Obstetricia', medico: 'Dra. Fernández', fecha: '2026-11-18', hora: '11:00', estado: 'Habilitada', adscritoSUS: true },
]);

const citasFiltradas = computed(() =>
  listaCitas.value.filter((c) => {
    const coincideTexto =
      c.turnCode.toLowerCase().includes(filtroTexto.value.toLowerCase()) ||
      c.paciente.toLowerCase().includes(filtroTexto.value.toLowerCase()) ||
      c.ci.includes(filtroTexto.value);
    const coincideEstado = !filtroEstado.value || c.estado === filtroEstado.value;
    return coincideTexto && coincideEstado;
  })
);

const claseEstado = (estado) =>
  ({
    Habilitada: 'bg-emerald-100 text-emerald-800',
    Registrada: 'bg-amber-100 text-amber-800',
    Atendida: 'bg-sky-100 text-sky-800',
    Cancelada: 'bg-red-100 text-red-800',
  }[estado] || 'bg-slate-100 text-slate-700');

const abrirModalReprogramar = (cita) => {
  citaSeleccionada.value = cita;
  nuevaFecha.value = cita.fecha;
  nuevaHora.value = cita.hora;
};

const cancelarCita = (cita) => {
  cita.estado = 'Cancelada';
};

const verFicha = (cita) => {
  router.push({ name: 'HistorialPacienteSUS', query: { ficha: cita.turnCode } });
};

const guardarReprogramacion = () => {
  if (!citaSeleccionada.value) return;
  citaSeleccionada.value.fecha = nuevaFecha.value;
  citaSeleccionada.value.hora = nuevaHora.value;
  citaSeleccionada.value = null;
};

const cerrarSesion = () => {
  authStore.logout();
  router.push({ name: 'Home' });
};
</script>