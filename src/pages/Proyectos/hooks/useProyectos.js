import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { obtenerClientes } from "../../../services/clientesService";
import {
  archivarProyectoAPI,
  crearProyectoAPI,
  editarProyectoAPI,
  eliminarProyectoAPI,
  obtenerProyectos,
  restaurarProyectoAPI,
} from "../../../services/proyectosService";

const FORM_INICIAL = {
  nombre: "",
  descripcion: "",
  cliente_id: "",
  estado: "ACTIVO",
  color: "#10b981",
};

const normalizarProyecto = (p) => ({
  id: p.id,
  nombre: p.nombre,
  descripcion: p.descripcion || "",
  cliente_id: p.cliente_id,
  cliente: p.nombre_cliente || "Sin cliente",
  estado: p.estado,
  color: p.color || "#10b981",
  archivado: p.archivado,
  horas_registradas: p.horas_registradas ?? 0,
  segundos_registrados: p.segundos_registrados ?? 0,
});

export function useProyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("TODO");
  const [clienteFiltro, setClienteFiltro] = useState("TODOS");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [proyectoEditando, setProyectoEditando] = useState(null);
  const [formData, setFormData] = useState(FORM_INICIAL);
  const [confirmEliminar, setConfirmEliminar] = useState(null);

  useEffect(() => {
    let cancelado = false;

    const cargar = async () => {
      try {
        const [dataProyectos, dataClientes] = await Promise.all([
          obtenerProyectos({ estado: "todo" }),
          obtenerClientes(),
        ]);
        if (cancelado) return;
        setProyectos(dataProyectos.map(normalizarProyecto));
        setClientes(dataClientes);
      } catch (error) {
        if (cancelado) return;
        toast.error(
          error?.mensajeAmigable || "No se pudieron cargar los proyectos"
        );
      } finally {
        if (!cancelado) setCargando(false);
      }
    };

    void cargar();
    return () => {
      cancelado = true;
    };
  }, []);

  const proyectosFiltrados = proyectos.filter((p) => {
    const coincideBusqueda = p.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideEstado =
      estadoFiltro === "TODO" || p.estado === estadoFiltro;
    const coincideCliente =
      clienteFiltro === "TODOS" ||
      String(p.cliente_id) === String(clienteFiltro);
    return coincideBusqueda && coincideEstado && coincideCliente;
  });

  const abrirCrear = () => {
    setProyectoEditando(null);
    setFormData(FORM_INICIAL);
    setModalAbierto(true);
  };

  const abrirEditar = (proyecto) => {
    setProyectoEditando(proyecto);
    setFormData({
      nombre: proyecto.nombre || "",
      descripcion: proyecto.descripcion || "",
      cliente_id: proyecto.cliente_id ? String(proyecto.cliente_id) : "",
      estado: proyecto.estado || "ACTIVO",
      color: proyecto.color || "#10b981",
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setProyectoEditando(null);
    setFormData(FORM_INICIAL);
  };

  const actualizarCampo = (campo, valor) => {
    setFormData((prev) => ({ ...prev, [campo]: valor }));
  };

  const guardarProyecto = async (evento) => {
    evento.preventDefault();
    if (!formData.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }

    const payload = {
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion.trim() || null,
      cliente_id: formData.cliente_id ? Number(formData.cliente_id) : null,
      estado: formData.estado,
      color: formData.color,
    };

    try {
      if (proyectoEditando) {
        const actualizado = await editarProyectoAPI(
          proyectoEditando.id,
          payload
        );
        setProyectos((prev) =>
          prev.map((p) =>
            p.id === actualizado.id ? normalizarProyecto(actualizado) : p
          )
        );
        toast.success("Proyecto actualizado");
      } else {
        const creado = await crearProyectoAPI(payload);
        setProyectos((prev) => [...prev, normalizarProyecto(creado)]);
        toast.success("Proyecto creado");
      }
      cerrarModal();
    } catch (error) {
      toast.error(
        error.response?.data?.detail || "No se pudo guardar el proyecto"
      );
    }
  };

  const archivarProyecto = async (proyecto) => {
    try {
      const actualizado = await archivarProyectoAPI(proyecto.id);
      setProyectos((prev) =>
        prev.map((p) =>
          p.id === proyecto.id
            ? { ...p, estado: actualizado.estado, archivado: actualizado.archivado }
            : p
        )
      );
      toast.success("Proyecto archivado");
    } catch (error) {
      toast.error(error.response?.data?.detail || "No se pudo archivar");
    }
  };

  const restaurarProyecto = async (proyecto) => {
    try {
      const actualizado = await restaurarProyectoAPI(proyecto.id);
      setProyectos((prev) =>
        prev.map((p) =>
          p.id === proyecto.id
            ? { ...p, estado: actualizado.estado, archivado: actualizado.archivado }
            : p
        )
      );
      toast.success("Proyecto restaurado");
    } catch (error) {
      toast.error(error.response?.data?.detail || "No se pudo restaurar");
    }
  };

  const solicitarEliminar = (proyecto) => {
    setConfirmEliminar(proyecto);
  };

  const cancelarEliminar = () => {
    setConfirmEliminar(null);
  };

  const confirmarEliminar = async () => {
    if (!confirmEliminar) return;
    try {
      await eliminarProyectoAPI(confirmEliminar.id);
      setProyectos((prev) => prev.filter((p) => p.id !== confirmEliminar.id));
      toast.success("Proyecto eliminado");
    } catch (error) {
      toast.error(error.response?.data?.detail || "No se pudo eliminar");
    } finally {
      setConfirmEliminar(null);
    }
  };

  return {
    proyectos: proyectosFiltrados,
    clientes,
    cargando,
    busqueda,
    setBusqueda,
    estadoFiltro,
    setEstadoFiltro,
    clienteFiltro,
    setClienteFiltro,
    modalAbierto,
    proyectoEditando,
    formData,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarProyecto,
    archivarProyecto,
    restaurarProyecto,
    confirmEliminar,
    solicitarEliminar,
    cancelarEliminar,
    confirmarEliminar,
  };
}
