import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  activarUsuario,
  crearUsuario,
  desactivarUsuario,
  editarUsuario,
  eliminarUsuario,
  getUsuarios,
} from "../../../services/usuariosService";

const FORMULARIO_INICIAL = {
  nombre: "",
  apellido: "",
  email: "",
  password: "",
  rol: "PRACTICANTE",
  activo: true,
};

function obtenerFiltros(filtroRol, busqueda) {
  const filtros = {};
  if (filtroRol) filtros.rol = filtroRol;
  if (busqueda.trim()) filtros.buscar = busqueda.trim();
  return filtros;
}

function obtenerMensajeError(error, mensajePorDefecto) {
  const detalle = error?.response?.data?.detail;
  if (Array.isArray(detalle)) {
    return detalle
      .map((item) => `${item.loc?.join(".")}: ${item.msg}`)
      .join(" | ");
  }
  return detalle || error?.mensajeAmigable || mensajePorDefecto;
}

export function useUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroRol, setFiltroRol] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [formData, setFormData] = useState(FORMULARIO_INICIAL);
  const [guardando, setGuardando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [confirm, setConfirm] = useState({
    abierto: false,
    titulo: "",
    mensaje: "",
    textoConfirmar: "Confirmar",
    tipo: "danger",
    onConfirmar: null,
  });

  const cargarUsuarios = useCallback(async (filtros = {}) => {
    setCargando(true);
    try {
      const data = await getUsuarios(filtros);
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(
        obtenerMensajeError(
          error,
          "Error al cargar usuarios. Verifica tus permisos.",
        ),
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      cargarUsuarios(obtenerFiltros(filtroRol, busqueda));
    }, 350);
    return () => clearTimeout(timer);
  }, [cargarUsuarios, filtroRol, busqueda]);

  const recargar = useCallback(
    () => cargarUsuarios(obtenerFiltros(filtroRol, busqueda)),
    [cargarUsuarios, filtroRol, busqueda],
  );

  const abrirConfirm = (config) => {
    setConfirm({
      abierto: true,
      titulo: config.titulo || "¿Estás seguro?",
      mensaje: config.mensaje || "",
      textoConfirmar: config.textoConfirmar || "Confirmar",
      tipo: config.tipo || "danger",
      onConfirmar: config.onConfirmar,
    });
  };

  const cerrarConfirm = () => {
    setConfirm((actual) => ({ ...actual, abierto: false, onConfirmar: null }));
  };

  const ejecutarConfirm = async () => {
    const accion = confirm.onConfirmar;
    cerrarConfirm();
    if (accion) await accion();
  };

  const abrirCrear = () => {
    setUsuarioEditando(null);
    setFormData({ ...FORMULARIO_INICIAL });
    setMostrarPassword(false);
    setModalAbierto(true);
  };

  const abrirEditar = (usuario) => {
    setUsuarioEditando(usuario);
    setMostrarPassword(false);
    setFormData({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      password: "",
      rol: usuario.rol,
      activo: usuario.activo,
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setUsuarioEditando(null);
    setMostrarPassword(false);
  };

  const actualizarCampo = (campo, valor) => {
    setFormData((actual) => ({ ...actual, [campo]: valor }));
  };

  const guardarUsuario = async (evento) => {
    evento.preventDefault();

    if (!usuarioEditando) {
      if (!formData.password) {
        toast.error("Debes ingresar una contraseña.");
        return;
      }
      if (formData.password.length < 6) {
        toast.error("La contraseña debe tener al menos 6 caracteres.");
        return;
      }
    } else if (formData.password && formData.password.length < 6) {
      toast.error("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setGuardando(true);
    try {
      if (usuarioEditando) {
        const payload = { ...formData };
        if (!payload.password) delete payload.password;
        await editarUsuario(usuarioEditando.id, payload);
        toast.success("Usuario actualizado correctamente.");
      } else {
        await crearUsuario(formData);
        toast.success("Usuario creado correctamente.");
      }
      cerrarModal();
      await recargar();
    } catch (error) {
      toast.error(obtenerMensajeError(error, "Error al guardar el usuario"));
    } finally {
      setGuardando(false);
    }
  };

  const alternarActivo = (usuario) => {
    const accion = usuario.activo ? "desactivar" : "activar";
    const textoAccion = accion.charAt(0).toUpperCase() + accion.slice(1);
    abrirConfirm({
      titulo: `¿${textoAccion} usuario?`,
      mensaje: usuario.activo
        ? `¿Estás seguro de desactivar a ${usuario.nombre} ${usuario.apellido}? No podrá iniciar sesión hasta que lo reactives.`
        : `¿Estás seguro de activar a ${usuario.nombre} ${usuario.apellido}?`,
      textoConfirmar: textoAccion,
      tipo: usuario.activo ? "warning" : "info",
      onConfirmar: async () => {
        try {
          if (usuario.activo) {
            await desactivarUsuario(usuario.id);
            toast.success("Usuario desactivado.");
          } else {
            await activarUsuario(usuario.id);
            toast.success("Usuario activado.");
          }
          await recargar();
        } catch (error) {
          toast.error(obtenerMensajeError(error, "Error al cambiar estado"));
        }
      },
    });
  };

  const solicitarEliminar = (usuario) => {
    abrirConfirm({
      titulo: "Eliminar cuenta permanentemente",
      mensaje: `Vas a eliminar a ${usuario.nombre} ${usuario.apellido} (${usuario.email}). Esta acción no se puede deshacer. Si el usuario tiene tareas o registros asociados, el sistema rechazará la operación y deberás desactivarlo en su lugar.`,
      textoConfirmar: "Eliminar",
      tipo: "danger",
      onConfirmar: async () => {
        try {
          await eliminarUsuario(usuario.id);
          cerrarModal();
          toast.success("Usuario eliminado correctamente.");
          await recargar();
        } catch (error) {
          toast.error(
            obtenerMensajeError(error, "Error al eliminar el usuario"),
          );
        }
      },
    });
  };

  return {
    usuarios,
    cargando,
    filtroRol,
    setFiltroRol,
    busqueda,
    setBusqueda,
    modalAbierto,
    usuarioEditando,
    formData,
    guardando,
    mostrarPassword,
    alternarPassword: () => setMostrarPassword((valor) => !valor),
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarUsuario,
    alternarActivo,
    solicitarEliminar,
    confirm,
    cerrarConfirm,
    ejecutarConfirm,
  };
}
