"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AnomalyDetectionAndPredictionOutput } from "@/ai/flows/anomaly-detection-and-prediction";
import type { Requisition } from "@/lib/data";
import { Skeleton } from "../ui/skeleton";
import { getInsights } from "@/app/actions/ai";

export function AIInsights({ data }: { data: Requisition[] }) {
  const [open, setOpen] = useState(false);
  const [insights, setInsights] = useState<AnomalyDetectionAndPredictionOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetInsights = async () => {
    setOpen(true);
    if (!insights) {
      setLoading(true);
      try {
        const result = await getInsights(data);
        setInsights(result);
      } catch (error) {
        console.error("Failed to get AI insights:", error);
        // Optionally, show an error message to the user
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <Button onClick={handleGetInsights} variant="outline">
        <Lightbulb className="mr-2 h-4 w-4" />
        Intelligent Insights
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lightbulb />
              Intelligent Insights
            </DialogTitle>
            <DialogDescription>
              AI-powered analysis of the current requisition data.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 grid gap-6">
            {loading ? (
              <>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
                 <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
                 <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Anomalies Detected</h3>
                  <p className="text-sm text-muted-foreground">{insights?.anomalies}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Predicted Delays</h3>
                  <p className="text-sm text-muted-foreground">{insights?.predictedDelays}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Optimization Suggestions</h3>
                  <p className="text-sm text-muted-foreground">{insights?.optimizationSuggestions}</p>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
