import { Plus } from "lucide-react";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import ListaMisJustificaciones from "./components/ListaMisJustificaciones";
import ModalJustificacion from "./components/ModalJustificacion";
import { useMisJustificaciones } from "./hooks/useMisJustificaciones";

function MisJustificaciones() {
  const {
    modal,
    historial,
    cargando,
    hoy,
    limiteIntentosAlcanzado,
    abrirFalta,
    abrirEdicion,
    cerrarModal,
    alEnviar,
  } = useMisJustificaciones();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <PageHeader
        title="Mis justificaciones"
        description="Revisa el estado de tus faltas, tardanzas y olvidos."
        actions={
          <Button
            onClick={abrirFalta}
            disabled={limiteIntentosAlcanzado}
            title="Justificar una falta"
            className="w-full sm:w-auto"
          >
            <Plus size={16} />
            Justificar una falta
          </Button>
        }
      />

      <ListaMisJustificaciones
        justificaciones={historial}
        cargando={cargando}
        hoy={hoy}
        limiteIntentosAlcanzado={limiteIntentosAlcanzado}
        onEditarJustificacion={abrirEdicion}
      />

      {modal && (
        <ModalJustificacion
          abierto={Boolean(modal)}
          motivoInicial={modal.motivo}
          fechaInicial={modal.fecha}
          justificacionEditando={modal.justificacionEditando}
          onCerrar={cerrarModal}
          onEnviada={alEnviar}
        />
      )}
    </div>
  );
}

export default MisJustificaciones;
