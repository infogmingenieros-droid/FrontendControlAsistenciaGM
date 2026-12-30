const VARIANTES = {
  primary: "border border-white bg-steel-50 text-steel-950 hover:bg-steel-100",
  secondary:
    "border border-steel-700 bg-steel-850 text-steel-200 hover:bg-steel-750 hover:text-steel-50",
};

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variant] || VARIANTES.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
