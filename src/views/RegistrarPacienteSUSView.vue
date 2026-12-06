<template>
  <div class="min-h-screen flex bg-[#f0f4f5] font-sans relative">
    <!-- Menú Lateral -->
    <aside class="w-60 bg-[#1e6a77] text-white flex flex-col justify-between shadow-lg shrink-0">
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
            <span>📊</span><span>Dashboard</span>
          </router-link>
          <router-link to="/admin/registrar-paciente" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-semibold">
            <span>➕</span><span>Registrar Paciente SUS</span>
          </router-link>
          <router-link to="/ventanilla/citas" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📝</span><span>Registrar Cita</span>
          </router-link>
          <router-link to="/admin/gestionar-citas" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📅</span><span>Gestionar Citas</span>
          </router-link>
          <router-link to="/admin/historial-paciente" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📁</span><span>Historial del Paciente</span>
          </router-link>
          <router-link to="/admin/reportes" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863]">
            <span>📈</span><span>Reportes</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-teal-700/60">
        <button @click="cerrarSesion" class="w-full bg-red-600/90 hover:bg-red-700 text-white py-2 rounded-lg text-xs font-bold">
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <!-- Contenedor Central Estilo Tarjeta Institucional -->
    <main class="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-[#e2ecee] to-[#f4f8f9]">
      <div class="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-8">
        <h1 class="text-2xl font-extrabold text-center text-[#1e6a77] tracking-wide mb-6 uppercase">
          REGISTRAR PACIENTE SUS
        </h1>

        <form @submit.prevent="guardarPacienteSUS" class="space-y-4 text-sm">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Cédula de Identidad (CI)</label>
              <input v-model="paciente.ci" type="text" required placeholder="Ej. 7345891" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:border-[#1e6a77] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Fecha de Nacimiento</label>
              <input v-model="paciente.fechaNacimiento" type="date" required class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:border-[#1e6a77] focus:outline-none" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nombres y Apellidos Completos</label>
            <input v-model="paciente.nombreCompleto" type="text" required placeholder="Ej. Juan Carlos Quispe Mamani" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:border-[#1e6a77] focus:outline-none" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Teléfono / WhatsApp</label>
              <input v-model="paciente.telefono" type="text" required placeholder="Ej. 72485910" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:border-[#1e6a77] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Género</label>
              <select v-model="paciente.genero" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white">
                <option value="Femenino">Femenino</option>
                <option value="Masculino">Masculino</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Dirección / Zona (Oruro)</label>
            <input v-model="paciente.direccion" type="text" placeholder="Ej. Urbanización Aurora, Av. Max Fernández" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:border-[#1e6a77] focus:outline-none" />
          </div>

          <!-- Icono de Usuario + Código SUS Gratuito -->
          <div class="flex items-center justify-between bg-teal-50 border border-teal-200 rounded-xl p-3">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-full bg-[#1e6a77] text-white flex items-center justify-center font-bold text-lg">
                👤
              </div>
              <div>
                <p class="text-xs font-bold text-[#1e6a77]">Adscripción Sistema Único de Salud (SUS)</p>
                <p class="text-[11px] text-slate-600">Atención primaria 100% gratuita habilitada</p>
              </div>
            </div>
            <span class="text-xs font-extrabold bg-emerald-600 text-white px-2.5 py-1 rounded">ACTIVO</span>
          </div>

          <div class="pt-2 flex gap-3">
            <button
              type="button"
              @click="router.push('/admin/dashboard')"
              class="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-2.5 rounded-lg text-xs uppercase"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="flex-1 bg-[#1e6a77] hover:bg-[#144d57] text-white font-bold py-2.5 rounded-lg text-xs uppercase shadow"
            >
              Registrar Paciente
            </button>
          </div>
        </form>
      </div>
    </main>

    <!-- Modal Emergente: PACIENTE SUS REGISTRADO EXITOSAMENTE (Igual al patrón de tus capturas) -->
    <div v-if="mostrarModalExito" class="fixed inset-0 bg-black/45 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 text-center border-2 border-[#1e6a77]">
        <h2 class="text-xl font-extrabold text-slate-900 uppercase tracking-wide mb-4">
          PACIENTE SUS REGISTRADO EXITOSAMENTE
        </h2>
        <div class="w-16 h-16 mx-auto bg-teal-50 rounded-full flex items-center justify-center text-[#1e6a77] mb-4 border border-teal-200">
          <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
          </svg>
        </div>
        <p class="text-xs text-slate-600 mb-6">
          <strong>{{ paciente.nombreCompleto }}</strong> (CI: {{ paciente.ci }}) ya puede recibir fichas digitales gratuitas en el Centro de Salud "Aurora".
        </p>
        <div class="flex gap-3">
          <button
            @click="mostrarModalExito = false"
            class="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 py-2.5 rounded-lg text-xs font-bold uppercase"
          >
            Cerrar
          </button>
          <button
            @click="router.push('/ventanilla/citas')"
            class="flex-1 bg-[#1e6a77] hover:bg-[#144d57] text-white py-2.5 rounded-lg text-xs font-bold uppercase"
          >
            Asignar Cita Ahora
          </button>
        </div>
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
const mostrarModalExito = ref(false);

const paciente = ref({
  ci: '',
  nombreCompleto: '',
  fechaNacimiento: '',
  telefono: '',
  genero: 'Femenino',
  direccion: '',
});

const guardarPacienteSUS = async () => {
  if (apiHabilitada) {
    try {
      await api.post('/pacientes', paciente.value);
    } catch {
    }
  }

  mostrarModalExito.value = true;
};

const cerrarSesion = () => {
  authStore.logout();
  router.push({ name: 'Home' });
};
</script>