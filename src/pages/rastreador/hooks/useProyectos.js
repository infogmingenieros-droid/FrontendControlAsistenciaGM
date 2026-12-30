import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  crearProyectoAPI,
  obtenerProyectos,
} from "../../../services/proyectosService";
import {
  crearTarea as crearTareaAPI,
  obtenerTareasProyecto,
} from "../../../services/tareasService";

function obtenerMensajeError(error, mensajePorDefecto) {
  return error?.response?.data?.detail || mensajePorDefecto;
}

export function useProyectos({ onCambiarProyecto, onCambiarTarea, bloqueado }) {
  const [proyectos, setProyectos] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [proyectosAbiertos, setProyectosAbiertos] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [tareasFavoritas, setTareasFavoritas] = useState([]);
  const [modalTarea, setModalTarea] = useState(null);
  const [modalProyectoAbierto, setModalProyectoAbierto] = useState(false);
  const contenedorRef = useRef(null);

  const obtenerProyectosConTareas = useCallback(async () => {
    try {
      const data = await obtenerProyectos({ estado: "todo" });

      return await Promise.all(
        (data || []).map(async (proyecto) => {
          const base = {
            id: proyecto.id,
            nombre: proyecto.nombre,
            color: proyecto.color || "#10b981",
            cliente: proyecto.nombre_cliente || null,
          };

          try {
            const tareas = await obtenerTareasProyecto(proyecto.id);
            return {
              ...base,
              tareas: (tareas || []).map((tarea) => ({
                id: tarea.id,
                nombre: tarea.titulo,
              })),
            };
          } catch {
            return { ...base, tareas: [] };
          }
        }),
      );
    } catch {
      return [];
    }
  }, []);

  useEffect(() => {
    let activo = true;

    obtenerProyectosConTareas().then((lista) => {
      if (activo) setProyectos(lista);
    });

    return () => {
      activo = false;
    };
  }, [obtenerProyectosConTareas]);

  useEffect(() => {
    const alHacerClic = (evento) => {
      if (
        contenedorRef.current &&
        !contenedorRef.current.contains(evento.target)
      ) {
        setAbierto(false);
      }
    };

    document.addEventListener("mousedown", alHacerClic);
    return () => document.removeEventListener("mousedown", alHacerClic);
  }, []);

  const proyectosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return proyectos.filter((proyecto) => {
      const nombre = (proyecto.nombre || "").toLowerCase();
      const cliente = (proyecto.cliente || "").toLowerCase();
      return nombre.includes(texto) || cliente.includes(texto);
    });
  }, [proyectos, busqueda]);

  const alternarPanel = () => setAbierto((actual) => !actual);

  const seleccionarProyecto = (proyecto) => {
    if (bloqueado) return;

    if (proyectosAbiertos.includes(proyecto.id)) {
      setProyectosAbiertos((actuales) =>
        actuales.filter((id) => id !== proyecto.id),
      );
      return;
    }

    onCambiarProyecto(proyecto);
    onCambiarTarea(null);

    if (proyecto.tareas.length > 0) {
      setProyectosAbiertos((actuales) => [...actuales, proyecto.id]);
    }
  };

  const alternarTareas = (proyectoId) => {
    if (bloqueado) return;

    setProyectosAbiertos((actuales) =>
      actuales.includes(proyectoId)
        ? actuales.filter((id) => id !== proyectoId)
        : [...actuales, proyectoId],
    );
  };

  const seleccionarTarea = (proyecto, tarea) => {
    if (bloqueado) return;

    onCambiarProyecto(proyecto);
    onCambiarTarea(tarea);
    setAbierto(false);
  };

  const alternarFavorito = (proyectoId) => {
    setFavoritos((actuales) =>
      actuales.includes(proyectoId)
        ? actuales.filter((id) => id !== proyectoId)
        : [...actuales, proyectoId],
    );
  };

  const alternarFavoritoTarea = (tareaId) => {
    setTareasFavoritas((actuales) =>
      actuales.includes(tareaId)
        ? actuales.filter((id) => id !== tareaId)
        : [...actuales, tareaId],
    );
  };

  const abrirCrearTarea = (proyecto) => {
    onCambiarProyecto(proyecto);
    onCambiarTarea(null);
    setModalTarea(proyecto);
  };

  const cerrarModalTarea = () => setModalTarea(null);

  const crearTarea = async (titulo) => {
    if (!modalTarea) return;

    try {
      const creada = await crearTareaAPI({
        titulo,
        proyecto_id: modalTarea.id,
        estado: "PENDIENTE",
        prioridad: "MEDIA",
      });

      setProyectos((actuales) =>
        actuales.map((proyecto) =>
          proyecto.id === modalTarea.id
            ? {
                ...proyecto,
                tareas: [
                  ...proyecto.tareas,
                  { id: creada.id, nombre: creada.titulo },
                ],
              }
            : proyecto,
        ),
      );
      setProyectosAbiertos((actuales) =>
        actuales.includes(modalTarea.id)
          ? actuales
          : [...actuales, modalTarea.id],
      );
      setModalTarea(null);
      toast.success("Tarea creada");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo crear la tarea"));
    }
  };

  const abrirModalProyecto = () => setModalProyectoAbierto(true);
  const cerrarModalProyecto = () => setModalProyectoAbierto(false);

  const crearProyecto = async (datos) => {
    try {
      await crearProyectoAPI(datos);
      const lista = await obtenerProyectosConTareas();
      setProyectos(lista);
      setModalProyectoAbierto(false);
      toast.success("Proyecto creado");
    } catch (error) {
      toast.error(obtenerMensajeError(error, "No se pudo crear el proyecto"));
    }
  };

  return {
    contenedorRef,
    abierto,
    alternarPanel,
    busqueda,
    setBusqueda,
    proyectos: proyectosFiltrados,
    proyectosAbiertos,
    favoritos,
    tareasFavoritas,
    seleccionarProyecto,
    alternarTareas,
    seleccionarTarea,
    alternarFavorito,
    alternarFavoritoTarea,
    abrirCrearTarea,
    modalTarea,
    cerrarModalTarea,
    crearTarea,
    modalProyectoAbierto,
    abrirModalProyecto,
    cerrarModalProyecto,
    crearProyecto,
  };
}
