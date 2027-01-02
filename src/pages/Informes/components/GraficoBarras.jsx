import { formatearDuracion } from "../hooks/useInformeSemanal";

export default function GraficoBarras({
  dias = [],
  total = 0,
  cargando = false,
}) {
  const maxSegundos = Math.max(...dias.map((d) => d.segundos), 1);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-mist-800 dark:bg-mist-900">
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4 dark:border-mist-800">
        <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-mist-50">
          Tiempo por día
        </h2>
        <p className="m-0 text-sm text-neutral-500 dark:text-mist-400">
          {cargando ? "Cargando..." : formatearDuracion(total)}
        </p>
      </div>
      <div className="p-5">
        {dias.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-neutral-500 dark:text-mist-400">
            Sin datos en este periodo.
          </div>
        ) : (
          <div className="flex h-64 items-end gap-3">
            {dias.map((d) => {
              const altura = (d.segundos / maxSegundos) * 100;
              return (
                <div
                  key={d.fecha}
                  className="flex h-full min-w-0 flex-1 flex-col items-center gap-2"
                >
                  <span className="text-xs text-neutral-500 dark:text-mist-400">
                    {d.segundos > 0
                      ? formatearDuracion(d.segundos)
                      : "00:00:00"}
                  </span>
                  <div className="flex w-full max-w-20 flex-1 items-end rounded-md border border-neutral-200 bg-neutral-50 dark:border-mist-800 dark:bg-mist-950">
                    <div
                      className="w-full rounded-sm bg-sky-500"
                      style={{
                        height: `${altura}%`,
                        minHeight: d.segundos > 0 ? "2px" : "0px",
                      }}
                    />
                  </div>
                  <span className="text-xs text-neutral-500 dark:text-mist-400">
                    {d.dia}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
