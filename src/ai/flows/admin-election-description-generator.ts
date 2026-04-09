'use server';
/**
 * @fileOverview An AI agent to generate clear and compelling descriptions for new elections.
 *
 * - generateElectionDescription - A function that handles the election description generation process.
 * - GenerateElectionDescriptionInput - The input type for the generateElectionDescription function.
 * - GenerateElectionDescriptionOutput - The return type for the generateElectionDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateElectionDescriptionInputSchema = z.object({
  electionTitle: z.string().describe('The title of the election, e.g., "Student Council President Election".'),
  votingPeriod: z.string().describe('The period during which voting will take place, e.g., "From January 1st to January 15th".'),
  purpose: z.string().describe('The main purpose or goal of the election, e.g., "To elect the new student council president".'),
});
export type GenerateElectionDescriptionInput = z.infer<typeof GenerateElectionDescriptionInputSchema>;

const GenerateElectionDescriptionOutputSchema = z.object({
  description: z.string().describe('A clear, compelling, and professional description for the election.'),
});
export type GenerateElectionDescriptionOutput = z.infer<typeof GenerateElectionDescriptionOutputSchema>;

export async function generateElectionDescription(input: GenerateElectionDescriptionInput): Promise<GenerateElectionDescriptionOutput> {
  return adminElectionDescriptionGeneratorFlow(input);
}

const adminElectionDescriptionPrompt = ai.definePrompt({
  name: 'adminElectionDescriptionPrompt',
  input: { schema: GenerateElectionDescriptionInputSchema },
  output: { schema: GenerateElectionDescriptionOutputSchema },
  prompt: `You are an AI assistant tasked with writing clear, compelling, and professional descriptions for online elections.

Generate an election description based on the following details:

Election Title: {{{electionTitle}}}
Voting Period: {{{votingPeriod}}}
Purpose: {{{purpose}}}

Ensure the description is engaging, informative, and encourages participation. Focus on the importance of the election and what it aims to achieve.`,
});

const adminElectionDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'adminElectionDescriptionGeneratorFlow',
    inputSchema: GenerateElectionDescriptionInputSchema,
    outputSchema: GenerateElectionDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await adminElectionDescriptionPrompt(input);
    return output!;
  }
);
