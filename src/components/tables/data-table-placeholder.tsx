"use client";

/* eslint-disable react-hooks/incompatible-library -- Foundation table component intentionally uses TanStack Table. */

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";

type Row = {
  id: string;
  title: string;
  status: string;
};

const columns: ColumnDef<Row>[] = [
  { accessorKey: "id", header: "编号" },
  { accessorKey: "title", header: "名称" },
  { accessorKey: "status", header: "状态" },
];

export function DataTablePlaceholder({ rows }: Readonly<{ rows: Row[] }>) {
  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-secondary text-muted-foreground">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 font-medium">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-t border-border">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
