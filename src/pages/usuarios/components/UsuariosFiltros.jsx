import { Search } from "lucide-react";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function UsuariosFiltros({
  filtroRol,
  onFiltroRolChange,
  busqueda,
  onBusquedaChange,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex-1">
        <Input
          icon={<Search size={16} />}
          type="text"
          value={busqueda}
          onChange={(evento) => onBusquedaChange(evento.target.value)}
          placeholder="Buscar por nombre, apellido o correo"
        />
      </div>
      <Select
        value={filtroRol}
        onChange={(evento) => onFiltroRolChange(evento.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los roles</option>
        <option value="ADMINISTRADOR">Administrador</option>
        <option value="PRACTICANTE">Practicante</option>
      </Select>
    </div>
  );
}
