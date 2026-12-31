export default function MiPerfilSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-steel-800 dark:bg-steel-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-neutral-100 dark:bg-steel-850" />
            <div className="flex flex-col gap-2">
              <div className="h-5 w-40 rounded bg-neutral-100 dark:bg-steel-850" />
              <div className="h-4 w-56 rounded bg-neutral-100 dark:bg-steel-850" />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-9 w-28 rounded-xl bg-neutral-100 dark:bg-steel-850" />
            <div className="h-9 w-28 rounded-xl bg-neutral-100 dark:bg-steel-850" />
            <div className="h-9 w-28 rounded-xl bg-neutral-100 dark:bg-steel-850" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900">
        <div className="border-b border-neutral-200 px-5 py-4 dark:border-steel-800">
          <div className="h-4 w-32 rounded bg-neutral-100 dark:bg-steel-850" />
          <div className="mt-2 h-3 w-52 rounded bg-neutral-100 dark:bg-steel-850" />
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {Array.from({ length: 9 }).map((_, indice) => (
            <div key={indice} className="flex flex-col gap-2">
              <div className="h-3 w-24 rounded bg-neutral-100 dark:bg-steel-850" />
              <div className="h-9 w-full rounded-xl bg-neutral-100 dark:bg-steel-850" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
