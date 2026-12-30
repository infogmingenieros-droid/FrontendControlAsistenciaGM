import { Alarm, Coffee, SignIn, SignOut } from "@phosphor-icons/react";

export const ACCIONES = [
  {
    tipo: "ENTRADA",
    titulo: "Entrada",
    descripcion: "Fichar inicio de jornada",
    icono: SignIn,
    estilo: "bg-emerald-800 text-white hover:bg-emerald-700",
  },
  {
    tipo: "BREAK_INICIO",
    titulo: "Inicio descanso",
    descripcion: "Pausar jornada",
    icono: Coffee,
    estilo: "bg-orange-700 text-white hover:bg-orange-600",
  },
  {
    tipo: "BREAK_FIN",
    titulo: "Fin descanso",
    descripcion: "Retomar jornada",
    icono: Alarm,
    estilo: "bg-amber-700 text-white hover:bg-amber-600",
  },
  {
    tipo: "SALIDA",
    titulo: "Salida",
    descripcion: "Fichar fin de jornada",
    icono: SignOut,
    estilo: "bg-red-800 text-white hover:bg-red-700",
  },
];

export const ESTADO_TEXTO = {
  SIN_ENTRADA: "Sin entrada",
  TRABAJANDO: "Trabajando",
  EN_BREAK: "En descanso",
  FINALIZADO: "Finalizado",
};

export const ESTADO_CLASE = {
  SIN_ENTRADA: "bg-steel-850 text-steel-400",
  TRABAJANDO: "bg-green-950 text-green-300",
  EN_BREAK: "bg-amber-950 text-amber-300",
  FINALIZADO: "bg-steel-800 text-steel-300",
};

export const NOMBRE_ACCION = {
  ENTRADA: "Entrada",
  BREAK_INICIO: "Inicio descanso",
  BREAK_FIN: "Fin descanso",
  SALIDA: "Salida",
};

export function formatearHora(iso) {
  if (!iso) return "--:--:--";
  return new Date(iso).toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
}

export function formatearFechaLarga(fechaIso) {
  const [anio, mes, dia] = fechaIso.split("-").map(Number);
  const texto = new Date(anio, mes - 1, dia).toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return texto.charAt(0).toLocaleUpperCase("es-PE") + texto.slice(1);
}

export function formatearFechaCorta(fechaIso) {
  const [anio, mes, dia] = fechaIso.split("-");
  return `${dia}/${mes}/${anio}`;
}

export function formatearDuracion(inicio, fin) {
  if (!inicio || !fin) return "--:--:--";
  const ms = new Date(fin) - new Date(inicio);
  if (ms < 0) return "--:--:--";
  const totalSeg = Math.floor(ms / 1000);
  const h = Math.floor(totalSeg / 3600);
  const m = Math.floor((totalSeg % 3600) / 60);
  const s = totalSeg % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function obtenerEstado(registros) {
  if (registros.length === 0) return "SIN_ENTRADA";
  const ultimoTipo = registros[registros.length - 1].tipo;
  if (ultimoTipo === "ENTRADA" || ultimoTipo === "BREAK_FIN")
    return "TRABAJANDO";
  if (ultimoTipo === "BREAK_INICIO") return "EN_BREAK";
  if (ultimoTipo === "SALIDA") return "FINALIZADO";
  return "SIN_ENTRADA";
}

export function validarAccion(tipo, registros, estadoActual) {
  const estado = estadoActual || obtenerEstado(registros);
  const ultimaEntradaIdx = registros.map((r) => r.tipo).lastIndexOf("ENTRADA");
  const bloqueActual =
    ultimaEntradaIdx >= 0 ? registros.slice(ultimaEntradaIdx) : [];
  const yaTomoDescanso = bloqueActual.some((r) => r.tipo === "BREAK_INICIO");

  if (tipo === "ENTRADA")
    return estado === "SIN_ENTRADA" || estado === "FINALIZADO";
  if (tipo === "BREAK_INICIO")
    return estado === "TRABAJANDO" && !yaTomoDescanso;
  if (tipo === "BREAK_FIN") return estado === "EN_BREAK";
  if (tipo === "SALIDA") return estado === "TRABAJANDO";
  return false;
}

export function agruparBloques(registros) {
  const bloques = [];
  let actual = null;

  for (const r of registros) {
    if (r.tipo === "ENTRADA" || !actual) {
      actual = {
        entrada: null,
        breakInicio: null,
        breakFin: null,
        salida: null,
      };
      bloques.push(actual);
    }
    if (r.tipo === "ENTRADA") actual.entrada = r;
    if (r.tipo === "BREAK_INICIO") actual.breakInicio = r;
    if (r.tipo === "BREAK_FIN") actual.breakFin = r;
    if (r.tipo === "SALIDA") actual.salida = r;
  }

  return bloques;
}

export function normalizarRespuestaAsistencia(respuesta) {
  const registros = Array.isArray(respuesta?.registros)
    ? respuesta.registros
    : [];
  return {
    registros,
    estado: respuesta?.estado || obtenerEstado(registros),
    justificacionFalta: respuesta?.justificacion_falta || null,
  };
}

export function obtenerMensajeError(error, mensajePredeterminado) {
  const detalle = error.response?.data?.detail;
  if (typeof detalle === "string" && detalle.trim()) return detalle;
  if (detalle !== undefined && detalle !== null) return JSON.stringify(detalle);
  return error.message || mensajePredeterminado;
}

export function obtenerIntentoSiguiente(justificaciones, tipo, fecha) {
  const tiposEquivalentes = {
    FALTA: "Falta",
    Falta: "Falta",
    TARDANZA: "Tardanza",
    Tardanza: "Tardanza",
    OLVIDO_MARCAR: "Olvidó marcar",
    "Olvidó marcar": "Olvidó marcar",
    OTRO: "Otro",
    Otro: "Otro",
  };
  const tipoNormalizado = tiposEquivalentes[tipo] || tipo;
  const fechaNormalizada = String(fecha || "").slice(0, 10);
  const intentos = (
    Array.isArray(justificaciones) ? justificaciones : []
  ).filter(
    (j) =>
      String(j.fecha || "").slice(0, 10) === fechaNormalizada &&
      (tiposEquivalentes[j.tipo] || j.tipo) === tipoNormalizado,
  ).length;
  return Math.min(intentos + 1, 2);
}
