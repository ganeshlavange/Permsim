// src/ai/flows/scenario-builder-assistance.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI assistance in configuring permission scenarios.
 *
 * It offers suggestions for files and users to modify based on a given scenario.
 * - scenarioBuilderAssistance - The function to get AI assistance for scenario building.
 * - ScenarioBuilderAssistanceInput - The input type for the scenarioBuilderAssistance function.
 * - ScenarioBuilderAssistanceOutput - The return type for the scenarioBuilderAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScenarioBuilderAssistanceInputSchema = z.object({
  scenarioDescription: z
    .string()
    .describe('A description of the permission scenario to configure.'),
  existingSetup: z
    .string()
    .optional()
    .describe('A description of the existing file system setup, if any.'),
});
export type ScenarioBuilderAssistanceInput = z.infer<
  typeof ScenarioBuilderAssistanceInputSchema
>;

const ScenarioBuilderAssistanceOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-generated suggestions for files and users to modify to achieve the described permission scenario.'
    ),
});
export type ScenarioBuilderAssistanceOutput = z.infer<
  typeof ScenarioBuilderAssistanceOutputSchema
>;

export async function scenarioBuilderAssistance(
  input: ScenarioBuilderAssistanceInput
): Promise<ScenarioBuilderAssistanceOutput> {
  return scenarioBuilderAssistanceFlow(input);
}

const scenarioBuilderAssistancePrompt = ai.definePrompt({
  name: 'scenarioBuilderAssistancePrompt',
  input: {schema: ScenarioBuilderAssistanceInputSchema},
  output: {schema: ScenarioBuilderAssistanceOutputSchema},
  prompt: `You are an AI assistant helping a user configure a Linux permission scenario.

The user will provide a description of the scenario they want to create, and optionally an existing setup.

Your task is to suggest specific files and users to modify, along with the necessary permission changes (SUID, SGID, sticky bit, ACLs), to achieve the desired scenario.

Scenario Description: {{{scenarioDescription}}}
Existing Setup: {{{existingSetup}}}

Suggestions:`,
});

const scenarioBuilderAssistanceFlow = ai.defineFlow(
  {
    name: 'scenarioBuilderAssistanceFlow',
    inputSchema: ScenarioBuilderAssistanceInputSchema,
    outputSchema: ScenarioBuilderAssistanceOutputSchema,
  },
  async input => {
    const {output} = await scenarioBuilderAssistancePrompt(input);
    return output!;
  }
);
