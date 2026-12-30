const BASE =
  "h-9 w-full rounded-xl border border-steel-700 bg-steel-850 text-sm text-steel-100 outline-none placeholder:text-steel-500 focus:border-steel-400 disabled:cursor-not-allowed disabled:opacity-60";

export default function Input({
  label,
  icon,
  iconoDerecho,
  className = "",
  ...props
}) {
  const input = (
    <input
      className={`${BASE} ${icon ? "pl-9" : "pl-3"} ${
        iconoDerecho ? "pr-9" : "pr-3"
      } ${className}`}
      {...props}
    />
  );

  const control =
    icon || iconoDerecho ? (
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-steel-400">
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
      <span className="text-sm text-steel-300">{label}</span>
      {control}
    </label>
  );
}
