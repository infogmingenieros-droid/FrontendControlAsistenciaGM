import { ChevronDown } from "lucide-react";

const VARIANTES = {
  base: "campo",
  oscuro: "campo-oscuro",
};

export default function Select({
  label,
  icon,
  variante = "base",
  className = "",
  children,
  ...props
}) {
  const campo = VARIANTES[variante] || VARIANTES.base;
  const control = (
    <div className={`relative ${className}`}>
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-steel-400">
          {icon}
        </span>
      )}
      <select
        className={`${campo} h-9 cursor-pointer appearance-none ${icon ? "pl-9" : "pl-3"} pr-9`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-steel-400"
      />
    </div>
  );

  if (!label) return control;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="ml-1 text-sm text-neutral-700 dark:text-steel-300">{label}</span>
      {control}
    </label>
  );
}
