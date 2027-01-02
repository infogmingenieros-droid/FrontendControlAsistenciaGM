import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const target = "http://127.0.0.1:8000";
const rutas = [
  "/auth",
  "/asistencia",
  "/usuarios",
  "/proyectos",
  "/clientes",
  "/etiquetas",
  "/equipo",
  "/panel",
  "/informes",
  "/justificaciones",
  "/rastreador",
  "/auditoria",
  "/horario",
  "/perfil",
  "/archivos",
];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    proxy: Object.fromEntries(
      rutas.map((ruta) => [ruta, { target, changeOrigin: true }]),
    ),
  },
  preview: {
    allowedHosts: ["frontendcontrolasistenciagm-production.up.railway.app"],
  },
});
