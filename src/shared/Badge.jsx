const variantes = {
  neutral:
    "border-neutral-200 bg-neutral-100 text-neutral-700 dark:border-steel-800 dark:bg-steel-850 dark:text-steel-300",
  success:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  warning:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900 dark:text-amber-300",
  danger:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900 dark:text-red-300",
  info:
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-900 dark:text-sky-300",
};

export default function Badge({
  children,
  variant = "neutral",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2 py-1 text-xs font-medium ${variantes[variant] || variantes.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
