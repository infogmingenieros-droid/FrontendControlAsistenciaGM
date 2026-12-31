import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import imageCompression from "browser-image-compression";
import {
  crear as crearJustificacion,
  editar as editarJustificacion,
} from "../../../services/justificacionesService";
import {
  crearFormularioInicial,
  fechaHoy,
  fechaManana,
  obtenerTipoMotivo,
  validarFormulario,
  validarImagen,
} from "../utils/justificacionModalUtils";

const IDS_CAMPO = {
  fecha: "justificacion-fecha",
  asunto: "justificacion-asunto",
  mensaje: "justificacion-mensaje",
};

const OPCIONES_COMPRESION = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
  useWebWorker: true,
  initialQuality: 0.8,
};

export function useModalJustificacion({
  abierto,
  motivoInicial,
  fechaInicial,
  minutosTarde,
  justificacionEditando,
  onCerrar,
  onEnviada,
}) {
  const [form, setForm] = useState(() =>
    crearFormularioInicial({
      motivoInicial,
      fechaInicial,
      justificacionEditando,
    }),
  );
  const [archivo, setArchivo] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState(null);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [optimizando, setOptimizando] = useState(false);

  const inputArchivoRef = useRef(null);
  const vistaPreviaRef = useRef(null);
  const compresionRef = useRef(0);

  useEffect(() => {
    if (!abierto) return undefined;
    const temporizador = window.setTimeout(() => {
      document.getElementById("justificacion-motivo")?.focus();
    }, 60);
    return () => window.clearTimeout(temporizador);
  }, [abierto]);

  useEffect(
    () => () => {
      if (vistaPreviaRef.current) URL.revokeObjectURL(vistaPreviaRef.current);
    },
    [],
  );

  const tipo = obtenerTipoMotivo(form.motivo);
  const esFalta = tipo === "Falta";

  const cambiarCampo = (campo, valor) => {
    setErrores((actuales) => {
      const siguientes = { ...actuales, [campo]: "" };
      if (campo === "motivo") siguientes.fecha = "";
      return siguientes;
    });

    setForm((actual) => {
      if (campo !== "motivo") return { ...actual, [campo]: valor };

      const siguienteTipo = obtenerTipoMotivo(valor);
      let fecha = actual.fecha;
      if (siguienteTipo === "Falta" && fecha < fechaManana()) {
        fecha = fechaManana();
      }
      if (siguienteTipo !== "Falta" && fecha > fechaHoy()) {
        fecha = fechaHoy();
      }
      return { ...actual, motivo: valor, fecha };
    });
  };

  const limpiarVistaPrevia = () => {
    if (!vistaPreviaRef.current) return;
    URL.revokeObjectURL(vistaPreviaRef.current);
    vistaPreviaRef.current = null;
  };

  const quitarArchivo = () => {
    limpiarVistaPrevia();
    setArchivo(null);
    setVistaPrevia(null);
    setErrores((actuales) => ({ ...actuales, adjunto: "" }));
    if (inputArchivoRef.current) inputArchivoRef.current.value = "";
  };

  const seleccionarArchivo = async (evento) => {
    const seleccionado = evento.target.files?.[0];
    if (!seleccionado) {
      quitarArchivo();
      return;
    }

    const error = validarImagen(seleccionado);
    if (error) {
      evento.target.value = "";
      setErrores((actuales) => ({ ...actuales, adjunto: error }));
      return;
    }

    const solicitud = ++compresionRef.current;
    limpiarVistaPrevia();
    setArchivo(null);
    setVistaPrevia(null);
    setErrores((actuales) => ({ ...actuales, adjunto: "" }));
    setOptimizando(true);

    try {
      let comprimido = await imageCompression(
        seleccionado,
        OPCIONES_COMPRESION,
      );

      if (!(comprimido instanceof File)) {
        comprimido = new File([comprimido], seleccionado.name, {
          type: comprimido.type || seleccionado.type,
        });
      }

      if (solicitud !== compresionRef.current) return;

      const url = URL.createObjectURL(comprimido);
      vistaPreviaRef.current = url;
      setArchivo(comprimido);
      setVistaPrevia(url);
    } catch {
      if (solicitud === compresionRef.current) {
        setErrores((actuales) => ({
          ...actuales,
          adjunto: "No se pudo procesar la imagen.",
        }));
      }
    } finally {
      if (solicitud === compresionRef.current) setOptimizando(false);
    }
  };

  const cerrar = () => {
    if (enviando) return;
    onCerrar?.();
  };

  const enviar = async (evento) => {
    evento.preventDefault();

    const nuevosErrores = validarFormulario(form);
    setErrores(nuevosErrores);

    const primerCampo = Object.keys(nuevosErrores).find(
      (campo) => nuevosErrores[campo],
    );
    if (primerCampo) {
      document.getElementById(IDS_CAMPO[primerCampo])?.focus();
      return;
    }

    setEnviando(true);
    const datos = {
      tipo,
      fecha: form.fecha,
      asunto: form.asunto.trim(),
      mensaje: form.mensaje.trim(),
      minutos_tarde: tipo === "Tardanza" ? minutosTarde ?? null : null,
      evidencia: archivo,
    };

    try {
      if (justificacionEditando?.id) {
        await editarJustificacion(justificacionEditando.id, datos);
        toast.success("Justificación actualizada.");
      } else {
        await crearJustificacion(datos);
        toast.success("Justificación enviada.");
      }
      onEnviada?.();
      onCerrar?.();
    } catch (error) {
      toast.error(error?.message || "No se pudo enviar la justificación.");
    } finally {
      setEnviando(false);
    }
  };

  return {
    form,
    archivo,
    vistaPrevia,
    errores,
    enviando,
    optimizando,
    editando: Boolean(justificacionEditando?.id),
    fechaMin: esFalta ? fechaManana() : undefined,
    fechaMax: esFalta ? undefined : fechaHoy(),
    inputArchivoRef,
    cambiarCampo,
    seleccionarArchivo,
    quitarArchivo,
    cerrar,
    enviar,
  };
}
