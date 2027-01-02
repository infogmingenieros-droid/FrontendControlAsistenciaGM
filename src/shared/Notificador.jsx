import { Toaster } from "react-hot-toast";

const opciones = {
  duration: 10000,
  className:
    "rounded-xl! border! border-neutral-200! bg-white! px-3! py-2! text-sm! text-neutral-900! main-shadow! dark:border-mist-800! dark:bg-mist-900! dark:text-mist-100!",
  success: {
    iconTheme: {
      primary: "#10a878",
      secondary: "#ffffff",
    },
  },
  error: {
    iconTheme: {
      primary: "#f56c6c",
      secondary: "#ffffff",
    },
  },
};

export default function Notificador() {
  return <Toaster position="top-right" toastOptions={opciones} />;
}
