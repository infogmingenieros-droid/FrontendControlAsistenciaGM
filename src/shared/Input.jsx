const VARIANTES = {
  base: "campo",
  oscuro: "campo-oscuro",
};

export default function Input({
  label,
  icon,
  iconoDerecho,
  variante = "base",
  className = "",
  ...props
}) {
  const campo = VARIANTES[variante] || VARIANTES.base;
  const input = (
    <input
      className={`${campo} h-9 ${icon ? "pl-9" : "pl-3"} ${
        iconoDerecho ? "pr-9" : "pr-3"
      } ${className}`}
      {...props}
    />
  );

  const control =
    icon || iconoDerecho ? (
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-steel-400">
            {icon}
          </span>
        )}
        {input}
        {iconoDerecho && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">
            {iconoDerecho}
          </span>
        )}
      </div>
    ) : (
      input
    );

  if (!label) return control;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="ml-1 text-sm text-neutral-700 dark:text-steel-300">{label}</span>
      {control}
    </label>
  );
}
