import ModalVerHorarioAdmin from "../../components/ModalVerHorarioAdmin/ModalVerHorarioAdmin";
import PageHeader from "../../shared/PageHeader";
import ControlAsistenciaFiltros from "./components/ControlAsistenciaFiltros";
import ControlAsistenciaTabla from "./components/ControlAsistenciaTabla";
import { useControlAsistencia } from "./hooks/useControlAsistencia";

export default function ControlAsistencia() {
  const {
    fecha,
    setFecha,
    filas,
    cargando,
    actualizando,
    filtroRol,
    setFiltroRol,
    filtroEstado,
    setFiltroEstado,
    busqueda,
    setBusqueda,
    refrescar,
    modalHorarioAbierto,
    horarioUsuario,
    cargandoHorario,
    verHorarioUsuario,
    cerrarModalHorario,
  } = useControlAsistencia();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Control de asistencia"
        description="Registro diario de entradas, descansos y salidas del equipo."
      />

      <ControlAsistenciaFiltros
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        filtroRol={filtroRol}
        onFiltroRolChange={setFiltroRol}
        filtroEstado={filtroEstado}
        onFiltroEstadoChange={setFiltroEstado}
        fecha={fecha}
        onFechaChange={setFecha}
        onRefrescar={refrescar}
        actualizando={actualizando}
      />

      <ControlAsistenciaTabla
        filas={filas}
        cargando={cargando}
        onVerHorario={verHorarioUsuario}
      />

      {modalHorarioAbierto && (
        <ModalVerHorarioAdmin
          abierto={modalHorarioAbierto}
          usuarioNombre={horarioUsuario?.nombre}
          imagenUrl={horarioUsuario?.imagen_url}
          cargando={cargandoHorario}
          onCerrar={cerrarModalHorario}
        />
      )}
    </div>
  );
}
