import EtiquetasFiltros from "./components/EtiquetasFiltros";
import EtiquetasHeader from "./components/EtiquetasHeader";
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
      <EtiquetasHeader onNueva={abrirCrear} />

      <EtiquetasFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        filtroEstado={filtroEstado}
        onFiltroEstadoChange={setFiltroEstado}
      />

      <div className="overflow-hidden rounded-xl border border-steel-800 bg-steel-900">
        <EtiquetasTabla
          etiquetas={etiquetas}
          cargando={cargando}
          onEditar={abrirEditar}
          onArchivar={archivarEtiqueta}
          onRestaurar={restaurarEtiqueta}
          onEliminar={eliminarEtiqueta}
        />
      </div>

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
