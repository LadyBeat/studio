'use server';

/**
 * @fileOverview This file contains the Genkit flow for analyzing requisition data, highlighting anomalies,
 * and predicting potential delays using generative AI to optimize the procurement process.
 *
 * - analyzeRequisitionData - A function that initiates the analysis and prediction flow.
 * - AnomalyDetectionAndPredictionInput - The input type for the analyzeRequisitionData function.
 * - AnomalyDetectionAndPredictionOutput - The return type for the analyzeRequisitionData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionAndPredictionInputSchema = z.object({
  requisitionData: z.string().describe('JSON string containing requisition data with fields like submission date, authorization date, purchase order date, branch, user, requisition type, and status.'),
});
export type AnomalyDetectionAndPredictionInput = z.infer<typeof AnomalyDetectionAndPredictionInputSchema>;

const AnomalyDetectionAndPredictionOutputSchema = z.object({
  anomalies: z.string().describe('Description of anomalies detected in the requisition data, if any.'),
  predictedDelays: z.string().describe('Description of potential delays predicted based on historical data.'),
  optimizationSuggestions: z.string().describe('Suggestions for optimizing the procurement process based on the analysis.'),
});
export type AnomalyDetectionAndPredictionOutput = z.infer<typeof AnomalyDetectionAndPredictionOutputSchema>;

export async function analyzeRequisitionData(input: AnomalyDetectionAndPredictionInput): Promise<AnomalyDetectionAndPredictionOutput> {
  return anomalyDetectionAndPredictionFlow(input);
}

const anomalyDetectionAndPredictionPrompt = ai.definePrompt({
  name: 'anomalyDetectionAndPredictionPrompt',
  input: {schema: AnomalyDetectionAndPredictionInputSchema},
  output: {schema: AnomalyDetectionAndPredictionOutputSchema},
  prompt: `You are an AI assistant that analyzes requisition data to identify anomalies, predict potential delays, and suggest optimizations.

  Analyze the following requisition data:
  {{requisitionData}}

  Based on this data, provide the following:
  1.  A description of any anomalies detected in the data.
  2.  A description of potential delays predicted based on historical data.
  3.  Suggestions for optimizing the procurement process.

  Ensure that the output is clear, concise, and actionable for business users.
  `,
});

const anomalyDetectionAndPredictionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionAndPredictionFlow',
    inputSchema: AnomalyDetectionAndPredictionInputSchema,
    outputSchema: AnomalyDetectionAndPredictionOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionAndPredictionPrompt(input);
    return output!;
  }
);
