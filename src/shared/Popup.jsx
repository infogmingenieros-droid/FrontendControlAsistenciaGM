export default function Popup({ className = "", children }) {
  return (
    <div
      className={`absolute z-50 w-56 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg dark:border-steel-800 dark:bg-steel-900 ${className}`}
    >
      {children}
    </div>
  );
}
