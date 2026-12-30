import { ChevronDown } from "lucide-react";

const BASE =
  "h-9 w-full cursor-pointer appearance-none rounded-xl border border-steel-700 bg-steel-850 px-3 pr-9 text-sm text-steel-100 outline-none focus:border-steel-400 disabled:cursor-not-allowed disabled:opacity-60";

export default function Select({ label, className = "", children, ...props }) {
  const control = (
    <div className={`relative ${className}`}>
      <select className={BASE} {...props}>
        {children}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-steel-400"
      />
    </div>
  );

  if (!label) return control;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm text-steel-300">{label}</span>
      {control}
    </label>
  );
}
