"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, LabelList } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent
} from "@/components/ui/chart";
import type { Requisition } from "@/lib/data";

export function TopUsersChart({ data }: { data: Requisition[] }) {
  const pendingRequisitions = data.filter(req => req.status.startsWith('Pendiente'));
  
  const userCounts = pendingRequisitions.reduce((acc, req) => {
    acc[req.user] = (acc[req.user] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(userCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
    .reverse();

  const chartConfig = {
    count: {
      label: "Requisiciones Pendientes",
      color: "hsl(var(--chart-1))",
    },
  };

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Top Usuarios con Pendientes</CardTitle>
        <CardDescription>
          Usuarios con más requisiciones pendientes de procesar.
        </CardDescription>
      </CardHeader>
      <CardContent>
         <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart
                accessibilityLayer
                data={chartData}
                layout="vertical"
                margin={{ left: 10, right: 30 }}
            >
                <CartesianGrid horizontal={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  className="text-sm"
                />
                <XAxis dataKey="count" type="number" hide />
                <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel indicator="line" />}
                />
                <Bar
                    dataKey="count"
                    layout="vertical"
                    fill="var(--color-count)"
                    radius={4}
                >
                  <LabelList
                    dataKey="count"
                    position="right"
                    offset={8}
                    className="fill-foreground text-sm"
                  />
                </Bar>
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
