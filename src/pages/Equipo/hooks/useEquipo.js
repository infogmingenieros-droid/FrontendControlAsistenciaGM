import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  crearMiembroAPI,
  editarMiembroAPI,
  eliminarMiembroAPI,
  obtenerMiembros,
} from "../../../services/equipoService";

const FORM_MIEMBRO = {
  email: "",
  tipo_usuario: "MIEMBRO",
  estado: "ACTIVO",
  clave_temp: "",
};

function mapearMiembro(miembro) {
  return {
    id: miembro.id,
    usuario_id: miembro.usuario_id,
    nombre: miembro.nombre_usuario || "",
    correo: miembro.email_usuario || "",
    rol: miembro.tipo_usuario || "MIEMBRO",
    estado: miembro.estado || "ACTIVO",
  };
}

function obtenerMensajeError(error, mensajePorDefecto) {
  const detalle = error?.response?.data?.detail;
  if (typeof detalle === "string") return detalle;
  if (Array.isArray(detalle) && detalle.length > 0) return detalle[0].msg || mensajePorDefecto;
  return mensajePorDefecto;
}

export function useEquipo() {
  const [miembros, setMiembros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [rolFiltro, setRolFiltro] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [miembroEditando, setMiembroEditando] = useState(null);
  const [form, setForm] = useState(FORM_MIEMBRO);
  const [guardando, setGuardando] = useState(false);

  const [confirm, setConfirm] = useState({ abierto: false, titulo: "", mensaje: "", textoConfirmar: "Confirmar", onConfirmar: null });

  useEffect(() => {
    let activo = true;
    obtenerMiembros()
      .then((data) => {
        if (!activo) return;
        setMiembros(Array.isArray(data) ? data.map(mapearMiembro) : []);
      })
      .catch((error) => {
        if (activo) toast.error(obtenerMensajeError(error, "No se pudo cargar el equipo."));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  const miembrosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return miembros.filter((miembro) => {
      const coincideBusqueda =
        miembro.nombre.toLowerCase().includes(texto) || miembro.correo.toLowerCase().includes(texto);
      const coincideRol = !rolFiltro || miembro.rol === rolFiltro;
      const coincideEstado = !estadoFiltro || miembro.estado === estadoFiltro;
      return coincideBusqueda && coincideRol && coincideEstado;
    });
  }, [miembros, busqueda, rolFiltro, estadoFiltro]);

  const abrirConfirm = (config) => {
    setConfirm({ abierto: true, titulo: config.titulo, mensaje: config.mensaje, textoConfirmar: config.textoConfirmar || "Confirmar", onConfirmar: config.onConfirmar });
  };
  const cerrarConfirm = () => setConfirm((actual) => ({ ...actual, abierto: false, onConfirmar: null }));
  const ejecutarConfirm = async () => {
    const accion = confirm.onConfirmar;
    cerrarConfirm();
    if (accion) await accion();
  };

  const abrirCrear = () => {
    setMiembroEditando(null);
    setForm(FORM_MIEMBRO);
    setModalAbierto(true);
  };

  const abrirEditar = (miembro) => {
    setMiembroEditando(miembro);
    setForm({
      email: miembro.correo,
      tipo_usuario: miembro.rol,
      estado: miembro.estado,
      clave_temp: "",
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setMiembroEditando(null);
    setForm(FORM_MIEMBRO);
  };

  const actualizarCampo = (campo, valor) => {
    setForm((actual) => ({ ...actual, [campo]: valor }));
  };

  const guardarMiembro = async (evento) => {
    evento.preventDefault();
    if (!miembroEditando && !form.email.trim()) {
      toast.error("Debes ingresar el correo del usuario.");
      return;
    }
    setGuardando(true);
    try {
      if (miembroEditando) {
        const actualizado = await editarMiembroAPI(miembroEditando.id, {
          tipo_usuario: form.tipo_usuario,
          estado: form.estado,
          clave_temp: form.clave_temp || null,
        });
        setMiembros((actuales) => actuales.map((item) => (item.id === actualizado.id ? mapearMiembro(actualizado) : item)));
        toast.success("Miembro actualizado.");
      } else {
        const creado = await crearMiembroAPI({
          email: form.email.trim().toLowerCase(),
          tipo_usuario: form.tipo_usuario,
          estado: form.estado,
          clave_temp: form.clave_temp || null,
        });
        setMiembros((actuales) => [...actuales, mapearMiembro(creado)]);
        toast.success("Miembro agregado.");
      }
      cerrarModal();
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo guardar el miembro."));
    } finally {
      setGuardando(false);
    }
  };

  const solicitarEliminar = (miembro) => {
    abrirConfirm({
      titulo: "Eliminar miembro",
      mensaje: `Se eliminará a ${miembro.nombre || miembro.correo} del equipo.`,
      textoConfirmar: "Eliminar",
      onConfirmar: async () => {
        try {
          await eliminarMiembroAPI(miembro.id);
          setMiembros((actuales) => actuales.filter((item) => item.id !== miembro.id));
          toast.success("Miembro eliminado.");
        } catch (error) {
          toast.error(obtenerMensajeError(error, "No se pudo eliminar el miembro."));
        }
      },
    });
  };

  return {
    miembros: miembrosFiltrados,
    cargando,
    busqueda,
    setBusqueda,
    rolFiltro,
    setRolFiltro,
    estadoFiltro,
    setEstadoFiltro,
    modalAbierto,
    miembroEditando,
    form,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarMiembro,
    solicitarEliminar,
    confirm,
    cerrarConfirm,
    ejecutarConfirm,
  };
}
