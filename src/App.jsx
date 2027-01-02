import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar.jsx";
import RutaProtegida from "./components/RutaProtegida/RutaProtegida.jsx";
import { useUsuarioActual } from "./hooks/useUsuarioActual";
import Notificador from "./shared/Notificador.jsx";

const MiPerfil = lazy(() => import("./pages/MiPerfil/MiPerfil"));
const Asistencia = lazy(() => import("./pages/Asistencia/Asistencia.jsx"));
const ControlAsistencia = lazy(
  () => import("./pages/ControlAsistencia/ControlAsistencia.jsx"),
);
const Auditoria = lazy(() => import("./pages/Auditoria/Auditoria.jsx"));
const Clientes = lazy(() => import("./pages/Clientes/Clientes.jsx"));
const Equipo = lazy(() => import("./pages/Equipo/Equipo.jsx"));
const Etiquetas = lazy(() => import("./pages/etiquetas/Etiquetas.jsx"));
const Usuarios = lazy(() => import("./pages/usuarios/Usuarios.jsx"));
const InformesPage = lazy(() => import("./pages/Informes/InformesPage.jsx"));
const Justificaciones = lazy(
  () => import("./pages/Justificaciones/Justificaciones.jsx"),
);
const MisJustificaciones = lazy(
  () => import("./pages/MisJustificaciones/MisJustificaciones.jsx"),
);
const Login = lazy(() => import("./pages/Login/Login.jsx"));
const Panel = lazy(() => import("./pages/Panel/Panel.jsx"));
const Proyectos = lazy(() => import("./pages/Proyectos/Proyectos.jsx"));
const Rastreador = lazy(() => import("./pages/rastreador/Rastreador.jsx"));
const Register = lazy(() => import("./pages/Register/Register.jsx"));

function LayoutPrincipal() {
  const usuario = useUsuarioActual();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white text-neutral-900 dark:bg-mist-950 dark:text-mist-100">
      <Sidebar usuario={usuario} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <main className="min-h-0 flex-1 overflow-y-auto p-6 pt-8 scrollbar-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Notificador />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />

          <Route element={<RutaProtegida />}>
            <Route path="/app" element={<LayoutPrincipal />}>
              <Route
                index
                element={<Navigate to="/app/rastreador" replace />}
              />
              <Route path="rastreador" element={<Rastreador />} />
              <Route path="panel" element={<Panel />} />
              <Route path="informes" element={<InformesPage />} />
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="auditoria" element={<Auditoria />} />
              <Route path="asistencia" element={<Asistencia />} />
              <Route
                path="mis-justificaciones"
                element={<MisJustificaciones />}
              />

              <Route
                element={
                  <RutaProtegida
                    roles={["ADMINISTRADOR", "ADMINISTRACION"]}
                  />
                }
              >
                <Route
                  path="asistencia/admin"
                  element={<ControlAsistencia />}
                />
                <Route path="justificaciones" element={<Justificaciones />} />
              </Route>

              <Route path="proyectos" element={<Proyectos />} />
              <Route path="equipo" element={<Equipo />} />
              <Route path="clientes" element={<Clientes />} />
              <Route path="etiquetas" element={<Etiquetas />} />
              <Route path="perfil" element={<MiPerfil />} />
            </Route>
          </Route>

          <Route
            path="*"
            element={<Navigate to="/app/rastreador" replace />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
