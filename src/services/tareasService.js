import axios from "axios";

import { API_URL as API_BASE } from "./apiConfig";
const API_URL = API_BASE;

const getConfig = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

export const obtenerTareasProyecto = async (proyectoId) => {
    const response = await axios.get(
        `${API_URL}/rastreador/tareas?proyecto_id=${proyectoId}`,
        getConfig()
    );
    return response.data;
};

export const crearTarea = async (datos) => {
    const response = await axios.post(
        `${API_URL}/rastreador/tareas`,
        datos,
        getConfig()
    );
    return response.data;
};

export const actualizarTareaAPI = async (id, datos) => {
    const response = await axios.put(
        `${API_URL}/rastreador/tareas/${id}`,
        datos,
        getConfig()
    );
    return response.data;
};

export const eliminarTareaAPI = async (id) => {
    await axios.delete(
        `${API_URL}/rastreador/tareas/${id}`,
        getConfig()
    );
};

export const asignarMiembroTareaAPI = async (tareaId, miembroId) => {
    const response = await axios.post(
        `${API_URL}/rastreador/tareas/${tareaId}/miembros/${miembroId}`,
        {},
        getConfig()
    );
    return response.data;
};

export const desasignarMiembroTareaAPI = async (tareaId, miembroId) => {
    const response = await axios.delete(
        `${API_URL}/rastreador/tareas/${tareaId}/miembros/${miembroId}`,
        getConfig()
    );
    return response.data;
};

export const iniciarTiempoAPI = async (datos) => {
    const response = await axios.post(
        `${API_URL}/rastreador/tiempo/iniciar`,
        datos,
        getConfig()
    );
    return response.data;
};

export const detenerTiempoAPI = async () => {
    const response = await axios.post(
        `${API_URL}/rastreador/tiempo/detener`,
        {},
        getConfig()
    );
    return response.data;
};

export const obtenerTiempoActivoAPI = async () => {
    const response = await axios.get(
        `${API_URL}/rastreador/tiempo/activo`,
        getConfig()
    );
    return response.data;
};

export const obtenerHistorialTiemposAPI = async (filtros = {}) => {
    const params = new URLSearchParams();
    if (filtros.proyecto_id) params.append("proyecto_id", filtros.proyecto_id);
    if (filtros.fecha_desde) params.append("fecha_desde", filtros.fecha_desde);
    if (filtros.fecha_hasta) params.append("fecha_hasta", filtros.fecha_hasta);

    const response = await axios.get(
        `${API_URL}/rastreador/tiempo/historial?${params.toString()}`,
        getConfig()
    );
    return response.data;
};

export const eliminarTiempoAPI = async (id) => {
    await axios.delete(
        `${API_URL}/rastreador/tiempo/${id}`,
        getConfig()
    );
};

export async function editarTiempoAdmin(registroId, datos) {
    const token = localStorage.getItem("token");

    const res = await fetch(
        `${API_URL}/rastreador/admin/tiempo/${registroId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(datos),
        }
    );

    if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.detail || "No se pudo editar el registro");
    }

    return res.json();
}
