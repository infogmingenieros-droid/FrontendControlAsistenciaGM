import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import PageHeader from "../../shared/PageHeader";
import JustificacionesFiltros from "./components/JustificacionesFiltros";
import JustificacionesTabla from "./components/JustificacionesTabla";
import ModalDetalleJustificacion from "./components/ModalDetalleJustificacion";
import { useGestionJustificaciones } from "./hooks/useGestionJustificaciones";

export default function Justificaciones() {
  const {
    justificaciones,
    cargando,
    busqueda,
    setBusqueda,
    fecha,
    setFecha,
    estado,
    setEstado,
    seleccionada,
    confirmacion,
    resolviendo,
    abrirDetalle,
    cerrarDetalle,
    solicitarResolucion,
    cancelarResolucion,
    confirmarResolucion,
  } = useGestionJustificaciones();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Justificaciones"
        description="Revisa y gestiona las justificaciones del equipo."
      />

      <JustificacionesFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        fecha={fecha}
        onFechaChange={setFecha}
        estado={estado}
        onEstadoChange={setEstado}
      />

      <JustificacionesTabla
        justificaciones={justificaciones}
        cargando={cargando}
        onVer={abrirDetalle}
      />

      <ModalDetalleJustificacion
        justificacion={seleccionada}
        resolviendo={resolviendo}
        onCerrar={cerrarDetalle}
        onAceptar={() => solicitarResolucion("ACEPTADA")}
        onRechazar={() => solicitarResolucion("RECHAZADA")}
      />

      <ModalConfirm
        abierto={Boolean(confirmacion)}
        titulo={
          confirmacion?.estado === "ACEPTADA"
            ? "Aceptar justificación"
            : "Rechazar justificación"
        }
        mensaje={
          confirmacion
            ? `¿Confirmas que deseas ${
                confirmacion.estado === "ACEPTADA" ? "aceptar" : "rechazar"
              } la justificación de ${confirmacion.usuario}?`
            : ""
        }
        textoConfirmar={
          confirmacion?.estado === "ACEPTADA" ? "Aceptar" : "Rechazar"
        }
        onConfirmar={confirmarResolucion}
        onCancelar={cancelarResolucion}
        requiereComentario
      />
    </div>
  );
}
