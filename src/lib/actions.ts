"use server"

import { generateAlertMessage } from "@/ai/flows/generate-alert-message"
import { reasoningForAnomalyRecognition } from "@/ai/flows/reasoning-for-anomaly-recognition"
import { summarizeEegData } from "@/ai/flows/summarize-eeg-data"
import { eegData } from "./data"

export type AnalysisResult = {
  probability: number;
  reasoning: string;
  summary: string;
  alert: string | null;
}

export async function getAnalysis(
  fileName: string
): Promise<AnalysisResult> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const probability = Math.floor(Math.random() * 30) + 70; // Generate a high probability between 70% and 99%

  const eegDataString = `File: ${fileName}\n` + eegData.slice(200, 310).map(d => `t: ${d.time.toFixed(2)}s, v: ${d.voltage.toFixed(2)}µV`).join('\n');
  
  const identifiedEvents = "Detected sharp wave and spike activity between 2.0s and 3.1s, characteristic of interictal epileptiform discharges.";

  const reasoningInput = {
    eegData: eegDataString,
    probabilityScore: probability,
    identifiedEvents: identifiedEvents,
  };

  const eegDataSummary = `The EEG recording from file '${fileName}' shows a period of anomalous high-amplitude, high-frequency activity between 2.0s and 3.1s. The peak amplitude reached approximately 60µV, significantly above the baseline of ~20µV. This pattern is consistent with epileptiform spike-and-wave discharges. The rest of the recording shows normal background activity.`;

  const summaryInput = {
    eegDataSummary: eegDataSummary,
  };
  
  const reasoningPromise = reasoningForAnomalyRecognition(reasoningInput);
  const summaryPromise = summarizeEegData(summaryInput);
  
  let alertPromise: Promise<{ alertMessage: string; }> | Promise<null> = Promise.resolve(null);
  if (probability > 85) {
    const alertInput = {
      probability: probability,
      timestamp: new Date().toISOString(),
    };
    alertPromise = generateAlertMessage(alertInput);
  }

  const [reasoningResult, summaryResult, alertResult] = await Promise.all([reasoningPromise, summaryPromise, alertPromise]);

  return {
    probability: probability,
    reasoning: reasoningResult.reasoning,
    summary: summaryResult.summary,
    alert: alertResult?.alertMessage ?? null,
  };
}
