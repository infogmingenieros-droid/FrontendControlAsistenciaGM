import { Plus } from "lucide-react";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import EtiquetasFiltros from "./components/EtiquetasFiltros";
import EtiquetasTabla from "./components/EtiquetasTabla";
import ModalEtiqueta from "./components/ModalEtiqueta";
import { useEtiquetas } from "./hooks/useEtiquetas";

export default function Etiquetas() {
  const {
    etiquetas,
    cargando,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    modalAbierto,
    etiquetaEditando,
    nombre,
    guardando,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    cambiarNombre,
    guardarEtiqueta,
    archivarEtiqueta,
    restaurarEtiqueta,
    eliminarEtiqueta,
  } = useEtiquetas();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Etiquetas"
        description="Administra las etiquetas para clasificar los registros."
        actions={
          <Button onClick={abrirCrear} className="w-full sm:w-auto">
            <Plus size={16} />
            Nueva etiqueta
          </Button>
        }
      />

      <EtiquetasFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        filtroEstado={filtroEstado}
        onFiltroEstadoChange={setFiltroEstado}
      />

      <EtiquetasTabla
        etiquetas={etiquetas}
        cargando={cargando}
        onEditar={abrirEditar}
        onArchivar={archivarEtiqueta}
        onRestaurar={restaurarEtiqueta}
        onEliminar={eliminarEtiqueta}
      />

      <ModalEtiqueta
        abierto={modalAbierto}
        etiquetaEditando={etiquetaEditando}
        nombre={nombre}
        guardando={guardando}
        onCambiarNombre={cambiarNombre}
        onGuardar={guardarEtiqueta}
        onCerrar={cerrarModal}
      />
    </div>
  );
}
