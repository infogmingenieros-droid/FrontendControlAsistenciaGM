import { Component } from "react";
import toast from "react-hot-toast";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    toast.error("Ocurrió un error inesperado al mostrar esta sección.", {
      id: "error-boundary-global",
    });
  }

  manejarReintento = () => {
    this.setState({ hasError: false });
  };

  manejarRecarga = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center text-steel-200">
          <div className="max-w-md rounded-xl border border-steel-800 bg-steel-900 p-6">
            <h2 className="m-0 text-lg font-medium text-steel-50">
              Algo salió mal en esta pantalla
            </h2>
            <p className="mt-2 mb-5 text-sm text-steel-400">
              Ocurrió un error inesperado al renderizar la vista. Puedes
              reintentar o recargar la página.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.manejarReintento}
                className="cursor-pointer rounded-md border border-steel-700 bg-steel-850 px-4 py-2 text-sm font-medium text-steel-100 hover:bg-steel-800"
              >
                Reintentar
              </button>
              <button
                type="button"
                onClick={this.manejarRecarga}
                className="cursor-pointer rounded-md border-0 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
              >
                Recargar página
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
