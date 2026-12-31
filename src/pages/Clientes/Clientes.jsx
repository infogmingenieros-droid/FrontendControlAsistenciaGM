import { Plus } from "lucide-react";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import ClientesFiltros from "./components/ClientesFiltros";
import ClientesTabla from "./components/ClientesTabla";
import ModalCliente from "./components/ModalCliente";
import { useClientes } from "./hooks/useClientes";

export default function Clientes() {
  const {
    clientes,
    cargando,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    modalAbierto,
    clienteEditando,
    form,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarCliente,
    archivarCliente,
    restaurarCliente,
    eliminarCliente,
  } = useClientes();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Clientes"
        description="Gestiona los clientes del sistema"
        actions={
          <Button onClick={abrirCrear} className="w-full sm:w-auto">
            <Plus size={16} />
            Nuevo cliente
          </Button>
        }
      />

      <ClientesFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        filtroEstado={filtroEstado}
        onFiltroEstadoChange={setFiltroEstado}
      />

      <ClientesTabla
        clientes={clientes}
        cargando={cargando}
        onEditar={abrirEditar}
        onArchivar={archivarCliente}
        onRestaurar={restaurarCliente}
        onEliminar={eliminarCliente}
      />

      <ModalCliente
        abierto={modalAbierto}
        clienteEditando={clienteEditando}
        form={form}
        guardando={guardando}
        onCerrar={cerrarModal}
        onCambiarCampo={actualizarCampo}
        onGuardar={guardarCliente}
      />
    </div>
  );
}
