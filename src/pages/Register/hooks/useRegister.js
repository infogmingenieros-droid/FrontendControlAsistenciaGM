import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { register } from "../../../services/authService";

const FORMULARIO_INICIAL = {
  nombre: "",
  apellido: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function useRegister() {
  const [formData, setFormData] = useState(FORMULARIO_INICIAL);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const navigate = useNavigate();

  const actualizarCampo = (campo, valor) => {
    setFormData((actual) => ({ ...actual, [campo]: valor }));
    setError("");
  };

  const enviarRegistro = async (evento) => {
    evento.preventDefault();

    const { nombre, apellido, email, password, confirmPassword } = formData;

    if (!nombre || !apellido || !email || !password || !confirmPassword) {
      setError("Complete todos los campos.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener mínimo 6 caracteres.");
      return;
    }

    setGuardando(true);

    try {
      await register({ nombre, apellido, email, password });
      setError("");
      toast.success("Registro correcto");
      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return {
    formData,
    error,
    guardando,
    mostrarPassword,
    mostrarConfirmacion,
    actualizarCampo,
    alternarPassword: () => setMostrarPassword((valor) => !valor),
    alternarConfirmacion: () => setMostrarConfirmacion((valor) => !valor),
    enviarRegistro,
    irALogin: () => navigate("/login"),
  };
}
