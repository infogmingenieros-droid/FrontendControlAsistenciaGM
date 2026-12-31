import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";
import { useNuevaTarea } from "../hooks/useNuevaTarea";

export default function ModalTarea({ onCerrar, onGuardar }) {
  const { nombre, setNombre, guardando, guardar } = useNuevaTarea(onGuardar);

  return (
    <Form abierto titulo="Crear tarea" onCerrar={onCerrar}>
      <form onSubmit={guardar} className="flex flex-col">
        <div className="px-5 py-4">
          <Input
            label="Nombre"
            placeholder="Nombre de la tarea"
            required
            autoFocus
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 px-5 py-4 dark:border-steel-800 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={onCerrar}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={guardando || !nombre.trim()}
            className="w-full sm:w-auto"
          >
            {guardando ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
