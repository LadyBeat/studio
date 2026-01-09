import { requisitions, users, branches } from '@/lib/data';
import { DashboardClient } from '@/components/dashboard/dashboard-client';

export default function DashboardPage() {
  // In a real app, you would fetch this data from your database.
  const initialData = requisitions;
  const allUsers = users;
  const allBranches = branches;

  return (
    <DashboardClient
      initialData={initialData}
      users={allUsers}
      branches={allBranches}
    />
  );
}
