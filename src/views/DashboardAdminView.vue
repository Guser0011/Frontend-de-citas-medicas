<template>
  <div class="min-h-screen flex bg-[#f0f4f5] font-sans">
    <!-- Menú Lateral Izquierdo (Idéntico a Figura 8) -->
    <aside class="w-64 bg-[#1e6a77] text-white flex flex-col justify-between shadow-lg">
      <div>
        <!-- Logo Superior -->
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
          MenuLateral
        </div>

        <nav class="px-2 space-y-1 text-sm">
          <router-link
            to="/admin/dashboard"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-medium"
          >
            <span>👥</span>
            <span>Gestionar Pacientes (SUS)</span>
          </router-link>
          <router-link
            to="/ventanilla/citas"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition"
          >
            <span>📅</span>
            <span>Gestionar Citas</span>
          </router-link>
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition">
            <span>🩺</span>
            <span>Gestionar Médicos</span>
          </router-link>
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition">
            <span>🏥</span>
            <span>Especialidades</span>
          </router-link>
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition">
            <span>🕒</span>
            <span>Horarios</span>
          </router-link>
          <router-link to="/admin/reportes" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition">
            <span>📊</span>
            <span>Reportes</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-teal-700/60">
        <button
          @click="cerrarSesion"
          class="w-full bg-red-600/90 hover:bg-red-700 text-white py-2 rounded-lg text-xs font-bold tracking-wide transition"
        >
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <!-- Contenido Principal -->
    <div class="flex-1 flex flex-col">
      <!-- Barra Superior -->
      <header class="bg-white border-b border-slate-200 px-6 py-3.5 flex justify-between items-center">
        <h1 class="text-xl font-bold text-slate-800">Página Principal Aurora</h1>
        <div class="flex items-center space-x-4 text-sm text-slate-600 font-medium">
          <span>{{ authStore.userRole || 'Administrador/Secretaria' }} ▾</span>
        </div>
      </header>

      <main class="p-6 space-y-6">
        <p class="text-xs font-bold text-slate-500 uppercase tracking-wider">AreaTrabajoAdmin</p>

        <!-- 4 Tarjetas KPI (Idénticas a Figura 8) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
            <div>
              <p class="text-xs text-slate-500 font-semibold">Total Citas Hoy</p>
              <p class="text-2xl font-extrabold text-slate-800 mt-1">{{ kpis.totalCitasHoy }}</p>
            </div>
            <span class="text-2xl text-[#1e6a77]">📋</span>
          </div>

          <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
            <div>
              <p class="text-xs text-slate-500 font-semibold">Pacientes Atendidos</p>
              <p class="text-2xl font-extrabold text-slate-800 mt-1">{{ kpis.pacientesAtendidos }}</p>
            </div>
            <span class="text-2xl text-[#1e6a77]">📅</span>
          </div>

          <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
            <div>
              <p class="text-xs text-slate-500 font-semibold">Médicos Disponibles</p>
              <p class="text-2xl font-extrabold text-slate-800 mt-1">{{ kpis.medicosDisponibles }}</p>
            </div>
            <span class="text-2xl text-[#1e6a77]">👨‍⚕️</span>
          </div>

          <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
            <div>
              <p class="text-xs text-slate-500 font-semibold">Cobertura SUS</p>
              <p class="text-xl font-extrabold text-slate-800 mt-1">100% Gratuita</p>
              <p class="text-[11px] text-slate-500 mt-1">Sin SUS: Bs. 10.00</p>
            </div>
          </div>
        </div>

        <!-- Buscador y Tabla Pacientes SUS -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <!-- Barra de Búsqueda -->
          <div class="flex max-w-md mb-5">
            <input
              v-model="busqueda"
              type="text"
              placeholder="CI / Nombre del Paciente"
              class="flex-1 border border-slate-300 rounded-l-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1e6a77]"
            />
            <button class="bg-[#1e6a77] text-white px-4 py-2 rounded-r-lg text-sm font-semibold">
              🔍
            </button>
          </div>

          <h2 class="text-base font-bold text-slate-800 mb-3">Pacientes SUS</h2>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-y border-slate-200 text-slate-600 text-xs">
                  <th class="py-3 px-4">Nombre del Paciente</th>
                  <th class="py-3 px-4">CI / Cédula</th>
                  <th class="py-3 px-4">Paciente SUS</th>
                  <th class="py-3 px-4">Próxima Cita</th>
                  <th class="py-3 px-4 text-center">Acción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="pac in pacientesFiltrados" :key="pac.idPaciente" class="hover:bg-slate-50">
                  <td class="py-3 px-4 font-medium text-slate-800">{{ pac.nombreCompleto }}</td>
                  <td class="py-3 px-4 text-slate-600">{{ pac.ci }}</td>
                  <td class="py-3 px-4 font-semibold text-teal-700">SÍ</td>
                  <td class="py-3 px-4 text-slate-600">{{ pac.proximaCita }}</td>
                  <td class="py-3 px-4 text-center space-x-2">
                    <button
                      @click="editarPaciente(pac)"
                      class="bg-[#2a8594] hover:bg-[#1e6a77] text-white px-3 py-1 rounded text-xs font-semibold"
                    >
                      Editar
                    </button>
                    <button
                      @click="irAVentanilla"
                      class="bg-[#1e6a77] hover:bg-[#15505a] text-white px-3 py-1 rounded text-xs font-semibold"
                    >
                      Habilitar Cita
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import api, { apiHabilitada } from '../services/api';

const router = useRouter();
const authStore = useAuthStore();

const kpis = ref({ totalCitasHoy: 42, pacientesAtendidos: 28, medicosDisponibles: 5 });
const busqueda = ref('');
const pacientes = ref([
  { idPaciente: 1, nombreCompleto: 'Carlos Mamani Quispe', ci: '5533642918', proximaCita: '18/11/2026' },
  { idPaciente: 2, nombreCompleto: 'María Elena Choque', ci: '5923535553', proximaCita: '18/11/2026' },
]);

const pacientesFiltrados = computed(() =>
  pacientes.value.filter(
    (p) =>
      p.ci.includes(busqueda.value) ||
      p.nombreCompleto.toLowerCase().includes(busqueda.value.toLowerCase())
  )
);

const editarPaciente = (pac) => {
  alert(`Editando registro SUS de: ${pac.nombreCompleto}`);
};

const irAVentanilla = () => {
  router.push('/ventanilla/citas');
};

const cerrarSesion = () => {
  authStore.logout();
  router.push('/');
};

onMounted(async () => {
  if (!apiHabilitada) return;

  try {
    const { data } = await api.get('/pacientes');
    if (data.length) pacientes.value = data;
  } catch {
  }
});
</script>