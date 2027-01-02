export default function Table({
  columns = [],
  data = [],
  keyExtractor,
  loading = false,
  loadingRows = 5,
  empty = null,
  onRowClick,
  hover = true,
  className = "",
}) {
  const isEmpty = !loading && data.length === 0;
  const rowHover = hover ? "hover:bg-neutral-50 dark:hover:bg-mist-850" : "";
  const rowCursor = onRowClick ? "cursor-pointer" : "";

  return (
    <div
      className={`overflow-x-auto rounded-2xl border border-neutral-200 bg-white dark:border-mist-800 dark:bg-mist-900 ${className}`}
    >
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <colgroup>
          {columns.map((col) => (
            <col key={col.key} className={col.width || ""} />
          ))}
        </colgroup>
        <thead className="border-b border-neutral-200 text-xs font-medium text-neutral-500 dark:border-mist-800 dark:text-mist-400">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`whitespace-nowrap px-5 py-3 font-medium text-neutral-500 dark:text-mist-400 ${col.className || ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 dark:divide-mist-800">
          {loading &&
            Array.from({ length: loadingRows }).map((_, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5">
                    <div className="h-4 w-full rounded bg-neutral-100 dark:bg-mist-850" />
                  </td>
                ))}
              </tr>
            ))}

          {isEmpty && (
            <tr>
              <td colSpan={columns.length} className="px-5 py-0">
                {empty}
              </td>
            </tr>
          )}

          {!loading &&
            data.map((row, i) => (
              <tr
                key={keyExtractor ? keyExtractor(row, i) : (row.id ?? i)}
                className={`${rowHover} ${rowCursor}`}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`truncate px-5 py-3.5 text-neutral-700 dark:text-mist-200 ${col.className || ""}`}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
