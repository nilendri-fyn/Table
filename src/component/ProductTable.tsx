import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { useGetAllPersonService } from "../hooks/usePersonService";
import type { IPersonScehma } from "../types/person.type";
// import { useState } from "react";

function ProductTable() {
  // const [perPage, setPerPage] = useState(10);
  const {
    service: { GetAllPerson },
  } = useGetAllPersonService();
  const columns: ColumnDef<IPersonScehma>[] = [
    {
      header: "Sr no.",
      accessorKey: "id",
      cell: ({ cell }) => {
        const rowData = cell.row.original;
        return <p>{rowData?.id}</p>;
      },
    },
    {
      header: "Name",
      accessorKey: "firstname",
      cell: ({ cell }) => {
        const rowData = cell.row.original;
        return <p>{rowData?.firstname}</p>;
      },
    },
    {
      header: "Email",
      accessorKey: "email",
      cell: ({ cell }) => {
        const rowData = cell.row.original;
        return <p>{rowData?.email}</p>;
      },
    },
    {
      header: "Gender",
      accessorKey: "gender",
      cell: ({ cell }) => {
        const rowData = cell.row.original;
        return <p>{rowData?.gender}</p>;
      },
    },
    {
      header: "Image",
      accessorKey: "image",
      cell: (info) => {
        const rowData = info.getValue();
        return <img src={rowData as string} alt="Profile" />;
      },
    },
  ];

  // console.log(GetAllPerson?.data?.data);
  const PersonData = GetAllPerson?.data?.data;
  const table = useReactTable({
    data: PersonData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
    getFilteredRowModel: getFilteredRowModel(),
  });

  console.log({ table });

  return (
    <>
      <h1 className="text-lg text-center">Person Dump</h1>
      <div>
        <div className="flex justify-end">
          <input
            type="text"
            placeholder="Search.."
            className="m-4 p-1 border border-gray-300 rounded-md"
            value={table.getState().globalFilter ?? ""}
            onChange={(e) => table.setGlobalFilter(String(e.target.value))}
          />
        </div>
        <section className="flex flex-col justify-center  m-4">
          <table>
            <thead className="bg-gray-300">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="p-2 text-heading font-semibold"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b border-gray-300 text-sm">
                  {row.getVisibleCells().map((cell) => (
                    <th key={cell.id} className="p-2">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        {/* <div className="flex flex-col justify-center border"> */}
        <div className="flex gap-4">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="cursor-pointer"
          >
            Prev
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="cursor-pointer"
          >
            Next
          </button>
        </div>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>
      </div>
      {/* </div> */}
    </>
  );
}

export default ProductTable;
