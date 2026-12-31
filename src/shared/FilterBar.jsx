export default function FilterBar({ children }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-neutral-200 bg-white p-2.5 dark:border-steel-800 dark:bg-steel-900">
      {children}
    </div>
  );
}
