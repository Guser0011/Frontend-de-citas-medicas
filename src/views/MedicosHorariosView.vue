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
          <router-link to="/admin/medicos-horarios" class="flex items-center space-x-2.5 px-3 py-2.5 rounded-lg bg-[#15505a] text-white font-semibold">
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

    <!-- Contenido Principal -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-slate-800">Gestión de Médicos, Especialidades y Horarios</h1>
      </header>

      <main class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Formulario Agregar Médico / Horario -->
        <div class="lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-5 h-fit">
          <h2 class="text-base font-bold text-[#1e6a77] mb-4">Asignar Nuevo Turno Médico</h2>
          <form @submit.prevent="agregarHorario" class="space-y-3 text-sm">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Nombre del Profesional</label>
              <input v-model="nuevoTurno.medico" type="text" required placeholder="Ej. Dr. Roberto Pérez" class="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Especialidad / Servicio</label>
              <select v-model="nuevoTurno.especialidad" class="w-full border rounded-lg px-3 py-2 bg-white">
                <option>Medicina General</option>
                <option>Pediatría</option>
                <option>Ginecología y Obstetricia</option>
                <option>Medicina Interna</option>
                <option>Odontología</option>
                <option>Psicología</option>
                <option>Nutrición</option>
                <option>Enfermería / Vacunación</option>
                <option>Laboratorio Clínico</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Consultorio Asignado</label>
              <select v-model="nuevoTurno.consultorio" class="w-full border rounded-lg px-3 py-2 bg-white">
                <option>Consultorio 1</option>
                <option>Consultorio 2</option>
                <option>Consultorio 3</option>
                <option>Consultorio 4</option>
                <option>Consultorio 5</option>
                <option>Consultorio 6</option>
                <option>Consultorio Odontología</option>
                <option>Sala de Vacunas</option>
                <option>Sala de Procedimientos</option>
                <option>Laboratorio</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Días</label>
                <input v-model="nuevoTurno.dias" type="text" placeholder="Lun - Dom" class="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Horario</label>
                <input v-model="nuevoTurno.horario" type="text" placeholder="08:00 - 18:00" class="w-full border rounded-lg px-3 py-2" />
              </div>
            </div>
            <button type="submit" class="w-full bg-[#1e6a77] hover:bg-[#15505a] text-white font-bold py-2.5 rounded-lg text-xs uppercase">
              + Guardar Turno Médico
            </button>
          </form>
        </div>

        <!-- Tabla de Turnos y Consultorios Activos -->
        <div class="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h2 class="text-base font-bold text-slate-800 mb-4">Oferta Médica y Consultorios Habilitados</h2>
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b text-slate-600 text-xs uppercase">
                <th class="py-3 px-3">Profesional</th>
                <th class="py-3 px-3">Especialidad</th>
                <th class="py-3 px-3">Consultorio</th>
                <th class="py-3 px-3">Turno</th>
                <th class="py-3 px-3 text-center">Acción</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="(item, idx) in horarios" :key="idx" class="hover:bg-slate-50">
                <td class="py-3 px-3 font-bold text-slate-800">{{ item.medico }}</td>
                <td class="py-3 px-3 text-teal-800 font-medium">{{ item.especialidad }}</td>
                <td class="py-3 px-3 text-slate-600">{{ item.consultorio }}</td>
                <td class="py-3 px-3 text-xs text-slate-600">{{ item.dias }} ({{ item.horario }})</td>
                <td class="py-3 px-3 text-center">
                  <button @click="eliminarHorario(idx)" class="text-red-600 hover:underline text-xs font-bold">
                    Eliminar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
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

const horarios = ref([
  { medico: 'Dr. Roberto Pérez', especialidad: 'Medicina General', consultorio: 'Consultorio 1', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Dra. Carla Gómez', especialidad: 'Pediatría', consultorio: 'Consultorio 2', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Dra. Lucía Fernández', especialidad: 'Ginecología y Obstetricia', consultorio: 'Consultorio 3', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Dr. Marco Antonio Rojas', especialidad: 'Medicina Interna', consultorio: 'Consultorio 4', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Dra. Daniela Cruz', especialidad: 'Odontología', consultorio: 'Consultorio Odontología', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Lic. Patricia Siles', especialidad: 'Psicología', consultorio: 'Consultorio 5', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Lic. Andrea Quispe', especialidad: 'Nutrición', consultorio: 'Consultorio 6', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Lic. Elena Mamani', especialidad: 'Enfermería / Vacunación', consultorio: 'Sala de Vacunas', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
  { medico: 'Dr. Jorge Vargas', especialidad: 'Laboratorio Clínico', consultorio: 'Laboratorio', dias: 'Lun - Dom', horario: '08:00 - 18:00' },
]);

const nuevoTurno = ref({
  medico: '',
  especialidad: 'Medicina General',
  consultorio: 'Consultorio 1',
  dias: 'Lun - Dom',
  horario: '08:00 - 18:00',
});

const agregarHorario = () => {
  horarios.value.push({ ...nuevoTurno.value });
  nuevoTurno.value.medico = '';
};

const eliminarHorario = (index) => {
  horarios.value.splice(index, 1);
};

const cerrarSesion = () => {
  authStore.logout();
  router.push('/');
};
</script>