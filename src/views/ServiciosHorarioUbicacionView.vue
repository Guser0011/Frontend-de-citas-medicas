<template>
  <div class="min-h-screen flex flex-col font-sans bg-slate-100">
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
        <RouterLink to="/sobre-nosotros" class="text-[#246975] border-b-2 border-[#246975] pb-1">SOBRE NOSOTROS</RouterLink>
        <RouterLink to="/consultar-ficha" class="hover:text-[#246975]">CONSULTAR FICHA</RouterLink>
        <EstadoCuentaIcono />
        <RouterLink to="/crear-cuenta" class="bg-[#246975] text-white px-4 py-2 rounded">CREAR CUENTA</RouterLink>
      </nav>
    </header>

    <div class="flex-1 grid grid-cols-1 lg:grid-cols-12">
      <aside class="lg:col-span-3 bg-[#1c1f22] text-white p-8 flex flex-col justify-between">
        <div>
          <span class="text-xs uppercase tracking-widest text-teal-400 font-bold">Atención Primaria</span>
          <h2 class="text-3xl font-extrabold mt-1 mb-6 tracking-wide border-b border-slate-700 pb-3">
            HORARIOS
          </h2>

          <div class="space-y-5 text-sm">
            <div>
              <p class="font-bold text-teal-300">Lunes a Viernes</p>
              <p class="text-slate-300">08:00 AM – 18:00 PM</p>
            </div>
            <div>
              <p class="font-bold text-teal-300">Sábados y Domingos</p>
              <p class="text-slate-300">08:00 AM – 18:00 PM</p>
            </div>
            <div>
              <p class="font-bold text-teal-300">Teléfono de Contacto</p>
              <p class="text-slate-300">+591 2 5238516 / 52-38516</p>
            </div>
          </div>
        </div>

        <div class="mt-8 pt-4 border-t border-slate-700 text-xs text-slate-400">
          Ingreso accesible habilitado para sillas de ruedas · Red Municipal Oruro.
        </div>
      </aside>

      <section class="lg:col-span-9 flex flex-col">
        <div class="bg-[#246975] text-white p-8">
          <h1 class="text-2xl font-extrabold mb-2">SOBRE NOSOTROS</h1>
          <p class="text-sm text-teal-100 max-w-3xl">
            Somos un centro de primer nivel de la Red Municipal de Salud de Oruro. Brindamos atención integral y
            continua con equipos de medicina general, pediatría, ginecología y obstetricia, medicina interna,
            odontología, psicología, nutrición, enfermería y laboratorio. La atención es gratuita para pacientes
            adscritos al SUS; los pacientes sin SUS abonan Bs. 10.00 por consulta.
          </p>
          <div class="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-bold">
            <div class="bg-white/15 p-3 rounded-lg">Atención SUS</div>
            <div class="bg-white/15 p-3 rounded-lg">Primero Nivel</div>
            <div class="bg-white/15 p-3 rounded-lg">Red Municipal</div>
            <div class="bg-white/15 p-3 rounded-lg">Oruro</div>
          </div>
        </div>

        <div class="flex-1 p-6 bg-white flex flex-col">
          <h3 class="text-sm font-extrabold text-slate-800 uppercase mb-2">
            Ubicación: Av. Max Fernández, zona Urbanización Aurora, Oruro, Bolivia
          </h3>
          <iframe
            class="w-full flex-1 min-h-[300px] rounded-xl border border-slate-300"
            title="Mapa de ubicación del Centro de Salud Aurora"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-67.14%2C-17.925%2C-67.115%2C-17.90&layer=mapnik&marker=-17.912698%2C-67.12603"
          ></iframe>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import EstadoCuentaIcono from '../components/EstadoCuentaIcono.vue'
</script>
