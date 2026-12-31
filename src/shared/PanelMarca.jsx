import { Quote } from "lucide-react";
import fondo from "../assets/bg-login.webp";
import { useTheme } from "../hooks/useTheme";

export default function PanelMarca() {
  const { isDark } = useTheme();
  return (
    <aside className="relative hidden w-1/2 shrink-0 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-steel-900 lg:block">
      <img
        src={fondo}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${isDark ? "opacity-60 contrast-120" : "saturate-130"}`}
      />
      {isDark && (
        <div className="pointer-events-none absolute inset-0 bg-sky-800/60 mix-blend-multiply" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-steel-950/50 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-8 lg:p-12">
        <Quote
          size={28}
          className="mb-3 text-steel-100 dark:text-steel-300"
          fill="currentColor"
          stroke="none"
        />
        <p className="m-0 max-w-2xl text-2xl text-steel-100 dark:text-steel-300">
          De la jornada registrada al informe final: transforma tus horas por
          proyecto y tarea en métricas claras y confiables, y mantén la
          asistencia de tu equipo trazable y siempre al día.
        </p>
      </div>
    </aside>
  );
}
