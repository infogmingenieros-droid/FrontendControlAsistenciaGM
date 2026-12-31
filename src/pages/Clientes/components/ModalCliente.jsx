import Button from "../../../shared/Button";
import Form from "../../../shared/Form";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function ModalCliente({
  abierto,
  clienteEditando,
  form,
  guardando,
  onCerrar,
  onCambiarCampo,
  onGuardar,
}) {
  return (
    <Form
      abierto={abierto}
      titulo={clienteEditando ? "Editar cliente" : "Nuevo cliente"}
      onCerrar={onCerrar}
      className="max-w-lg"
    >
      <form onSubmit={onGuardar} className="flex flex-col">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-5 py-4">
          <Input
            label="Nombre"
            placeholder="Nombre del cliente"
            value={form.nombre}
            onChange={(e) => onCambiarCampo("nombre", e.target.value)}
            required
          />
          <Input
            label="Email"
            placeholder="correo@ejemplo.com"
            value={form.email}
            onChange={(e) => onCambiarCampo("email", e.target.value)}
          />
          <Input
            label="Destinatario en copia"
            placeholder="cc@ejemplo.com"
            value={form.cc}
            onChange={(e) => onCambiarCampo("cc", e.target.value)}
          />
          <Input
            label="Dirección"
            placeholder="Dirección"
            value={form.direccion}
            onChange={(e) => onCambiarCampo("direccion", e.target.value)}
          />
          <Input
            label="Nota"
            placeholder="Nota interna"
            value={form.nota}
            onChange={(e) => onCambiarCampo("nota", e.target.value)}
          />
          <Select
            label="Moneda"
            value={form.moneda}
            onChange={(e) => onCambiarCampo("moneda", e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="PEN">PEN</option>
            <option value="EUR">EUR</option>
          </Select>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 px-5 py-4 sm:flex-row sm:justify-end dark:border-steel-800">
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
            {guardando
              ? "Guardando..."
              : clienteEditando
                ? "Guardar cambios"
                : "Crear cliente"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
