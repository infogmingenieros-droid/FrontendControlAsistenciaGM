import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import PageHeader from "../../shared/PageHeader";
import EditarTiempoModal from "./components/EditarTiempoModal";
import Historial from "./components/Historial";
import TimerBar from "./components/TimerBar";
import { useRastreador } from "./hooks/useRastreador";

export default function Rastreador() {
  const {
    actividad,
    setActividad,
    activo,
    segundos,
    proyecto,
    setProyecto,
    tarea,
    setTarea,
    bloqueado,
    etiquetas,
    etiquetasSeleccionadas,
    setEtiquetasSeleccionadas,
    cargandoHistorial,
    semanas,
    esAdmin,
    menuAbierto,
    registroEditando,
    iniciarTiempo,
    detenerTiempo,
    continuarRegistro,
    alternarMenu,
    cerrarMenu,
    solicitarEliminar,
    abrirEditarTiempo,
    cerrarEditarTiempo,
    cargarHistorial,
    confirmacion,
    cerrarConfirmacion,
    ejecutarConfirmacion,
  } = useRastreador();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Rastreador"
        description="Registra el tiempo de tus actividades por proyecto y tarea."
      />

      <TimerBar
        actividad={actividad}
        onCambiarActividad={setActividad}
        activo={activo}
        segundos={segundos}
        proyecto={proyecto}
        onCambiarProyecto={setProyecto}
        tarea={tarea}
        onCambiarTarea={setTarea}
        etiquetas={etiquetas}
        etiquetasSeleccionadas={etiquetasSeleccionadas}
        onCambiarEtiquetas={setEtiquetasSeleccionadas}
        onIniciar={iniciarTiempo}
        onDetener={detenerTiempo}
        bloqueado={bloqueado}
      />

      <Historial
        semanas={semanas}
        cargando={cargandoHistorial}
        esAdmin={esAdmin}
        menuAbierto={menuAbierto}
        onContinuar={continuarRegistro}
        onEditar={abrirEditarTiempo}
        onSolicitarEliminar={solicitarEliminar}
        onAlternarMenu={alternarMenu}
        onCerrarMenu={cerrarMenu}
      />

      {registroEditando && (
        <EditarTiempoModal
          registro={registroEditando}
          onClose={cerrarEditarTiempo}
          onGuardado={cargarHistorial}
        />
      )}

      <ModalConfirm
        abierto={confirmacion.abierto}
        titulo={confirmacion.titulo}
        mensaje={confirmacion.mensaje}
        textoConfirmar={confirmacion.textoConfirmar}
        onConfirmar={ejecutarConfirmacion}
        onCancelar={cerrarConfirmacion}
      />
    </div>
  );
}
