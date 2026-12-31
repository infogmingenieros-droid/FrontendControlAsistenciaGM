export function TableHead({ children, className = "" }) {
  return (
    <thead
      className={`border-b border-neutral-200 text-xs font-medium text-neutral-500 dark:border-steel-800 dark:text-steel-400 ${className}`}
    >
      {children}
    </thead>
  );
}

export function TableBody({ children, className = "", hover = true }) {
  return (
    <tbody
      className={`divide-y divide-neutral-200 dark:divide-steel-800 ${hover ? "[&>tr:hover]:bg-neutral-50 dark:[&>tr:hover]:bg-steel-850" : ""} ${className}`}
    >
      {children}
    </tbody>
  );
}

export function TableRow({ children, className = "", ...props }) {
  return (
    <tr className={className} {...props}>
      {children}
    </tr>
  );
}

export function TableHeader({ children, className = "", ...props }) {
  return (
    <th
      className={`whitespace-nowrap px-5 py-3 font-medium text-neutral-500 dark:text-steel-400 ${className}`}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, className = "", ...props }) {
  return (
    <td
      className={`px-5 py-3.5 text-neutral-700 dark:text-steel-200 ${className}`}
      {...props}
    >
      {children}
    </td>
  );
}

export default function Table({ children, className = "" }) {
  return (
    <div
      className={`overflow-x-auto rounded-2xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900 ${className}`}
    >
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  );
}
