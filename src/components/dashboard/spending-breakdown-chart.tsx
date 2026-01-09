
"use client";

import { Pie, PieChart, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { Requisition } from "@/lib/data";
import React from 'react';

const COLORS: Record<string, string> = {
    'Gasto Mensual (Plan)': 'hsl(var(--chart-1))',
    'Directa (No plan)': 'hsl(var(--chart-2))',
    'Otra': 'hsl(var(--chart-3))'
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const textAnchor = x > cx ? 'start' : 'end';

  if (percent < 0.05) return null;

  return (
    <text x={x} y={y} fill="white" textAnchor={textAnchor} dominantBaseline="central" className="text-xs font-bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const labelMapping: Record<string, string> = {
    'Mensual': 'Gasto Mensual (Plan)',
    'Directa': 'Directa (No plan)',
    'Otra': 'Otra'
};


export function SpendingBreakdownChart({ data }: { data: Requisition[] }) {
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <Card className="col-span-1 flex flex-col">
              <CardHeader>
                <CardTitle>Tipo de Gasto</CardTitle>
                <CardDescription>Distribución de requisiciones por tipo.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center pb-0">
                {/* Placeholder for chart */}
              </CardContent>
            </Card>
        );
    }
  
  const typeCounts = data.reduce((acc, req) => {
    const mappedType = labelMapping[req.requisitionType] || req.requisitionType;
    acc[mappedType] = (acc[mappedType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(typeCounts).map(([name, value]) => ({
    name,
    value,
    fill: COLORS[name] || 'hsl(var(--muted))',
  }));

  const chartConfig = {
    value: {
      label: "Requisiciones",
    },
    ...Object.fromEntries(chartData.map(d => [d.name, { label: d.name, color: d.fill }]))
  };

  return (
    <Card className="col-span-1 flex flex-col">
      <CardHeader>
        <CardTitle>Tipo de Gasto</CardTitle>
        <CardDescription>Distribución de requisiciones por tipo.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltipContent nameKey="name" />
            <Pie 
              data={chartData} 
              dataKey="value" 
              nameKey="name" 
              innerRadius={60} 
              outerRadius={100}
              labelLine={false}
              label={renderCustomizedLabel}
            >
                 {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
