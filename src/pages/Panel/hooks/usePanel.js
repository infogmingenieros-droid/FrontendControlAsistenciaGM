import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { obtenerResumenTiempo } from "../../../services/panelService";

const formatearYMD = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
};

const calcularRango = (periodo) => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fin = new Date(hoy);
  const inicio = new Date(hoy);

  if (periodo === "ayer") {
    inicio.setDate(hoy.getDate() - 1);
    fin.setDate(hoy.getDate() - 1);
  } else if (periodo === "ultimos_3") {
    inicio.setDate(hoy.getDate() - 2);
  } else if (periodo === "ultimos_7") {
    inicio.setDate(hoy.getDate() - 6);
  } else if (periodo === "ultimos_15") {
    inicio.setDate(hoy.getDate() - 14);
  } else if (periodo === "ultimo_mes") {
    inicio.setMonth(hoy.getMonth() - 1);
  }

  return { fechaInicio: formatearYMD(inicio), fechaFin: formatearYMD(fin) };
};

export function usePanel() {
  const [periodo, setPeriodo] = useState("ultimos_7");
  const [datos, setDatos] = useState(null);
  const { fechaInicio, fechaFin } = calcularRango(periodo);

  useEffect(() => {
    const controller = new AbortController();

    const cargar = async () => {
      try {
        const res = await obtenerResumenTiempo(
          { fecha_inicio: fechaInicio, fecha_fin: fechaFin, usuario_filtro: "yo" },
          controller.signal
        );
        if (controller.signal.aborted) return;
        setDatos(res);
      } catch (error) {
        if (error?.esCancelado || controller.signal.aborted) return;
        toast.error(error?.mensajeAmigable || "No se pudo cargar el panel");
      }
    };

    void cargar();
    return () => {
      controller.abort();
    };
  }, [fechaInicio, fechaFin]);

  return { datos, periodo, setPeriodo };
}
