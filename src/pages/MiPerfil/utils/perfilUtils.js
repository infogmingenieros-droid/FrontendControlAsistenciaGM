const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const PERFIL_VACIO = {
  nombre: "",
  apellido: "",
  email: "",
  rol: "",
  telefono: "",
  dni: "",
  direccion: "",
  fecha_nacimiento: "",
  fecha_inicio_practicas: "",
  puesto: "",
  avatar_url: "",
};

const normalizarPerfil = (respuesta = {}) => {
  const datos = {
    ...(respuesta.usuario || {}),
    ...(respuesta.perfil || {}),
    ...respuesta,
  };

  return {
    nombre: datos.nombre ?? datos.nombres ?? "",
    apellido: datos.apellido ?? datos.apellidos ?? "",
    email: datos.email ?? datos.correo ?? "",
    rol: datos.rol ?? "",
    telefono: datos.telefono ?? "",
    dni: datos.dni ?? "",
    direccion: datos.direccion ?? "",
    fecha_nacimiento: datos.fecha_nacimiento
      ? String(datos.fecha_nacimiento).slice(0, 10)
      : "",
    fecha_inicio_practicas: datos.fecha_inicio_practicas
      ? String(datos.fecha_inicio_practicas).slice(0, 10)
      : "",
    puesto: datos.puesto ?? datos.cargo ?? "",
    avatar_url: datos.avatar_url ?? datos.avatar ?? "",
  };
};

const validarDatos = (datos) => {
  const errores = {};
  const nombre = datos.nombre.trim();
  const apellido = datos.apellido.trim();
  const email = datos.email.trim();

  if (nombre.length < 2) errores.nombre = "Ingresa al menos 2 caracteres.";
  if (apellido.length < 2) errores.apellido = "Ingresa al menos 2 caracteres.";
  if (!email) errores.email = "El correo electrónico es obligatorio.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errores.email = "Ingresa un correo electrónico válido.";
  }

  if (datos.telefono && !/^\+?\d+$/.test(datos.telefono)) {
    errores.telefono = "Usa solo números y un signo + inicial.";
  }
  if (datos.dni && !/^\d{8}$/.test(datos.dni)) {
    errores.dni = "El DNI debe tener 8 dígitos.";
  }
  if (datos.fecha_nacimiento && datos.fecha_nacimiento > fechaLocalActual()) {
    errores.fecha_nacimiento = "La fecha no puede ser futura.";
  }

  return errores;
};

const fechaLocalActual = () => {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
};

const obtenerMensajeError = (error, fallback) => {
  const detail = error.response?.data?.detail;
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(". ");
  return error.message || fallback;
};

const guardarRutaRelativaAvatar = (url) => (
  url.startsWith(API_BASE_URL) && API_BASE_URL
    ? url.slice(API_BASE_URL.length)
    : url
);

export {
  API_BASE_URL,
  PERFIL_VACIO,
  normalizarPerfil,
  validarDatos,
  obtenerMensajeError,
  guardarRutaRelativaAvatar,
};
