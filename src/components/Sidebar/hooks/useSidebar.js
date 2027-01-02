import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ChartNoAxesColumnIncreasing,
  CircleUserRound,
  ClipboardList,
  Clock3,
  FileText,
  LayoutDashboard,
  Tag,
  UserCheck,
  UserCog,
  Users,
} from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";
import { construirUrlAvatar } from "../../../hooks/useUsuarioActual";

const items = [
  { to: "/app/rastreador", label: "Rastreador", icon: Clock3 },
  { to: "/app/asistencia", label: "Asistencia", icon: UserCheck, exact: true },
  {
    to: "/app/mis-justificaciones",
    label: "Mis justificaciones",
    icon: FileText,
  },
  { section: "Analizar" },
  { to: "/app/panel", label: "Panel", icon: LayoutDashboard },
  { to: "/app/informes", label: "Informes", icon: ChartNoAxesColumnIncreasing },
  { section: "Gestionar" },
  { to: "/app/proyectos", label: "Proyectos", icon: LayoutDashboard },
  { to: "/app/equipo", label: "Equipo", icon: Users },
  { to: "/app/clientes", label: "Clientes", icon: CircleUserRound },
  { to: "/app/etiquetas", label: "Etiquetas", icon: Tag },
];

const adminItems = [
  { to: "/app/usuarios", label: "Usuarios", icon: UserCog },
  { to: "/app/auditoria", label: "Auditoría", icon: FileText },
  { to: "/app/asistencia/admin", label: "Control asistencia", icon: UserCheck },
  { to: "/app/justificaciones", label: "Justificaciones", icon: ClipboardList },
];

export function useSidebar(usuario) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [perfilAbierto, setPerfilAbierto] = useState(false);
  const refPerfil = useRef(null);
  const [rutaPerfil, setRutaPerfil] = useState(pathname);

  if (rutaPerfil !== pathname) {
    setRutaPerfil(pathname);
    if (perfilAbierto) setPerfilAbierto(false);
  }

  const rol = usuario?.rol;
  const esAdmin = rol === "ADMINISTRADOR" || rol === "ADMINISTRACION";
  const lista = esAdmin ? [...items, ...adminItems] : items;

  const iniciales = (
    (usuario?.nombre?.charAt(0) || "?") + (usuario?.apellido?.charAt(0) || "")
  ).toUpperCase();
  const nombre =
    [usuario?.nombre, usuario?.apellido].filter(Boolean).join(" ") || "Usuario";
  const urlAvatar = construirUrlAvatar(
    usuario?.avatar_url || usuario?.avatar,
    usuario?._ts,
  );

  useEffect(() => {
    const cerrar = (e) => {
      if (refPerfil.current && !refPerfil.current.contains(e.target)) {
        setPerfilAbierto(false);
      }
    };
    document.addEventListener("mousedown", cerrar);
    return () => document.removeEventListener("mousedown", cerrar);
  }, []);

  const alternarPerfil = () => setPerfilAbierto((v) => !v);
  const irA = (ruta) => navigate(ruta);
  const esRutaActiva = (item) =>
    item.exact ? pathname === item.to : pathname.startsWith(item.to);

  return {
    theme,
    toggleTheme,
    perfilAbierto,
    refPerfil,
    esAdmin,
    lista,
    iniciales,
    nombre,
    urlAvatar,
    alternarPerfil,
    irA,
    esRutaActiva,
  };
}
