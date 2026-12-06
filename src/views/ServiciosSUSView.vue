<template>
  <div class="min-h-screen flex flex-col bg-slate-100 font-sans">
    <header class="bg-[#e9edee] border-b border-slate-300 px-6 md:px-12 py-3.5 flex flex-wrap gap-4 justify-between items-center">
      <RouterLink to="/" class="flex items-center space-x-3">
        <svg class="w-8 h-8 text-[#246975]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
        </svg>
        <span class="leading-tight">
          <span class="block text-xs font-bold text-slate-600">Centro de Salud</span>
          <span class="block text-base font-extrabold text-slate-900">"Aurora"</span>
        </span>
      </RouterLink>

      <nav class="flex items-center gap-4 md:gap-6 text-xs font-bold text-slate-700">
        <RouterLink to="/" class="hover:text-[#246975]">INICIO</RouterLink>
        <RouterLink to="/servicios-sus" class="text-[#246975] border-b-2 border-[#246975] pb-1">SERVICIOS SUS</RouterLink>
        <RouterLink to="/sobre-nosotros" class="hover:text-[#246975]">SOBRE NOSOTROS</RouterLink>
        <RouterLink to="/consultar-ficha" class="hover:text-[#246975]">CONSULTAR FICHA</RouterLink>
        <EstadoCuentaIcono />
        <RouterLink to="/crear-cuenta" class="bg-[#246975] text-white px-4 py-2 rounded">CREAR CUENTA</RouterLink>
      </nav>
    </header>

    <section class="bg-[#246975] text-white px-6 md:px-12 py-12">
      <div class="max-w-5xl">
        <p class="text-xs font-bold uppercase tracking-widest text-teal-200 mb-2">Primer nivel · Red Municipal Oruro</p>
        <h1 class="text-3xl md:text-4xl font-extrabold tracking-wide mb-4">SERVICIOS DEL SISTEMA ÚNICO DE SALUD</h1>
        <p class="text-sm md:text-base text-teal-100 max-w-3xl">
          Atención gratuita para personas adscritas al SUS. Todos los servicios se entregan en el Centro de Salud Aurora
          con presentación de su Cédula de Identidad.
        </p>
      </div>
    </section>

    <main class="flex-1 px-6 md:px-12 py-10">
      <h2 class="text-xl font-extrabold text-slate-800 uppercase tracking-wide mb-6">Servicios disponibles</h2>

      <div class="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <strong class="font-bold">Costo de atención:</strong> la consulta es gratuita para pacientes adscritos al SUS.
        Si el paciente no cuenta con SUS, la consulta médica tiene un costo de <strong>Bs. 10.00</strong>.
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <article v-for="servicio in servicios" :key="servicio.titulo" class="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <div class="w-11 h-11 rounded-lg bg-teal-50 text-[#1e6a77] flex items-center justify-center font-extrabold text-sm mb-4">
            {{ servicio.sigla }}
          </div>
          <h3 class="font-bold text-slate-800 mb-2">{{ servicio.titulo }}</h3>
          <p class="text-sm text-slate-600">{{ servicio.descripcion }}</p>
        </article>
      </div>

      <div class="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2">
          <h2 class="text-lg font-extrabold text-slate-800 uppercase mb-4">Cómo acceder a los servicios</h2>
          <ol class="space-y-4 text-sm text-slate-700">
            <li v-for="(paso, indice) in pasos" :key="paso" class="flex gap-3">
              <span class="shrink-0 w-7 h-7 rounded-full bg-[#1e6a77] text-white flex items-center justify-center font-bold">
                {{ indice + 1 }}
              </span>
              <span>{{ paso }}</span>
            </li>
          </ol>
        </section>

        <aside class="bg-[#1e6a77] text-white rounded-xl shadow-sm p-6">
          <h2 class="text-lg font-extrabold uppercase mb-3">Documentos</h2>
          <ul class="space-y-3 text-sm text-teal-50">
            <li>Cédula de Identidad original.</li>
            <li>Certificado de adscripción SUS, si lo tiene.</li>
            <li>Historial o ficha previa para control y seguimiento.</li>
          </ul>
          <RouterLink
            to="/consultar-ficha"
            class="mt-6 inline-block bg-white text-[#1e6a77] font-bold text-xs uppercase px-4 py-2.5 rounded"
          >
            Cómo sacar una ficha
          </RouterLink>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import EstadoCuentaIcono from '../components/EstadoCuentaIcono.vue'

const servicios = [
  { sigla: 'MG', titulo: 'Medicina General', descripcion: 'Evaluación inicial, diagnóstico y tratamiento de enfermedades frecuentes.' },
  { sigla: 'PE', titulo: 'Pediatría', descripcion: 'Control de crecimiento, desarrollo y atención integral de niñas y niños.' },
  { sigla: 'GO', titulo: 'Ginecología y Obstetricia', descripcion: 'Atención integral de la salud femenina y seguimiento del embarazo.' },
  { sigla: 'MI', titulo: 'Medicina Interna', descripcion: 'Diagnóstico y manejo de enfermedades crónicas y de adultos.' },
  { sigla: 'OD', titulo: 'Odontología', descripcion: 'Revisión, limpieza y tratamiento odontológico básico sin costo.' },
  { sigla: 'PS', titulo: 'Psicología', descripcion: 'Orientación y acompañamiento en salud mental individual y familiar.' },
  { sigla: 'NU', titulo: 'Nutrición', descripcion: 'Evaluación nutricional y planes alimentarios según cada paciente.' },
  { sigla: 'LC', titulo: 'Laboratorio Clínico', descripcion: 'Hemograma, orina, glucosa y exámenes básicos con orden médica.' },
  { sigla: 'FS', titulo: 'Farmacia SUS', descripcion: 'Dispensación de medicamentos esenciales según prescripción médica.' },
  { sigla: 'VA', titulo: 'Vacunación', descripcion: 'Esquema nacional de vacunas para niños, adolescentes y adultos.' },
  { sigla: 'EN', titulo: 'Enfermería', descripcion: 'Curaciones, control de signos vitales y apoyo en procedimientos.' },
  { sigla: 'CP', titulo: 'Control Prenatal', descripcion: 'Atención a embarazadas, controles periódicos y orientación nutricional.' },
]

const pasos = [
  'Acérquese a ventanilla en el horario de atención con su Cédula de Identidad.',
  'El personal verificará su adscripción al Sistema Único de Salud.',
  'Reciba su ficha digital con turno y consultorio asignado.',
  'Espere su turno en sala y presente la ficha en consultorio.',
]
</script>
