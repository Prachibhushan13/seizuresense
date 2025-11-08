"use server"

import { generateAlertMessage } from "@/ai/flows/generate-alert-message"
import { reasoningForAnomalyRecognition } from "@/ai/flows/reasoning-for-anomaly-recognition"
import { summarizeEegData } from "@/ai/flows/summarize-eeg-data"
import { eegData } from "./data"

type Probabilities = {
  epilepsy: number;
  parkinsons: number;
  alzheimers: number;
}

export type AnalysisResult = {
  probabilities: Probabilities;
  reasoning: string;
  summary: string;
  alert: string | null;
}

export type HistoryEntry = AnalysisResult & {
    id: string;
    patientId: string;
    fileName: string;
    timestamp: string;
}

// In-memory store for demonstration purposes.
// In a real application, you would use a database like Firestore.
const historyStore: HistoryEntry[] = [];


export async function getAnalysis(
  patientId: string,
  fileName: string
): Promise<AnalysisResult> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const probabilities = {
    epilepsy: Math.floor(Math.random() * 30) + 70, // High probability for epilepsy
    parkinsons: Math.floor(Math.random() * 40),
    alzheimers: Math.floor(Math.random() * 35),
  }

  const eegDataString = `File: ${fileName}\n` + eegData.slice(200, 310).map(d => `t: ${d.time.toFixed(2)}s, v: ${d.voltage.toFixed(2)}µV`).join('\n');
  
  const identifiedEvents = `Detected sharp wave and spike activity between 2.0s and 3.1s, characteristic of interictal epileptiform discharges. Also noting some background slowing which could be indicative of other neurodegenerative processes like Alzheimer's. Minor tremors in the signal could be artifacts or early signs of Parkinson's.`;

  const reasoningInput = {
    eegData: eegDataString,
    probabilityScore: probabilities.epilepsy, // Focus reasoning on highest probability
    identifiedEvents: identifiedEvents,
  };

  const eegDataSummary = `The EEG from '${fileName}' primarily shows epileptiform discharges. Analysis also flags a low probability for early-stage Parkinson's based on subtle tremor artifacts and Alzheimer's due to some observed background slowing. The dominant feature remains the high probability of seizure activity.`;

  const summaryInput = {
    eegDataSummary: eegDataSummary,
  };
  
  const reasoningPromise = reasoningForAnomalyRecognition(reasoningInput);
  const summaryPromise = summarizeEegData(summaryInput);
  
  let alertPromise: Promise<{ alertMessage: string; }> | Promise<null> = Promise.resolve(null);
  if (probabilities.epilepsy > 85) {
    const alertInput = {
      probability: probabilities.epilepsy,
      timestamp: new Date().toISOString(),
    };
    alertPromise = generateAlertMessage(alertInput);
  }

  const [reasoningResult, summaryResult, alertResult] = await Promise.all([reasoningPromise, summaryPromise, alertPromise]);

  const result: AnalysisResult = {
    probabilities: probabilities,
    reasoning: reasoningResult.reasoning,
    summary: summaryResult.summary,
    alert: alertResult?.alertMessage ?? null,
  };
  
  // Store the result
  const historyEntry: HistoryEntry = {
      id: `hist_${Date.now()}`,
      patientId,
      fileName,
      timestamp: new Date().toISOString(),
      ...result
  };
  historyStore.unshift(historyEntry); // Add to the beginning of the array

  return result;
}

export async function getHistory(patientId: string): Promise<HistoryEntry[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return historyStore.filter(entry => entry.patientId === patientId);
}
