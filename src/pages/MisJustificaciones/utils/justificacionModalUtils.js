import { normalizarTipo } from "./misJustificacionesUtils";

export const TIPOS_IMAGEN = ["image/jpeg", "image/jpg", "image/png"];
export const PESO_MAXIMO = 5 * 1024 * 1024;

export const MOTIVOS = [
  { valor: "Falta", etiqueta: "Falta", tipo: "Falta" },
  { valor: "Tardanza", etiqueta: "Llegué tarde", tipo: "Tardanza" },
  { valor: "Olvidé marcar", etiqueta: "Olvidé marcar", tipo: "Olvidé marcar" },
  { valor: "Cita médica", etiqueta: "Cita médica", tipo: "Otro" },
  { valor: "Trámite personal", etiqueta: "Trámite personal", tipo: "Otro" },
  { valor: "Emergencia familiar", etiqueta: "Emergencia familiar", tipo: "Otro" },
  { valor: "Capacitación", etiqueta: "Capacitación", tipo: "Otro" },
  { valor: "Otro", etiqueta: "Otro", tipo: "Otro" },
];

const EQUIVALENCIAS = {
  FALTA: "Falta",
  TARDANZA: "Tardanza",
  OLVIDO_MARCAR: "Olvidé marcar",
};

const fechaIso = (fecha) => {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
};

export const fechaHoy = () => fechaIso(new Date());

export const fechaManana = () => {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + 1);
  return fechaIso(fecha);
};

export function obtenerTipoMotivo(motivo) {
  return MOTIVOS.find((opcion) => opcion.valor === motivo)?.tipo || "Otro";
}

function motivoDeJustificacion(justificacion) {
  const tipo = normalizarTipo(justificacion.tipo);
  if (tipo === "Otro") {
    const coincidencia = MOTIVOS.find(
      (opcion) => opcion.tipo === "Otro" && opcion.valor === justificacion.asunto,
    );
    return coincidencia?.valor || "Otro";
  }
  return MOTIVOS.find((opcion) => opcion.tipo === tipo)?.valor || "Falta";
}

export function crearFormularioInicial({
  motivoInicial,
  fechaInicial,
  justificacionEditando,
}) {
  if (justificacionEditando) {
    return {
      motivo: motivoDeJustificacion(justificacionEditando),
      fecha: String(
        justificacionEditando.fecha || fechaInicial || fechaHoy(),
      ).slice(0, 10),
      asunto: justificacionEditando.asunto || "",
      mensaje: justificacionEditando.mensaje || "",
    };
  }

  const motivo = EQUIVALENCIAS[motivoInicial] || motivoInicial;
  const motivoValido = MOTIVOS.some((opcion) => opcion.valor === motivo)
    ? motivo
    : "Falta";

  return {
    motivo: motivoValido,
    fecha:
      fechaInicial ||
      (obtenerTipoMotivo(motivoValido) === "Falta"
        ? fechaManana()
        : fechaHoy()),
    asunto: "",
    mensaje: "",
  };
}

export function validarFormulario(form) {
  const errores = {};
  const tipo = obtenerTipoMotivo(form.motivo);

  if (!form.fecha) {
    errores.fecha = "Selecciona una fecha.";
  } else if (tipo === "Falta" && form.fecha < fechaManana()) {
    errores.fecha = "La falta debe ser a partir de mañana.";
  } else if (tipo !== "Falta" && form.fecha > fechaHoy()) {
    errores.fecha = "Elige hoy o una fecha anterior.";
  }

  if (!form.asunto.trim()) errores.asunto = "Escribe un asunto.";
  if (!form.mensaje.trim()) errores.mensaje = "Escribe un mensaje.";

  return errores;
}

export function validarImagen(archivo) {
  if (!TIPOS_IMAGEN.includes(archivo.type)) return "Usa una imagen JPG o PNG.";
  if (archivo.size > PESO_MAXIMO) return "La imagen no debe superar 5 MB.";
  return "";
}
