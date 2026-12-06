<template>
  <div class="min-h-screen flex bg-[#e6eff1] font-sans">
    <!-- Menú Lateral -->
    <aside class="w-56 bg-[#17252a] text-white flex flex-col justify-between shrink-0">
      <div>
        <div class="p-4 flex items-center space-x-2.5 border-b border-slate-700">
          <span class="text-2xl text-[#3aafa9]">✚</span>
          <div class="leading-tight">
            <span class="block text-xs text-slate-300">Centro de Salud</span>
            <span class="block text-sm font-bold">"Aurora"</span>
          </div>
        </div>

        <nav class="p-3 space-y-1.5 text-xs font-semibold uppercase tracking-wider">
          <router-link
            v-if="authStore.puedeVer('DashboardAdmin')"
            to="/admin/dashboard"
            class="block px-3 py-2.5 rounded hover:bg-slate-800 text-slate-300"
          >
            Inicio / Dashboard
          </router-link>
          <router-link to="/admin/historial-paciente" class="block px-3 py-2.5 rounded bg-[#2b7a78] text-white">
            Historial SUS
          </router-link>
          <router-link
            v-if="authStore.puedeVer('VentanillaCitas')"
            to="/ventanilla/citas"
            class="block px-3 py-2.5 rounded hover:bg-slate-800 text-slate-300"
          >
            Nueva Cita
          </router-link>
          <router-link
            v-if="authStore.puedeVer('GestionarCitas')"
            to="/admin/gestionar-citas"
            class="block px-3 py-2.5 rounded hover:bg-slate-800 text-slate-300"
          >
            Gestionar Citas
          </router-link>
          <router-link
            v-if="authStore.puedeVer('ColaMedica')"
            to="/medico/cola"
            class="block px-3 py-2.5 rounded hover:bg-slate-800 text-slate-300"
          >
            Cola Médica
          </router-link>
        </nav>
      </div>

      <div class="p-4">
        <button @click="cerrarSesion" class="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded text-xs font-bold">
          Salir
        </button>
      </div>
    </aside>

    <!-- Contenido Principal Dividido en 2 Columnas -->
    <main class="flex-1 p-6">
      <div class="flex flex-wrap justify-between items-center mb-5 gap-3">
        <h1 class="text-2xl font-extrabold text-slate-800 uppercase tracking-wide">
          HISTORIAL DEL PACIENTE (SUS)
        </h1>
        <div class="flex gap-2">
          <input
            v-model="ciBuscar"
            type="text"
            placeholder="Buscar por CI..."
            class="border border-slate-300 bg-white rounded-lg px-3 py-1.5 text-sm"
          />
          <button @click="buscarPaciente" class="bg-[#1e6a77] text-white px-4 py-1.5 rounded-lg text-xs font-bold uppercase">
            Consultar
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Columna Izquierda: Datos Personales del Paciente -->
        <div class="lg:col-span-5 bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-4">
          <div class="flex items-center justify-between border-b pb-3">
            <h2 class="text-sm font-extrabold text-[#1e6a77] uppercase">Ficha del Asegurado SUS</h2>
            <span class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl">👤</span>
          </div>

          <div class="space-y-3 text-sm">
            <div>
              <span class="block text-xs font-bold text-slate-500">Nombre Completo</span>
              <p class="font-bold text-slate-800 border-b pb-1">{{ datosPaciente.nombre }}</p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <span class="block text-xs font-bold text-slate-500">Cédula (CI)</span>
                <p class="font-semibold text-slate-800 border-b pb-1">{{ datosPaciente.ci }}</p>
              </div>
              <div>
                <span class="block text-xs font-bold text-slate-500">Edad</span>
                <p class="font-semibold text-slate-800 border-b pb-1">{{ datosPaciente.edad }} años</p>
              </div>
            </div>
            <div>
              <span class="block text-xs font-bold text-slate-500">Teléfono de Contacto</span>
              <p class="font-semibold text-slate-800 border-b pb-1">{{ datosPaciente.telefono }}</p>
            </div>
            <div>
              <span class="block text-xs font-bold text-slate-500">Dirección</span>
              <p class="font-semibold text-slate-800 border-b pb-1">{{ datosPaciente.direccion }}</p>
            </div>
            <div>
              <span class="block text-xs font-bold text-slate-500">Observaciones Médicas Base</span>
              <p class="text-xs text-slate-600 bg-slate-50 p-2.5 rounded border mt-1">
                {{ datosPaciente.observaciones }}
              </p>
            </div>
          </div>
        </div>

        <!-- Columna Derecha: Datos Generales e Historial de Atenciones -->
        <div class="lg:col-span-7 bg-white rounded-xl shadow-md border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between border-b pb-3 mb-4">
              <h2 class="text-sm font-extrabold text-[#1e6a77] uppercase">Atenciones y Citas Previas</h2>
              <span class="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                {{ historialCitas.length }} Registros
              </span>
            </div>

            <div class="space-y-3">
              <div
                v-for="item in historialCitas"
                :key="item.codigo"
                class="border border-slate-200 rounded-lg p-3.5 hover:bg-slate-50 flex justify-between items-center"
              >
                <div>
                  <p class="text-xs font-extrabold text-[#1e6a77]">{{ item.codigo }} • {{ item.fecha }}</p>
                  <p class="text-sm font-bold text-slate-800">{{ item.servicio }} — {{ item.medico }}</p>
                  <p class="text-xs text-slate-500">Diagnóstico/Motivo: {{ item.motivo }}</p>
                </div>
                <span class="bg-teal-100 text-teal-900 text-xs font-bold px-2.5 py-1 rounded-full">
                  {{ item.estado }}
                </span>
              </div>
            </div>
          </div>

          <!-- Botón Destacado Inferior (Similar al botón naranja de tu captura) -->
          <div class="mt-6 pt-4 border-t">
            <button
              @click="router.push('/ventanilla/citas')"
              class="w-full bg-[#e67e22] hover:bg-[#d35400] text-white font-extrabold py-3 rounded-lg text-xs uppercase tracking-wider shadow transition"
            >
              Agendar Nueva Cita Gratuita (SUS) para este Paciente
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();
const ciBuscar = ref('5533642918');

const datosPaciente = ref({
  nombre: 'Carlos Mamani Quispe',
  ci: '5533642918',
  edad: 34,
  telefono: '72458910',
  direccion: 'Urb. Aurora, Av. Max Fernández - Oruro',
  observaciones: 'Paciente adscrito al SUS. Sin alergias medicamentosas conocidas.',
});

const historialCitas = ref([
  { codigo: 'AUR-014', fecha: '18/11/2026', servicio: 'Medicina General', medico: 'Dr. Roberto Pérez', motivo: 'Control general preventivo', estado: 'Habilitada' },
  { codigo: 'AUR-009', fecha: '04/10/2026', servicio: 'Laboratorio Clínico', medico: 'Dr. Jorge Vargas', motivo: 'Hemograma completo SUS', estado: 'Atendida' },
  { codigo: 'AUR-002', fecha: '12/08/2026', servicio: 'Medicina General', medico: 'Dr. Roberto Pérez', motivo: 'Consulta ambulatoria', estado: 'Atendida' },
]);

const buscarPaciente = () => {
  alert(`Mostrando historial clínico administrativo para CI: ${ciBuscar.value}`);
};

const cerrarSesion = () => {
  authStore.logout();
  router.push({ name: 'Home' });
};
</script>