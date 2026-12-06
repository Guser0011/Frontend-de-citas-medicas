<script setup>
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
</script>

<template>
  <span
    class="avatar-estado"
    :title="authStore.cuentaCreada ? 'Cuenta creada correctamente' : 'Aún no tiene cuenta creada'"
    :aria-label="authStore.cuentaCreada ? 'Cuenta creada correctamente' : 'Aún no tiene cuenta creada'"
  >
    <img v-if="authStore.fotoPerfil" :src="authStore.fotoPerfil" alt="Foto del usuario" class="foto-usuario" />
    <svg v-else-if="authStore.cuentaCreada" viewBox="0 0 40 40" width="34" height="34">
      <circle cx="20" cy="20" r="19" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
      <circle cx="17" cy="15" r="6" fill="#15803d" />
      <path d="M6 34c1.6-6.4 6-9.6 11-9.6S26.4 27.6 28 34z" fill="#15803d" />
      <path d="M27 26.5l3.2 3.2 5.3-6" fill="none" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <svg v-else viewBox="0 0 40 40" width="34" height="34">
      <circle cx="20" cy="20" r="19" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
      <circle cx="20" cy="15" r="6" fill="none" stroke="#64748b" stroke-width="2.4" />
      <path d="M8 33c1.8-6.8 6.3-10.2 12-10.2S30.2 26.2 32 33" fill="none" stroke="#64748b" stroke-width="2.4" stroke-linecap="round" />
    </svg>
    <span v-if="authStore.fotoPerfil && authStore.cuentaCreada" class="badge-check">
      <svg viewBox="0 0 16 16" width="12" height="12">
        <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
  </span>
</template>

<style scoped>
.avatar-estado {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  line-height: 0;
  flex-shrink: 0;
}

.foto-usuario {
  width: 34px;
  height: 34px;
  border-radius: 9999px;
  object-fit: cover;
  border: 2px solid #16a34a;
}

.badge-check {
  position: absolute;
  right: -3px;
  bottom: -3px;
  width: 15px;
  height: 15px;
  border-radius: 9999px;
  background: #16a34a;
  border: 2px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
