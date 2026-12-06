<template>
  <div class="page-wrapper">
    <!-- BARRA DE NAVEGACIÓN SUPERIOR -->
    <header class="navbar">
      <div class="brand-logo">
        <div class="cross-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="#2b7a8b">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
          </svg>
        </div>
        <div class="brand-text">
          <span class="title-main">Centro de Salud</span>
          <span class="title-sub">"Aurora"</span>
        </div>
      </div>

      <nav class="nav-links">
        <RouterLink to="/" class="active">INICIO</RouterLink>
        <RouterLink to="/servicios-sus">SERVICIOS SUS</RouterLink>
        <RouterLink to="/sobre-nosotros">SOBRE NOSOTROS</RouterLink>
        <RouterLink to="/consultar-ficha">CONSULTAR FICHA</RouterLink>
        <EstadoCuentaIcono />
        <RouterLink to="/crear-cuenta" class="nav-login-btn">CREAR CUENTA</RouterLink>
      </nav>
    </header>

    <!-- SECCIÓN PRINCIPAL HERO (OCUPA EL RESTO DE LA PANTALLA) -->
    <main class="hero-section">
      <img
        class="hero-background"
        :src="imagenHero"
        alt="Edificio del Centro de Salud Aurora"
        @error="imagenHero = './fondo-hero.svg'"
      />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-text">
          <h1>
            CENTRO DE SALUD <br />
            AURORA - Primer Nivel <br />
            <span class="subtitle-network">(Red Municipal Oruro)</span>
          </h1>
          <p class="hero-description">
            Atención gratuita para Oruro bajo el Sistema Único de Salud (SUS). Consulta particular sin SUS: Bs. 10.00.
          </p>
          <button @click="abrirModalLogin" class="btn-hero-login">
            INICIAR SESIÓN
          </button>
        </div>
      </div>
    </main>

    <!-- MODAL DE INICIO DE SESIÓN (SE MUESTRA AL HACER CLIC EN INICIAR SESIÓN) -->
    <div v-if="mostrarModalLogin" class="modal-backdrop" @click.self="cerrarModalLogin">
      <div class="login-modal">
        <button class="btn-close-modal" @click="cerrarModalLogin" title="Cerrar">✕</button>
        
        <h2 class="modal-title">INICIAR SESIÓN</h2>
        <p class="demo-hint">
          Seleccione un perfil para completar los datos automáticamente.<br />
          Admin: admin@aurora.test · Secretaria: secretaria@aurora.test · Médico: medico@aurora.test<br />
          Contraseña para todos: 123456<br />
          Cuentas con red social: contraseña = google, facebook, apple u otra.
        </p>

        <form @submit.prevent="handleLogin" class="modal-form">
          <div class="form-group">
            <label for="correo">Usuario / Correo</label>
            <input
              id="correo"
              v-model="email"
              type="text"
              placeholder="ejemplo@centrosalud.com"
              required
              :disabled="isLoading"
            />
          </div>

          <div class="form-group">
            <label for="password">Contraseña</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              :disabled="isLoading"
            />
          </div>

          <div class="form-group">
            <label for="rol">Perfil de Acceso</label>
            <select id="rol" v-model="selectedRole" class="role-select" :disabled="isLoading">
              <option value="ADMIN">Administrador</option>
              <option value="ADMIN_VENTANILLA">Secretaria</option>
              <option value="DOCTOR">Médico</option>
            </select>
          </div>

          <div v-if="errorMessage" class="error-alert">
            {{ errorMessage }}
          </div>

          <button type="submit" class="btn-submit-login" :disabled="isLoading">
            <span v-if="!isLoading">INGRESAR AL SISTEMA</span>
            <span v-else class="loader"></span>
          </button>

          <button type="button" class="link-crear-cuenta" @click="irACrearCuenta">
            ¿No tiene cuenta? Crear una nueva cuenta
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EstadoCuentaIcono from '../components/EstadoCuentaIcono.vue'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const mostrarModalLogin = ref(false)
const email = ref('')
const password = ref('')
const selectedRole = ref('ADMIN')
const isLoading = ref(false)
const errorMessage = ref('')
const imagenHero = ref('./fondo-edificio.jpg')

const credencialesDemo = {
  ADMIN: {
    email: 'admin@aurora.test',
    password: '123456',
    ruta: 'DashboardAdmin',
    nombre: 'Administrador',
  },
  ADMIN_VENTANILLA: {
    email: 'secretaria@aurora.test',
    password: '123456',
    ruta: 'VentanillaCitas',
    nombre: 'Secretaria',
  },
  DOCTOR: {
    email: 'medico@aurora.test',
    password: '123456',
    ruta: 'ColaMedica',
    nombre: 'Médico',
  },
}

watch(
  selectedRole,
  (rol) => {
    const cuenta = credencialesDemo[rol]
    email.value = cuenta.email
    password.value = cuenta.password
  },
  { immediate: true },
)

const abrirModalLogin = () => {
  errorMessage.value = ''
  mostrarModalLogin.value = true
}

const cerrarModalLogin = () => {
  if (!isLoading.value) {
    mostrarModalLogin.value = false
  }
}

onMounted(() => {
  if (route.query.login === '1') {
    if (authStore.ultimoCorreo) email.value = authStore.ultimoCorreo
    abrirModalLogin()
  }
})

const irACrearCuenta = () => {
  mostrarModalLogin.value = false
  router.push({ name: 'CrearCuenta' })
}

const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true

  let cuentaValida

  try {
    await new Promise((resolve) => setTimeout(resolve, 700))

    const correo = email.value.trim().toLowerCase()
    const cuentaDemo = credencialesDemo[selectedRole.value]

    if (correo === cuentaDemo.email && password.value === cuentaDemo.password) {
      cuentaValida = cuentaDemo
    } else {
      const cuentaRegistrada = authStore.obtenerCuenta(correo, password.value, selectedRole.value)

      if (!cuentaRegistrada) {
        throw new Error('Credenciales incorrectas')
      }

      cuentaValida = {
        ...cuentaRegistrada,
        ruta: cuentaDemo.ruta,
        nombre: `${cuentaRegistrada.nombres} ${cuentaRegistrada.apellidos}`.trim(),
      }
    }

    const userData = {
      id: cuentaValida.id || 1,
      nombre: cuentaValida.nombre,
      email: correo,
      rol: selectedRole.value,
      foto: cuentaValida.foto || '',
    }

    authStore.setAuthData(`demo-token-${selectedRole.value}`, userData)
    mostrarModalLogin.value = false
  } catch {
    errorMessage.value = 'Credenciales incorrectas. Use los datos de prueba o su cuenta creada.'
    return
  } finally {
    isLoading.value = false
  }

  await router.push({ name: cuentaValida.ruta })
}
</script>

<style scoped>
/* RESET Y PANTALLA COMPLETA */
.page-wrapper {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: #e9eef2;
  overflow-x: hidden;
}

/* NAVBAR SUPERIOR */
.navbar {
  height: 80px;
  background-color: #ffffff;
  padding: 0 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  z-index: 10;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.cross-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e6f3f5;
  padding: 8px;
  border-radius: 8px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.title-main {
  font-size: 1.05rem;
  font-weight: 700;
  color: #1e293b;
}

.title-sub {
  font-size: 1.15rem;
  font-weight: 800;
  color: #2b7a8b;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links a {
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 700;
  color: #334155;
  letter-spacing: 0.4px;
  transition: color 0.2s;
}

.nav-links a:hover,
.nav-links a.active {
  color: #2b7a8b;
}

.nav-login-btn {
  background: transparent;
  border: none;
  font-size: 0.88rem;
  font-weight: 800;
  color: #2b7a8b;
  cursor: pointer;
  padding: 0.5rem 0.75rem;
  border-bottom: 2px solid #2b7a8b;
  transition: opacity 0.2s;
}

.nav-login-btn:hover {
  opacity: 0.8;
}

/* HERO SECTION A PANTALLA COMPLETA */
.hero-section {
  flex: 1;
  display: flex;
  align-items: center;
  min-height: calc(100vh - 80px);
  padding: 4rem;
  position: relative;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10, 38, 46, 0.9) 0%, rgba(10, 38, 46, 0.62) 42%, rgba(10, 38, 46, 0.12) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
}

.hero-text h1 {
  font-size: clamp(2.2rem, 4.4vw, 4rem);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.15;
  margin: 0 0 1rem 0;
  text-shadow: 0 3px 18px rgba(0, 0, 0, 0.45);
}

.subtitle-network {
  font-weight: 600;
  color: #c7e9ee;
}

.hero-description {
  font-size: 1.15rem;
  color: #e2f1f4;
  margin-bottom: 2rem;
  max-width: 540px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.btn-hero-login {
  background-color: #2b7a8b;
  color: #ffffff;
  border: none;
  padding: 0.95rem 2.2rem;
  font-size: 0.95rem;
  font-weight: 700;
  border-radius: 6px;
  cursor: pointer;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(43, 122, 139, 0.3);
  transition: background-color 0.2s, transform 0.1s;
}

.btn-hero-login:hover {
  background-color: #226371;
  transform: translateY(-1px);
}

.link-crear-cuenta {
  margin-top: 0.35rem;
  background: transparent;
  border: none;
  color: #2b7a8b;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
}

.link-crear-cuenta:hover {
  color: #1d5a68;
}

/* OVERLAY OSCURO Y MODAL CENTRADO */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  animation: fadeIn 0.2s ease-out;
}

.login-modal {
  background-color: #ffffff;
  width: 100%;
  max-width: 410px;
  padding: 2.25rem 2rem;
  border-radius: 8px;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.25);
  position: relative;
}

.btn-close-modal {
  position: absolute;
  top: 14px;
  right: 16px;
  background: transparent;
  border: none;
  font-size: 1.2rem;
  color: #64748b;
  cursor: pointer;
}

.btn-close-modal:hover {
  color: #0f172a;
}

.modal-title {
  text-align: center;
  font-size: 1.4rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0 0 1.5rem 0;
  letter-spacing: 0.5px;
}

.demo-hint {
  margin: -0.9rem 0 1.25rem;
  color: #64748b;
  font-size: 0.78rem;
  line-height: 1.5;
  text-align: center;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.88rem;
  font-weight: 700;
  color: #334155;
}

.form-group input,
.role-select {
  padding: 0.72rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  color: #1e293b;
  background-color: #ffffff;
  outline: none;
  transition: border-color 0.2s;
}

.form-group input:focus,
.role-select:focus {
  border-color: #2b7a8b;
  box-shadow: 0 0 0 3px rgba(43, 122, 139, 0.15);
}

.error-alert {
  background-color: #fee2e2;
  color: #b91c1c;
  padding: 0.65rem;
  border-radius: 6px;
  font-size: 0.85rem;
  text-align: center;
  font-weight: 600;
}

.btn-submit-login {
  margin-top: 0.5rem;
  background-color: #2b7a8b;
  color: #ffffff;
  border: none;
  padding: 0.85rem;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background-color 0.2s;
}

.btn-submit-login:hover:not(:disabled) {
  background-color: #226371;
}

.btn-submit-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loader {
  width: 18px;
  height: 18px;
  border: 3px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* RESPONSIVE */
@media (max-width: 960px) {
  .navbar {
    padding: 0 1.5rem;
  }
  .nav-links a {
    display: none;
  }
  .hero-section {
    min-height: calc(100vh - 80px);
    padding: 2rem 1.5rem;
  }
  .hero-content {
    text-align: center;
  }
  .hero-description {
    margin: 0 auto 2rem auto;
  }
  .btn-hero-login {
    width: 100%;
    max-width: 280px;
  }
}
</style>
