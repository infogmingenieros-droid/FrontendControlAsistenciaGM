import Badge from "../../../shared/Badge";

const TEXTOS = {
  PENDIENTE: "Pendiente",
  ACEPTADA: "Aceptada",
  RECHAZADA: "Rechazada",
  INJUSTIFICADA: "Injustificada",
};

export default function EstadoJustificacion({ estado }) {
  return <Badge>{TEXTOS[estado] || estado}</Badge>;
}
