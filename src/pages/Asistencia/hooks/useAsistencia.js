import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  enviarHeartbeat,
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
  MENSAJES_ENTRADA,
  MENSAJES_SALIDA,
  obtenerMensajeAleatorio,
} from "../utils/mensajesAsistencia";
import {
  NOMBRE_ACCION,
  normalizarRespuestaAsistencia,
  obtenerEstado,
  obtenerIntentoSiguiente,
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

  const sesionIdRef = useRef(
    localStorage.getItem("asistencia_sesion_id") || "",
  );
  const heartbeatIntervalRef = useRef(null);
  const heartbeatPausadoHastaRef = useRef(0);
  const heartbeatFallosRef = useRef(0);
  const heartbeatEnCursoRef = useRef(false);
  const iniciarBloqueoRef = useRef(false);

  const detenerHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) {
      window.clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
    }
  }, []);

  const pausarHeartbeatPorError = useCallback(
    (ms) => {
      heartbeatFallosRef.current += 1;
      const backoff = Math.min(
        180000,
        15000 * 2 ** (heartbeatFallosRef.current - 1),
      );
      const duracion = ms ?? (heartbeatFallosRef.current >= 3 ? 180000 : backoff);
      heartbeatPausadoHastaRef.current = Date.now() + duracion;
      if (heartbeatFallosRef.current >= 3) {
        detenerHeartbeat();
      }
    },
    [detenerHeartbeat],
  );

  const guardarSesionId = useCallback((sesionId) => {
    sesionIdRef.current = sesionId || "";
    if (sesionId) {
      localStorage.setItem("asistencia_sesion_id", sesionId);
    } else {
      localStorage.removeItem("asistencia_sesion_id");
    }
  }, []);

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

  const iniciarHeartbeat = useCallback(
    (sesionId) => {
      if (!sesionId) return;
      if (Date.now() < heartbeatPausadoHastaRef.current) return;
      guardarSesionId(sesionId);
      detenerHeartbeat();
      const tick = async () => {
        if (heartbeatEnCursoRef.current) return;
        if (Date.now() < heartbeatPausadoHastaRef.current) {
          detenerHeartbeat();
          return;
        }
        heartbeatEnCursoRef.current = true;
        try {
          const r = await enviarHeartbeat(sesionIdRef.current);
          heartbeatFallosRef.current = 0;
          heartbeatPausadoHastaRef.current = 0;
          if (r?.estado === "CERRADA") {
            detenerHeartbeat();
            guardarSesionId("");
            await refrescarHoy();
          }
        } catch (error) {
          const status = error?.response?.status;
          // Sesión de bloque ya no válida: se detiene localmente.
          if (status === 404 || status === 409) {
            detenerHeartbeat();
            guardarSesionId("");
            refrescarHoy().catch(() => {});
            return;
          }
          // Sin red/CORS, auth fallida o 5xx: backoff exponencial y pausa tras 3 fallos.
          if (
            !error?.response ||
            status === 401 ||
            status === 403 ||
            status >= 500 ||
            error?.esRed
          ) {
            pausarHeartbeatPorError();
          }
        } finally {
          heartbeatEnCursoRef.current = false;
        }
      };
      heartbeatIntervalRef.current = window.setInterval(tick, 60000);
      void tick();
    },
    [detenerHeartbeat, guardarSesionId, pausarHeartbeatPorError, refrescarHoy],
  );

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
      .catch(() => {
        // Resumen no crítico: se omite error para no generar ruido en consola.
      });

    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    const activo =
      esHoy && (estadoHoy === "TRABAJANDO" || estadoHoy === "EN_BREAK");
    if (!activo) {
      detenerHeartbeat();
      iniciarBloqueoRef.current = false;
      if (
        esHoy &&
        (estadoHoy === "FINALIZADO" || estadoHoy === "SIN_ENTRADA")
      ) {
        guardarSesionId("");
      }
      return;
    }
    if (heartbeatIntervalRef.current || heartbeatEnCursoRef.current) return;
    if (Date.now() < heartbeatPausadoHastaRef.current) return;
    const sesionId = sesionIdRef.current;
    if (sesionId) {
      iniciarHeartbeat(sesionId);
      return;
    }
    if (iniciarBloqueoRef.current) return;

    iniciarBloqueoRef.current = true;
    iniciarBloque()
      .then((r) => {
        heartbeatFallosRef.current = 0;
        if (r?.sesion_id) iniciarHeartbeat(r.sesion_id);
      })
      .catch((error) => {
        const status = error?.response?.status;
        if (
          !error?.response ||
          status === 401 ||
          status === 403 ||
          status >= 500 ||
          error?.esRed
        ) {
          pausarHeartbeatPorError();
        }
      })
      .finally(() => {
        iniciarBloqueoRef.current = false;
      });
  }, [esHoy, estadoHoy, detenerHeartbeat, guardarSesionId, iniciarHeartbeat, pausarHeartbeatPorError]);

  useEffect(() => {
    return () => detenerHeartbeat();
  }, [detenerHeartbeat]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() < heartbeatPausadoHastaRef.current) return;
      const activo =
        esHoy && (estadoHoy === "TRABAJANDO" || estadoHoy === "EN_BREAK");
      if (!activo || !sesionIdRef.current) return;
      if (heartbeatEnCursoRef.current) return;

      heartbeatEnCursoRef.current = true;
      enviarHeartbeat(sesionIdRef.current)
        .then((r) => {
          heartbeatFallosRef.current = 0;
          heartbeatPausadoHastaRef.current = 0;
          if (r?.estado === "CERRADA") {
            detenerHeartbeat();
            guardarSesionId("");
            refrescarHoy().catch(() => {});
          }
        })
        .catch((error) => {
          const status = error?.response?.status;
          if (status === 404 || status === 409) {
            detenerHeartbeat();
            guardarSesionId("");
            refrescarHoy().catch(() => {});
            return;
          }
          if (
            !error?.response ||
            status === 401 ||
            status === 403 ||
            status >= 500 ||
            error?.esRed
          ) {
            pausarHeartbeatPorError();
          }
        })
        .finally(() => {
          heartbeatEnCursoRef.current = false;
        });
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [
    esHoy,
    estadoHoy,
    detenerHeartbeat,
    guardarSesionId,
    pausarHeartbeatPorError,
    refrescarHoy,
  ]);

  const registrar = async (tipo) => {
    if (accionEnProcesoRef.current || accionEnProceso) return;
    if (!validarAccion(tipo, registrosHoy)) {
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
        if (bloque?.sesion_id) iniciarHeartbeat(bloque.sesion_id);
      } else {
        respuestaMarcaje = await registrarEvento(tipo);
        if (tipo === "SALIDA") {
          detenerHeartbeat();
          guardarSesionId("");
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
        .catch(() => {
          // Resumen no crítico: se omite error para no generar ruido en consola.
        });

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

  const intentoSiguiente = modalJustificacion
    ? obtenerIntentoSiguiente(
        justificaciones,
        modalJustificacion.motivo,
        modalJustificacion.fecha || hoy,
      )
    : 1;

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
    justificaciones,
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
    intentoSiguiente,
  };
}
