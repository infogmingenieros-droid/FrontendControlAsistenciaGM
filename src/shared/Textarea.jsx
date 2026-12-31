const VARIANTES = {
  base: "campo",
  oscuro: "campo-oscuro",
};

export default function Textarea({
  label,
  rows = 3,
  variante = "base",
  className = "",
  ...props
}) {
  const campo = VARIANTES[variante] || VARIANTES.base;
  const control = (
    <textarea
      rows={rows}
      className={`${campo} resize-none px-3 py-2 ${className}`}
      {...props}
    />
  );

  if (!label) return control;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="ml-1 text-sm text-neutral-700 dark:text-steel-300">{label}</span>
      {control}
    </label>
  );
}
