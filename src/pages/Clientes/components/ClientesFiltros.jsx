import { Search } from "lucide-react";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";
import FilterBar from "../../../shared/FilterBar";

export default function ClientesFiltros({
  busqueda,
  onBusquedaChange,
  filtroEstado,
  onFiltroEstadoChange,
}) {
  return (
    <FilterBar>
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(e) => onBusquedaChange(e.target.value)}
          placeholder="Buscar por nombre o dirección"
        />
      </div>
      <Select
        value={filtroEstado}
        onChange={(e) => onFiltroEstadoChange(e.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los estados</option>
        <option value="Activo">Activo</option>
        <option value="Archivado">Archivado</option>
      </Select>
    </FilterBar>
  );
}
