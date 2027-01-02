import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";
import Select from "../../../shared/Select";
import { useNuevoProyecto } from "../hooks/useNuevoProyecto";

export default function ModalProyecto({ onCerrar, onGuardar }) {
  const {
    formData,
    clientes,
    cargandoClientes,
    guardando,
    actualizarCampo,
    guardar,
  } = useNuevoProyecto(onGuardar);

  return (
    <Form
      abierto
      titulo="Crear nuevo proyecto"
      onCerrar={onCerrar}
      className="max-w-lg"
    >
      <form onSubmit={guardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          <Input
            label="Nombre"
            placeholder="Nombre del proyecto"
            required
            autoFocus
            value={formData.nombre}
            onChange={(evento) =>
              actualizarCampo("nombre", evento.target.value)
            }
          />

          <Input
            label="Descripción"
            placeholder="Descripción breve"
            value={formData.descripcion}
            onChange={(evento) =>
              actualizarCampo("descripcion", evento.target.value)
            }
          />

          <Select
            label="Cliente"
            value={formData.cliente_id}
            onChange={(evento) =>
              actualizarCampo("cliente_id", evento.target.value)
            }
            disabled={cargandoClientes}
          >
            <option value="">Sin cliente</option>
            {cargandoClientes ? (
              <option disabled>Cargando...</option>
            ) : clientes.length === 0 ? (
              <option disabled>No hay clientes registrados</option>
            ) : (
              clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </option>
              ))
            )}
          </Select>

          <Select
            label="Estado"
            value={formData.estado}
            onChange={(evento) =>
              actualizarCampo("estado", evento.target.value)
            }
          >
            <option value="ACTIVO">Activo</option>
            <option value="PAUSADO">Pausado</option>
            <option value="ARCHIVADO">Archivado</option>
          </Select>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-neutral-700 dark:text-mist-300">
              Color
            </span>
            <span className="flex items-center gap-3">
              <span className="block w-14">
                <input
                  type="color"
                  value={formData.color}
                  onChange={(evento) =>
                    actualizarCampo("color", evento.target.value)
                  }
                  className="campo h-9 cursor-pointer p-1"
                />
              </span>
              <span className="font-mono text-xs uppercase text-neutral-500 dark:text-mist-400">
                {formData.color}
              </span>
            </span>
          </label>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 px-5 py-4 dark:border-mist-800 sm:flex-row sm:justify-end">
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
