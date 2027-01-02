export default function FilterBar({ children }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-neutral-200 bg-white p-2 dark:border-mist-800 dark:bg-mist-900">
      {children}
    </div>
  );
}
