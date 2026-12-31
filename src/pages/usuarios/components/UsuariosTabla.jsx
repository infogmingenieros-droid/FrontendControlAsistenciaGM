import { Pencil, UserCheck, UserX, Users } from "lucide-react";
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

const ROLES = {
  ADMINISTRADOR: "Administrador",
  ADMINISTRACION: "Administración",
  PRACTICANTE: "Practicante",
};

function AccionesUsuario({ usuario, onEditar, onAlternarActivo }) {
  const etiquetaEstado = usuario.activo ? "Desactivar" : "Activar";

  return (
    <div className="flex items-start justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(usuario)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>
      <button
        type="button"
        onClick={() => onAlternarActivo(usuario)}
        title={etiquetaEstado}
        className="accion"
      >
        {usuario.activo ? <UserX size={16} /> : <UserCheck size={16} />}
      </button>
    </div>
  );
}

export default function UsuariosTabla({
  usuarios = [],
  cargando = false,
  onEditar,
  onAlternarActivo,
}) {
  const cargandoInicial = cargando && usuarios.length === 0;
  const sinDatos = !cargandoInicial && usuarios.length === 0;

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
                  <EmptyState icono={<Users size={28} />} titulo="No se encontraron usuarios." />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {usuarios.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell>
                    <span className="font-medium text-neutral-900 dark:text-steel-50">
                      {usuario.nombre}
                    </span>{" "}
                    <span className="text-neutral-700 dark:text-steel-200">{usuario.apellido}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-neutral-500 dark:text-steel-400">{usuario.email}</span>
                  </TableCell>
                  <TableCell>
                    <Badge>{ROLES[usuario.rol] || usuario.rol}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={usuario.activo ? "success" : "neutral"}>
                      {usuario.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <AccionesUsuario
                      usuario={usuario}
                      onEditar={onEditar}
                      onAlternarActivo={onAlternarActivo}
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
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-28 rounded bg-neutral-200 dark:bg-steel-800" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState icono={<Users size={28} />} titulo="No se encontraron usuarios." />
          ) : (
            usuarios.map((usuario) => (
              <div key={usuario.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
                      {usuario.nombre} {usuario.apellido}
                    </p>
                    <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-steel-400">
                      {usuario.email}
                    </p>
                  </div>
                  <Badge variant={usuario.activo ? "success" : "neutral"}>
                    {usuario.activo ? "Activo" : "Inactivo"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Badge>{ROLES[usuario.rol] || usuario.rol}</Badge>
                  <AccionesUsuario
                    usuario={usuario}
                    onEditar={onEditar}
                    onAlternarActivo={onAlternarActivo}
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
