import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../../services/authService";

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const navigate = useNavigate();

  const enviarLogin = async (evento) => {
    evento.preventDefault();

    if (!email || !password) {
      setError("Complete todos los campos.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña no es válida.");
      return;
    }

    setGuardando(true);

    try {
      await login(email, password);
      setError("");
      navigate("/app");
    } catch (error) {
      setError(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return {
    email,
    setEmail: (valor) => {
      setEmail(valor);
      setError("");
    },
    password,
    setPassword: (valor) => {
      setPassword(valor);
      setError("");
    },
    error,
    guardando,
    mostrarPassword,
    alternarPassword: () => setMostrarPassword((valor) => !valor),
    enviarLogin,
    irARegistro: () => navigate("/registro"),
  };
}
