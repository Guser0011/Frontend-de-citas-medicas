<template>
  <div class="min-h-screen flex bg-[#f0f4f5] font-sans">
    <!-- Menú Lateral Secretaria (Idéntico a Figura 9) -->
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
          Secretaria
        </div>

        <nav class="px-2 space-y-1 text-sm">
          <router-link
            to="/ventanilla/citas"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-medium"
          >
            <span>📝</span>
            <span>Registrar Cita</span>
          </router-link>
          <router-link
            to="/admin/dashboard"
            class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition"
          >
            <span>👥</span>
            <span>Pacientes SUS</span>
          </router-link>
          <router-link to="/admin/reportes" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-teal-50 hover:bg-[#175863] transition">
            <span>📊</span>
            <span>Reportes</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-teal-700/60">
        <button @click="cerrarSesion" class="w-full bg-teal-900/70 hover:bg-teal-950 text-white py-2 rounded-lg text-xs font-semibold">
          Salir al Inicio
        </button>
      </div>
    </aside>

    <!-- Área Principal Dividida (Formulario Izquierda + Ficha Digital Derecha) -->
    <main class="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Panel Izquierdo: Registrar Cita en Ventanilla -->
      <div class="lg:col-span-7 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h1 class="text-2xl font-bold text-slate-800 mb-5">Registrar Cita en Ventanilla</h1>

        <form @submit.prevent="registrarYDerivarCita" class="space-y-4 text-sm">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Paciente CI</label>
            <div class="relative">
              <input
                v-model="formCita.ci"
                type="text"
                required
                placeholder="Ej. 8525658891"
                class="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-slate-700 focus:outline-none focus:border-[#1e6a77]"
              />
              <span class="absolute right-3 top-2 text-emerald-600 font-bold">✓</span>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nombre Completo</label>
            <input
              v-model="formCita.nombreCompleto"
              type="text"
              required
              placeholder="Nombre Completo del Paciente"
              class="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-slate-700 focus:outline-none focus:border-[#1e6a77]"
            />
          </div>

          <!-- Switch Adscrito SUS -->
          <div class="py-1">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-700">Paciente adscrito al SUS (consulta gratuita)</span>
              <label class="inline-flex items-center cursor-pointer">
                <input v-model="formCita.adscritoSUS" type="checkbox" class="sr-only peer" />
                <div class="w-11 h-6 bg-slate-300 rounded-full peer peer-checked:bg-[#1e6a77] relative after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>
            <p class="text-[11px] text-slate-500 mt-1">
              Si el paciente no cuenta con SUS, la consulta tiene un costo de Bs. 10.00.
            </p>
          </div>

          <div
            class="flex items-center justify-between rounded-lg border px-3 py-2"
            :class="formCita.adscritoSUS ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'"
          >
            <span class="text-xs font-bold text-slate-700">Costo de la consulta</span>
            <span class="text-sm font-extrabold" :class="formCita.adscritoSUS ? 'text-emerald-700' : 'text-amber-700'">
              {{ costoConsulta }}
            </span>
          </div>

          <!-- Selección Especialidad / Médico -->
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Especialidad / Médico</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 border border-slate-200 rounded-lg p-3 bg-slate-50">
              <label v-for="esp in especialidades" :key="esp.valor" class="flex items-center space-x-2.5 cursor-pointer">
                <input type="radio" v-model="formCita.especialidadMedico" :value="esp.valor" class="text-[#1e6a77]" />
                <span class="text-xs font-medium text-slate-700">{{ esp.etiqueta }} → <strong>{{ esp.medico }}</strong></span>
              </label>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Observación Opcional</label>
            <textarea
              v-model="formCita.observacion"
              rows="2"
              placeholder="Ej. Control preventivo o síntomas leves..."
              class="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1e6a77]"
            ></textarea>
          </div>

          <button
            type="submit"
            class="w-full bg-[#1e6a77] hover:bg-[#15505a] text-white font-bold py-2.5 rounded-lg shadow transition"
          >
            Registrar y Derivar Cita
          </button>
        </form>
      </div>

      <!-- Panel Derecho: Tarjeta Ficha Digital de Atención (Idéntica a Figura 9) -->
      <div class="lg:col-span-5 bg-[#d9e4e6] rounded-xl p-6 shadow-inner flex items-center justify-center min-h-[430px]">
        <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center border border-slate-200">
          <h2 class="text-sm font-extrabold text-slate-800 uppercase tracking-wide">
            FICHA DIGITAL DE ATENCIÓN - CENTRO DE SALUD AURORA
          </h2>

          <div class="my-5 bg-[#e6f2f4] py-4 px-3 rounded-xl border border-[#b8d8de]">
            <p class="text-2xl font-extrabold text-[#16505a] tracking-wider">
              Turn Code: {{ ficha.turnCode }}
            </p>
          </div>

          <div class="space-y-1 text-slate-700 mb-5">
            <p class="text-base font-bold">{{ ficha.consultorio }}</p>
            <p class="text-sm font-semibold text-slate-600">{{ ficha.doctorName }}</p>
            <p v-if="formCita.nombreCompleto" class="text-xs text-slate-500 pt-1">
              Paciente: {{ formCita.nombreCompleto }}
            </p>
            <p class="text-xs font-bold pt-1" :class="formCita.adscritoSUS ? 'text-emerald-700' : 'text-amber-700'">
              Costo consulta: {{ costoConsulta }}
            </p>
          </div>

          <div class="space-y-2.5">
            <span class="block w-full bg-[#247a89] text-white text-xs font-bold py-2 rounded-full">
              Derivada a Médico
            </span>
            <button
              @click="confirmarYDescargar"
              class="block w-full bg-[#185661] hover:bg-[#113f47] text-white text-xs font-bold py-2.5 rounded-full transition"
            >
              Confirmar Registro
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import api, { apiHabilitada } from '../services/api';

const router = useRouter();
const authStore = useAuthStore();

const formCita = ref({
  ci: '8525658891',
  nombreCompleto: '',
  adscritoSUS: true,
  especialidadMedico: 'Consultorio 2|Dra. Gómez (Pediatría)',
  observacion: '',
});

const especialidades = [
  { valor: 'Consultorio 1|Dr. Pérez (Medicina General)', etiqueta: 'Medicina General', medico: 'Dr. Pérez' },
  { valor: 'Consultorio 2|Dra. Gómez (Pediatría)', etiqueta: 'Pediatría', medico: 'Dra. Gómez' },
  { valor: 'Consultorio 3|Dra. Fernández (Ginecología y Obstetricia)', etiqueta: 'Ginecología y Obstetricia', medico: 'Dra. Fernández' },
  { valor: 'Consultorio 4|Dr. Rojas (Medicina Interna)', etiqueta: 'Medicina Interna', medico: 'Dr. Rojas' },
  { valor: 'Consultorio Odontología|Dra. Cruz (Odontología)', etiqueta: 'Odontología', medico: 'Dra. Cruz' },
  { valor: 'Consultorio 5|Lic. Siles (Psicología)', etiqueta: 'Psicología', medico: 'Lic. Siles' },
  { valor: 'Consultorio 6|Lic. Quispe (Nutrición)', etiqueta: 'Nutrición', medico: 'Lic. Quispe' },
  { valor: 'Sala de Vacunas|Lic. Mamani (Enfermería / Vacunación)', etiqueta: 'Enfermería / Vacunación', medico: 'Lic. Mamani' },
  { valor: 'Laboratorio|Dr. Vargas (Laboratorio Clínico)', etiqueta: 'Laboratorio Clínico', medico: 'Dr. Vargas' },
];

const turnoActual = ref(14);

const costoConsulta = computed(() =>
  formCita.value.adscritoSUS ? 'Gratuita (SUS)' : 'Bs. 10.00'
);

const ficha = computed(() => {
  const [consultorio, doctorName] = formCita.value.especialidadMedico.split('|');
  return {
    turnCode: `AUR-0${turnoActual.value}`,
    consultorio,
    doctorName,
  };
});

const registrarYDerivarCita = async () => {
  if (apiHabilitada) {
    try {
      await api.post('/citas/ventanilla', {
        ...formCita.value,
        turnCode: ficha.value.turnCode,
        costoConsulta: costoConsulta.value,
      });
    } catch {
    }
  }

  alert(
    `Cita ${ficha.value.turnCode} registrada y derivada a ${ficha.value.doctorName}. Costo de la consulta: ${costoConsulta.value}.`
  );
};

const confirmarYDescargar = () => {
  window.print();
  turnoActual.value += 1;
};

const cerrarSesion = () => {
  authStore.logout();
  router.push({ name: 'Home' });
};
</script>
