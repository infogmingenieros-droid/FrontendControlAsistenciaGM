export default function EmptyState({ icono, titulo, descripcion }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-neutral-500 dark:text-steel-400">
      {icono}
      <span className="text-sm">{titulo}</span>
      {descripcion ? (
        <span className="text-xs text-neutral-400 dark:text-steel-500">{descripcion}</span>
      ) : null}
    </div>
  );
}
