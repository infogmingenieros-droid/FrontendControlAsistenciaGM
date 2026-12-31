import { Search } from "lucide-react";
import FilterBar from "../../../shared/FilterBar";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function EquipoFiltros({
  busqueda,
  onBusquedaChange,
  estadoFiltro,
  onEstadoChange,
  rolFiltro,
  onRolChange,
}) {
  return (
    <FilterBar>
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(e) => onBusquedaChange(e.target.value)}
          placeholder="Buscar por nombre o correo"
        />
      </div>
      <Select value={estadoFiltro} onChange={(e) => onEstadoChange(e.target.value)} className="sm:w-40">
        <option value="">Todos los estados</option>
        <option value="ACTIVO">Activo</option>
        <option value="INACTIVO">Inactivo</option>
        <option value="INVITADO">Invitado</option>
      </Select>
      <Select value={rolFiltro} onChange={(e) => onRolChange(e.target.value)} className="sm:w-44">
        <option value="">Todos los roles</option>
        <option value="ADMINISTRACION">Administración</option>
        <option value="MIEMBRO">Miembro</option>
      </Select>
    </FilterBar>
  );
}
