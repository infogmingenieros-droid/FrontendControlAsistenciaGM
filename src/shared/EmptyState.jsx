export default function EmptyState({ icono, titulo, descripcion, acciones }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-center text-neutral-500 dark:text-mist-400">
      {icono}
      <p className="m-0 text-sm">{titulo}</p>
      {descripcion ? (
        <p className="m-0 text-xs text-neutral-400 dark:text-mist-500">
          {descripcion}
        </p>
      ) : null}
      {acciones ? (
        <div className="mt-2 flex items-center justify-center gap-2">
          {acciones}
        </div>
      ) : null}
    </div>
  );
}
