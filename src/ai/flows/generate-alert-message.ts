'use server';

/**
 * @fileOverview This flow generates an alert message when a high probability of seizure activity is detected.
 *
 * - generateAlertMessage - A function that generates the alert message.
 * - GenerateAlertMessageInput - The input type for the generateAlertMessage function.
 * - GenerateAlertMessageOutput - The return type for the generateAlertMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAlertMessageInputSchema = z.object({
  probability: z
    .number()
    .describe('The probability of seizure activity (0-100).'),
  timestamp: z.string().describe('The timestamp of the EEG data.'),
});
export type GenerateAlertMessageInput = z.infer<
  typeof GenerateAlertMessageInputSchema
>;

const GenerateAlertMessageOutputSchema = z.object({
  alertMessage: z.string().describe('The generated alert message.'),
});
export type GenerateAlertMessageOutput = z.infer<
  typeof GenerateAlertMessageOutputSchema
>;

export async function generateAlertMessage(
  input: GenerateAlertMessageInput
): Promise<GenerateAlertMessageOutput> {
  return generateAlertMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAlertMessagePrompt',
  input: {schema: GenerateAlertMessageInputSchema},
  output: {schema: GenerateAlertMessageOutputSchema},
  prompt: `A high probability ({{{probability}}}%) of seizure activity was detected at {{{timestamp}}}. Please check on the patient immediately.`,
});

const generateAlertMessageFlow = ai.defineFlow(
  {
    name: 'generateAlertMessageFlow',
    inputSchema: GenerateAlertMessageInputSchema,
    outputSchema: GenerateAlertMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
