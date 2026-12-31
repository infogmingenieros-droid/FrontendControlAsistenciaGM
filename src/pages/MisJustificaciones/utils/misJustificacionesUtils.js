const TIPOS = {
  FALTA: "Falta",
  Falta: "Falta",
  TARDANZA: "Tardanza",
  Tardanza: "Tardanza",
  OLVIDO_MARCAR: "Olvidé marcar",
  "Olvidé marcar": "Olvidé marcar",
  "Olvidó marcar": "Olvidé marcar",
  OTRO: "Otro",
  Otro: "Otro",
};

export function normalizarTipo(tipo) {
  return TIPOS[tipo] || tipo;
}

export function formatearFecha(fechaIso) {
  if (!fechaIso) return "—";
  const [anio, mes, dia] = String(fechaIso).slice(0, 10).split("-");
  if (!anio || !mes || !dia) return String(fechaIso);
  return `${dia}/${mes}/${anio}`;
}

export function textoTipo(justificacion) {
  const nombre = normalizarTipo(justificacion.tipo) || "Justificación";
  const minutos = justificacion.minutos_tarde;
  const esTardanza = normalizarTipo(justificacion.tipo) === "Tardanza";
  if (!esTardanza || minutos === null || minutos === undefined) return nombre;
  return `${nombre} · ${minutos} min`;
}

export function textoComentario(justificacion) {
  const estado = justificacion.estado || "PENDIENTE";
  if (estado === "PENDIENTE") return "En revisión";
  return justificacion.comentario_admin?.trim() || "Sin comentario";
}

export function ordenarHistorial(justificaciones) {
  const lista = Array.isArray(justificaciones) ? justificaciones : [];
  return [...lista].sort((a, b) =>
    String(b.fecha || "").localeCompare(String(a.fecha || "")),
  );
}

export function contarIntentosFaltaHoy(justificaciones, hoyIso) {
  const lista = Array.isArray(justificaciones) ? justificaciones : [];
  return lista.filter(
    (justificacion) =>
      String(justificacion.fecha || "").slice(0, 10) === hoyIso &&
      normalizarTipo(justificacion.tipo) === "Falta",
  ).length;
}

export function puedeEditarJustificacion(justificacion, hoyIso) {
  return (
    (justificacion.estado || "PENDIENTE") === "PENDIENTE" &&
    String(justificacion.fecha || "").slice(0, 10) === hoyIso
  );
}
