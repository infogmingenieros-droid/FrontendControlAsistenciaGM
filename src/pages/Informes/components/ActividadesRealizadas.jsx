import { formatearDuracion } from "../hooks/useInformeSemanal";

export default function ActividadesRealizadas({ actividades = [] }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900">
      <div className="border-b border-neutral-200 px-5 py-4 dark:border-steel-800">
        <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-steel-50">
          Actividades realizadas
        </h2>
      </div>

      {actividades.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-neutral-500 dark:text-steel-400">
          Sin actividades en este periodo.
        </div>
      ) : (
        <div className="divide-y divide-neutral-200 dark:divide-steel-800">
          {actividades.map((a, i) => (
            <div key={`${a.nombre}-${i}`} className="flex items-center justify-between gap-4 px-5 py-3">
              <div className="min-w-0">
                <p className="m-0 truncate text-sm font-medium text-neutral-800 dark:text-steel-100">
                  {a.nombre}
                </p>
                <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-steel-400">
                  {a.proyecto}
                </p>
              </div>
              <span className="shrink-0 text-sm text-neutral-700 dark:text-steel-200">
                {formatearDuracion(a.segundos)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
