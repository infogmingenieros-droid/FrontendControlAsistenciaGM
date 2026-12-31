import { CalendarDays } from "lucide-react";
import PageHeader from "../../shared/PageHeader";
import Select from "../../shared/Select";
import PanelDonut from "./components/PanelDonut";
import PanelGraficoBarras from "./components/PanelGraficoBarras";
import PanelKpis from "./components/PanelKpis";
import { usePanel } from "./hooks/usePanel";

const PERIODOS = [
  { value: "ayer", label: "Ayer" },
  { value: "ultimos_3", label: "Últimos 3 días" },
  { value: "ultimos_7", label: "Últimos 7 días" },
  { value: "ultimos_15", label: "Últimos 15 días" },
  { value: "ultimo_mes", label: "Último mes" },
];

export default function Panel() {
  const { datos, periodo, setPeriodo } = usePanel();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Panel"
        description="Resumen de tiempo registrado y distribución por proyecto."
        actions={
          <div className="w-42">
            <Select
              icon={<CalendarDays size={16} />}
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
            >
              {PERIODOS.map((opcion) => (
                <option key={opcion.value} value={opcion.value}>
                  {opcion.label}
                </option>
              ))}
            </Select>
          </div>
        }
      />

      <PanelKpis
        tiempoTotal={datos?.tiempo_total}
        tiempoHoy={datos?.tiempo_hoy}
        proyectoPrincipal={datos?.proyecto_principal}
        clientePrincipal={datos?.cliente_principal}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PanelGraficoBarras datos={datos?.por_dia || []} />
        </div>
        <div className="lg:col-span-5">
          <PanelDonut
            datos={datos?.por_proyecto || []}
            total={datos?.tiempo_total || 0}
          />
        </div>
      </div>
    </div>
  );
}
