import { Search, Tag } from "lucide-react";
import Input from "../../../shared/Input";
import { useSelectorEtiqueta } from "../hooks/useSelectorEtiqueta";

export default function EtiquetaSelector({
  etiquetas,
  seleccionadas,
  onCambiarSeleccionadas,
  bloqueado,
}) {
  const {
    contenedorRef,
    abierto,
    alternarPanel,
    busqueda,
    setBusqueda,
    filtradas,
    alternarEtiqueta,
  } = useSelectorEtiqueta({
    etiquetas,
    seleccionadas,
    onCambiarSeleccionadas,
    bloqueado,
  });

  const visibles = seleccionadas.slice(0, 2);
  const ocultas = seleccionadas.slice(2);

  return (
    <div
      ref={contenedorRef}
      className="relative flex min-w-0 items-center gap-1.5"
    >
      {visibles.map((etiqueta) => (
        <span
          key={etiqueta.id}
          title={etiqueta.nombre}
          className="inline-flex h-7 max-w-28 items-center rounded-md border border-neutral-200 bg-neutral-100 px-2 text-xs text-neutral-700 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-300"
        >
          <span className="truncate">{etiqueta.nombre}</span>
        </span>
      ))}

      {ocultas.length > 0 && (
        <span
          title={ocultas.map((etiqueta) => etiqueta.nombre).join(", ")}
          className="inline-flex h-7 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 px-2 text-xs font-medium text-neutral-700 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-300"
        >
          +{ocultas.length}
        </span>
      )}

      {(seleccionadas.length === 0 || !bloqueado) && (
        <button
          type="button"
          onClick={alternarPanel}
          disabled={bloqueado}
          title="Etiquetas"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-60 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-400 dark:hover:bg-steel-750 dark:hover:text-steel-100"
        >
          <Tag size={16} />
        </button>
      )}

      {abierto && (
        <div className="fixed inset-x-4 top-24 z-40 flex max-h-96 flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-3 dark:border-steel-800 dark:bg-steel-900 md:absolute md:inset-x-auto md:right-0 md:top-full md:mt-2 md:w-72">
          <Input
            icon={<Search size={16} />}
            placeholder="Buscar etiquetas"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            {filtradas.map((etiqueta) => (
              <label
                key={etiqueta.id}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-steel-300 dark:hover:bg-steel-850"
              >
                <input
                  type="checkbox"
                  checked={seleccionadas.some(
                    (item) => item.id === etiqueta.id,
                  )}
                  onChange={() => alternarEtiqueta(etiqueta)}
                  className="h-4 w-4 cursor-pointer accent-sky-500"
                />
                <span className="truncate" title={etiqueta.nombre}>
                  {etiqueta.nombre}
                </span>
              </label>
            ))}

            {filtradas.length === 0 && (
              <span className="px-2 py-6 text-center text-sm text-neutral-500 dark:text-steel-400">
                Sin etiquetas
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
