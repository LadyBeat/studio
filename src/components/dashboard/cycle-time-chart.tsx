
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, LabelList, Cell } from "recharts";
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
} from "@/components/ui/chart";
import type { Requisition } from "@/lib/data";
import { differenceInDays, parseISO } from "date-fns";

const calculateAverageCycleTimes = (data: Requisition[]) => {
  let totalAuthTime = 0;
  let authCount = 0;
  let totalOcTime = 0;
  let ocCount = 0;
  let totalCycleTime = 0;
  let cycleCount = 0;

  data.forEach((req) => {
    const submission = parseISO(req.submissionDate);
    const authorization = req.authorizationDate ? parseISO(req.authorizationDate) : null;
    const purchaseOrder = req.purchaseOrderDate ? parseISO(req.purchaseOrderDate) : null;

    if (authorization) {
      totalAuthTime += differenceInDays(authorization, submission);
      authCount++;
    }
    if (authorization && purchaseOrder) {
      totalOcTime += differenceInDays(purchaseOrder, authorization);
      ocCount++;
    }
    if (purchaseOrder) {
      totalCycleTime += differenceInDays(purchaseOrder, submission);
      cycleCount++;
    }
  });

  return {
    avgAuthTime: authCount > 0 ? parseFloat((totalAuthTime / authCount).toFixed(1)) : 0,
    avgOcTime: ocCount > 0 ? parseFloat((totalOcTime / ocCount).toFixed(1)) : 0,
    avgTotalTime: cycleCount > 0 ? parseFloat((totalCycleTime / cycleCount).toFixed(1)) : 0,
  };
};


export function CycleTimeChart({ data }: { data: Requisition[] }) {
  const { avgAuthTime, avgOcTime, avgTotalTime } = calculateAverageCycleTimes(data);

  const chartData = [
    { name: "Emisión a Autorización", days: avgAuthTime, fill: "hsl(var(--chart-1))" },
    { name: "Autorización a OC", days: avgOcTime, fill: "hsl(var(--chart-2))" },
    { name: "Ciclo Total (Emisión a OC)", days: avgTotalTime, fill: "hsl(var(--chart-3))" },
  ];
  
  const chartConfig = {
    days: {
      label: "Días",
    },
  };

  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader>
        <CardTitle>Tiempo Promedio de Ciclo</CardTitle>
        <CardDescription>
          Tiempo promedio en días para cada etapa del proceso.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={160}
              className="text-sm"
            />
            <XAxis dataKey="days" type="number" hide />
            <Tooltip cursor={false} content={<ChartTooltipContent indicator="line" hideLabel />} />
            <Bar dataKey="days" radius={4} barSize={32}>
               {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
                <LabelList
                    dataKey="days"
                    position="right"
                    offset={8}
                    className="fill-foreground text-sm"
                    formatter={(value: number) => `${value} días`}
                />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
