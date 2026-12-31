import { Plus } from "lucide-react";
import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import ModalProyecto from "./components/ModalProyecto";
import ProyectosFiltros from "./components/ProyectosFiltros";
import ProyectosTabla from "./components/ProyectosTabla";
import { useProyectos } from "./hooks/useProyectos";

export default function Proyectos() {
  const {
    proyectos,
    clientes,
    cargando,
    busqueda,
    setBusqueda,
    estadoFiltro,
    setEstadoFiltro,
    clienteFiltro,
    setClienteFiltro,
    modalAbierto,
    proyectoEditando,
    formData,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarProyecto,
    archivarProyecto,
    restaurarProyecto,
    confirmEliminar,
    solicitarEliminar,
    cancelarEliminar,
    confirmarEliminar,
  } = useProyectos();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Proyectos"
        description="Gestiona los proyectos, sus clientes y estado."
        actions={
          <Button onClick={abrirCrear} className="w-full sm:w-auto">
            <Plus size={16} />
            Nuevo proyecto
          </Button>
        }
      />

      <ProyectosFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        estadoFiltro={estadoFiltro}
        onEstadoFiltroChange={setEstadoFiltro}
        clienteFiltro={clienteFiltro}
        onClienteFiltroChange={setClienteFiltro}
        clientes={clientes}
      />

      <ProyectosTabla
        proyectos={proyectos}
        cargando={cargando}
        onEditar={abrirEditar}
        onArchivar={archivarProyecto}
        onRestaurar={restaurarProyecto}
        onEliminar={solicitarEliminar}
      />

      <ModalProyecto
        abierto={modalAbierto}
        proyectoEditando={proyectoEditando}
        formData={formData}
        clientes={clientes}
        onCambiarCampo={actualizarCampo}
        onGuardar={guardarProyecto}
        onCerrar={cerrarModal}
      />

      <ModalConfirm
        abierto={Boolean(confirmEliminar)}
        titulo="Eliminar proyecto"
        mensaje={`¿Eliminar permanentemente "${confirmEliminar?.nombre || ""}"?`}
        textoConfirmar="Eliminar"
        tipo="danger"
        onConfirmar={confirmarEliminar}
        onCancelar={cancelarEliminar}
      />
    </div>
  );
}
