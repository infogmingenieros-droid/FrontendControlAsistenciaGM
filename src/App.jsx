import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LayoutPrincipal from "./components/LayoutPrincipal/LayoutPrincipal.jsx";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";
import MiPerfil from "./pages/MiPerfil/MiPerfil";
import RutaProtegida from "./components/RutaProtegida/RutaProtegida.jsx";
import Asistencia from "./pages/Asistencia/Asistencia.jsx";
import ControlAsistencia from "./pages/ControlAsistencia/ControlAsistencia.jsx";
import Auditoria from "./pages/Auditoria/Auditoria.jsx";
import Clientes from "./pages/Clientes/Clientes.jsx";
import Equipo from "./pages/Equipo/Equipo.jsx";
import Etiquetas from "./pages/etiquetas/Etiquetas.jsx";
import Usuarios from "./pages/usuarios/Usuarios.jsx";
import InformesPage from "./pages/Informes/InformesPage.jsx";
import Justificaciones from "./pages/Justificaciones/Justificaciones.jsx";
import MisJustificaciones from "./pages/MisJustificaciones/MisJustificaciones.jsx";
import Login from "./pages/Login/Login.jsx";
import Panel from "./pages/Panel/Panel.jsx";
import Proyectos from "./pages/Proyectos/Proyectos.jsx";
import Rastreador from "./pages/rastreador/Rastreador.jsx";
import Register from "./pages/Register/Register.jsx";
import Notificador from "./shared/Notificador.jsx";

function App() {
  return (
    <BrowserRouter>
      <Notificador />
      <ErrorBoundary>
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
                  <RutaProtegida roles={["ADMINISTRADOR", "ADMINISTRACION"]} />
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

          <Route path="*" element={<Navigate to="/app/rastreador" replace />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
