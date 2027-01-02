import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  obtenerFechaLocal,
  obtenerResumenAdminHoy,
  obtenerResumenAdminPorFecha,
} from "../../../services/asistenciaService";
import { obtenerHorarioDeUsuario } from "../../../services/horarioService";
import { EVENTO_JUSTIFICACIONES_ACTUALIZADAS } from "../../../services/justificacionesService";
import { construirUrlArchivo } from "../../../shared/imagenUtils";

export const formatearHora = (iso) =>
  iso
    ? new Date(iso).toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      })
    : "—";

const normalizarFecha = (fecha) => {
  const valor = String(fecha || "").trim();
  if (!valor) return "";
  if (valor.includes("/")) {
    const [dia, mes, anio] = valor.split(/[/-]/);
    return `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
  }
  const iso = valor.match(/^(\d{4}-\d{2}-\d{2})/);
  if (iso) return iso[1];
  const parseada = new Date(valor);
  if (Number.isNaN(parseada.getTime())) return "";
  const anio = parseada.getFullYear();
  const mes = String(parseada.getMonth() + 1).padStart(2, "0");
  const dia = String(parseada.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
};

export const formatearFechaTabla = (valor) => {
  const fecha = normalizarFecha(valor);
  if (!fecha) return "—";
  const [anio, mes, dia] = fecha.split("-");
  return `${dia}/${mes}/${anio}`;
};

const formatearDuracion = (segundos) => {
  if (segundos === null || segundos === undefined) return "—";
  const total = Math.max(0, Math.floor(segundos));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
};

export const formatearTiempoAcumulado = (horas) => {
  if (horas === null || horas === undefined || horas === "") return "—";
  const totalHoras = Number(horas);
  if (!Number.isFinite(totalHoras) || totalHoras < 0) return "—";

  let restantes = Math.round(totalHoras * 60);
  const meses = Math.floor(restantes / (160 * 60));
  restantes %= 160 * 60;
  const semanas = Math.floor(restantes / (40 * 60));
  restantes %= 40 * 60;
  const h = Math.floor(restantes / 60);
  const m = restantes % 60;
  const partes = [];

  if (meses) partes.push(`${meses} ${meses === 1 ? "Mes" : "Meses"}`);
  if (semanas) partes.push(`${semanas} Sem`);
  if (h) partes.push(`${h}h`);
  if (m) partes.push(`${m}m`);
  if (partes.length === 0) partes.push("0h");

  return partes.length > 1 && !meses && !semanas
    ? partes.join(" ")
    : partes.join(", ");
};

const normalizarRol = (rol) => {
  const r = (rol || "").toUpperCase();
  if (r.includes("ADMIN")) return "Administrador";
  if (r.includes("PRACTICANTE")) return "Practicante";
  return rol || "—";
};

const obtenerMensajeError = (error, mensajePredeterminado) => {
  const detalle = error.response?.data?.detail;
  if (typeof detalle === "string" && detalle.trim()) return detalle;
  return error.message || mensajePredeterminado;
};



const normalizarFila = (r) => {
  const partesNombre = (r.usuario_nombre || "").split(" ");
  return {
    id: r.usuario_id,
    nombre: partesNombre[0] || "",
    apellido: partesNombre.slice(1).join(" ") || "",
    email: r.usuario_email || "",
    rol: normalizarRol(r.rol),
    horasAcumuladas:
      r.horas_acumuladas ??
      (r.horas_acumuladas_segundos != null
        ? Number(r.horas_acumuladas_segundos) / 3600
        : null),
    avatar_url: r.avatar_url || null,
    avatarVersion: Date.now(),
    estado: r.estado || "SIN_ENTRADA",
    tieneEntrada: Boolean(r.tiene_entrada),
    entrada: r.entrada,
    breakInicio: r.break_inicio,
    breakFin: r.break_fin,
    duracion: formatearDuracion(r.duracion_break_segundos),
    salida: r.salida,
    inicioRastreo: r.fecha_inicio_rastreo ?? r.inicio_rastreo ?? null,
    inicioPracticas:
      r.fecha_inicio_practicas ??
      r.usuario?.fecha_inicio_practicas ??
      r.inicio_practicas ??
      null,
    justificacion_aceptada: r.justificacion_aceptada || null,
    comentario_admin: r.comentario_admin || "",
    justificacion_asunto: r.justificacion_asunto || "",
    justificacion_mensaje: r.justificacion_mensaje || "",
    justificacion_evidencia_url: r.justificacion_evidencia_url || "",
  };
};

export function useControlAsistencia() {
  const [fecha, setFecha] = useState(() => obtenerFechaLocal());
  const [filas, setFilas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [actualizando, setActualizando] = useState(false);
  const [filtroRol, setFiltroRol] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [modalHorarioAbierto, setModalHorarioAbierto] = useState(false);
  const [horarioUsuario, setHorarioUsuario] = useState(null);
  const [cargandoHorario, setCargandoHorario] = useState(false);
  const consultarRef = useRef(null);

  useEffect(() => {
    let cancelado = false;
    let enCurso = false;
    const esHoy = fecha === obtenerFechaLocal();

    const consultar = async (tipo = "polling") => {
      if (cancelado || enCurso) return;
      if (tipo === "polling" && document.visibilityState !== "visible") return;

      enCurso = true;
      if (tipo === "inicial") setCargando(true);
      else setActualizando(true);

      try {
        const data =
          fecha === obtenerFechaLocal()
            ? await obtenerResumenAdminHoy()
            : await obtenerResumenAdminPorFecha(fecha);

        if (cancelado) return;
        const normalizadas = (Array.isArray(data) ? data : []).map(normalizarFila);
        setFilas(normalizadas);
      } catch (error) {
        if (!cancelado && tipo !== "polling") {
          toast.error(
            obtenerMensajeError(
              error,
              "No se pudo cargar el resumen de asistencia."
            )
          );
        }
      } finally {
        enCurso = false;
        if (!cancelado) {
          if (tipo === "inicial") setCargando(false);
          else setActualizando(false);
        }
      }
    };

    consultarRef.current = () => consultar("manual");
    consultar("inicial");

    if (esHoy) {
      const intervalo = window.setInterval(() => consultar("polling"), 15000);
      const manejarVisibilidad = () => {
        if (document.visibilityState === "visible") consultar("polling");
      };
      document.addEventListener("visibilitychange", manejarVisibilidad);
      return () => {
        cancelado = true;
        window.clearInterval(intervalo);
        document.removeEventListener("visibilitychange", manejarVisibilidad);
        consultarRef.current = null;
      };
    }

    return () => {
      cancelado = true;
      consultarRef.current = null;
    };
  }, [fecha]);

  useEffect(() => {
    const refrescar = () => consultarRef.current?.();
    window.addEventListener(EVENTO_JUSTIFICACIONES_ACTUALIZADAS, refrescar);
    return () =>
      window.removeEventListener(EVENTO_JUSTIFICACIONES_ACTUALIZADAS, refrescar);
  }, []);

  const filasFiltradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return filas.filter((f) => {
      if (filtroRol && f.rol !== filtroRol) return false;
      if (filtroEstado && f.estado !== filtroEstado) return false;
      if (q) {
        const nombre = `${f.nombre} ${f.apellido}`.toLowerCase();
        const email = f.email.toLowerCase();
        if (!nombre.includes(q) && !email.includes(q)) return false;
      }
      return true;
    });
  }, [filas, filtroRol, filtroEstado, busqueda]);

  const refrescar = useCallback(() => {
    consultarRef.current?.();
  }, []);

  const verHorarioUsuario = useCallback(async (usuarioId, nombreCompleto) => {
    setCargandoHorario(true);
    setModalHorarioAbierto(true);
    setHorarioUsuario({ nombre: nombreCompleto, imagen_url: null });

    try {
      const data = await obtenerHorarioDeUsuario(usuarioId);
      setHorarioUsuario({
        nombre: nombreCompleto,
        imagen_url: construirUrlArchivo(data.imagen_url),
      });
    } catch (error) {
      toast.error(
        error.response?.data?.detail || "Ese usuario aún no tiene horario creado."
      );
      setModalHorarioAbierto(false);
    } finally {
      setCargandoHorario(false);
    }
  }, []);

  const cerrarModalHorario = useCallback(() => {
    setModalHorarioAbierto(false);
    setHorarioUsuario(null);
  }, []);

  return {
    fecha,
    setFecha,
    filas: filasFiltradas,
    cargando,
    actualizando,
    filtroRol,
    setFiltroRol,
    filtroEstado,
    setFiltroEstado,
    busqueda,
    setBusqueda,
    refrescar,
    modalHorarioAbierto,
    horarioUsuario,
    cargandoHorario,
    verHorarioUsuario,
    cerrarModalHorario,
  };
}
