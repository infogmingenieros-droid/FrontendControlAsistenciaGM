import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  descargarHorarioBlob,
  obtenerMiHorario,
} from "../../../services/horarioService";
import { construirUrlArchivo } from "../../../shared/imagenUtils";

export function useModalVerHorario({
  horario,
  onHorarioActualizado,
}) {
  const [descargando, setDescargando] = useState(false);
  const [urlImagenFallida, setUrlImagenFallida] = useState(null);
  const avisoErrorRef = useRef(false);

  const imagenUrl = construirUrlArchivo(horario?.imagen_url);
  const tieneImagen = Boolean(imagenUrl);
  const tieneHorario = Boolean(
    horario && Array.isArray(horario.bloques) && horario.bloques.length,
  );

  useEffect(() => {
    if (!tieneHorario || tieneImagen) return undefined;

    let activo = true;
    let temporizador;

    const recargar = async () => {
      try {
        const data = await obtenerMiHorario();
        if (!activo) return;
        onHorarioActualizado?.(data);
        if (!data?.imagen_url) {
          temporizador = window.setTimeout(recargar, 2000);
        }
      } catch (error) {
        if (!activo) return;
        if (!avisoErrorRef.current) {
          toast.error(
            error.message || "No se pudo actualizar el estado del horario.",
          );
          avisoErrorRef.current = true;
        }
        temporizador = window.setTimeout(recargar, 2000);
      }
    };

    temporizador = window.setTimeout(recargar, 2000);
    return () => {
      activo = false;
      window.clearTimeout(temporizador);
    };
  }, [tieneHorario, tieneImagen, onHorarioActualizado]);

  const descargarPDF = async () => {
    setDescargando(true);
    try {
      const blob = await descargarHorarioBlob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      const base64 = await new Promise((resolve, reject) => {
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = () =>
          reject(new Error("No se pudo procesar la imagen del horario."));
      });

      const img = new Image();
      const imagenCargada = new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () =>
          reject(new Error("No se pudo procesar la imagen del horario."));
      });
      img.src = base64;
      await imagenCargada;

      const { jsPDF } = await import("jspdf");
      const anchoPagina = 297;
      const altoPagina = (img.naturalHeight * anchoPagina) / img.naturalWidth;

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [anchoPagina, altoPagina],
      });
      const formatoImagen = blob.type === "image/webp" ? "WEBP" : "PNG";
      pdf.addImage(
        base64,
        formatoImagen,
        0,
        0,
        anchoPagina,
        altoPagina,
        "",
        "FAST",
      );
      pdf.save("horario-trabajo.pdf");
    } catch {
      toast.error("No se pudo descargar el horario. Intenta de nuevo.");
    } finally {
      setDescargando(false);
    }
  };

  return {
    descargando,
    imagenUrl,
    tieneImagen,
    tieneHorario,
    urlImagenFallida,
    setUrlImagenFallida,
    descargarPDF,
  };
}
