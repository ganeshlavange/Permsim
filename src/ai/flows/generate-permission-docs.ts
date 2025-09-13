'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating documentation
 * for a given Linux permission setup, explaining how the permissions work,
 * which users and groups have what access, and example use cases.
 *
 * - generatePermissionDocs - A function that generates documentation for a Linux permission setup.
 * - GeneratePermissionDocsInput - The input type for the generatePermissionDocs function.
 * - GeneratePermissionDocsOutput - The return type for the generatePermissionDocs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePermissionDocsInputSchema = z.object({
  directoryStructure: z
    .string()
    .describe('A description of the directory structure.'),
  suidFiles: z.array(z.string()).describe('List of files with SUID bit set.'),
  sgidDirectories: z
    .array(z.string())
    .describe('List of directories with SGID bit set.'),
  stickyBitDirectories: z
    .array(z.string())
    .describe('List of directories with sticky bit set.'),
  aclInformation: z.string().describe('Description of ACL settings.'),
});
export type GeneratePermissionDocsInput = z.infer<
  typeof GeneratePermissionDocsInputSchema
>;

const GeneratePermissionDocsOutputSchema = z.object({
  documentation: z.string().describe('Generated documentation for the permission setup.'),
});
export type GeneratePermissionDocsOutput = z.infer<
  typeof GeneratePermissionDocsOutputSchema
>;

export async function generatePermissionDocs(
  input: GeneratePermissionDocsInput
): Promise<GeneratePermissionDocsOutput> {
  return generatePermissionDocsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePermissionDocsPrompt',
  input: {schema: GeneratePermissionDocsInputSchema},
  output: {schema: GeneratePermissionDocsOutputSchema},
  prompt: `You are an expert Linux system administrator. Generate documentation based on the provided permission setup.

Directory Structure: {{{directoryStructure}}}
SUID Files: {{#if suidFiles}}{{#each suidFiles}}- {{{this}}}{{/each}}{{else}}None{{/if}}
SGID Directories: {{#if sgidDirectories}}{{#each sgidDirectories}}- {{{this}}}{{/each}}{{else}}None{{/if}}
Sticky Bit Directories: {{#if stickyBitDirectories}}{{#each stickyBitDirectories}}- {{{this}}}{{/each}}{{else}}None{{/if}}
ACL Information: {{{aclInformation}}}

Explain how the permissions work, which users and groups have what access, and provide example use cases.`,
});

const generatePermissionDocsFlow = ai.defineFlow(
  {
    name: 'generatePermissionDocsFlow',
    inputSchema: GeneratePermissionDocsInputSchema,
    outputSchema: GeneratePermissionDocsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
