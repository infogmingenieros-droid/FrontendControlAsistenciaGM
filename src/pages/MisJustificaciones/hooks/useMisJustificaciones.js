import { useState } from "react";
import { useJustificaciones } from "../../../hooks/useJustificaciones";
import { obtenerFechaLocal } from "../../../services/asistenciaService";

function obtenerIntentoSiguiente(justificaciones, tipo, fecha) {
  const tipos = {
    FALTA: "Falta",
    Falta: "Falta",
    TARDANZA: "Tardanza",
    Tardanza: "Tardanza",
    OLVIDO_MARCAR: "Olvidó marcar",
    "Olvidó marcar": "Olvidó marcar",
    OTRO: "Otro",
    Otro: "Otro",
  };
  const tipoNormalizado = tipos[tipo] || tipo;
  const fechaNormalizada = String(fecha || "").slice(0, 10);
  const intentos = (Array.isArray(justificaciones) ? justificaciones : []).filter(
    (j) =>
      String(j.fecha || "").slice(0, 10) === fechaNormalizada &&
      (tipos[j.tipo] || j.tipo) === tipoNormalizado
  ).length;
  return Math.min(intentos + 1, 2);
}

export function useMisJustificaciones() {
  const [modal, setModal] = useState(null);
  const { justificaciones, cargando, error, recargar } = useJustificaciones({
    fuente: "mias",
    intervaloRefresco: 60000,
  });

  const hoy = obtenerFechaLocal();

  const abrirFalta = () => setModal({ motivo: "FALTA" });
  const abrirEdicion = (justificacion) =>
    setModal({
      motivo: justificacion.tipo,
      fecha: String(justificacion.fecha || "").slice(0, 10),
      justificacionEditando: justificacion,
      intentoNumero: justificacion.intento_numero,
    });
  const cerrarModal = () => setModal(null);
  const alEnviar = () => {
    void recargar();
  };

  const intentoSiguiente = modal
    ? obtenerIntentoSiguiente(justificaciones, modal.motivo, modal.fecha || hoy)
    : 1;

  return {
    modal,
    justificaciones,
    cargando,
    error,
    hoy,
    abrirFalta,
    abrirEdicion,
    cerrarModal,
    alEnviar,
    intentoSiguiente,
  };
}
