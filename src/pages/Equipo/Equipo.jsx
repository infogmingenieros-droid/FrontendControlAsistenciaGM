import { Plus } from "lucide-react";
import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import EquipoFiltros from "./components/EquipoFiltros";
import EquipoTabla from "./components/EquipoTabla";
import ModalMiembro from "./components/ModalMiembro";
import { useEquipo } from "./hooks/useEquipo";

export default function Equipo() {
  const {
    miembros,
    cargando,
    busqueda,
    setBusqueda,
    rolFiltro,
    setRolFiltro,
    estadoFiltro,
    setEstadoFiltro,
    modalAbierto,
    miembroEditando,
    form,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarMiembro,
    solicitarEliminar,
    confirm,
    cerrarConfirm,
    ejecutarConfirm,
  } = useEquipo();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Equipo"
        description="Gestiona los miembros del equipo"
        actions={
          <Button onClick={abrirCrear} className="w-full sm:w-auto">
            <Plus size={16} />
            Nuevo miembro
          </Button>
        }
      />

      <EquipoFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        estadoFiltro={estadoFiltro}
        onEstadoChange={setEstadoFiltro}
        rolFiltro={rolFiltro}
        onRolChange={setRolFiltro}
      />

      <EquipoTabla
        miembros={miembros}
        cargando={cargando}
        onEditar={abrirEditar}
        onEliminar={solicitarEliminar}
      />

      <ModalMiembro
        abierto={modalAbierto}
        miembroEditando={miembroEditando}
        form={form}
        guardando={guardando}
        onCerrar={cerrarModal}
        onCambiarCampo={actualizarCampo}
        onGuardar={guardarMiembro}
      />

      <ModalConfirm
        abierto={confirm.abierto}
        titulo={confirm.titulo}
        mensaje={confirm.mensaje}
        textoConfirmar={confirm.textoConfirmar}
        onConfirmar={ejecutarConfirm}
        onCancelar={cerrarConfirm}
      />
    </div>
  );
}
