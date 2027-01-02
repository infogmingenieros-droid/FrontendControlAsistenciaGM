export default function Textarea({
  label,
  rows = 3,
  className = "",
  ...props
}) {
  const control = (
    <textarea
      rows={rows}
      className={`campo resize-none px-3 py-2 ${className}`}
      {...props}
    />
  );

  if (!label) return control;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="ml-1 text-sm text-neutral-700 dark:text-mist-300">
        {label}
      </span>
      {control}
    </label>
  );
}
