import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useJustificaciones } from "../../../hooks/useJustificaciones";
import { resolver } from "../../../services/justificacionesService";
import {
  dniUsuario,
  nombreUsuario,
  normalizarEstado,
} from "../utils/justificacionesUtils";

function obtenerMensajeError(error, mensajePredeterminado) {
  const detalle = error?.response?.data?.detail;
  if (typeof detalle === "string" && detalle.trim()) return detalle;
  return error?.message || mensajePredeterminado;
}

export function useGestionJustificaciones() {
  const [busqueda, setBusqueda] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("");
  const [seleccionada, setSeleccionada] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);
  const [resolviendo, setResolviendo] = useState(false);

  const { justificaciones, cargando, error, recargar } = useJustificaciones({
    fuente: "todas",
  });

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const listaFiltrada = useMemo(() => {
    const consulta = busqueda.trim().toLocaleLowerCase("es-PE");
    const lista = Array.isArray(justificaciones) ? justificaciones : [];

    return lista
      .filter((justificacion) => {
        if (estado && normalizarEstado(justificacion) !== estado) return false;

        const fechaJustificacion = String(justificacion.fecha || "").slice(0, 10);
        if (fecha && fechaJustificacion !== fecha) return false;

        if (!consulta) return true;

        const contenido = [
          nombreUsuario(justificacion),
          dniUsuario(justificacion),
          justificacion.tipo,
          justificacion.asunto,
          justificacion.mensaje,
        ]
          .join(" ")
          .toLocaleLowerCase("es-PE");

        return contenido.includes(consulta);
      })
      .sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));
  }, [busqueda, estado, fecha, justificaciones]);

  const abrirDetalle = (justificacion) => setSeleccionada(justificacion);

  const cerrarDetalle = () => {
    if (!confirmacion && !resolviendo) setSeleccionada(null);
  };

  const solicitarResolucion = (nuevoEstado) => {
    if (!seleccionada || resolviendo) return;
    setConfirmacion({
      estado: nuevoEstado,
      usuario: nombreUsuario(seleccionada),
    });
  };

  const cancelarResolucion = () => {
    if (!resolviendo) setConfirmacion(null);
  };

  const confirmarResolucion = async (comentarioAdmin) => {
    if (!seleccionada || !confirmacion || resolviendo) return;

    setResolviendo(true);
    try {
      await resolver(seleccionada.id, confirmacion.estado, comentarioAdmin);
      toast.success(
        confirmacion.estado === "ACEPTADA"
          ? "Justificación aceptada."
          : "Justificación rechazada.",
      );
      setConfirmacion(null);
      setSeleccionada(null);
      await recargar({ silencioso: true });
    } catch (errorResolucion) {
      toast.error(
        obtenerMensajeError(
          errorResolucion,
          "No se pudo actualizar la justificación.",
        ),
      );
    } finally {
      setResolviendo(false);
    }
  };

  return {
    justificaciones: listaFiltrada,
    cargando,
    busqueda,
    setBusqueda,
    fecha,
    setFecha,
    estado,
    setEstado,
    seleccionada,
    confirmacion,
    resolviendo,
    abrirDetalle,
    cerrarDetalle,
    solicitarResolucion,
    cancelarResolucion,
    confirmarResolucion,
  };
}
