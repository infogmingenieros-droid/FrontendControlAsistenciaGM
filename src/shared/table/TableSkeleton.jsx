import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./Table";

export function TableSkeletonRows({ columnas = 5, filas = 10 }) {
  return Array.from({ length: filas }).map((_, fila) => (
    <TableRow key={fila}>
      {Array.from({ length: columnas }).map((_, columna) => (
        <TableCell key={columna}>
          <div className="h-4 w-full rounded bg-neutral-100 dark:bg-steel-850" />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export default function TableSkeleton({ columnas = 5, filas = 10 }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          {Array.from({ length: columnas }).map((_, indice) => (
            <TableHeader key={indice}>
              <div className="h-3 w-16 rounded bg-neutral-100 dark:bg-steel-850" />
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody hover={false}>
        <TableSkeletonRows columnas={columnas} filas={filas} />
      </TableBody>
    </Table>
  );
}
