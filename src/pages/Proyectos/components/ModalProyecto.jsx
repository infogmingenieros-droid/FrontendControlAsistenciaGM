import Button from "../../../shared/Button";
import Form from "../../../shared/Form";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";
import Textarea from "../../../shared/Textarea";

const COLORES = [
  "#10b981",
  "#0ea5e9",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#64748b",
];

export default function ModalProyecto({
  abierto,
  proyectoEditando,
  formData,
  clientes = [],
  onCambiarCampo,
  onGuardar,
  onCerrar,
}) {
  return (
    <Form
      abierto={abierto}
      titulo={proyectoEditando ? "Editar proyecto" : "Nuevo proyecto"}
      onCerrar={onCerrar}
      className="max-w-lg"
    >
      <form onSubmit={onGuardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          <Input
            label="Nombre"
            type="text"
            required
            value={formData.nombre}
            onChange={(e) => onCambiarCampo("nombre", e.target.value)}
            placeholder="Nombre del proyecto"
          />

          <Textarea
            label="Descripción"
            value={formData.descripcion}
            onChange={(e) => onCambiarCampo("descripcion", e.target.value)}
            placeholder="Descripción breve"
            rows={3}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Cliente"
              value={formData.cliente_id}
              onChange={(e) => onCambiarCampo("cliente_id", e.target.value)}
            >
              <option value="">Sin cliente</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>

            <div className="flex flex-col gap-1.5">
              <span className="text-sm text-steel-300">Color</span>
              <div className="flex h-9 items-center gap-2.5">
                {COLORES.map((color) => {
                  const activo = formData.color === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onCambiarCampo("color", color)}
                      title={color}
                      className={`h-6 w-6 cursor-pointer rounded-full border-0 ${
                        activo
                          ? "ring-2 ring-steel-100 ring-offset-2 ring-offset-steel-900"
                          : "ring-1 ring-steel-700 hover:ring-steel-500"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-steel-800 px-5 py-4 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            type="button"
            onClick={onCerrar}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button type="submit" className="w-full sm:w-auto">
            Guardar
          </Button>
        </div>
      </form>
    </Form>
  );
}
