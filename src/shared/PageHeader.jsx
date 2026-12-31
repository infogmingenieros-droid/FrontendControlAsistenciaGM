export default function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="m-0 text-2xl font-medium text-neutral-700 dark:text-steel-50">
          {title}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-steel-400">
          {description}
        </p>
      </div>
      {actions ? actions : null}
    </div>
  );
}
