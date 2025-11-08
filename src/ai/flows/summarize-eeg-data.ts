'use server';
/**
 * @fileOverview Summarizes key findings from EEG data analysis, highlighting potential seizure events and their characteristics.
 *
 * - summarizeEegData - A function that handles the EEG data summarization process.
 * - SummarizeEegDataInput - The input type for the summarizeEegData function.
 * - SummarizeEegDataOutput - The return type for the summarizeEegData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEegDataInputSchema = z.object({
  eegDataSummary: z
    .string()
    .describe(
      'A detailed summary of the EEG data analysis, including identified anomalies and potential seizure events.'
    ),
});
export type SummarizeEegDataInput = z.infer<typeof SummarizeEegDataInputSchema>;

const SummarizeEegDataOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the key findings from the EEG data analysis, highlighting potential seizure events and their characteristics.'
    ),
});
export type SummarizeEegDataOutput = z.infer<typeof SummarizeEegDataOutputSchema>;

export async function summarizeEegData(input: SummarizeEegDataInput): Promise<SummarizeEegDataOutput> {
  return summarizeEegDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeEegDataPrompt',
  input: {schema: SummarizeEegDataInputSchema},
  output: {schema: SummarizeEegDataOutputSchema},
  prompt: `You are an expert neurologist specializing in analyzing EEG data.

You will receive a detailed summary of the EEG data analysis. Your task is to provide a concise summary of the key findings, highlighting potential seizure events and their characteristics, to help neurologists quickly grasp the essential information and make informed decisions about further investigation.

EEG Data Summary: {{{eegDataSummary}}}`,
});

const summarizeEegDataFlow = ai.defineFlow(
  {
    name: 'summarizeEegDataFlow',
    inputSchema: SummarizeEegDataInputSchema,
    outputSchema: SummarizeEegDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
