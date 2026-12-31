import { Pencil, Trash2, Users } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../shared/table/Table";
import { TableSkeletonRows } from "../../../shared/table/TableSkeleton";

const ESTADO_VARIANTE = {
  ACTIVO: "success",
  INACTIVO: "neutral",
  INVITADO: "warning",
};

function Acciones({ miembro, onEditar, onEliminar }) {
  return (
    <div className="flex items-center justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(miembro)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>
      <button
        type="button"
        onClick={() => onEliminar(miembro)}
        title="Eliminar"
        className="accion"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function EquipoTabla({
  miembros = [],
  cargando = false,
  onEditar,
  onEliminar,
}) {
  const cargandoInicial = cargando && miembros.length === 0;
  const sinDatos = !cargandoInicial && miembros.length === 0;

  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Nombre</TableHeader>
              <TableHeader>Correo</TableHeader>
              <TableHeader>Rol</TableHeader>
              <TableHeader>Estado</TableHeader>
              <TableHeader>Acciones</TableHeader>
            </TableRow>
          </TableHead>
          {cargandoInicial ? (
            <TableBody hover={false}>
              <TableSkeletonRows columnas={5} filas={5} />
            </TableBody>
          ) : sinDatos ? (
            <TableBody hover={false}>
              <TableRow>
                <TableCell colSpan={5} className="py-0">
                  <EmptyState icono={<Users size={28} />} titulo="No se encontraron miembros." />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {miembros.map((miembro) => (
                <TableRow key={miembro.id}>
                  <TableCell>
                    <span className="block truncate font-medium text-neutral-900 dark:text-steel-50">
                      {miembro.nombre}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="block truncate text-neutral-500 dark:text-steel-400">
                      {miembro.correo}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge>{miembro.rol}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={ESTADO_VARIANTE[miembro.estado] || "neutral"}>
                      {miembro.estado}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Acciones
                      miembro={miembro}
                      onEditar={onEditar}
                      onEliminar={onEliminar}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white md:hidden dark:border-steel-800 dark:bg-steel-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-steel-800">
          {cargandoInicial ? (
            Array.from({ length: 4 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-3 p-4">
                <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-28 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-steel-800" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState icono={<Users size={28} />} titulo="No se encontraron miembros." />
          ) : (
            miembros.map((miembro) => (
              <div key={miembro.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
                      {miembro.nombre}
                    </p>
                    <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-steel-400">
                      {miembro.correo}
                    </p>
                  </div>
                  <Badge variant={ESTADO_VARIANTE[miembro.estado] || "neutral"}>
                    {miembro.estado}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Badge>{miembro.rol}</Badge>
                  <Acciones
                    miembro={miembro}
                    onEditar={onEditar}
                    onEliminar={onEliminar}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
