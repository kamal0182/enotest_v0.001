import React from 'react';
import { Search } from 'lucide-react';

interface CourseFiltersProps {
  nameQuery: string;
  cityFilter: string;
  departmentFilter: string;
  cityOptions: string[];
  departmentOptions: string[];
  onNameQueryChange: (value: string) => void;
  onCityFilterChange: (value: string) => void;
  onDepartmentFilterChange: (value: string) => void;
}

export const CourseFilters: React.FC<CourseFiltersProps> = ({
  nameQuery,
  cityFilter,
  departmentFilter,
  cityOptions,
  departmentOptions,
  onNameQueryChange,
  onCityFilterChange,
  onDepartmentFilterChange,
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
      <div className="grid gap-3 md:grid-cols-3">
        <label className="relative block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Search by name</span>
          <Search className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={nameQuery}
            onChange={(event) => onNameQueryChange(event.target.value)}
            placeholder="Course name"
            className="w-full rounded-xl border border-slate-200 bg-[#fbfdff] py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#1788ff] focus:ring-2 focus:ring-[#d7ebff]"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Filter by city</span>
          <select
            value={cityFilter}
            onChange={(event) => onCityFilterChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#fbfdff] px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#d7ebff]"
          >
            <option value="">All cities</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">
            Filter by department
          </span>
          <select
            value={departmentFilter}
            onChange={(event) => onDepartmentFilterChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#fbfdff] px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#d7ebff]"
          >
            <option value="">All departments</option>
            {departmentOptions.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
};
