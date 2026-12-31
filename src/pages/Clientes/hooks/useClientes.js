import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  archivarClienteAPI,
  crearCliente,
  editarClienteAPI,
  eliminarClienteAPI,
  obtenerClientes,
  restaurarClienteAPI,
} from "../../../services/clientesService";

const FORM_INICIAL = {
  nombre: "",
  email: "",
  direccion: "",
  nota: "",
  moneda: "USD",
  cc: "",
};

function mapearCliente(cliente) {
  return {
    id: cliente.id,
    nombre: cliente.nombre,
    email: cliente.email || "",
    destinatarios_cc: cliente.destinatarios_cc || [],
    direccion: cliente.direccion || "",
    nota: cliente.nota || "",
    moneda: cliente.moneda || "USD",
    estado: cliente.archivado ? "Archivado" : "Activo",
  };
}

function obtenerMensajeError(error, mensajePorDefecto) {
  return error?.response?.data?.detail || mensajePorDefecto;
}

export function useClientes() {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [form, setForm] = useState(FORM_INICIAL);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let activo = true;
    obtenerClientes()
      .then((data) => {
        if (activo) setClientes(Array.isArray(data) ? data.map(mapearCliente) : []);
      })
      .catch((error) => {
        if (activo) toast.error(obtenerMensajeError(error, "No se pudieron cargar los clientes."));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  const clientesFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return clientes.filter((cliente) => {
      const coincideBusqueda =
        cliente.nombre.toLowerCase().includes(texto) ||
        cliente.direccion.toLowerCase().includes(texto);
      const coincideEstado = !filtroEstado || cliente.estado === filtroEstado;
      return coincideBusqueda && coincideEstado;
    });
  }, [clientes, busqueda, filtroEstado]);

  const abrirCrear = () => {
    setClienteEditando(null);
    setForm(FORM_INICIAL);
    setModalAbierto(true);
  };

  const abrirEditar = (cliente) => {
    setClienteEditando(cliente);
    setForm({
      nombre: cliente.nombre,
      email: cliente.email || "",
      direccion: cliente.direccion || "",
      nota: cliente.nota || "",
      moneda: cliente.moneda || "USD",
      cc: cliente.destinatarios_cc?.[0] || "",
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setClienteEditando(null);
    setForm(FORM_INICIAL);
  };

  const actualizarCampo = (campo, valor) => {
    setForm((actual) => ({ ...actual, [campo]: valor }));
  };

  const actualizarCliente = (actualizado) => {
    setClientes((actuales) =>
      actuales.map((item) => (item.id === actualizado.id ? mapearCliente(actualizado) : item)),
    );
  };

  const guardarCliente = async (evento) => {
    evento.preventDefault();
    const nombre = form.nombre.trim();
    if (!nombre) {
      toast.error("El nombre es obligatorio.");
      return;
    }

    const payload = {
      nombre,
      email: form.email.trim() || null,
      destinatarios_cc: form.cc.trim() ? [form.cc.trim()] : [],
      direccion: form.direccion.trim() || null,
      nota: form.nota.trim() || null,
      moneda: form.moneda,
    };

    setGuardando(true);
    try {
      if (clienteEditando) {
        const actualizado = await editarClienteAPI(clienteEditando.id, payload);
        actualizarCliente(actualizado);
        toast.success("Cliente actualizado.");
      } else {
        const creado = await crearCliente(payload);
        setClientes((actuales) => [...actuales, mapearCliente(creado)]);
        toast.success("Cliente creado.");
      }
      cerrarModal();
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo guardar el cliente."));
    } finally {
      setGuardando(false);
    }
  };

  const archivarCliente = async (cliente) => {
    try {
      const actualizado = await archivarClienteAPI(cliente.id);
      actualizarCliente(actualizado);
      toast.success("Cliente archivado.");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo archivar el cliente."));
    }
  };

  const restaurarCliente = async (cliente) => {
    try {
      const actualizado = await restaurarClienteAPI(cliente.id);
      actualizarCliente(actualizado);
      toast.success("Cliente restaurado.");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo restaurar el cliente."));
    }
  };

  const eliminarCliente = async (cliente) => {
    if (cliente.estado !== "Archivado") {
      toast.error("Primero debes archivar el cliente.");
      return;
    }
    try {
      await eliminarClienteAPI(cliente.id);
      setClientes((actuales) => actuales.filter((item) => item.id !== cliente.id));
      toast.success("Cliente eliminado.");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo eliminar el cliente."));
    }
  };

  return {
    clientes: clientesFiltrados,
    cargando,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    modalAbierto,
    clienteEditando,
    form,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarCliente,
    archivarCliente,
    restaurarCliente,
    eliminarCliente,
  };
}
