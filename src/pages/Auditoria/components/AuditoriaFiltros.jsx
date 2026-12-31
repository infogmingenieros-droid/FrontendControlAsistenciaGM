import Button from "../../../shared/Button";
import FilterBar from "../../../shared/FilterBar";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function AuditoriaFiltros({
  filtros,
  usuarios = [],
  onCambio,
  onLimpiar,
}) {
  return (
    <FilterBar>
      <Select
        className="w-full sm:w-44"
        value={filtros.usuario_id}
        onChange={(e) => onCambio("usuario_id", e.target.value)}
        title="Filtrar por usuario"
      >
        <option value="">Usuario</option>
        {usuarios.map((u) => (
          <option key={u.id} value={u.id}>
            {u.nombre} {u.apellido}
          </option>
        ))}
      </Select>

      <Select
        className="w-full sm:w-40"
        value={filtros.accion}
        onChange={(e) => onCambio("accion", e.target.value)}
        title="Filtrar por acción"
      >
        <option value="">Acción</option>
        <option value="CREAR">Crear</option>
        <option value="EDITAR">Editar</option>
        <option value="ELIMINAR">Eliminar</option>
        <option value="ASIGNAR">Asignar</option>
        <option value="REMOVER">Remover</option>
        <option value="ARCHIVAR">Archivar</option>
        <option value="DESARCHIVAR">Desarchivar</option>
        <option value="DESACTIVAR">Desactivar</option>
        <option value="ACTIVAR">Activar</option>
      </Select>

      <Select
        className="w-full sm:w-40"
        value={filtros.entidad}
        onChange={(e) => onCambio("entidad", e.target.value)}
        title="Filtrar por módulo"
      >
        <option value="">Módulo</option>
        <option value="PROYECTO">Proyecto</option>
        <option value="TAREA">Tarea</option>
        <option value="USUARIO">Usuario</option>
        <option value="MIEMBRO">Miembro</option>
        <option value="CLIENTE">Cliente</option>
        <option value="ETIQUETA">Etiqueta</option>
        <option value="TIEMPO">Tiempo</option>
      </Select>

      <div className="flex w-full items-center gap-2 sm:w-auto">
        <span className="block min-w-0 flex-1 sm:w-36 sm:flex-none">
          <Input
            type="date"
            value={filtros.fecha_inicio}
            onChange={(e) => onCambio("fecha_inicio", e.target.value)}
            title="Fecha desde"
          />
        </span>
        <span className="text-xs text-neutral-400 dark:text-steel-500">a</span>
        <span className="block min-w-0 flex-1 sm:w-36 sm:flex-none">
          <Input
            type="date"
            value={filtros.fecha_fin}
            onChange={(e) => onCambio("fecha_fin", e.target.value)}
            title="Fecha hasta"
          />
        </span>
      </div>

      <div className="sm:ml-auto">
        <Button variant="secondary" type="button" onClick={onLimpiar}>
          Limpiar
        </Button>
      </div>
    </FilterBar>
  );
}
