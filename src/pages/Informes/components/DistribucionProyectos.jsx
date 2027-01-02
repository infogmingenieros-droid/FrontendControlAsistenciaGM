import { formatearDuracion } from "../hooks/useInformeSemanal";

const COLORES = [
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#64748b",
];

function Donut({ datos, total }) {
  if (!datos.length || total === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-neutral-500 dark:text-mist-400">
        Sin datos
      </div>
    );
  }

  const radio = 80;
  const grosor = 28;
  const cx = 100;
  const cy = 100;
  const circunferencia = 2 * Math.PI * radio;

  return (
    <div className="relative mx-auto h-48 w-48">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        {datos.map((d, i) => {
          const pct = d.segundos / total;
          const dash = pct * circunferencia;
          const gap = circunferencia - dash;
          const offset = datos
            .slice(0, i)
            .reduce(
              (acc, item) => acc + (item.segundos / total) * circunferencia,
              0,
            );
          const color = d.color || COLORES[i % COLORES.length];
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={radio}
              fill="none"
              stroke={color}
              strokeWidth={grosor}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${cx} ${cy})`}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-medium text-neutral-800 dark:text-mist-100">
        {formatearDuracion(total)}
      </div>
    </div>
  );
}

export default function DistribucionProyectos({ proyectos = [], total = 0 }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-mist-800 dark:bg-mist-900">
      <div className="border-b border-neutral-200 px-5 py-4 dark:border-mist-800">
        <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-mist-50">
          Distribución por proyecto
        </h2>
      </div>
      <div className="flex flex-col gap-5 p-5">
        <Donut datos={proyectos} total={total} />

        <div className="flex flex-col gap-3">
          {proyectos.length === 0 && (
            <p className="m-0 text-sm text-neutral-500 dark:text-mist-400">
              Sin proyectos en este periodo.
            </p>
          )}
          {proyectos.map((p, i) => {
            const pct = total > 0 ? Math.round((p.segundos / total) * 100) : 0;
            const color = p.color || COLORES[i % COLORES.length];
            return (
              <div
                key={`${p.nombre}-${i}`}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="truncate text-sm text-neutral-700 dark:text-mist-200">
                    {p.nombre}
                  </span>
                </div>
                <span className="text-xs text-neutral-500 dark:text-mist-400">
                  {formatearDuracion(p.segundos)} · {pct}%
                </span>
                <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-neutral-100 dark:bg-mist-800">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
