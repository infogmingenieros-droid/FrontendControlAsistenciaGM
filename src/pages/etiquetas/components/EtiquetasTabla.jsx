import {
  Archive,
  ArchiveRestore,
  Pencil,
  Tags,
  Trash2,
} from "lucide-react";

function EstadoBadge({ estado }) {
  const activo = estado === "Activo";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
        activo ? "text-emerald-400" : "text-steel-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          activo ? "bg-emerald-400" : "bg-steel-500"
        }`}
      />
      {estado}
    </span>
  );
}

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
  if (cargando && etiquetas.length === 0) {
    return (
      <div className="flex items-center justify-center px-4 py-16 text-sm text-steel-400">
        Cargando etiquetas...
      </div>
    );
  }

  if (etiquetas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-steel-400">
        <Tags size={28} />
        <span className="text-sm">No se encontraron etiquetas.</span>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-steel-800 text-xs text-steel-400">
              <th className="px-5 py-3 font-medium">Nombre</th>
              <th className="w-32 px-5 py-3 font-medium">Estado</th>
              <th className="w-28 px-5 py-3 font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {etiquetas.map((etiqueta) => (
              <tr
                key={etiqueta.id}
                className="border-b border-steel-800 text-sm text-steel-300 last:border-b-0 hover:bg-steel-850"
              >
                <td
                  className={`px-5 py-3.5 font-medium ${
                    etiqueta.estado === "Archivado"
                      ? "text-steel-400"
                      : "text-steel-50"
                  }`}
                >
                  {etiqueta.nombre}
                </td>
                <td className="px-5 py-3.5">
                  <EstadoBadge estado={etiqueta.estado} />
                </td>
                <td className="px-5 py-3.5">
                  <AccionesEtiqueta
                    etiqueta={etiqueta}
                    onEditar={onEditar}
                    onArchivar={onArchivar}
                    onRestaurar={onRestaurar}
                    onEliminar={onEliminar}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col divide-y divide-steel-800 md:hidden">
        {etiquetas.map((etiqueta) => (
          <div
            key={etiqueta.id}
            className="flex items-center justify-between gap-3 p-4"
          >
            <div className="min-w-0">
              <p
                className={`truncate text-sm font-medium ${
                  etiqueta.estado === "Archivado"
                    ? "text-steel-400"
                    : "text-steel-50"
                }`}
              >
                {etiqueta.nombre}
              </p>
              <div className="mt-1">
                <EstadoBadge estado={etiqueta.estado} />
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
        ))}
      </div>
    </>
  );
}
