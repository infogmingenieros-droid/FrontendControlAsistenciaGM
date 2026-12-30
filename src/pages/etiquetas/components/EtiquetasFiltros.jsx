import { Search } from "lucide-react";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function EtiquetasFiltros({
  busqueda,
  onBusquedaChange,
  filtroEstado,
  onFiltroEstadoChange,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(evento) => onBusquedaChange(evento.target.value)}
          placeholder="Buscar por nombre"
        />
      </div>
      <Select
        value={filtroEstado}
        onChange={(evento) => onFiltroEstadoChange(evento.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los estados</option>
        <option value="Activo">Activo</option>
        <option value="Archivado">Archivado</option>
      </Select>
    </div>
  );
}
