import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useModoOscuro } from "../hooks/useModoOscuro";

const COLORES = [
  "#6fa3be",
  "#7fb3a1",
  "#d2a86a",
  "#d08a8a",
  "#9a8ec0",
  "#8fa0ad",
];

function formatoTiempo(seg = 0) {
  const h = Math.floor(seg / 3600);
  const m = Math.floor((seg % 3600) / 60);
  const s = seg % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

function TooltipDonut({ active, payload }) {
  if (!active || !payload?.length) return null;
  const dato = payload[0];
  return (
    <div className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs dark:border-mist-700 dark:bg-mist-900">
      <p className="m-0 text-neutral-500 dark:text-mist-400">{dato.name}</p>
      <p className="m-0 mt-1 font-medium text-neutral-900 dark:text-mist-100">
        {formatoTiempo(dato.value)}
      </p>
    </div>
  );
}

export default function PanelDonut({ datos = [], total = 0 }) {
  const oscuro = useModoOscuro();
  const dataChart = datos.map((d, i) => ({
    name: d.nombre,
    value: d.segundos,
    color: COLORES[i % COLORES.length],
  }));
  const colorBorde = oscuro ? "#1a2832" : "#ffffff";

  return (
    <div className="flex flex-col rounded-xl border border-neutral-200 bg-white p-5 dark:border-mist-800 dark:bg-mist-900">
      <div className="mb-4">
        <h2 className="m-0 text-sm font-medium text-neutral-800 dark:text-mist-100">
          Distribución por proyecto
        </h2>
      </div>

      {dataChart.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-sm text-neutral-500 dark:text-mist-400">
          Sin registros en este periodo.
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center gap-5">
          <div className="relative h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataChart}
                  dataKey="value"
                  innerRadius={62}
                  outerRadius={82}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={3}
                  stroke={colorBorde}
                  strokeWidth={3}
                  cornerRadius={4}
                >
                  {dataChart.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<TooltipDonut />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-medium text-neutral-900 dark:text-mist-100">
                {formatoTiempo(total)}
              </span>
              <span className="mt-0.5 text-xs text-neutral-400 dark:text-mist-500">
                Total
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2.5">
            {dataChart.map((d, i) => {
              const porcentaje = total
                ? ((d.value / total) * 100).toFixed(1)
                : "0.0";
              return (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    <span className="truncate text-neutral-600 dark:text-mist-300">
                      {d.name}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-neutral-400 dark:text-mist-400">
                    <span>{formatoTiempo(d.value)}</span>
                    <span className="w-11 text-right text-neutral-500 dark:text-mist-300">
                      {porcentaje}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
