import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  actualizarMiPerfil,
  obtenerMiPerfil,
  subirAvatar,
} from "../../../services/perfilService";
import { obtenerMiHorario } from "../../../services/horarioService";
import { actualizarUsuarioActual } from "../../../hooks/useUsuarioActual";
import {
  comprimirImagenWebp,
  validarArchivoImagen,
} from "../../../shared/imagenUtils";
import {
  PERFIL_VACIO,
  normalizarPerfil,
  validarDatos,
  obtenerMensajeError,
  guardarRutaRelativaAvatar,
} from "../utils/perfilUtils";

export function useMiPerfil() {
  const [datos, setDatos] = useState(PERFIL_VACIO);
  const [originales, setOriginales] = useState(PERFIL_VACIO);
  const [errores, setErrores] = useState({});
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [subiendoAvatar, setSubiendoAvatar] = useState(false);
  const [avatarVersion, setAvatarVersion] = useState(() => Date.now());
  const [avatarFallidoUrl, setAvatarFallidoUrl] = useState(null);
  const [modalVerHorario, setModalVerHorario] = useState(false);
  const [modalCrearHorario, setModalCrearHorario] = useState(false);
  const [miHorario, setMiHorario] = useState(null);
  const [cargandoHorario, setCargandoHorario] = useState(true);
  const inputArchivoRef = useRef(null);

  useEffect(() => {
    let activo = true;

    const cargarPerfil = async () => {
      setCargando(true);
      try {
        const respuesta = normalizarPerfil(await obtenerMiPerfil());
        if (!activo) return;
        setDatos(respuesta);
        setOriginales(respuesta);
      } catch (error) {
        if (activo) {
          toast.error(obtenerMensajeError(error, "No se pudo cargar el perfil."));
        }
      } finally {
        if (activo) setCargando(false);
      }
    };

    cargarPerfil();
    return () => {
      activo = false;
    };
  }, []);

  const recargarHorario = useCallback(async () => {
    const data = await obtenerMiHorario();
    setMiHorario(data);
    return data;
  }, []);

  useEffect(() => {
    let activo = true;
    obtenerMiHorario()
      .then((data) => {
        if (activo) setMiHorario(data);
      })
      .catch(() => {
        if (activo) setMiHorario(null);
      })
      .finally(() => {
        if (activo) setCargandoHorario(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  const abrirVerHorario = useCallback(() => setModalVerHorario(true), []);
  const abrirCrearHorario = useCallback(() => setModalCrearHorario(true), []);
  const cerrarModales = useCallback(() => {
    setModalVerHorario(false);
    setModalCrearHorario(false);
  }, []);
  const editarHorarioDesdeVista = useCallback(() => {
    setModalVerHorario(false);
    setModalCrearHorario(true);
  }, []);

  const cambiarCampo = (campo, valor) => {
    setDatos((actuales) => ({ ...actuales, [campo]: valor }));
    setErrores((actuales) => ({ ...actuales, [campo]: "" }));
  };

  const iniciarEdicion = () => {
    setDatos({ ...originales });
    setErrores({});
    setEditando(true);
  };

  const cancelarEdicion = () => {
    setDatos({ ...originales });
    setErrores({});
    setEditando(false);
  };

  const guardarCambios = async (evento) => {
    evento.preventDefault();
    const nuevosErrores = validarDatos(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    const payload = {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      email: datos.email.trim(),
      telefono: datos.telefono || null,
      dni: datos.dni || null,
      direccion: datos.direccion.trim() || null,
      fecha_nacimiento: datos.fecha_nacimiento || null,
      fecha_inicio_practicas: datos.fecha_inicio_practicas || null,
      puesto: datos.puesto.trim() || null,
    };

    setGuardando(true);
    try {
      const respuesta = await actualizarMiPerfil(payload);
      const actualizado = normalizarPerfil({ ...datos, ...respuesta });
      setDatos(actualizado);
      setOriginales(actualizado);
      setEditando(false);

      actualizarUsuarioActual({
        nombre: actualizado.nombre,
        apellido: actualizado.apellido,
        email: actualizado.email,
        rol: actualizado.rol,
        avatar_url: actualizado.avatar_url,
      });

      toast.success("Perfil actualizado correctamente");
    } catch (error) {
      const mensaje = obtenerMensajeError(error, "No se pudo actualizar el perfil.");
      if (error.response?.status === 409 || /correo|email/i.test(mensaje)) {
        setErrores((actuales) => ({ ...actuales, email: mensaje }));
      }
      toast.error(mensaje);
    } finally {
      setGuardando(false);
    }
  };

  const seleccionarFoto = () => inputArchivoRef.current?.click();

  const cambiarFoto = async (evento) => {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;
    const errorValidacion = validarArchivoImagen(archivo, { maxSizeMB: 10 });
    if (errorValidacion) {
      toast.error(errorValidacion);
      evento.target.value = "";
      return;
    }

    setSubiendoAvatar(true);
    try {
      const avatarWebp = await comprimirImagenWebp(archivo, {
        maxSizeMB: 1,
        maxWidthOrHeight: 512,
        initialQuality: 0.85,
      });
      const respuesta = await subirAvatar(avatarWebp);
      const nuevoAvatarUrl = respuesta.avatar_url || respuesta.avatar || respuesta.url;
      if (typeof nuevoAvatarUrl !== "string" || !nuevoAvatarUrl.trim()) {
        throw new Error("El servidor no devolvió la URL de la nueva foto.");
      }

      const avatarUrlGuardada = guardarRutaRelativaAvatar(nuevoAvatarUrl.trim());
      setDatos((prev) => ({ ...prev, avatar_url: avatarUrlGuardada }));
      setOriginales((prev) => ({ ...prev, avatar_url: avatarUrlGuardada }));
      setAvatarVersion(Date.now());
      actualizarUsuarioActual({ avatar_url: avatarUrlGuardada });
      toast.success("Foto actualizada.");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo cambiar la foto."));
    } finally {
      setSubiendoAvatar(false);
      evento.target.value = "";
    }
  };

  const marcarAvatarFallida = (url) => setAvatarFallidoUrl(url);

  return {
    datos,
    originales,
    errores,
    editando,
    cargando,
    guardando,
    subiendoAvatar,
    avatarVersion,
    avatarFallidoUrl,
    modalVerHorario,
    modalCrearHorario,
    miHorario,
    cargandoHorario,
    setMiHorario,
    inputArchivoRef,
    cambiarCampo,
    iniciarEdicion,
    cancelarEdicion,
    guardarCambios,
    seleccionarFoto,
    cambiarFoto,
    marcarAvatarFallida,
    abrirVerHorario,
    abrirCrearHorario,
    cerrarModales,
    editarHorarioDesdeVista,
    recargarHorario,
  };
}
