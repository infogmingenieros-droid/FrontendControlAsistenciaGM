import { API_URL } from "../services/apiConfig";

export const TIPOS_IMAGEN_PERMITIDOS = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const ACCEPT_IMAGEN = TIPOS_IMAGEN_PERMITIDOS.join(",");

export function validarArchivoImagen(archivo, { maxSizeMB = 10 } = {}) {
  if (!archivo || !TIPOS_IMAGEN_PERMITIDOS.includes(archivo.type)) {
    return "Usa una imagen JPG, PNG, WEBP o GIF.";
  }
  if (archivo.size > maxSizeMB * 1024 * 1024) {
    return `La imagen no debe superar ${maxSizeMB} MB.`;
  }
  return "";
}

export async function comprimirImagenWebp(
  archivo,
  { maxSizeMB = 1, maxWidthOrHeight = 1920, initialQuality = 0.8 } = {},
) {
  const { default: imageCompression } = await import("browser-image-compression");
  const comprimido = await imageCompression(archivo, {
    maxSizeMB,
    maxWidthOrHeight,
    initialQuality,
    fileType: "image/webp",
    useWebWorker: false,
  });

  if (comprimido.type !== "image/webp") {
    throw new Error("El navegador no pudo convertir la imagen a WebP.");
  }

  const nombreBase =
    (archivo.name || "imagen").replace(/\.[^./\\]+$/, "") || "imagen";

  return new File([comprimido], `${nombreBase}.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  });
}

export function construirUrlArchivo(rutaArchivo, version) {
  if (!rutaArchivo || typeof rutaArchivo !== "string") return null;

  const ruta = rutaArchivo.trim();
  if (!ruta) return null;

  const urlBase = /^https?:\/\//i.test(ruta)
    ? ruta
    : `${API_URL}${ruta.startsWith("/") ? ruta : `/${ruta}`}`;
  if (version === undefined || version === null || version === "") {
    return urlBase;
  }

  const indiceFragmento = urlBase.indexOf("#");
  const fragmento = indiceFragmento >= 0 ? urlBase.slice(indiceFragmento) : "";
  const urlSinFragmento = fragmento ? urlBase.slice(0, indiceFragmento) : urlBase;
  const separador = urlSinFragmento.includes("?") ? "&" : "?";
  return `${urlSinFragmento}${separador}v=${encodeURIComponent(version)}${fragmento}`;
}
