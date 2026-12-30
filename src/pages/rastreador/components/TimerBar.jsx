import { Activity } from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import EtiquetaSelector from "./EtiquetaSelector";
import ProjectSelector from "./ProjectSelector";
import Timer from "./Timer";

export default function TimerBar({
  actividad,
  onCambiarActividad,
  activo,
  segundos,
  proyecto,
  onCambiarProyecto,
  tarea,
  onCambiarTarea,
  etiquetas,
  etiquetasSeleccionadas,
  onCambiarEtiquetas,
  onIniciar,
  onDetener,
  bloqueado,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-steel-800 bg-steel-900 p-3">
      <div className="w-full min-w-0 md:w-auto md:min-w-48 md:flex-1">
        <Input
          icon={<Activity size={16} />}
          type="text"
          placeholder="¿En qué estás trabajando?"
          value={actividad}
          disabled={bloqueado}
          onChange={(evento) => onCambiarActividad(evento.target.value)}
        />
      </div>

      <ProjectSelector
        proyecto={proyecto}
        onCambiarProyecto={onCambiarProyecto}
        tarea={tarea}
        onCambiarTarea={onCambiarTarea}
        bloqueado={bloqueado}
      />

      <EtiquetaSelector
        key={bloqueado ? "bloqueado" : "editable"}
        etiquetas={etiquetas}
        seleccionadas={etiquetasSeleccionadas}
        onCambiarSeleccionadas={onCambiarEtiquetas}
        bloqueado={bloqueado}
      />

      <div className="ml-auto flex items-center gap-3">
        <Timer segundos={segundos} activo={activo} />
        <Button
          onClick={activo ? onDetener : onIniciar}
          className={`w-28 ${
            activo
              ? "border-red-600! bg-red-600! text-white! hover:bg-red-500!"
              : ""
          }`}
        >
          {activo ? "Detener" : "Iniciar"}
        </Button>
      </div>
    </div>
  );
}
