const VARIANTES = {
  primary:
    "border border-neutral-700 bg-neutral-800 text-white hover:bg-neutral-900 dark:border-mist-50 dark:bg-mist-50 dark:text-mist-900 dark:hover:bg-mist-100",
  secondary:
    "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:border-mist-800 dark:bg-mist-850 dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-mist-100",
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
