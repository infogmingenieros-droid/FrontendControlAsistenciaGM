import PageHeader from "../../shared/PageHeader";
import ActividadesRealizadas from "./components/ActividadesRealizadas";
import BotonExportar from "./components/BotonExportar";
import DistribucionProyectos from "./components/DistribucionProyectos";
import FiltrosInforme from "./components/FiltrosInforme";
import GraficoBarras from "./components/GraficoBarras";
import { useInformeSemanal } from "./hooks/useInformeSemanal";

export default function InformesPage() {
  const {
    fechaDesde,
    fechaHasta,
    filtros,
    opciones,
    datos,
    cargando,
    cambiarDesde,
    cambiarHasta,
    cambiarFiltro,
  } = useInformeSemanal();

  const totalSegundos = datos?.tiempo_total || 0;

  return (
    <main className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Informes"
        description="Resumen de tiempo por periodo, persona y proyecto."
        actions={
          <BotonExportar
            fechaDesde={fechaDesde}
            fechaHasta={fechaHasta}
            filtros={filtros}
          />
        }
      />

      <FiltrosInforme
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        filtros={filtros}
        opciones={opciones}
        onCambioFechaDesde={cambiarDesde}
        onCambioFechaHasta={cambiarHasta}
        onCambioFiltro={cambiarFiltro}
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <GraficoBarras
            dias={datos?.por_dia || []}
            total={totalSegundos}
            cargando={cargando}
          />
        </div>
        <div className="xl:col-span-1">
          <DistribucionProyectos
            proyectos={datos?.por_proyecto || []}
            total={totalSegundos}
          />
        </div>
        <div className="xl:col-span-3">
          <ActividadesRealizadas actividades={datos?.top_actividades || []} />
        </div>
      </div>
    </main>
  );
}
