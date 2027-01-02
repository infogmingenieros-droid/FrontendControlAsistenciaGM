import { construirUrlArchivo } from "../../../shared/imagenUtils";

const TIPOS = {
  TARDANZA: "Tardanza",
  Tardanza: "Tardanza",
  FALTA: "Falta",
  Falta: "Falta",
  OLVIDO_MARCAR: "Olvidé marcar",
  "Olvidé marcar": "Olvidé marcar",
  OTRO: "Otro",
  Otro: "Otro",
};

export function normalizarEstado(justificacion) {
  return justificacion?.estado || "PENDIENTE";
}

export function formatearFecha(fechaIso) {
  if (!fechaIso) return "—";
  const [anio, mes, dia] = String(fechaIso).slice(0, 10).split("-");
  if (!anio || !mes || !dia) return String(fechaIso);
  return `${dia}/${mes}/${anio}`;
}

export function textoTipo(justificacion) {
  const tipo = justificacion?.tipo;
  const nombre = TIPOS[tipo] || tipo || "Justificación";
  const minutos = justificacion?.minutos_tarde;
  const esTardanza = TIPOS[tipo] === "Tardanza";
  if (!esTardanza || minutos === null || minutos === undefined) return nombre;
  return `${nombre} · ${minutos} min`;
}

export function urlEvidencia(justificacion) {
  const valor = justificacion?.evidencia_url;
  if (typeof valor !== "string") return "";
  const url = valor.trim();
  if (!url || url === "null" || url === "undefined") return "";
  return construirUrlArchivo(url) || "";
}

export function nombreUsuario(justificacion) {
  return String(justificacion?.usuario_nombre || "").trim() || "Usuario desconocido";
}

export function dniUsuario(justificacion) {
  const valor =
    justificacion?.usuario_dni ??
    justificacion?.dni ??
    justificacion?.usuario?.dni ??
    "";
  return String(valor).trim();
}
