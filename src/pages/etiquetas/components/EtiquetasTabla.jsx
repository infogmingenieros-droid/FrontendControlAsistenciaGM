import { Archive, ArchiveRestore, Pencil, Tags, Trash2 } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../shared/table/Table";

function AccionesEtiqueta({
  etiqueta,
  onEditar,
  onArchivar,
  onRestaurar,
  onEliminar,
}) {
  return (
    <div className="flex items-center justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(etiqueta)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>

      {etiqueta.estado === "Activo" ? (
        <button
          type="button"
          onClick={() => onArchivar(etiqueta)}
          title="Archivar"
          className="accion"
        >
          <Archive size={16} />
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={() => onRestaurar(etiqueta)}
            title="Restaurar"
            className="accion"
          >
            <ArchiveRestore size={16} />
          </button>
          <button
            type="button"
            onClick={() => onEliminar(etiqueta)}
            title="Eliminar"
            className="accion"
          >
            <Trash2 size={16} />
          </button>
        </>
      )}
    </div>
  );
}

export default function EtiquetasTabla({
  etiquetas = [],
  cargando = false,
  onEditar,
  onArchivar,
  onRestaurar,
  onEliminar,
}) {
  const cargandoInicial = cargando && etiquetas.length === 0;
  const sinDatos = !cargandoInicial && etiquetas.length === 0;

  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader className="w-full">Nombre</TableHeader>
              <TableHeader>Estado</TableHeader>
              <TableHeader>Acciones</TableHeader>
            </TableRow>
          </TableHead>
          {cargandoInicial ? (
            <TableBody hover={false}>
              {Array.from({ length: 5 }).map((_, fila) => (
                <TableRow key={fila}>
                  {Array.from({ length: 3 }).map((_, columna) => (
                    <TableCell key={columna}>
                      <div className="h-4 w-full rounded bg-neutral-100 dark:bg-steel-850" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          ) : sinDatos ? (
            <TableBody hover={false}>
              <TableRow>
                <TableCell colSpan={3} className="py-0">
                  <EmptyState
                    icono={<Tags size={28} />}
                    titulo="No se encontraron etiquetas."
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {etiquetas.map((etiqueta) => (
                <TableRow key={etiqueta.id}>
                  <TableCell>
                    <span
                      className={`font-medium ${
                        etiqueta.estado === "Archivado"
                          ? "text-neutral-400 dark:text-steel-400"
                          : "text-neutral-900 dark:text-steel-50"
                      }`}
                    >
                      {etiqueta.nombre}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        etiqueta.estado === "Activo" ? "success" : "neutral"
                      }
                    >
                      {etiqueta.estado}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <AccionesEtiqueta
                      etiqueta={etiqueta}
                      onEditar={onEditar}
                      onArchivar={onArchivar}
                      onRestaurar={onRestaurar}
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
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-steel-800" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<Tags size={28} />}
              titulo="No se encontraron etiquetas."
            />
          ) : (
            etiquetas.map((etiqueta) => (
              <div
                key={etiqueta.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <p
                    className={`m-0 truncate text-sm font-medium ${
                      etiqueta.estado === "Archivado"
                        ? "text-neutral-400 dark:text-steel-400"
                        : "text-neutral-900 dark:text-steel-50"
                    }`}
                  >
                    {etiqueta.nombre}
                  </p>
                  <div className="mt-1">
                    <Badge
                      variant={
                        etiqueta.estado === "Activo" ? "success" : "neutral"
                      }
                    >
                      {etiqueta.estado}
                    </Badge>
                  </div>
                </div>
                <AccionesEtiqueta
                  etiqueta={etiqueta}
                  onEditar={onEditar}
                  onArchivar={onArchivar}
                  onRestaurar={onRestaurar}
                  onEliminar={onEliminar}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
