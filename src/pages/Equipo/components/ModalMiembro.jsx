import Button from "../../../shared/Button";
import Form from "../../../shared/Form";
import Input from "../../../shared/Input";
import Select from "../../../shared/Select";

export default function ModalMiembro({
  abierto,
  miembroEditando,
  form,
  guardando,
  onCerrar,
  onCambiarCampo,
  onGuardar,
}) {
  return (
    <Form
      abierto={abierto}
      titulo={miembroEditando ? "Editar miembro" : "Nuevo miembro"}
      onCerrar={onCerrar}
      className="max-w-lg"
    >
      <form onSubmit={onGuardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          {!miembroEditando ? (
            <Input
              label="Correo del usuario *"
              type="email"
              placeholder="correo@ejemplo.com"
              value={form.email}
              onChange={(e) => onCambiarCampo("email", e.target.value)}
              required
            />
          ) : (
            <>
              <Input
                label="Nombre"
                type="text"
                value={miembroEditando.nombre}
                disabled
              />
              <Input
                label="Correo"
                type="text"
                value={miembroEditando.correo}
                disabled
              />
            </>
          )}

          <Select
            label="Rol"
            value={form.tipo_usuario}
            onChange={(e) => onCambiarCampo("tipo_usuario", e.target.value)}
          >
            <option value="MIEMBRO">Miembro</option>
            <option value="ADMINISTRACION">Administración</option>
          </Select>

          <Select
            label="Estado"
            value={form.estado}
            onChange={(e) => onCambiarCampo("estado", e.target.value)}
          >
            <option value="ACTIVO">Activo</option>
            <option value="INACTIVO">Inactivo</option>
            <option value="INVITADO">Invitado</option>
          </Select>

          <Input
            label="Clave temporal (opcional)"
            type="text"
            placeholder="Dejar vacío para no cambiar"
            value={form.clave_temp}
            onChange={(e) => onCambiarCampo("clave_temp", e.target.value)}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-mist-800 px-5 py-4 sm:flex-row sm:justify-end">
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
              : miembroEditando
                ? "Guardar cambios"
                : "Agregar miembro"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
