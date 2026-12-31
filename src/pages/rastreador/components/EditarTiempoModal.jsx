import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";
import Textarea from "../../../shared/Textarea";
import { useEditarTiempo } from "../hooks/useEditarTiempo";

export default function EditarTiempoModal({ registro, onClose, onGuardado }) {
  const {
    inicio,
    setInicio,
    fin,
    setFin,
    descripcion,
    setDescripcion,
    motivo,
    setMotivo,
    guardando,
    guardar,
  } = useEditarTiempo(registro, onGuardado, onClose);

  return (
    <Form
      abierto
      titulo="Editar tiempo"
      onCerrar={onClose}
      className="max-w-lg"
    >
      <form onSubmit={guardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          <p className="m-0 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
            Esta acción quedará registrada en auditoría.
          </p>

          <Input
            label="Inicio"
            type="datetime-local"
            value={inicio}
            onChange={(evento) => setInicio(evento.target.value)}
          />

          <Input
            label="Fin"
            type="datetime-local"
            value={fin}
            onChange={(evento) => setFin(evento.target.value)}
          />

          <Input
            label="Descripción"
            value={descripcion}
            onChange={(evento) => setDescripcion(evento.target.value)}
          />

          <Textarea
            label="Motivo de la edición *"
            value={motivo}
            onChange={(evento) => setMotivo(evento.target.value)}
            placeholder="Ej: Usuario olvidó detener el timer al salir a almorzar"
            rows={3}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 px-5 py-4 dark:border-steel-800 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={guardando || motivo.trim().length < 10}
            className="w-full sm:w-auto"
          >
            {guardando ? "Guardando..." : "Guardar cambios"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
