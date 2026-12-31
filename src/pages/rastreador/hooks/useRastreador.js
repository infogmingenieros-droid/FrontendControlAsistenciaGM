import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { obtenerEtiquetas } from "../../../services/etiquetaService";
import {
  detenerTiempoAPI,
  eliminarTiempoAPI,
  iniciarTiempoAPI,
  obtenerHistorialTiemposAPI,
  obtenerTiempoActivoAPI,
} from "../../../services/tareasService";
import { agruparRegistros } from "../utils/formato";

function leerJson(clave, valorPorDefecto) {
  try {
    return JSON.parse(localStorage.getItem(clave) || valorPorDefecto);
  } catch {
    return JSON.parse(valorPorDefecto);
  }
}

function cerrarSesionPorAdmin() {
  localStorage.removeItem("actividad_activa");
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  toast.error("Tu sesión fue cerrada por un administrador");
  window.location.href = "/login";
}

function transformarRegistros(data) {
  const etiquetasPorRegistro = leerJson("etiquetas_por_registro", "{}");

  return (data || []).map((registro) => {
    const etiquetasBackend = registro.etiquetas || registro.tags || [];
    const etiquetasLocal = etiquetasPorRegistro[registro.id] || [];

    return {
      id: registro.id,
      actividad: registro.descripcion || "",
      proyecto: {
        id: registro.proyecto_id,
        nombre: registro.nombre_proyecto || "Sin proyecto",
        color: registro.color_proyecto || "#10b981",
      },
      tarea: registro.tarea_id
        ? { id: registro.tarea_id, nombre: registro.titulo_tarea || "" }
        : null,
      etiquetas:
        etiquetasBackend.length > 0 ? etiquetasBackend : etiquetasLocal,
      horaInicio: registro.inicio,
      horaFin: registro.fin,
      tiempo: registro.duracion_segundos || 0,
    };
  });
}

export function useRastreador() {
  const [actividad, setActividad] = useState("");
  const [activo, setActivo] = useState(false);
  const [proyecto, setProyecto] = useState(null);
  const [tarea, setTarea] = useState(null);
  const [segundos, setSegundos] = useState(0);
  const [horaInicio, setHoraInicio] = useState(null);
  const [bloqueado, setBloqueado] = useState(false);

  const [registros, setRegistros] = useState([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(true);
  const [etiquetas, setEtiquetas] = useState([]);
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState([]);

  const [registroEditando, setRegistroEditando] = useState(null);
  const [menuAbierto, setMenuAbierto] = useState(null);
  const [confirmacion, setConfirmacion] = useState({
    abierto: false,
    titulo: "",
    mensaje: "",
    textoConfirmar: "Confirmar",
    onConfirmar: null,
  });

  const eraActivoRef = useRef(false);

  const usuarioActual = leerJson("usuario", "{}");
  const esAdmin = ["ADMINISTRACION", "ADMINISTRADOR"].includes(
    (usuarioActual.rol || "").toUpperCase(),
  );

  const cargarHistorial = useCallback(async () => {
    try {
      const data = await obtenerHistorialTiemposAPI();
      setRegistros(transformarRegistros(data));
    } catch {
      return;
    } finally {
      setCargandoHistorial(false);
    }
  }, []);

  const recuperarActividadActiva = useCallback(async () => {
    const limpiarSinActividad = async () => {
      const habiaTimer = eraActivoRef.current;

      setActivo(false);
      setBloqueado(false);
      setSegundos(0);
      setHoraInicio(null);
      localStorage.removeItem("actividad_activa");

      if (habiaTimer) {
        setActividad("");
        setProyecto(null);
        setTarea(null);
        setEtiquetasSeleccionadas([]);
        await cargarHistorial();
      }
    };

    try {
      const data = await obtenerTiempoActivoAPI();

      if (!data || !data.inicio) {
        await limpiarSinActividad();
        return;
      }

      const cacheLocal = leerJson("actividad_activa", "{}");
      const inicio = new Date(data.inicio);
      const diferencia = Math.max(
        0,
        Math.floor((new Date() - inicio) / 1000),
      );
      const proyectoActivo = cacheLocal.proyecto || {
        id: data.proyecto_id,
        nombre: data.nombre_proyecto || "Sin proyecto",
        color: data.color_proyecto || "#10b981",
      };
      const tareaActiva = data.tarea_id
        ? {
            id: data.tarea_id,
            nombre: data.titulo_tarea || cacheLocal.tarea?.nombre || "",
          }
        : cacheLocal.tarea || null;

      setActividad(data.descripcion || cacheLocal.actividad || "");
      setProyecto(proyectoActivo);
      setTarea(tareaActiva);
      setEtiquetasSeleccionadas(data.etiquetas || cacheLocal.etiquetas || []);
      setHoraInicio(inicio);
      setSegundos(diferencia);
      setActivo(true);
      setBloqueado(true);

      localStorage.setItem(
        "actividad_activa",
        JSON.stringify({
          registro_id: data.id,
          actividad: data.descripcion || "",
          proyecto: cacheLocal.proyecto || {
            id: data.proyecto_id,
            nombre: data.nombre_proyecto,
            color: data.color_proyecto,
          },
          tarea: data.tarea_id
            ? { id: data.tarea_id, nombre: data.titulo_tarea }
            : null,
          etiquetas: data.etiquetas || [],
          horaInicio: inicio.toISOString(),
        }),
      );
    } catch (error) {
      if (error.response?.status === 404) {
        await limpiarSinActividad();
      }
    }
  }, [cargarHistorial]);

  useEffect(() => {
    let activo = true;

    obtenerHistorialTiemposAPI()
      .then((data) => {
        if (activo) setRegistros(transformarRegistros(data));
      })
      .catch(() => {})
      .finally(() => {
        if (activo) setCargandoHistorial(false);
      });

    obtenerEtiquetas()
      .then((data) => {
        if (activo) setEtiquetas(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (activo) setEtiquetas([]);
      });

    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    eraActivoRef.current = activo;
  }, [activo]);

  useEffect(() => {
    if (!activo || !horaInicio) return;

    const intervalo = setInterval(() => {
      setSegundos(
        Math.max(0, Math.floor((new Date() - new Date(horaInicio)) / 1000)),
      );
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activo, horaInicio]);

  useEffect(() => {
    const alRecuperarFoco = () => {
      recuperarActividadActiva();
    };

    const alCambiarVisibilidad = () => {
      if (document.visibilityState === "visible") {
        recuperarActividadActiva();
      }
    };

    window.addEventListener("focus", alRecuperarFoco);
    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    return () => {
      window.removeEventListener("focus", alRecuperarFoco);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, [recuperarActividadActiva]);

  useEffect(() => {
    const sincronizar = async () => {
      try {
        const token = localStorage.getItem("token");
        const respuesta = await fetch(
          `${(import.meta.env.VITE_API_URL || "").replace(/\/+$/, "")}/auth/me`,
          { headers: { Authorization: `Bearer ${token}` } },
        );

        if (respuesta.status === 401 || respuesta.status === 403) {
          cerrarSesionPorAdmin();
          return;
        }

        await recuperarActividadActiva();
      } catch {
        return;
      }
    };

    sincronizar();
    const intervalo = setInterval(sincronizar, 5000);
    return () => clearInterval(intervalo);
  }, [recuperarActividadActiva]);

  const abrirConfirmacion = ({
    titulo,
    mensaje,
    textoConfirmar,
    onConfirmar,
  }) => {
    setConfirmacion({
      abierto: true,
      titulo,
      mensaje,
      textoConfirmar,
      onConfirmar,
    });
  };

  const cerrarConfirmacion = () => {
    setConfirmacion((actual) => ({
      ...actual,
      abierto: false,
      onConfirmar: null,
    }));
  };

  const ejecutarConfirmacion = async () => {
    const accion = confirmacion.onConfirmar;
    cerrarConfirmacion();
    if (accion) await accion();
  };

  const iniciarTiempo = async () => {
    if (!actividad.trim()) {
      toast.error("Ingrese una actividad");
      return;
    }
    if (!proyecto) {
      toast.error("Seleccione un proyecto");
      return;
    }
    if (!tarea) {
      toast.error("Seleccione una tarea");
      return;
    }

    try {
      const registro = await iniciarTiempoAPI({
        proyecto_id: proyecto.id,
        tarea_id: tarea.id,
        descripcion: actividad,
        etiquetas_ids: etiquetasSeleccionadas.map((etiqueta) => etiqueta.id),
      });

      if (etiquetasSeleccionadas.length > 0) {
        const etiquetasPorRegistro = leerJson("etiquetas_por_registro", "{}");
        etiquetasPorRegistro[registro.id] = etiquetasSeleccionadas;
        localStorage.setItem(
          "etiquetas_por_registro",
          JSON.stringify(etiquetasPorRegistro),
        );
      }

      const inicio = new Date(registro.inicio);

      setHoraInicio(inicio);
      setSegundos(0);
      setActivo(true);
      setBloqueado(true);

      localStorage.setItem(
        "actividad_activa",
        JSON.stringify({
          registro_id: registro.id,
          actividad,
          proyecto,
          tarea,
          etiquetas: etiquetasSeleccionadas,
          horaInicio: inicio.toISOString(),
        }),
      );

      toast.success("Temporizador iniciado");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401 || status === 403) {
        cerrarSesionPorAdmin();
        return;
      }

      const detalle = error.response?.data?.detail || "";
      if (detalle.includes("temporizador activo")) {
        toast.error(
          "Ya tienes un temporizador activo en curso. Deténlo antes de iniciar otro.",
        );
        await recuperarActividadActiva();
        return;
      }

      toast.error(detalle || "No se pudo iniciar el temporizador");
    }
  };

  const ejecutarDetenerTiempo = async () => {
    try {
      await detenerTiempoAPI();
      await cargarHistorial();
      toast.success("Actividad detenida");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401 || status === 403) {
        cerrarSesionPorAdmin();
        return;
      }

      if (status !== 404) {
        toast.error(
          error.response?.data?.detail ||
            "No se pudo detener el temporizador",
        );
        return;
      }
    }

    localStorage.removeItem("actividad_activa");
    setActivo(false);
    setBloqueado(false);
    setSegundos(0);
    setHoraInicio(null);
    setActividad("");
    setProyecto(null);
    setTarea(null);
    setEtiquetasSeleccionadas([]);
  };

  const detenerTiempo = () => {
    abrirConfirmacion({
      titulo: "¿Terminar esta actividad?",
      mensaje: "¿Está seguro que desea terminar esta actividad?",
      textoConfirmar: "Terminar",
      onConfirmar: ejecutarDetenerTiempo,
    });
  };

  const continuarRegistro = async (registro) => {
    if (activo) {
      toast.error("Ya tienes un temporizador activo");
      return;
    }

    try {
      const nuevo = await iniciarTiempoAPI({
        proyecto_id: registro.proyecto.id,
        tarea_id: registro.tarea?.id || null,
        descripcion: registro.actividad,
        etiquetas_ids: (registro.etiquetas || []).map(
          (etiqueta) => etiqueta.id,
        ),
      });

      if (registro.etiquetas?.length > 0) {
        const etiquetasPorRegistro = leerJson("etiquetas_por_registro", "{}");
        etiquetasPorRegistro[nuevo.id] = registro.etiquetas;
        localStorage.setItem(
          "etiquetas_por_registro",
          JSON.stringify(etiquetasPorRegistro),
        );
      }

      const inicio = new Date(nuevo.inicio);

      setActividad(registro.actividad);
      setProyecto(registro.proyecto);
      setTarea(registro.tarea);
      setEtiquetasSeleccionadas(registro.etiquetas || []);
      setHoraInicio(inicio);
      setSegundos(0);
      setActivo(true);
      setBloqueado(true);

      localStorage.setItem(
        "actividad_activa",
        JSON.stringify({
          registro_id: nuevo.id,
          actividad: registro.actividad,
          proyecto: registro.proyecto,
          tarea: registro.tarea,
          etiquetas: registro.etiquetas || [],
          horaInicio: inicio.toISOString(),
        }),
      );

      toast.success("Temporizador iniciado");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401 || status === 403) {
        cerrarSesionPorAdmin();
        return;
      }

      toast.error(
        error.response?.data?.detail || "No se pudo continuar el registro",
      );
    }
  };

  const eliminarRegistro = async (registroId) => {
    try {
      await eliminarTiempoAPI(registroId);

      const etiquetasPorRegistro = leerJson("etiquetas_por_registro", "{}");
      delete etiquetasPorRegistro[registroId];
      localStorage.setItem(
        "etiquetas_por_registro",
        JSON.stringify(etiquetasPorRegistro),
      );

      setRegistros((actuales) =>
        actuales.filter((registro) => registro.id !== registroId),
      );
      setMenuAbierto(null);
      toast.success("Actividad eliminada");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401 || status === 403) {
        cerrarSesionPorAdmin();
        return;
      }

      toast.error(
        error.response?.data?.detail || "No se pudo eliminar la actividad",
      );
    }
  };

  const solicitarEliminar = (registroId) => {
    setMenuAbierto(null);
    abrirConfirmacion({
      titulo: "¿Eliminar esta actividad?",
      mensaje: "Esta acción no se puede deshacer.",
      textoConfirmar: "Eliminar",
      onConfirmar: () => eliminarRegistro(registroId),
    });
  };

  const abrirEditarTiempo = (registro) => setRegistroEditando(registro);
  const cerrarEditarTiempo = () => setRegistroEditando(null);

  const alternarMenu = (registroId) => {
    setMenuAbierto((actual) => (actual === registroId ? null : registroId));
  };

  const cerrarMenu = () => setMenuAbierto(null);

  const semanas = useMemo(() => agruparRegistros(registros), [registros]);

  return {
    actividad,
    setActividad,
    activo,
    segundos,
    proyecto,
    setProyecto,
    tarea,
    setTarea,
    bloqueado,
    etiquetas,
    etiquetasSeleccionadas,
    setEtiquetasSeleccionadas,
    cargandoHistorial,
    semanas,
    esAdmin,
    menuAbierto,
    registroEditando,
    iniciarTiempo,
    detenerTiempo,
    continuarRegistro,
    alternarMenu,
    cerrarMenu,
    solicitarEliminar,
    abrirEditarTiempo,
    cerrarEditarTiempo,
    cargarHistorial,
    confirmacion,
    cerrarConfirmacion,
    ejecutarConfirmacion,
  };
}
