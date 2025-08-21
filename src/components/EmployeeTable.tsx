import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createColumnHelper, flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';
import { api } from '../api/axios';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  monthlySalary: number;
  pictureUrl: string;
  createdAt: string;
  position: {
    title: string;
    department: {
      name: string;
    };
  };
}

interface ApiResponse {
  items: Employee[];
  meta: {
    totalPages: number;
    currentPage: number;
  };
}

export default function EmployeeTable({
  departmentId,
  positionId,
  search,
}: {
  departmentId: number | '';
  positionId: number | '';
  search?: string;
}) {
  const [page, setPage] = useState(1);
  const limit = 10;
  const [sorting, setSorting] = useState<SortingState>([]);

  const { data, isLoading } = useQuery<ApiResponse>({
    queryKey: ['employees', departmentId, positionId, page, limit, search],
    queryFn: async () => {
      const params: Record<string, string | number> = { page: page, limit: limit };
      if (departmentId) params.departmentId = departmentId;
      if (positionId) params.positionId = positionId;
      if (search) params.search = search;

      const res = await api.get('/employees', { params });
      return res.data;
    },
  });

  const employees = data?.items ?? [];

  useEffect(() => {
    console.log(data)
  }, [data]);

  const columnHelper = createColumnHelper<Employee>();

  const columns = useMemo(
    () => [
      columnHelper.accessor('pictureUrl', {
        header: 'Photo',
        cell: (info) => (
          <img src={info.getValue()} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
        ),
      }),
      columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
        id: 'name',
        header: 'Name',
      }),
      columnHelper.accessor('position.title', {
        header: 'Position',
      }),
      columnHelper.accessor((row) => row.position.department.name, {
        id: 'department',
        header: 'Department',
      }),
      columnHelper.accessor('monthlySalary', {
        header: 'Salary',
        cell: (info) => `$${info.getValue().toLocaleString()}`,
      }),
      columnHelper.accessor('mobileNumber', {
        header: 'Phone',
      }),
      columnHelper.accessor('createdAt', {
        header: 'Joined',
        cell: (info) => new Date(info.getValue()).toLocaleDateString(),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: employees,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) {
    return <p className="text-center text-black">Loading...</p>;
  }

  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className="p-2 text-left cursor-pointer select-none"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {{
                    asc: '^',
                    desc: '⌄',
                  }[header.column.getIsSorted() as string] ?? null}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b text-black hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex justify-between mt-4">
        <button
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className='text-black'>
          Page {data?.meta?.currentPage ? data?.meta?.currentPage : page} of {data?.meta.totalPages ? data?.meta.totalPages : 1}
        </span>
        <button
          onClick={() => setPage((old) => old + 1)}
          disabled={page === (data?.meta.totalPages || 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
