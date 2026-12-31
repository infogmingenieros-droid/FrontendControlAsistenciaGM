import { Eye, EyeOff, Trash2 } from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";
import Select from "../../../shared/Select";

export default function ModalUsuario({
  abierto,
  usuarioEditando,
  formData,
  guardando,
  mostrarPassword,
  onCambiarCampo,
  onAlternarPassword,
  onGuardar,
  onCerrar,
  onEliminar,
}) {
  return (
    <Form
      abierto={abierto}
      titulo={usuarioEditando ? "Editar usuario" : "Nuevo usuario"}
      onCerrar={onCerrar}
      className="max-w-lg"
    >
      <form onSubmit={onGuardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              variante="oscuro"
              label="Nombre"
              placeholder="Ej. Juan"
              required
              value={formData.nombre}
              onChange={(evento) =>
                onCambiarCampo("nombre", evento.target.value)
              }
            />
            <Input
              variante="oscuro"
              label="Apellido"
              placeholder="Ej. Pérez"
              required
              value={formData.apellido}
              onChange={(evento) =>
                onCambiarCampo("apellido", evento.target.value)
              }
            />
          </div>

          <Input
            variante="oscuro"
            label="Correo electrónico"
            type="email"
            placeholder="correo@ejemplo.com"
            required
            value={formData.email}
            onChange={(evento) => onCambiarCampo("email", evento.target.value)}
          />

          <Input
            variante="oscuro"
            label={usuarioEditando ? "Nueva contraseña" : "Contraseña"}
            type={mostrarPassword ? "text" : "password"}
            placeholder={
              usuarioEditando
                ? "Dejar en blanco para no cambiar"
                : "Contraseña inicial"
            }
            required={!usuarioEditando}
            value={formData.password}
            onChange={(evento) =>
              onCambiarCampo("password", evento.target.value)
            }
            iconoDerecho={
              <button
                type="button"
                onClick={onAlternarPassword}
                title={
                  mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="accion"
              >
                {mostrarPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          <Select
            variante="oscuro"
            label="Rol"
            value={formData.rol}
            onChange={(evento) => onCambiarCampo("rol", evento.target.value)}
          >
            <option value="PRACTICANTE">Practicante</option>
            <option value="ADMINISTRADOR">Administrador</option>
          </Select>

          {usuarioEditando && (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-steel-300">
              <input
                type="checkbox"
                checked={formData.activo}
                onChange={(evento) =>
                  onCambiarCampo("activo", evento.target.checked)
                }
                className="h-4 w-4 cursor-pointer accent-sky-500"
              />
              Usuario activo
            </label>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-steel-800 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          {usuarioEditando ? (
            <Button
              variant="secondary"
              onClick={() => onEliminar(usuarioEditando)}
              className="w-full sm:w-auto"
            >
              <Trash2 size={16} />
              Eliminar cuenta
            </Button>
          ) : (
            <span />
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row">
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
        </div>
      </form>
    </Form>
  );
}
