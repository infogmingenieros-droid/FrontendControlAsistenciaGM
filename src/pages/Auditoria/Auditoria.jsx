import PageHeader from "../../shared/PageHeader";
import AuditoriaFiltros from "./components/AuditoriaFiltros";
import AuditoriaResumen from "./components/AuditoriaResumen";
import AuditoriaTabla from "./components/AuditoriaTabla";
import { useAuditoria } from "./hooks/useAuditoria";

export default function Auditoria() {
  const {
    registros,
    usuarios,
    resumen,
    cargando,
    filtros,
    actualizarFiltro,
    limpiarFiltros,
  } = useAuditoria();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Auditoría"
        description="Historial de acciones realizadas en el sistema."
      />

      <AuditoriaResumen resumen={resumen} />

      <AuditoriaFiltros
        filtros={filtros}
        usuarios={usuarios}
        onCambio={actualizarFiltro}
        onLimpiar={limpiarFiltros}
      />

      <AuditoriaTabla
        registros={registros}
        cargando={cargando}
        fechaInicio={filtros.fecha_inicio}
        fechaFin={filtros.fecha_fin}
      />
    </div>
  );
}
