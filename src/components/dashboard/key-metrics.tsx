"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FileText, Clock, ShoppingCart, AlertTriangle } from 'lucide-react';
import type { Requisition } from "@/lib/data";
import { differenceInDays, parseISO } from "date-fns";

export function KeyMetrics({ data }: { data: Requisition[] }) {
  const totalRequisitions = data.length;
  const pendingAuthorization = data.filter(
    (req) => req.status === "Pendiente de autorización"
  ).length;
  const pendingOC = data.filter(
    (req) => req.status === "Pendiente de OC"
  ).length;

  const attentionRequired = data.filter((req) => {
    const totalDelay = differenceInDays(new Date(), parseISO(req.submissionDate));
    return totalDelay > 3 && req.status === "Pendiente de OC";
  }).length;

  const metrics = [
    { title: 'Total de requisiciones', value: totalRequisitions, icon: FileText, color: 'text-chart-1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Pendientes de autorización', value: pendingAuthorization, icon: Clock, color: 'text-chart-2', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
    { title: 'Pendientes de OC', value: pendingOC, icon: ShoppingCart, color: 'text-chart-4', bgColor: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Requieren atención', value: attentionRequired, icon: AlertTriangle, color: 'text-destructive', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  ];

  return (
    <>
      {metrics.map((metric, index) => (
        <Card key={index} className={`col-span-1 ${metric.bgColor}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
