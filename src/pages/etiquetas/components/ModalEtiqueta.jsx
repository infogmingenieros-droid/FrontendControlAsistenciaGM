import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";

export default function ModalEtiqueta({
  abierto,
  etiquetaEditando,
  nombre,
  guardando,
  onCambiarNombre,
  onGuardar,
  onCerrar,
}) {
  return (
    <Form
      abierto={abierto}
      titulo={etiquetaEditando ? "Editar etiqueta" : "Nueva etiqueta"}
      onCerrar={onCerrar}
    >
      <form onSubmit={onGuardar} className="flex flex-col">
        <div className="px-5 py-4">
          <Input
            label="Nombre"
            placeholder="Nombre de la etiqueta"
            required
            value={nombre}
            onChange={(evento) => onCambiarNombre(evento.target.value)}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-steel-800 px-5 py-4 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={onCerrar}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={guardando}
            className="w-full sm:w-auto"
          >
            {guardando ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
