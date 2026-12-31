import { RefreshCw, Search } from "lucide-react";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";
import FilterBar from "../../../shared/FilterBar";

export default function ControlAsistenciaFiltros({
  busqueda,
  onBusquedaChange,
  filtroRol,
  onFiltroRolChange,
  filtroEstado,
  onFiltroEstadoChange,
  fecha,
  onFechaChange,
  onRefrescar,
  actualizando,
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

      <Select
        value={filtroRol}
        onChange={(e) => onFiltroRolChange(e.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los roles</option>
        <option value="Administrador">Administrador</option>
        <option value="Practicante">Practicante</option>
      </Select>

      <Select
        value={filtroEstado}
        onChange={(e) => onFiltroEstadoChange(e.target.value)}
        className="sm:w-44"
      >
        <option value="">Todos los estados</option>
        <option value="SIN_ENTRADA">Sin entrada</option>
        <option value="TRABAJANDO">Trabajando</option>
        <option value="EN_BREAK">En descanso</option>
        <option value="FINALIZADO">Finalizado</option>
      </Select>

      <Input
        type="date"
        lang="es-PE"
        value={fecha}
        onChange={(e) => onFechaChange(e.target.value)}
        className="sm:w-44"
      />

      <button
        type="button"
        onClick={onRefrescar}
        disabled={actualizando}
        title="Actualizar"
        className="accion inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white dark:border-steel-750 dark:bg-steel-850 disabled:opacity-50"
      >
        <RefreshCw size={16} />
      </button>
    </FilterBar>
  );
}
