import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useModoOscuro } from "../hooks/useModoOscuro";

const formatearDuracion = (segundos = 0) => {
  if (!segundos || segundos < 0) return "0s";
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segs = segundos % 60;
  if (horas === 0 && minutos === 0) return `${segs}s`;
  if (horas === 0)
    return segs > 0 ? `${minutos} min ${segs}s` : `${minutos} min`;
  return minutos > 0 ? `${horas}h ${minutos}min` : `${horas}h`;
};

function TooltipBarras({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs dark:border-mist-700 dark:bg-mist-900">
      <p className="m-0 text-neutral-500 dark:text-mist-400">{label}</p>
      <p className="m-0 mt-1 font-medium text-neutral-900 dark:text-mist-100">
        {formatearDuracion(payload[0].payload.segundos)}
      </p>
    </div>
  );
}

export default function PanelGraficoBarras({ datos = [] }) {
  const oscuro = useModoOscuro();
  const data = datos.map((d) => ({
    dia: d.dia,
    horas: +(d.segundos / 3600).toFixed(2),
    segundos: d.segundos,
  }));

  const colorEje = oscuro ? "#7b8f9e" : "#9aa6b2";
  const colorGrilla = oscuro ? "#23313d" : "#edf0f3";
  const colorBarra = oscuro ? "#7eb6cf" : "#5f96b3";
  const colorCursor = oscuro
    ? "rgba(148, 163, 184, 0.06)"
    : "rgba(15, 23, 42, 0.04)";

  return (
    <div className="flex flex-col rounded-xl border border-neutral-200 bg-white p-5 dark:border-mist-800 dark:bg-mist-900">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="m-0 text-sm font-medium text-neutral-800 dark:text-mist-100">
          Actividad por día
        </h2>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <CartesianGrid vertical={false} stroke={colorGrilla} />
            <XAxis
              dataKey="dia"
              tick={{ fontSize: 12, fill: colorEje }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              tick={{ fontSize: 11, fill: colorEje }}
              tickFormatter={(v) => `${v.toFixed(1)}h`}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              width={42}
            />
            <Tooltip
              cursor={{ fill: colorCursor }}
              content={<TooltipBarras />}
            />
            <Bar
              dataKey="horas"
              fill={colorBarra}
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
