import { useQuery } from '@tanstack/react-query';
import { api } from '../api/axios';
import { useState } from 'react';
import EmployeeTable from '../components/EmployeeTable';
import { useDebounce } from 'use-debounce';

interface Department {
  id: number;
  name: string;
  positions: Position[];
}

interface Position {
  id: number;
  title: string;
}

export default function EmployeesPage() {
  const [selectedDept, setSelectedDept] = useState<number | ''>('');
  const [selectedPos, setSelectedPos] = useState<number | ''>('');
  const [search, setSearch] = useState<string>('');

  const [debouncedSearch] = useDebounce(search, 1500);

  const { data: departments, isLoading: loadingDepts } = useQuery<Department[]>({
    queryKey: ['departments'],
    queryFn: async () => {
      const res = await api.get('/departments');
      return res.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold mb-4">Employees</h1>
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Department</label>
          <select
            className="border border-border rounded-xl px-3 py-2 bg-background text-foreground"
            value={selectedDept}
            onChange={(e) => {
              setSelectedDept(e.target.value ? Number(e.target.value) : '');
              setSelectedPos('');
            }}
          >
            <option value="">All Departments</option>
            {!loadingDepts &&
              departments?.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Position</label>
          <select
            className="border border-border rounded-xl px-3 py-2 bg-background text-foreground"
            value={selectedPos}
            onChange={(e) => setSelectedPos(e.target.value ? Number(e.target.value) : '')}
            disabled={!selectedDept}
          >
            <option value="">All Positions</option>
            {selectedDept &&
              departments
                ?.find((d) => d.id === selectedDept)
                ?.positions.map((pos) => (
                  <option key={pos.id} value={pos.id}>
                    {pos.title}
                  </option>
                ))}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium mb-1">Search</label>
          <input
            type="text"
            placeholder="Search by name, location..."
            className="border border-border rounded-xl px-3 py-2 w-full bg-background text-foreground"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>

      <EmployeeTable 
        departmentId={selectedDept} 
        positionId={selectedPos} 
        search={debouncedSearch}
      />
    </div>
  );
}
