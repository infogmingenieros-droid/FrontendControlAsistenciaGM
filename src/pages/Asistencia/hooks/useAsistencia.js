import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  iniciarBloque,
  interpretarMarcaje,
  invalidarResumenHoras,
  obtenerFechaLocal,
  obtenerRegistrosHoy,
  obtenerRegistrosPorFecha,
  obtenerResumenHoras,
  registrarEvento,
} from "../../../services/asistenciaService";
import { useJustificaciones } from "../../../hooks/useJustificaciones";
import {
  EVENTO_SESION_CERRADA,
  detenerHeartbeatGlobal,
  iniciarHeartbeatGlobal,
} from "../../../hooks/useHeartbeatAsistencia";
import {
  MENSAJES_ENTRADA,
  MENSAJES_SALIDA,
  obtenerMensajeAleatorio,
} from "../utils/mensajesAsistencia";
import {
  NOMBRE_ACCION,
  normalizarRespuestaAsistencia,
  obtenerEstado,
  obtenerMensajeError,
  validarAccion,
} from "../utils/asistenciaUtils";

export function useAsistencia() {
  const [registrosHoy, setRegistrosHoy] = useState([]);
  const [resumenHoras, setResumenHoras] = useState(null);
  const [estadoRespuestaHoy, setEstadoRespuestaHoy] = useState("SIN_ENTRADA");
  const [estadoFechaVista, setEstadoFechaVista] = useState("SIN_ENTRADA");
  const [justificacionFaltaFechaVista, setJustificacionFaltaFechaVista] =
    useState(null);
  const [registrosFechaVista, setRegistrosFechaVista] = useState([]);
  const [fechaVista, setFechaVista] = useState(() => obtenerFechaLocal());
  const [horaActual, setHoraActual] = useState(() => new Date());
  const [cargando, setCargando] = useState(true);
  const [alertaTardanza, setAlertaTardanza] = useState(null);
  const [modalJustificacion, setModalJustificacion] = useState(null);
  const [accionEnProceso, setAccionEnProceso] = useState(false);

  const accionEnProcesoRef = useRef(false);
  const inputFechaRef = useRef(null);
  const estadosJustificacionesRef = useRef(null);
  const iniciarBloqueoRef = useRef(false);

  const { justificaciones, recargar: recargarJustificaciones } =
    useJustificaciones({
      fuente: "mias",
      intervaloRefresco: 60000,
    });

  const hoy = obtenerFechaLocal();
  const esHoy = fechaVista === hoy;
  const estadoHoy = estadoRespuestaHoy || obtenerEstado(registrosHoy);
  const faltaJustificada =
    fechaVista === hoy
      ? estadoRespuestaHoy === "FALTA_JUSTIFICADA"
      : estadoFechaVista === "FALTA_JUSTIFICADA" ||
        Boolean(justificacionFaltaFechaVista);

  const refrescarHoy = useCallback(async () => {
    const respuesta = normalizarRespuestaAsistencia(
      await obtenerRegistrosHoy(),
    );
    setRegistrosHoy(respuesta.registros);
    setEstadoRespuestaHoy(respuesta.estado);
    if (obtenerFechaLocal() === fechaVista) {
      setRegistrosFechaVista(respuesta.registros);
      setEstadoFechaVista(respuesta.estado);
    }
    setJustificacionFaltaFechaVista(respuesta.justificacionFalta);
    invalidarResumenHoras();
    obtenerResumenHoras()
      .then(setResumenHoras)
      .catch(() => {});
    return respuesta;
  }, [fechaVista]);

  const leerRegistros = useCallback(async (fecha) => {
    if (fecha === obtenerFechaLocal()) return obtenerRegistrosHoy();
    return obtenerRegistrosPorFecha(fecha);
  }, []);

  useEffect(() => {
    const intervalo = window.setInterval(() => setHoraActual(new Date()), 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  useEffect(() => {
    const actuales = new Map(
      (Array.isArray(justificaciones) ? justificaciones : []).map((j) => [
        j.id,
        j.estado,
      ]),
    );
    const previos = estadosJustificacionesRef.current;

    if (previos) {
      actuales.forEach((estado, id) => {
        if (previos.get(id) !== "PENDIENTE") return;
        if (estado === "ACEPTADA")
          toast.success("Tu justificación fue aceptada.");
        if (estado === "RECHAZADA")
          toast.error("Tu justificación fue rechazada.");
      });
    }

    estadosJustificacionesRef.current = actuales;
  }, [justificaciones]);

  useEffect(() => {
    let cancelado = false;

    const cargarAsistenciaHoy = async () => {
      setCargando(true);
      try {
        const respuesta = normalizarRespuestaAsistencia(
          await obtenerRegistrosHoy(),
        );
        if (cancelado) return;
        setRegistrosHoy(respuesta.registros);
        setRegistrosFechaVista(respuesta.registros);
        setEstadoRespuestaHoy(respuesta.estado);
        setEstadoFechaVista(respuesta.estado);
        setJustificacionFaltaFechaVista(respuesta.justificacionFalta);
      } catch (error) {
        if (cancelado) return;
        const mensaje = obtenerMensajeError(
          error,
          "No se pudieron cargar los registros de asistencia.",
        );
        toast.error(mensaje);
      } finally {
        if (!cancelado) setCargando(false);
      }
    };

    cargarAsistenciaHoy();
    obtenerResumenHoras()
      .then((resumen) => {
        if (!cancelado) setResumenHoras(resumen);
      })
      .catch(() => {});

    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    const activo =
      esHoy && (estadoHoy === "TRABAJANDO" || estadoHoy === "EN_BREAK");
    if (!activo) {
      iniciarBloqueoRef.current = false;
      if (
        esHoy &&
        (estadoHoy === "FINALIZADO" || estadoHoy === "SIN_ENTRADA")
      ) {
        detenerHeartbeatGlobal({ limpiarSesion: true });
      }
      return;
    }
    const sesionId = localStorage.getItem("asistencia_sesion_id") || "";
    if (sesionId) {
      iniciarHeartbeatGlobal(sesionId);
      return;
    }
    if (iniciarBloqueoRef.current) return;

    iniciarBloqueoRef.current = true;
    iniciarBloque()
      .then((r) => {
        if (r?.sesion_id) iniciarHeartbeatGlobal(r.sesion_id);
      })
      .catch(() => {})
      .finally(() => {
        iniciarBloqueoRef.current = false;
      });
  }, [esHoy, estadoHoy]);

  useEffect(() => {
    const onSesionCerrada = () => {
      refrescarHoy().catch(() => {});
    };
    window.addEventListener(EVENTO_SESION_CERRADA, onSesionCerrada);
    return () =>
      window.removeEventListener(EVENTO_SESION_CERRADA, onSesionCerrada);
  }, [refrescarHoy]);

  const registrar = async (tipo) => {
    if (accionEnProcesoRef.current || accionEnProceso) return;
    if (!validarAccion(tipo, registrosHoy, estadoHoy)) {
      toast.error("Acción no válida en el estado actual.");
      return;
    }

    accionEnProcesoRef.current = true;
    setAccionEnProceso(true);

    try {
      let respuestaMarcaje = null;
      if (tipo === "ENTRADA") {
        const bloque = await iniciarBloque();
        respuestaMarcaje = bloque;
        if (bloque?.sesion_id) iniciarHeartbeatGlobal(bloque.sesion_id);
      } else {
        respuestaMarcaje = await registrarEvento(tipo);
        if (tipo === "SALIDA") {
          detenerHeartbeatGlobal({ limpiarSesion: true });
        }
      }
      const respuesta = normalizarRespuestaAsistencia(
        await leerRegistros(obtenerFechaLocal()),
      );
      setRegistrosHoy(respuesta.registros);
      setEstadoRespuestaHoy(respuesta.estado);
      if (fechaVista === obtenerFechaLocal()) {
        setEstadoFechaVista(respuesta.estado);
        setRegistrosFechaVista(respuesta.registros);
      }
      setJustificacionFaltaFechaVista(respuesta.justificacionFalta);

      obtenerResumenHoras()
        .then((resumenActualizado) => setResumenHoras(resumenActualizado))
        .catch(() => {});

      if (tipo === "ENTRADA") {
        const marcaje = interpretarMarcaje(respuestaMarcaje);
        setAlertaTardanza(
          marcaje?.esTardanza
            ? {
                estado: marcaje.estado,
                minutosTarde: marcaje.minutosTarde,
                horario: marcaje.horario,
                horaMarcada: marcaje.horaMarcada,
              }
            : null,
        );
        toast.success(obtenerMensajeAleatorio(MENSAJES_ENTRADA));
      } else if (tipo === "SALIDA") {
        toast.success(obtenerMensajeAleatorio(MENSAJES_SALIDA));
      } else {
        toast.success(
          `${NOMBRE_ACCION[tipo] || tipo} registrada correctamente.`,
        );
      }
    } catch (error) {
      toast.error(
        obtenerMensajeError(error, "No se pudo registrar la acción."),
      );
    } finally {
      window.setTimeout(() => {
        accionEnProcesoRef.current = false;
        setAccionEnProceso(false);
      }, 800);
    }
  };

  const recargarResumenHoras = useCallback(() => {
    invalidarResumenHoras();
    obtenerResumenHoras()
      .then((resumenActualizado) => setResumenHoras(resumenActualizado))
      .catch(() => {});
  }, []);

  const reintentarCargaHoy = useCallback(async () => {
    setCargando(true);
    try {
      const respuesta = normalizarRespuestaAsistencia(
        await obtenerRegistrosHoy({ forzar: true }),
      );
      setRegistrosHoy(respuesta.registros);
      setRegistrosFechaVista(respuesta.registros);
      setEstadoRespuestaHoy(respuesta.estado);
      setEstadoFechaVista(respuesta.estado);
      setJustificacionFaltaFechaVista(respuesta.justificacionFalta);
      invalidarResumenHoras();
      obtenerResumenHoras()
        .then(setResumenHoras)
        .catch(() => {});
    } catch (error) {
      const mensaje = obtenerMensajeError(
        error,
        "No se pudieron cargar los registros de asistencia.",
      );
      toast.error(mensaje);
    } finally {
      setCargando(false);
    }
  }, []);

  const abrirCalendario = () => {
    if (inputFechaRef.current?.showPicker) {
      inputFechaRef.current.showPicker();
      return;
    }
    inputFechaRef.current?.click();
  };

  const cambiarFecha = async (e) => {
    const nuevaFecha = e.target.value;
    if (!nuevaFecha) return;
    try {
      const respuesta = normalizarRespuestaAsistencia(
        await leerRegistros(nuevaFecha),
      );
      setRegistrosFechaVista(respuesta.registros);
      if (nuevaFecha === obtenerFechaLocal()) {
        setRegistrosHoy(respuesta.registros);
        setEstadoRespuestaHoy(respuesta.estado);
      }
      setEstadoFechaVista(respuesta.estado);
      setJustificacionFaltaFechaVista(respuesta.justificacionFalta);
      setFechaVista(nuevaFecha);
    } catch (error) {
      toast.error(
        obtenerMensajeError(
          error,
          "No se pudieron cargar los registros de esa fecha.",
        ),
      );
    }
  };

  const volverHoy = async () => {
    const fechaActual = obtenerFechaLocal();
    try {
      const respuesta = normalizarRespuestaAsistencia(
        await leerRegistros(fechaActual),
      );
      setRegistrosHoy(respuesta.registros);
      setRegistrosFechaVista(respuesta.registros);
      setEstadoRespuestaHoy(respuesta.estado);
      setEstadoFechaVista(respuesta.estado);
      setJustificacionFaltaFechaVista(respuesta.justificacionFalta);
      setFechaVista(fechaActual);
    } catch (error) {
      toast.error(
        obtenerMensajeError(
          error,
          "No se pudieron cargar los registros de hoy.",
        ),
      );
    }
  };

  const buscarRegistro = (tipo) =>
    registrosFechaVista.find((r) => r.tipo === tipo);

  const abrirJustificacionTardanza = () =>
    setModalJustificacion({
      motivo: "TARDANZA",
      fecha: hoy,
      minutosTarde: alertaTardanza?.minutosTarde ?? null,
    });
  const cerrarJustificacion = () => setModalJustificacion(null);
  const alEnviarJustificacion = () => {
    setAlertaTardanza(null);
    void recargarJustificaciones();
  };

  return {
    registrosHoy,
    resumenHoras,
    justificacionFaltaFechaVista,
    registrosFechaVista,
    fechaVista,
    horaActual,
    cargando,
    alertaTardanza,
    setAlertaTardanza,
    modalJustificacion,
    accionEnProceso,
    inputFechaRef,
    hoy,
    esHoy,
    estadoHoy,
    faltaJustificada,
    registrar,
    recargarResumenHoras,
    reintentarCargaHoy,
    abrirCalendario,
    cambiarFecha,
    volverHoy,
    buscarRegistro,
    abrirJustificacionTardanza,
    cerrarJustificacion,
    alEnviarJustificacion,
  };
}
