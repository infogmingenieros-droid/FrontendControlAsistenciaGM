export default function Popup({ className = "", children }) {
  return (
    <div
      className={`absolute z-50 w-56 rounded-xl border border-neutral-200 bg-white p-1 main-shadow dark:border-mist-800 dark:bg-mist-950 ${className}`}
    >
      {children}
    </div>
  );
}
