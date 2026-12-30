import { useNavigate, useLocation } from "react-router-dom";
import logoGM from "../../assets/logo-mg.png";
import {
  Clock3,
  LayoutDashboard,
  ChartNoAxesColumnIncreasing,
  Users,
  CircleUserRound,
  Tag,
  FileText,
  UserCog,
  UserCheck,
  ClipboardList,
} from "lucide-react";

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
  { to: "/app/gestion-usuarios", label: "Usuarios", icon: UserCog },
  { to: "/app/auditoria", label: "Auditoría", icon: FileText },
  { to: "/app/asistencia/admin", label: "Control asistencia", icon: UserCheck },
  { to: "/app/justificaciones", label: "Justificaciones", icon: ClipboardList },
];

export default function Sidebar({ usuario }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const rol = usuario?.rol;
  const esAdmin = rol === "ADMINISTRADOR" || rol === "ADMINISTRACION";
  const lista = esAdmin ? [...items, ...adminItems] : items;

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-steel-800 bg-steel-900">
      <div className="flex h-14 shrink-0 items-center border-b border-steel-800 px-3">
        <button
          type="button"
          onClick={() => navigate("/app/rastreador")}
          className="flex cursor-pointer items-center gap-2.5 border-0 bg-transparent px-2 text-left text-sm font-medium text-steel-100"
        >
          <img src={logoGM} alt="" className="h-7 w-auto object-contain" />
        </button>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3">
        {lista.map((item, i) => {
          if (item.section) {
            return (
              <div
                key={i}
                className="px-3 pb-1 pt-4 text-xs font-medium text-steel-400"
              >
                {item.section}
              </div>
            );
          }

          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.to
            : pathname.startsWith(item.to);

          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 px-3 py-1.5 text-left text-sm ${
                active
                  ? "bg-steel-700 text-steel-100"
                  : "bg-transparent text-steel-300 hover:bg-steel-800 hover:text-steel-100"
              }`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
