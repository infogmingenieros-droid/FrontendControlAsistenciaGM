import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  archivarEtiquetaAPI,
  crearEtiqueta,
  editarEtiquetaAPI,
  eliminarEtiquetaAPI,
  obtenerEtiquetas,
  restaurarEtiquetaAPI,
} from "../../../services/etiquetaService";

function mapearEtiqueta(etiqueta) {
  return {
    id: etiqueta.id,
    nombre: etiqueta.nombre,
    estado: etiqueta.archivado ? "Archivado" : "Activo",
  };
}

function obtenerMensajeError(error, mensajePorDefecto) {
  return error?.response?.data?.detail || mensajePorDefecto;
}

export function useEtiquetas() {
  const [etiquetas, setEtiquetas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [etiquetaEditando, setEtiquetaEditando] = useState(null);
  const [nombre, setNombre] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let activo = true;

    obtenerEtiquetas()
      .then((data) => {
        if (activo) {
          setEtiquetas(Array.isArray(data) ? data.map(mapearEtiqueta) : []);
        }
      })
      .catch((error) => {
        if (activo) {
          toast.error(
            obtenerMensajeError(error, "No se pudieron cargar las etiquetas"),
          );
        }
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const etiquetasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return etiquetas.filter((etiqueta) => {
      const coincideNombre = etiqueta.nombre.toLowerCase().includes(texto);
      const coincideEstado = !filtroEstado || etiqueta.estado === filtroEstado;
      return coincideNombre && coincideEstado;
    });
  }, [etiquetas, busqueda, filtroEstado]);

  const abrirCrear = () => {
    setEtiquetaEditando(null);
    setNombre("");
    setModalAbierto(true);
  };

  const abrirEditar = (etiqueta) => {
    setEtiquetaEditando(etiqueta);
    setNombre(etiqueta.nombre);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setEtiquetaEditando(null);
    setNombre("");
  };

  const actualizarEtiqueta = (actualizada) => {
    setEtiquetas((actuales) =>
      actuales.map((item) =>
        item.id === actualizada.id ? mapearEtiqueta(actualizada) : item,
      ),
    );
  };

  const guardarEtiqueta = async (evento) => {
    evento.preventDefault();
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) {
      toast.error("El nombre es obligatorio.");
      return;
    }

    setGuardando(true);
    try {
      if (etiquetaEditando) {
        const actualizada = await editarEtiquetaAPI(etiquetaEditando.id, {
          nombre: nombreLimpio,
        });
        actualizarEtiqueta(actualizada);
        toast.success("Etiqueta actualizada.");
      } else {
        const creada = await crearEtiqueta({
          nombre: nombreLimpio,
          color: "#10A5F5",
        });
        setEtiquetas((actuales) => [...actuales, mapearEtiqueta(creada)]);
        toast.success("Etiqueta creada.");
      }
      cerrarModal();
    } catch (error) {
      toast.error(
        obtenerMensajeError(error, "No se pudo guardar la etiqueta"),
      );
    } finally {
      setGuardando(false);
    }
  };

  const archivarEtiqueta = async (etiqueta) => {
    try {
      const actualizada = await archivarEtiquetaAPI(etiqueta.id);
      actualizarEtiqueta(actualizada);
      toast.success("Etiqueta archivada.");
    } catch (error) {
      toast.error(
        obtenerMensajeError(error, "No se pudo archivar la etiqueta"),
      );
    }
  };

  const restaurarEtiqueta = async (etiqueta) => {
    try {
      const actualizada = await restaurarEtiquetaAPI(etiqueta.id);
      actualizarEtiqueta(actualizada);
      toast.success("Etiqueta restaurada.");
    } catch (error) {
      toast.error(
        obtenerMensajeError(error, "No se pudo restaurar la etiqueta"),
      );
    }
  };

  const eliminarEtiqueta = async (etiqueta) => {
    if (etiqueta.estado !== "Archivado") {
      toast.error("Primero debes archivar la etiqueta.");
      return;
    }

    try {
      await eliminarEtiquetaAPI(etiqueta.id);
      setEtiquetas((actuales) =>
        actuales.filter((item) => item.id !== etiqueta.id),
      );
      toast.success("Etiqueta eliminada.");
    } catch (error) {
      toast.error(
        obtenerMensajeError(error, "No se pudo eliminar la etiqueta"),
      );
    }
  };

  return {
    etiquetas: etiquetasFiltradas,
    cargando,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    modalAbierto,
    etiquetaEditando,
    nombre,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    cambiarNombre: setNombre,
    guardarEtiqueta,
    archivarEtiqueta,
    restaurarEtiqueta,
    eliminarEtiqueta,
  };
}
