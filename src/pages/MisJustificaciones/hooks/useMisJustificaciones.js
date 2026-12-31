import { useMemo, useState } from "react";
import { useJustificaciones } from "../../../hooks/useJustificaciones";
import { obtenerFechaLocal } from "../../../services/asistenciaService";
import {
  contarIntentosFaltaHoy,
  ordenarHistorial,
} from "../utils/misJustificacionesUtils";

export function useMisJustificaciones() {
  const [modal, setModal] = useState(null);
  const { justificaciones, cargando, error, recargar } = useJustificaciones({
    fuente: "mias",
    intervaloRefresco: 60000,
  });

  const hoy = obtenerFechaLocal();
  const historial = useMemo(
    () => ordenarHistorial(justificaciones),
    [justificaciones],
  );
  const limiteIntentosAlcanzado = useMemo(
    () => contarIntentosFaltaHoy(justificaciones, hoy) >= 2,
    [justificaciones, hoy],
  );

  const abrirFalta = () => setModal({ motivo: "FALTA" });
  const abrirEdicion = (justificacion) =>
    setModal({
      motivo: justificacion.tipo,
      fecha: String(justificacion.fecha || "").slice(0, 10),
      justificacionEditando: justificacion,
    });
  const cerrarModal = () => setModal(null);
  const alEnviar = () => {
    void recargar();
  };

  return {
    modal,
    historial,
    cargando,
    error,
    hoy,
    limiteIntentosAlcanzado,
    abrirFalta,
    abrirEdicion,
    cerrarModal,
    alEnviar,
  };
}
