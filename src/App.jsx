import { Toaster } from "react-hot-toast";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LayoutPrincipal from "./components/LayoutPrincipal/LayoutPrincipal.jsx";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";
import MiPerfil from "./components/MiPerfil/MiPerfil";
import RutaProtegida from "./components/RutaProtegida/RutaProtegida.jsx";
import Asistencia from "./pages/Asistencia/Asistencia.jsx";
import ControlAsistencia from "./pages/ControlAsistencia/ControlAsistencia.jsx";
import Auditoria from "./pages/Auditoria/Auditoria.jsx";
import Clientes from "./pages/Clientes/Clientes.jsx";
import Equipo from "./pages/Equipo/Equipo.jsx";
import Etiquetas from "./pages/Etiquetas/Etiquetas.jsx";
import GestionUsuarios from "./pages/GestionUsuarios/GestionUsuarios.jsx";
import InformesPage from "./pages/Informes/InformesPage.jsx";
import Justificaciones from "./pages/Justificaciones/Justificaciones.jsx";
import MisJustificaciones from "./pages/MisJustificaciones/MisJustificaciones.jsx";
import Login from "./pages/Login/Login.jsx";
import Panel from "./pages/Modulo-Panel/Panel.jsx";
import DetalleProyecto from "./pages/Proyectos/DetalleProyecto/DetalleProyecto.jsx";
import Proyectos from "./pages/Proyectos/Proyectos.jsx";
import Rastreador from "./pages/Rastreador/Rastreador.jsx";
import Register from "./pages/Register/Register.jsx";

const TOAST_OPTIONS = {
  duration: 10000,
  style: {
    background: "#162630",
    color: "#d3dde3",
    border: "1px solid #344650",
    fontSize: "14px",
    padding: "12px 16px",
    borderRadius: "4px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.7)",
  },
  success: {
    iconTheme: {
      primary: "#10a878",
      secondary: "#162630",
    },
  },
  error: {
    iconTheme: {
      primary: "#f56c6c",
      secondary: "#162630",
    },
  },
};

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={TOAST_OPTIONS} />

      <ErrorBoundary>
        <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />

        <Route element={<RutaProtegida />}>
          <Route path="/app" element={<LayoutPrincipal />}>
            <Route index element={<Navigate to="/app/rastreador" replace />} />
            <Route path="rastreador" element={<Rastreador />} />
            <Route path="panel" element={<Panel />} />
            <Route path="informes" element={<InformesPage />} />
            <Route path="gestion-usuarios" element={<GestionUsuarios />} />
            <Route path="auditoria" element={<Auditoria />} />
            <Route path="asistencia" element={<Asistencia />} />
            <Route path="mis-justificaciones" element={<MisJustificaciones />} />

            <Route element={<RutaProtegida roles={["ADMINISTRADOR", "ADMINISTRACION"]} />}>
              <Route path="asistencia/admin" element={<ControlAsistencia />} />
              <Route path="justificaciones" element={<Justificaciones />} />
            </Route>

            <Route path="proyectos" element={<Proyectos />} />
            <Route path="proyectos/:id" element={<DetalleProyecto />} />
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
