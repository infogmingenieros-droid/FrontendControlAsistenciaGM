import axios from "axios";

import { API_URL as API_BASE } from "./apiConfig";
const API_URL = `${API_BASE}/asistencia`;

const getConfig = () => {
    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("No hay una sesión activa. Inicia sesión para consultar asistencia.");
    }

    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};

const ENDPOINTS_ACCION = {
    ENTRADA: "/entrada",
    BREAK_INICIO: "/break/iniciar",
    BREAK_FIN: "/break/terminar",
    SALIDA: "/salida",
};

let resumenHorasCache = null;
let resumenHorasExpira = 0;
let resumenHorasEnCurso = null;

let hoyEnCurso = null;
let hoyFallosConsecutivos = 0;
let hoyPausadoHasta = 0;
const MAX_FALLOS_HOY = 3;
const BACKOFF_BASE_HOY_MS = 5000;
const PAUSA_CIRCUITO_HOY_MS = 120000;

export function resetearEstadoRegistrosHoy() {
    hoyFallosConsecutivos = 0;
    hoyPausadoHasta = 0;
}

export function obtenerFechaLocal() {
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const dia = String(ahora.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
}

export async function obtenerRegistrosHoy({ forzar = false } = {}) {
    if (forzar) {
        hoyPausadoHasta = 0;
    }

    const ahora = Date.now();
    if (ahora < hoyPausadoHasta) {
        const error = new Error(
            "El servicio de asistencia está pausado temporalmente tras varios errores. Reintenta en unos segundos."
        );
        error.esCircuitoAbierto = true;
        error.mensajeAmigable = error.message;
        throw error;
    }

    if (hoyEnCurso) {
        return hoyEnCurso;
    }

    hoyEnCurso = axios
        .get(`${API_URL}/hoy`, getConfig())
        .then((response) => {
            hoyFallosConsecutivos = 0;
            hoyPausadoHasta = 0;
            return response.data;
        })
        .catch((error) => {
            const status = error?.response?.status;
            if (!error?.response || status >= 500) {
                hoyFallosConsecutivos += 1;
                const backoff = Math.min(
                    PAUSA_CIRCUITO_HOY_MS,
                    BACKOFF_BASE_HOY_MS * 2 ** (hoyFallosConsecutivos - 1)
                );
                hoyPausadoHasta =
                    Date.now() +
                    (hoyFallosConsecutivos >= MAX_FALLOS_HOY
                        ? PAUSA_CIRCUITO_HOY_MS
                        : backoff);
            }
            throw error;
        })
        .finally(() => {
            hoyEnCurso = null;
        });

    return hoyEnCurso;
}

export async function obtenerResumenHoras() {
    const ahora = Date.now();
    if (resumenHorasCache && ahora < resumenHorasExpira) {
        return resumenHorasCache;
    }
    if (resumenHorasEnCurso) {
        return resumenHorasEnCurso;
    }

    resumenHorasEnCurso = axios.get(`${API_URL}/resumen-horas`, getConfig())
        .then((response) => {
            resumenHorasCache = response.data;
            resumenHorasExpira = Date.now() + 30000;
            return response.data;
        })
        .finally(() => {
            resumenHorasEnCurso = null;
        });

    return resumenHorasEnCurso;
}

export function invalidarResumenHoras() {
    resumenHorasCache = null;
    resumenHorasExpira = 0;
    resumenHorasEnCurso = null;
}

export async function obtenerRegistrosPorFecha(fecha) {
    const response = await axios.get(`${API_URL}/por-fecha`, {
        ...getConfig(),
        params: { fecha },
    });
    return response.data;
}

export async function registrarEvento(tipo) {
    const endpoint = ENDPOINTS_ACCION[tipo];
    if (!endpoint) {
        throw new Error(`Tipo de asistencia no válido: ${tipo}`);
    }

    const response = await axios.post(`${API_URL}${endpoint}`, {}, getConfig());
    invalidarResumenHoras();
    return response.data;
}

const ESTADOS_CON_TARDANZA = ["TARDANZA", "TARDANZA_GRAVE"];

const primerNumero = (...valores) => {
    for (const valor of valores) {
        if (valor === null || valor === undefined || valor === "") continue;
        const numero = Number(valor);
        if (!Number.isNaN(numero)) return numero;
    }
    return null;
};

export function interpretarMarcaje(respuesta) {
    if (!respuesta || typeof respuesta !== "object") return null;

    const estado = String(
        respuesta.estado || respuesta.estado_asistencia || respuesta.estado_dia || ""
    ).toUpperCase();
    const registros = Array.isArray(respuesta.registros) ? respuesta.registros : [];
    const entrada = registros.find((registro) => registro.tipo === "ENTRADA");

    return {
        estado: estado || null,
        esTardanza: ESTADOS_CON_TARDANZA.includes(estado),
        minutosTarde: primerNumero(
            respuesta.minutos_tarde,
            respuesta.minutosTardanza,
            respuesta.minutos
        ),
        horario:
            respuesta.horario_entrada
            || respuesta.hora_entrada_programada
            || respuesta.horario
            || null,
        horaMarcada:
            respuesta.hora_marcada
            || respuesta.hora_entrada
            || respuesta.hora
            || entrada?.hora
            || null,
    };
}

export async function iniciarBloque(notas = "") {
    const response = await axios.post(`${API_URL}/bloque/iniciar`, { notas }, getConfig());
    invalidarResumenHoras();
    return response.data;
}

export async function enviarHeartbeat(sesionId) {
    const response = await axios.post(`${API_URL}/bloque/heartbeat`, { sesion_id: sesionId }, getConfig());
    return response.data;
}

export async function obtenerResumenAdminHoy() {
    const response = await axios.get(`${API_URL}/admin/hoy`, getConfig());
    return response.data;
}

export async function obtenerResumenAdminPorFecha(fecha) {
    const response = await axios.get(`${API_URL}/admin/por-fecha`, {
        ...getConfig(),
        params: { fecha },
    });
    return response.data;
}
