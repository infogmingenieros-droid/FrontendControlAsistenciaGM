import axios from "axios";

import { API_URL as API_BASE } from "./apiConfig";
const API_URL = API_BASE;

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const obtenerEtiquetas = async () => {
  const response = await axios.get(`${API_URL}/etiquetas?estado=todo`, getConfig());
  return response.data;
};

export const crearEtiqueta = async (datos) => {
  const response = await axios.post(`${API_URL}/etiquetas`, datos, getConfig());
  return response.data;
};

export const editarEtiquetaAPI = async (id, datos) => {
  const response = await axios.put(`${API_URL}/etiquetas/${id}`, datos, getConfig());
  return response.data;
};

export const archivarEtiquetaAPI = async (id) => {
  const response = await axios.patch(`${API_URL}/etiquetas/${id}/archivar`, {}, getConfig());
  return response.data;
};

export const restaurarEtiquetaAPI = async (id) => {
  const response = await axios.patch(`${API_URL}/etiquetas/${id}/desarchivar`, {}, getConfig());
  return response.data;
};

export const eliminarEtiquetaAPI = async (id) => {
  await axios.delete(`${API_URL}/etiquetas/${id}`, getConfig());
};
