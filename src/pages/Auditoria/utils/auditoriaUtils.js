const ENTIDADES = {
  TIEMPO_REGISTRO: "Rastreador",
  TIEMPO: "Rastreador",
  USUARIO: "Usuario",
  MIEMBRO: "Miembro de equipo",
  PROYECTO: "Proyecto",
  TAREA: "Tarea",
  CLIENTE: "Cliente",
  ETIQUETA: "Etiqueta",
};

const ACCIONES = {
  CREAR: "Creó",
  EDITAR: "Editó",
  ELIMINAR: "Eliminó",
  ASIGNAR: "Asignó",
  REMOVER: "Removió",
  ARCHIVAR: "Archivó",
  DESARCHIVAR: "Desarchivó",
  DESACTIVAR: "Desactivó",
  ACTIVAR: "Activó",
  EDITAR_TIEMPO: "Editó tiempo",
  CREAR_TIEMPO_ADMIN: "Creó tiempo",
};

const ACCION_COLOR = {
  CREAR: "text-emerald-600 dark:text-emerald-400",
  EDITAR: "text-amber-600 dark:text-amber-400",
  ELIMINAR: "text-red-600 dark:text-red-400",
  ASIGNAR: "text-sky-600 dark:text-sky-400",
  REMOVER: "text-sky-600 dark:text-sky-400",
  ARCHIVAR: "text-neutral-500 dark:text-steel-400",
  DESARCHIVAR: "text-neutral-500 dark:text-steel-400",
  DESACTIVAR: "text-neutral-500 dark:text-steel-400",
  ACTIVAR: "text-neutral-500 dark:text-steel-400",
};

export function labelEntidad(codigo) {
  return ENTIDADES[codigo] || codigo || "—";
}

export function labelAccion(codigo) {
  return ACCIONES[codigo] || codigo || "—";
}

export function claseAccion(codigo) {
  return ACCION_COLOR[codigo] || "text-neutral-500 dark:text-steel-400";
}

export function hoy() {
  return new Date().toISOString().split("T")[0];
}

export function formatearFechaHora(iso) {
  return new Date(iso).toLocaleString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatearFechaLarga(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
