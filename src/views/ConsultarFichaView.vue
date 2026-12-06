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
        <RouterLink to="/servicios-sus" class="hover:text-[#246975]">SERVICIOS SUS</RouterLink>
        <RouterLink to="/sobre-nosotros" class="hover:text-[#246975]">SOBRE NOSOTROS</RouterLink>
        <RouterLink to="/consultar-ficha" class="text-[#246975] border-b-2 border-[#246975] pb-1">CONSULTAR FICHA</RouterLink>
        <EstadoCuentaIcono />
        <RouterLink to="/crear-cuenta" class="bg-[#246975] text-white px-4 py-2 rounded">CREAR CUENTA</RouterLink>
      </nav>
    </header>

    <section class="bg-[#246975] text-white px-6 md:px-12 py-12">
      <div class="max-w-4xl">
        <p class="text-xs font-bold uppercase tracking-widest text-teal-200 mb-2">Atención en ventanilla</p>
        <h1 class="text-3xl md:text-4xl font-extrabold tracking-wide mb-4">CÓMO SACAR UNA FICHA DE ATENCIÓN</h1>
        <p class="text-sm md:text-base text-teal-100">
          La ficha digital es su turno de atención. Es gratuita y se entrega en ventanilla cuando presenta su
          Cédula de Identidad y confirma su adscripción al SUS.
        </p>
      </div>
    </section>

    <main class="flex-1 px-6 md:px-12 py-10">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2">
          <h2 class="text-lg font-extrabold text-slate-800 uppercase mb-6">Pasos para obtener su ficha</h2>

          <ol class="space-y-5">
            <li v-for="(paso, indice) in pasos" :key="paso.titulo" class="flex gap-4">
              <span class="shrink-0 w-9 h-9 rounded-full bg-[#1e6a77] text-white flex items-center justify-center font-extrabold">
                {{ indice + 1 }}
              </span>
              <div>
                <h3 class="font-bold text-slate-800">{{ paso.titulo }}</h3>
                <p class="text-sm text-slate-600">{{ paso.detalle }}</p>
              </div>
            </li>
          </ol>
        </section>

        <aside class="space-y-6">
          <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 class="text-base font-extrabold text-slate-800 uppercase mb-4">Requisitos</h2>
            <ul class="space-y-3 text-sm text-slate-700">
              <li>Cédula de Identidad vigente.</li>
              <li>Estar adscrito al Sistema Único de Salud.</li>
              <li>Ficha anterior o carné de control, si es un control.</li>
            </ul>
          </div>

          <div class="bg-[#1e6a77] text-white rounded-xl shadow-sm p-6">
            <h2 class="text-base font-extrabold uppercase mb-3">Recomendación</h2>
            <p class="text-sm text-teal-50">
              Llegue con 15 minutos de anticipación. El turno se entrega por orden de llegada. La consulta es gratuita
              para pacientes con SUS; sin SUS tiene un costo de Bs. 10.00.
            </p>
            <RouterLink
              to="/sobre-nosotros"
              class="mt-5 inline-block bg-white text-[#1e6a77] font-bold text-xs uppercase px-4 py-2.5 rounded"
            >
              Ver horarios y ubicación
            </RouterLink>
          </div>
        </aside>
      </div>

      <p class="mt-8 text-xs text-slate-500">
        Esta pantalla es informativa. No muestra datos personales ni reemplaza la ficha entregada en ventanilla.
      </p>
    </main>
  </div>
</template>

<script setup>
import EstadoCuentaIcono from '../components/EstadoCuentaIcono.vue'

const pasos = [
  {
    titulo: 'Llegue a ventanilla',
    detalle: 'Acérquese al Centro de Salud Aurora durante el horario de atención.',
  },
  {
    titulo: 'Presente su documento',
    detalle: 'Muestre su Cédula de Identidad para registrar sus datos básicos.',
  },
  {
    titulo: 'Verificación SUS',
    detalle: 'El personal confirma su adscripción al Sistema Único de Salud.',
  },
  {
    titulo: 'Recepción de la ficha',
    detalle: 'Recibe su ficha digital con número de turno, consultorio y médico asignado.',
  },
  {
    titulo: 'Espera y atención',
    detalle: 'Permanezca en sala de espera y presente la ficha cuando llamen su turno.',
  },
]
</script>
