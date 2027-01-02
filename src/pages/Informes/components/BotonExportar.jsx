import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import toast from "react-hot-toast";
import {
  exportarInformePDF,
  exportarInformeTiempo,
} from "../../../services/informesService";
import Button from "../../../shared/Button";

export default function BotonExportar({
  fechaDesde,
  fechaHasta,
  filtros = {},
}) {
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleExportar = async (formato) => {
    try {
      setCargando(true);
      if (formato === "pdf") {
        await exportarInformePDF({ fechaDesde, fechaHasta, filtros });
      } else {
        await exportarInformeTiempo(formato, {
          fechaDesde,
          fechaHasta,
          filtros,
        });
      }
      setAbierto(false);
    } catch {
      toast.error("No se pudo exportar el informe.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="secondary"
        type="button"
        onClick={() => setAbierto((v) => !v)}
        disabled={cargando}
      >
        <Download size={16} />
        {cargando ? "Exportando..." : "Exportar"}
      </Button>

      {abierto && (
        <div className="absolute right-0 top-full z-20 mt-2 w-44 rounded-xl border border-neutral-200 bg-white p-1 dark:border-mist-700 dark:bg-mist-900">
          <button
            type="button"
            onClick={() => handleExportar("pdf")}
            className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 dark:text-mist-200 dark:hover:bg-mist-800"
          >
            PDF
          </button>
          <button
            type="button"
            onClick={() => handleExportar("csv")}
            className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 dark:text-mist-200 dark:hover:bg-mist-800"
          >
            CSV
          </button>
          <button
            type="button"
            onClick={() => handleExportar("excel")}
            className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 dark:text-mist-200 dark:hover:bg-mist-800"
          >
            Excel
          </button>
        </div>
      )}
    </div>
  );
}
