import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { obtenerDatosInforme, obtenerOpcionesFiltros } from "../../../services/informesService";

const OPCIONES_VACIAS = {
  personas: [],
  proyectos: [],
};

const FILTROS_VACIOS = {
  persona: "",
  proyecto: "",
};

const formatYMD = (fecha) => {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const rangoSemanaActual = () => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);
  return { desde: formatYMD(lunes), hasta: formatYMD(domingo) };
};

export const formatearDuracion = (segundos) => {
  const total = Math.max(0, Number(segundos) || 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const aNumero = (valor) => {
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : 0;
};

const normalizarDia = (item = {}, indice = 0) => ({
  fecha: item.fecha || item.dia_fecha || item.nombre || `dia-${indice}`,
  dia: item.dia || item.nombre_dia || item.label || item.fecha || "-",
  segundos: aNumero(item.segundos ?? item.total_segundos ?? item.duracion ?? item.total),
});

const normalizarProyecto = (item = {}) => ({
  nombre: item.nombre || item.proyecto || "Sin proyecto",
  segundos: aNumero(item.segundos ?? item.total_segundos ?? item.duracion ?? item.total),
  color: item.color || "",
});

const normalizarActividad = (item = {}) => ({
  nombre: item.nombre || item.actividad || item.descripcion || "Sin actividad",
  proyecto: item.proyecto || item.nombre_proyecto || item.proyecto_nombre || "Sin proyecto",
  segundos: aNumero(item.segundos ?? item.total_segundos ?? item.duracion ?? item.total),
});

const normalizarInforme = (data) => {
  const fuente = data?.data && typeof data.data === "object" && !Array.isArray(data.data) ? data.data : data;
  const porDia = Array.isArray(fuente?.por_dia)
    ? fuente.por_dia
    : Array.isArray(fuente?.dias)
      ? fuente.dias
      : Array.isArray(fuente?.porDia)
        ? fuente.porDia
        : [];
  const porProyecto = Array.isArray(fuente?.por_proyecto)
    ? fuente.por_proyecto
    : Array.isArray(fuente?.proyectos)
      ? fuente.proyectos
      : Array.isArray(fuente?.porProyecto)
        ? fuente.porProyecto
        : [];
  const actividades = Array.isArray(fuente?.top_actividades)
    ? fuente.top_actividades
    : Array.isArray(fuente?.actividades)
      ? fuente.actividades
      : Array.isArray(fuente?.topActividades)
        ? fuente.topActividades
        : [];

  return {
    tiempo_total: aNumero(fuente?.tiempo_total ?? fuente?.total_segundos ?? fuente?.segundos ?? fuente?.total),
    por_dia: porDia.map((item, i) => normalizarDia(item, i)),
    por_proyecto: porProyecto.map(normalizarProyecto),
    top_actividades: actividades.map(normalizarActividad),
  };
};

export function useInformeSemanal() {
  const inicial = rangoSemanaActual();
  const [fechaDesde, setFechaDesde] = useState(inicial.desde);
  const [fechaHasta, setFechaHasta] = useState(inicial.hasta);
  const [filtros, setFiltros] = useState(FILTROS_VACIOS);
  const [opciones, setOpciones] = useState(OPCIONES_VACIAS);
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    let cancelado = false;
    obtenerOpcionesFiltros()
      .then((res) => {
        if (!cancelado) {
          setOpciones({
            personas: res?.personas || [],
            proyectos: res?.proyectos || [],
          });
        }
      })
      .catch(() => {
        if (!cancelado) toast.error("No se pudieron cargar los filtros.");
      });
    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    let cancelado = false;
    const cargar = async () => {
      try {
        setCargando(true);
        const filtrosLimpios = Object.fromEntries(
          Object.entries(filtros).filter(([, valor]) => valor !== "")
        );
        const data = await obtenerDatosInforme(fechaDesde, fechaHasta, filtrosLimpios);
        if (!cancelado) setDatos(normalizarInforme(data));
      } catch {
        if (!cancelado) {
          setDatos(null);
          toast.error("No se pudo cargar el informe.");
        }
      } finally {
        if (!cancelado) setCargando(false);
      }
    };
    cargar();
    return () => {
      cancelado = true;
    };
  }, [fechaDesde, fechaHasta, filtros]);

  const cambiarDesde = (valor) => {
    if (!valor) return;
    setFechaDesde(valor);
    if (valor > fechaHasta) setFechaHasta(valor);
  };

  const cambiarHasta = (valor) => {
    if (!valor) return;
    setFechaHasta(valor);
    if (valor < fechaDesde) setFechaDesde(valor);
  };

  const cambiarFiltro = (campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
  };

  return {
    fechaDesde,
    fechaHasta,
    filtros,
    opciones,
    datos,
    cargando,
    cambiarDesde,
    cambiarHasta,
    cambiarFiltro,
  };
}
