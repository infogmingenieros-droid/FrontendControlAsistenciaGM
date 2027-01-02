import { useEffect } from "react";
import { enviarHeartbeat } from "../services/asistenciaService";

const CLAVE_SESION = "asistencia_sesion_id";
const EVENTO_CAMBIO = "asistencia-sesion-cambio";
const EVENTO_CERRADA = "asistencia-sesion-cerrada";
const INTERVALO_HEARTBEAT_MS = 25000;
const BACKOFF_BASE_MS = 15000;
const BACKOFF_MAX_MS = 180000;

let intervaloId = null;
let reintentoId = null;
let enCurso = false;
let fallos = 0;
let pausadoHasta = 0;

function obtenerSesionId() {
  return localStorage.getItem(CLAVE_SESION) || "";
}

function emitirCambio() {
  window.dispatchEvent(new Event(EVENTO_CAMBIO));
}

function emitirCerrada() {
  window.dispatchEvent(new Event(EVENTO_CERRADA));
}

function limpiarTemporizadores() {
  if (intervaloId) {
    window.clearInterval(intervaloId);
    intervaloId = null;
  }
  if (reintentoId) {
    window.clearTimeout(reintentoId);
    reintentoId = null;
  }
}

export function guardarSesionAsistencia(sesionId) {
  if (sesionId) {
    localStorage.setItem(CLAVE_SESION, sesionId);
  } else {
    localStorage.removeItem(CLAVE_SESION);
  }
  emitirCambio();
}

export function detenerHeartbeatGlobal({ limpiarSesion = false } = {}) {
  limpiarTemporizadores();
  enCurso = false;
  fallos = 0;
  pausadoHasta = 0;
  if (limpiarSesion) {
    localStorage.removeItem(CLAVE_SESION);
    emitirCambio();
  }
}

function programarReintento() {
  fallos += 1;
  const duracion = Math.min(BACKOFF_MAX_MS, BACKOFF_BASE_MS * 2 ** (fallos - 1));
  pausadoHasta = Date.now() + duracion;
  limpiarTemporizadores();
  reintentoId = window.setTimeout(() => {
    reintentoId = null;
    pausadoHasta = 0;
    const sesionId = obtenerSesionId();
    if (sesionId) {
      iniciarHeartbeatGlobal(sesionId);
    }
  }, duracion);
}

async function ejecutarTick() {
  const sesionId = obtenerSesionId();
  if (!sesionId || enCurso) return;
  if (Date.now() < pausadoHasta) return;

  enCurso = true;
  try {
    const r = await enviarHeartbeat(sesionId);
    fallos = 0;
    pausadoHasta = 0;
    if (r?.estado === "CERRADA") {
      detenerHeartbeatGlobal({ limpiarSesion: true });
      emitirCerrada();
    }
  } catch (error) {
    const status = error?.response?.status;
    if (status === 404 || status === 409) {
      detenerHeartbeatGlobal({ limpiarSesion: true });
      emitirCerrada();
      return;
    }
    if (
      !error?.response ||
      status === 401 ||
      status === 403 ||
      status >= 500 ||
      error?.esRed
    ) {
      programarReintento();
    }
  } finally {
    enCurso = false;
  }
}

export function iniciarHeartbeatGlobal(sesionId) {
  if (!sesionId) return;
  if (obtenerSesionId() !== sesionId) {
    localStorage.setItem(CLAVE_SESION, sesionId);
  }
  if (intervaloId) return;
  if (Date.now() < pausadoHasta) return;

  limpiarTemporizadores();
  intervaloId = window.setInterval(ejecutarTick, INTERVALO_HEARTBEAT_MS);
  void ejecutarTick();
}

export function useHeartbeatAsistencia() {
  useEffect(() => {
    const sincronizar = () => {
      const sesionId = obtenerSesionId();
      if (!sesionId) {
        detenerHeartbeatGlobal();
        return;
      }
      if (!intervaloId && !reintentoId) {
        iniciarHeartbeatGlobal(sesionId);
      }
    };

    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      const sesionId = obtenerSesionId();
      if (!sesionId) return;
      if (Date.now() >= pausadoHasta && !intervaloId) {
        pausadoHasta = 0;
        iniciarHeartbeatGlobal(sesionId);
        return;
      }
      void ejecutarTick();
    };

    sincronizar();
    window.addEventListener(EVENTO_CAMBIO, sincronizar);
    window.addEventListener("storage", sincronizar);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.removeEventListener(EVENTO_CAMBIO, sincronizar);
      window.removeEventListener("storage", sincronizar);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
}

export const EVENTO_SESION_CERRADA = EVENTO_CERRADA;
