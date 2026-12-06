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
        <RouterLink to="/consultar-ficha" class="hover:text-[#246975]">CONSULTAR FICHA</RouterLink>
        <EstadoCuentaIcono />
        <RouterLink to="/crear-cuenta" class="bg-[#246975] text-white px-4 py-2 rounded">CREAR CUENTA</RouterLink>
      </nav>
    </header>

    <section class="bg-[#246975] text-white px-6 md:px-12 py-10">
      <p class="text-xs font-bold uppercase tracking-widest text-teal-200 mb-2">Registro de usuario</p>
      <h1 class="text-3xl font-extrabold tracking-wide">CREAR NUEVA CUENTA</h1>
      <p class="text-sm text-teal-100 mt-2">Elija un método de registro y complete sus datos para acceder al sistema.</p>
    </section>

    <main class="flex-1 px-6 md:px-12 py-10 flex items-start justify-center">
      <div v-if="!cuentaCreada" class="bg-white rounded-xl shadow-sm border border-slate-200 w-full max-w-3xl p-6 md:p-8">
        <div class="mb-7">
          <p class="text-xs font-extrabold uppercase text-slate-600 mb-3">Registrarse por medio de:</p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              v-for="red in redesSociales"
              :key="red.clave"
              type="button"
              @click="elegirRedSocial(red.clave)"
              class="social-btn"
              :class="{ 'social-btn-activo': formulario.metodo === red.clave }"
            >
              <span class="social-icon" :class="`icono-${red.clave}`">{{ red.icono }}</span>
              <span>{{ red.nombre }}</span>
            </button>
          </div>
          <p v-if="esSocial" class="text-[11px] text-slate-500 mt-3 leading-relaxed">
            Registro social de demostración: se creará una cuenta local en este navegador, sin conexión a servicios externos.
          </p>
        </div>

        <div class="flex items-center gap-3 mb-6 text-[11px] font-bold uppercase text-slate-400">
          <span class="h-px flex-1 bg-slate-200"></span>
          {{ esSocial ? 'Complete sus datos' : 'O registre con correo y contraseña' }}
          <span class="h-px flex-1 bg-slate-200"></span>
        </div>

        <form @submit.prevent="crearCuenta" class="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div class="md:col-span-2 flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div class="relative flex-shrink-0">
              <img v-if="formulario.foto" :src="formulario.foto" alt="Foto de perfil seleccionada" class="foto-preview" />
              <div v-else class="foto-vacia">
                <svg viewBox="0 0 24 24" class="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.6">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.5 20c1.3-4.4 4.1-6.6 7.5-6.6s6.2 2.2 7.5 6.6" stroke-linecap="round" />
                </svg>
              </div>
              <span class="badge-opcional">OPCIONAL</span>
            </div>
            <div class="flex-1">
              <label class="block text-xs font-bold text-slate-700 mb-1">Foto del usuario</label>
              <input type="file" accept="image/*" class="text-xs text-slate-600 max-w-full" @change="seleccionarFoto" />
              <button v-if="formulario.foto" type="button" @click="quitarFoto" class="text-[11px] font-bold text-red-600 hover:underline mt-1">
                Quitar foto
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nombres</label>
            <input v-model="formulario.nombres" type="text" required autocomplete="given-name" placeholder="Ej. Ana Rosa" class="campo" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Apellidos</label>
            <input v-model="formulario.apellidos" type="text" required autocomplete="family-name" placeholder="Ej. Flores Quispe" class="campo" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Cédula de Identidad</label>
            <input v-model="formulario.ci" type="text" required placeholder="Ej. 7312984" class="campo" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Teléfono</label>
            <input v-model="formulario.telefono" type="tel" required autocomplete="tel" placeholder="Ej. 72458910" class="campo" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-slate-700 mb-1">Correo electrónico</label>
            <input v-model="formulario.correo" type="email" required autocomplete="email" placeholder="ejemplo@centrosalud.com" class="campo" />
          </div>

          <template v-if="esCorreo">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Contraseña</label>
              <input v-model="formulario.contraseña" type="password" required minlength="6" autocomplete="new-password" placeholder="Mínimo 6 caracteres" class="campo" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Confirmar contraseña</label>
              <input v-model="formulario.confirmarContraseña" type="password" required minlength="6" autocomplete="new-password" placeholder="Repita su contraseña" class="campo" />
            </div>
          </template>

          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-slate-700 mb-1">Perfil de acceso</label>
            <select v-model="formulario.rol" class="campo bg-white">
              <option value="ADMIN">Administrador</option>
              <option value="ADMIN_VENTANILLA">Secretaria</option>
              <option value="DOCTOR">Médico</option>
            </select>
          </div>

          <div v-if="errorMessage" class="md:col-span-2 bg-red-50 text-red-700 border border-red-200 rounded-lg px-4 py-3 text-xs font-semibold">
            {{ errorMessage }}
          </div>

          <div class="md:col-span-2 flex flex-wrap items-center justify-between gap-4 mt-2">
            <button type="button" @click="volverACorreo" class="text-xs font-bold text-slate-600 hover:text-[#1e6a77]">
              Registrar con correo
            </button>
            <button type="submit" :disabled="enviando" class="bg-[#1e6a77] hover:bg-[#15505a] text-white font-bold text-xs uppercase px-6 py-3 rounded disabled:opacity-70">
              {{ enviando ? 'CREANDO CUENTA...' : 'CREAR CUENTA' }}
            </button>
          </div>
        </form>
      </div>

      <div v-else class="bg-white rounded-xl shadow-sm border-2 border-emerald-300 w-full max-w-lg p-8 text-center">
        <div class="flex justify-center items-end gap-3 mb-4">
          <img v-if="formulario.foto" :src="formulario.foto" alt="Foto de la cuenta creada" class="foto-exito" />
          <EstadoCuentaIcono class="escala-icono" />
        </div>
        <div class="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          Registro exitoso
        </div>
        <h2 class="text-xl font-extrabold text-slate-900 uppercase mb-2">CUENTA CREADA CORRECTAMENTE</h2>
        <p class="text-sm text-slate-600 mb-2">
          {{ mensajeExito }}
        </p>
        <p class="text-xs text-slate-500 mb-6">
          Correo registrado: <strong>{{ formulario.correo }}</strong>
        </p>
        <button @click="irALogin" class="bg-[#1e6a77] hover:bg-[#15505a] text-white font-bold text-xs uppercase px-6 py-3 rounded">
          IR A INICIAR SESIÓN
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EstadoCuentaIcono from '../components/EstadoCuentaIcono.vue'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const redesSociales = [
  { clave: 'google', nombre: 'Google', icono: 'G' },
  { clave: 'facebook', nombre: 'Facebook', icono: 'f' },
  { clave: 'apple', nombre: 'Apple', icono: 'A' },
  { clave: 'otra', nombre: 'Otra red', icono: '@' },
]

const formulario = ref({
  nombres: '',
  apellidos: '',
  ci: '',
  telefono: '',
  correo: '',
  contraseña: '',
  confirmarContraseña: '',
  rol: 'ADMIN',
  metodo: 'correo',
  foto: '',
})

const errorMessage = ref('')
const enviando = ref(false)
const cuentaCreada = ref(false)

const esCorreo = computed(() => formulario.value.metodo === 'correo')
const esSocial = computed(() => !esCorreo.value)
const mensajeExito = computed(() =>
  esCorreo.value
    ? 'Su cuenta fue creada y ya puede acceder con su correo y contraseña.'
    : `Su cuenta de ${formulario.value.metodo} fue creada y ya está disponible en el sistema.`,
)

const elegirRedSocial = (clave) => {
  formulario.value.metodo = clave
  errorMessage.value = ''

  if (!formulario.value.nombres) formulario.value.nombres = 'Usuario'
  if (!formulario.value.apellidos) formulario.value.apellidos = clave.charAt(0).toUpperCase() + clave.slice(1)
  if (!formulario.value.ci) formulario.value.ci = 'S/N'
  if (!formulario.value.telefono) formulario.value.telefono = 'S/N'
  if (!formulario.value.correo) formulario.value.correo = `usuario.${clave}@aurora.local`
}

const volverACorreo = () => {
  formulario.value.metodo = 'correo'
  errorMessage.value = ''
}

const seleccionarFoto = (event) => {
  const archivo = event.target.files?.[0]
  errorMessage.value = ''

  if (!archivo) return

  if (!archivo.type.startsWith('image/')) {
    errorMessage.value = 'Seleccione un archivo de imagen válido.'
    return
  }

  if (archivo.size > 2 * 1024 * 1024) {
    errorMessage.value = 'La imagen no debe superar los 2 MB.'
    return
  }

  const lector = new FileReader()
  lector.onload = () => {
    formulario.value.foto = String(lector.result || '')
  }
  lector.readAsDataURL(archivo)
}

const quitarFoto = () => {
  formulario.value.foto = ''
}

const crearCuenta = async () => {
  errorMessage.value = ''

  if (esCorreo.value) {
    if (formulario.value.contraseña !== formulario.value.confirmarContraseña) {
      errorMessage.value = 'Las contraseñas no coinciden.'
      return
    }

    if (formulario.value.contraseña.length < 6) {
      errorMessage.value = 'La contraseña debe tener al menos 6 caracteres.'
      return
    }
  }

  enviando.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 600))
    authStore.registrarCuenta(formulario.value)
    cuentaCreada.value = true
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    enviando.value = false
  }
}

const irALogin = () => {
  router.push({ name: 'Home', query: { login: '1' } })
}
</script>

<style scoped>
.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  background: #ffffff;
  padding: 0.7rem 0.5rem;
  font-size: 0.72rem;
  font-weight: 800;
  color: #334155;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.social-btn:hover,
.social-btn-activo {
  border-color: #1e6a77;
  background: #f0f9fa;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background: #1e293b;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 900;
}

.icono-google { background: #db4437; }
.icono-facebook { background: #1877f2; }
.icono-apple { background: #111827; }
.icono-otra { background: #0f766e; }

.campo {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.65rem 0.8rem;
  color: #1e293b;
  outline: none;
}

.campo:focus {
  border-color: #1e6a77;
  box-shadow: 0 0 0 3px rgba(30, 106, 119, 0.15);
}

.foto-preview,
.foto-vacia,
.foto-exito {
  width: 64px;
  height: 64px;
  border-radius: 9999px;
  object-fit: cover;
  border: 3px solid #ffffff;
  box-shadow: 0 0 0 2px #cbd5e1;
}

.foto-vacia {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
}

.foto-exito {
  width: 72px;
  height: 72px;
  box-shadow: 0 0 0 3px #86efac;
}

.badge-opcional {
  position: absolute;
  bottom: -7px;
  left: 50%;
  transform: translateX(-50%);
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #64748b;
  font-size: 8px;
  font-weight: 900;
  padding: 1px 5px;
  border-radius: 9999px;
  white-space: nowrap;
}

.escala-icono :deep(svg) {
  width: 64px;
  height: 64px;
}
</style>
