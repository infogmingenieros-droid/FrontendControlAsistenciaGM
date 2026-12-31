import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAuditoria, getResumenAuditoria } from "../../../services/auditoriaService";
import { getUsuarios } from "../../../services/usuariosService";
import { hoy } from "../utils/auditoriaUtils";

const FILTROS_INICIALES = {
  usuario_id: "",
  accion: "",
  entidad: "",
  fecha_inicio: hoy(),
  fecha_fin: hoy(),
  buscar: "",
};

export function useAuditoria() {
  const [registros, setRegistros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [resumen, setResumen] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);

  useEffect(() => {
    getUsuarios()
      .then((data) => setUsuarios(Array.isArray(data) ? data : []))
      .catch(() => {});
    getResumenAuditoria(30)
      .then(setResumen)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(async () => {
      setCargando(true);
      try {
        const data = await getAuditoria(filtros);
        setRegistros(Array.isArray(data) ? data : []);
      } catch {
        toast.error("No se pudo cargar la auditoría");
      } finally {
        setCargando(false);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [filtros]);

  const actualizarFiltro = (campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
  };

  const limpiarFiltros = () => {
    setFiltros({ ...FILTROS_INICIALES, fecha_inicio: hoy(), fecha_fin: hoy() });
  };

  return {
    registros,
    usuarios,
    resumen,
    cargando,
    filtros,
    actualizarFiltro,
    limpiarFiltros,
  };
}
