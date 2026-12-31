import { Search } from "lucide-react";
import FilterBar from "../../../shared/FilterBar";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function ProyectosFiltros({
  busqueda,
  onBusquedaChange,
  estadoFiltro,
  onEstadoFiltroChange,
  clienteFiltro,
  onClienteFiltroChange,
  clientes = [],
}) {
  return (
    <FilterBar>
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(evento) => onBusquedaChange(evento.target.value)}
          placeholder="Buscar por nombre de proyecto"
        />
      </div>
      <Select
        value={estadoFiltro}
        onChange={(evento) => onEstadoFiltroChange(evento.target.value)}
        className="sm:w-44"
      >
        <option value="TODO">Todos los estados</option>
        <option value="ACTIVO">Activo</option>
        <option value="PAUSADO">Pausado</option>
        <option value="FINALIZADO">Finalizado</option>
        <option value="ARCHIVADO">Archivado</option>
      </Select>
      <Select
        value={clienteFiltro}
        onChange={(evento) => onClienteFiltroChange(evento.target.value)}
        className="sm:w-48"
      >
        <option value="TODOS">Todos los clientes</option>
        {clientes.map((cliente) => (
          <option key={cliente.id} value={cliente.id}>
            {cliente.nombre}
          </option>
        ))}
      </Select>
    </FilterBar>
  );
}
