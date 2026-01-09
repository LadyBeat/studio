"use server";

import { analyzeRequisitionData, AnomalyDetectionAndPredictionOutput } from "@/ai/flows/anomaly-detection-and-prediction";
import type { Requisition } from "@/lib/data";

export async function getInsights(data: Requisition[]): Promise<AnomalyDetectionAndPredictionOutput> {
  const insights = await analyzeRequisitionData({ requisitionData: JSON.stringify(data) });
  return insights;
}
