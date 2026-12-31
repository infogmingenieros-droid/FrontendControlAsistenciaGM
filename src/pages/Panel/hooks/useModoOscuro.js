import { useEffect, useState } from "react";

export function useModoOscuro() {
  const [oscuro, setOscuro] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const raiz = document.documentElement;
    const observar = () => setOscuro(raiz.classList.contains("dark"));
    const obs = new MutationObserver(observar);
    obs.observe(raiz, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  return oscuro;
}
