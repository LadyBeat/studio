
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

const COLORS: Record<string, string> = {
    'Mensual': 'hsl(var(--chart-1))',
    'Directa': 'hsl(var(--chart-2))',
    'Otra': 'hsl(var(--chart-3))'
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const textAnchor = x > cx ? 'start' : 'end';

  // Position label outside if it's the "Otra" slice to avoid overlap
  if (name === 'Otra') {
    const newRadius = outerRadius + 15;
    const x_line_end = cx + newRadius * Math.cos(-midAngle * RADIAN);
    const y_line_end = cy + newRadius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x_line_end} y={y_line_end} fill="hsl(var(--foreground))" textAnchor={textAnchor} dominantBaseline="central" className="text-xs">
        {`${(percent * 100).toFixed(2)}%`}
      </text>
    );
  }

  return (
    <text x={x} y={y} fill="white" textAnchor={textAnchor} dominantBaseline="central" className="text-xs font-bold">
      {`${(percent * 100).toFixed(2)}%`}
    </text>
  );
};

export function SpendingBreakdownChart({ data }: { data: Requisition[] }) {
  const typeCounts = data.reduce((acc, req) => {
    acc[req.requisitionType] = (acc[req.requisitionType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(typeCounts).map(([name, value]) => ({
    name,
    value,
    fill: COLORS[name as keyof typeof COLORS] || 'hsl(var(--muted))',
  }));

  const chartConfig = {
    value: {
      label: "Requisiciones",
    },
    ...Object.fromEntries(Object.keys(typeCounts).map(type => [type, { label: type, color: COLORS[type] }]))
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
              innerRadius={80} 
              outerRadius={120}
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
