import FilterBar from "../../../shared/FilterBar";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function FiltrosInforme({
  fechaDesde,
  fechaHasta,
  filtros,
  opciones,
  onCambioFechaDesde,
  onCambioFechaHasta,
  onCambioFiltro,
}) {
  return (
    <FilterBar>
      <Input
        type="date"
        value={fechaDesde}
        max={fechaHasta}
        onChange={(e) => onCambioFechaDesde(e.target.value)}
        className="sm:w-40"
      />
      <Input
        type="date"
        value={fechaHasta}
        min={fechaDesde}
        onChange={(e) => onCambioFechaHasta(e.target.value)}
        className="sm:w-40"
      />
      <Select
        value={filtros.persona}
        onChange={(e) => onCambioFiltro("persona", e.target.value)}
        className="sm:w-56"
      >
        <option value="">Todas las personas</option>
        {opciones.personas.map((o) => (
          <option key={o.id} value={o.id}>
            {o.nombre}
          </option>
        ))}
      </Select>
      <Select
        value={filtros.proyecto}
        onChange={(e) => onCambioFiltro("proyecto", e.target.value)}
        className="sm:w-56"
      >
        <option value="">Todos los proyectos</option>
        {opciones.proyectos.map((o) => (
          <option key={o.id} value={o.id}>
            {o.nombre}
          </option>
        ))}
      </Select>
    </FilterBar>
  );
}
