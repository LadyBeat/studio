
"use client";

import { useState, useMemo } from 'react';
import type { DateRange } from 'react-day-picker';
import { parseISO, isWithinInterval } from 'date-fns';
import { DashboardHeader } from './dashboard-header';
import { KeyMetrics } from './key-metrics';
import { CycleTimeChart } from './cycle-time-chart';
import { SpendingBreakdownChart } from './spending-breakdown-chart';
import { TopUsersChart } from './top-users-chart';
import { CriticalRequisitionsTable } from './critical-requisitions-table';
import type { Requisition } from '@/lib/data';

interface DashboardClientProps {
  initialData: Requisition[];
  users: { value: string; label: string }[];
  branches: { value:string; label: string }[];
}

export function DashboardClient({ initialData, users, branches }: DashboardClientProps) {
  const [filters, setFilters] = useState({
    branch: 'all',
    user: 'all',
    status: 'Pendiente',
    dateRange: undefined as DateRange | undefined,
  });

  const filteredData = useMemo(() => {
    return initialData.filter((req) => {
      const submissionDate = parseISO(req.submissionDate);
      const isBranchMatch = filters.branch === 'all' || req.branch === filters.branch;
      const isUserMatch = filters.user === 'all' || req.user === filters.user;
      
      let isStatusMatch = true;
      if (filters.status === 'Pendiente') {
        isStatusMatch = req.status.startsWith('Pendiente');
      }

      const isDateMatch =
        !filters.dateRange ||
        !filters.dateRange.from ||
        !filters.dateRange.to ||
        isWithinInterval(submissionDate, { start: filters.dateRange.from, end: filters.dateRange.to });

      return isBranchMatch && isUserMatch && isStatusMatch && isDateMatch;
    });
  }, [initialData, filters]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardHeader
          filters={filters}
          setFilters={setFilters}
          users={users}
          branches={branches}
          data={filteredData}
        />
        <div className="grid gap-4 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <KeyMetrics data={filteredData} />
        </div>
        <div className="grid gap-4 md:gap-8 md:grid-cols-3">
          <CycleTimeChart data={filteredData} />
          <SpendingBreakdownChart data={filteredData} />
        </div>
        <div className="grid gap-4 md:gap-8 md:grid-cols-3">
            <TopUsersChart data={filteredData} />
            <CriticalRequisitionsTable data={filteredData} />
        </div>
      </main>
    </div>
  );
}
