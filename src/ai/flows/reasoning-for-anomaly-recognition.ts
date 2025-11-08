'use server';
/**
 * @fileOverview An AI agent that provides reasoning for seizure detection, referencing specific patterns and anomalies in EEG data.
 *
 * - reasoningForAnomalyRecognition - A function that handles the reasoning process for seizure detection.
 * - ReasoningForAnomalyRecognitionInput - The input type for the reasoningForAnomalyRecognition function.
 * - ReasoningForAnomalyRecognitionOutput - The return type for the reasoningForAnomalyRecognition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReasoningForAnomalyRecognitionInputSchema = z.object({
  eegData: z
    .string()
    .describe('The raw EEG dataset in a standard format, such as CSV or EDF.'),
  probabilityScore: z
    .number()
    .describe(
      'The probability score (percentage) indicating the likelihood of an epileptic event.'
    ),
  identifiedEvents: z
    .string()
    .describe(
      'A description of the identified potential seizure events highlighted in the EEG data.'
    ),
});
export type ReasoningForAnomalyRecognitionInput = z.infer<
  typeof ReasoningForAnomalyRecognitionInputSchema
>;

const ReasoningForAnomalyRecognitionOutputSchema = z.object({
  reasoning: z
    .string()
    .describe(
      'A detailed explanation of the reasoning behind the seizure detection, referencing specific patterns and anomalies in the EEG data.'
    ),
});
export type ReasoningForAnomalyRecognitionOutput = z.infer<
  typeof ReasoningForAnomalyRecognitionOutputSchema
>;

export async function reasoningForAnomalyRecognition(
  input: ReasoningForAnomalyRecognitionInput
): Promise<ReasoningForAnomalyRecognitionOutput> {
  return reasoningForAnomalyRecognitionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reasoningForAnomalyRecognitionPrompt',
  input: {schema: ReasoningForAnomalyRecognitionInputSchema},
  output: {schema: ReasoningForAnomalyRecognitionOutputSchema},
  prompt: `You are an expert neurologist explaining the reasoning behind a seizure detection in an EEG dataset.

You are provided with the raw EEG data, a probability score indicating the likelihood of an epileptic event, and a description of identified potential seizure events.

Based on this information, provide a detailed explanation of the reasoning behind the seizure detection, referencing specific patterns and anomalies in the EEG data.

EEG Data: {{{eegData}}}
Probability Score: {{{probabilityScore}}}
Identified Events: {{{identifiedEvents}}}

Reasoning:`,
});

const reasoningForAnomalyRecognitionFlow = ai.defineFlow(
  {
    name: 'reasoningForAnomalyRecognitionFlow',
    inputSchema: ReasoningForAnomalyRecognitionInputSchema,
    outputSchema: ReasoningForAnomalyRecognitionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
