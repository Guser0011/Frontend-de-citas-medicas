import { defineStore } from 'pinia';
import api from '../services/api';

export const rolesPorRuta = {
  DashboardAdmin: ['Administrador', 'Secretaria'],
  RegistrarPacienteSUS: ['Administrador', 'Secretaria'],
  HistorialPacienteSUS: ['Administrador', 'Secretaria', 'Medico'],
  VentanillaCitas: ['Administrador', 'Secretaria'],
  GestionarCitas: ['Administrador', 'Secretaria'],
  MedicosHorarios: ['Administrador', 'Secretaria'],
  ReportesSUS: ['Administrador', 'Secretaria'],
  ColaMedica: ['Medico'],
};

const rolesNormalizados = {
  ADMIN: 'Administrador',
  ADMINISTRADOR: 'Administrador',
  ADMIN_VENTANILLA: 'Secretaria',
  SECRETARIA: 'Secretaria',
  DOCTOR: 'Medico',
  MEDICO: 'Medico',
};

const normalizarRol = (rol) => rolesNormalizados[String(rol || '').toUpperCase()] || rol || '';

const codificarClave = (clave) => btoa(unescape(encodeURIComponent(String(clave || ''))));

const leerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem('aurora_usuario') || 'null');
  } catch {
    return null;
  }
};

const leerCuentas = () => {
  try {
    const cuentas = JSON.parse(localStorage.getItem('aurora_cuentas') || '[]');
    return Array.isArray(cuentas) ? cuentas : [];
  } catch {
    return [];
  }
};

export const useAuthStore = defineStore('auth', {
  state: () => {
    const usuario = leerUsuario();

    return {
      token: localStorage.getItem('aurora_jwt_token') || '',
      usuario,
      rol: normalizarRol(usuario?.rol || localStorage.getItem('aurora_rol') || ''),
      cuentas: leerCuentas(),
      cuentaCreada: localStorage.getItem('aurora_cuenta_creada') === 'true',
      ultimoCorreo: localStorage.getItem('aurora_ultimo_correo') || '',
      fotoPerfil: localStorage.getItem('aurora_foto_perfil') || '',
    };
  },

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    userRole: (state) => state.rol,
    puedeVer: (state) => (nombreRuta) => {
      const roles = rolesPorRuta[nombreRuta];
      return !roles || roles.includes(state.rol);
    },
  },

  actions: {
    async login(credenciales) {
      const { data } = await api.post('/auth/login', credenciales);
      this.setAuthData(data.token, data.usuario);
    },
    setToken(token) {
      this.token = token;
      localStorage.setItem('aurora_jwt_token', token);
    },
    setAuthData(token, usuario) {
      const rol = normalizarRol(usuario?.rol || '');
      const foto = usuario?.foto || '';
      const usuarioNormalizado = { ...usuario, rol, foto };

      this.token = token;
      this.usuario = usuarioNormalizado;
      this.rol = rol;
      this.fotoPerfil = foto;
      localStorage.setItem('aurora_jwt_token', token);
      localStorage.setItem('aurora_usuario', JSON.stringify(usuarioNormalizado));
      localStorage.setItem('aurora_rol', rol);
      if (foto) {
        localStorage.setItem('aurora_foto_perfil', foto);
      } else {
        localStorage.removeItem('aurora_foto_perfil');
      }
    },
    registrarCuenta(datos) {
      const correo = datos.correo.trim().toLowerCase();

      if (this.cuentas.some((cuenta) => cuenta.correo === correo)) {
        throw new Error('Ya existe una cuenta registrada con ese correo.');
      }

      const metodo = datos.metodo || 'correo';
      const esSocial = metodo !== 'correo';
      const cuenta = {
        id: Date.now(),
        nombres: datos.nombres.trim(),
        apellidos: datos.apellidos.trim(),
        ci: datos.ci.trim(),
        telefono: datos.telefono.trim(),
        correo,
        clave: codificarClave(esSocial ? metodo : datos.contraseña),
        rol: datos.rol,
        metodo,
        proveedor: esSocial ? metodo : '',
        foto: datos.foto || '',
      };

      this.cuentas = [...this.cuentas, cuenta];
      this.cuentaCreada = true;
      this.ultimoCorreo = correo;
      this.fotoPerfil = cuenta.foto;
      localStorage.setItem('aurora_cuentas', JSON.stringify(this.cuentas));
      localStorage.setItem('aurora_cuenta_creada', 'true');
      localStorage.setItem('aurora_ultimo_correo', correo);
      if (cuenta.foto) {
        localStorage.setItem('aurora_foto_perfil', cuenta.foto);
      } else {
        localStorage.removeItem('aurora_foto_perfil');
      }
      return cuenta;
    },
    obtenerCuenta(correo, contraseña, rol) {
      return this.cuentas.find(
        (cuenta) =>
          cuenta.correo === correo && cuenta.clave === codificarClave(contraseña) && cuenta.rol === rol,
      );
    },
    logout() {
      this.token = '';
      this.usuario = null;
      this.rol = '';
      localStorage.removeItem('aurora_jwt_token');
      localStorage.removeItem('aurora_usuario');
      localStorage.removeItem('aurora_rol');
    },
  },
});
