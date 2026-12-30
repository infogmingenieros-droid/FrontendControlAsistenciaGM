import { formatoTiempo } from "../utils/formato";

export default function Timer({ segundos, activo }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          activo ? "bg-emerald-400" : "bg-steel-600"
        }`}
      />
      <span className="min-w-20 text-center font-mono text-base font-medium text-steel-50">
        {formatoTiempo(segundos)}
      </span>
    </div>
  );
}
