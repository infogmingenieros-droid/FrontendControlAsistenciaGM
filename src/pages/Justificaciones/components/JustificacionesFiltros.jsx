import { Search } from "lucide-react";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";
import FilterBar from "../../../shared/FilterBar";

export default function JustificacionesFiltros({
  busqueda,
  onBusquedaChange,
  fecha,
  onFechaChange,
  estado,
  onEstadoChange,
}) {
  return (
    <FilterBar>
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(evento) => onBusquedaChange(evento.target.value)}
          placeholder="Buscar por persona, asunto o mensaje"
        />
      </div>
      <Input
        type="date"
        value={fecha}
        onChange={(evento) => onFechaChange(evento.target.value)}
        className="sm:w-40"
      />
      <Select
        value={estado}
        onChange={(evento) => onEstadoChange(evento.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los estados</option>
        <option value="PENDIENTE">Pendiente</option>
        <option value="ACEPTADA">Aceptada</option>
        <option value="RECHAZADA">Rechazada</option>
      </Select>
    </FilterBar>
  );
}
