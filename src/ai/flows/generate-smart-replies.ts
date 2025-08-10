// This is a server-side file!
'use server';

/**
 * @fileOverview Generates smart reply suggestions for an email.
 *
 * - generateSmartReplies - A function that generates smart reply suggestions for an email.
 * - GenerateSmartRepliesInput - The input type for the generateSmartReplies function.
 * - GenerateSmartRepliesOutput - The return type for the generateSmartReplies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSmartRepliesInputSchema = z.object({
  emailContent: z
    .string()
    .describe('The content of the email to generate replies for.'),
});
export type GenerateSmartRepliesInput = z.infer<typeof GenerateSmartRepliesInputSchema>;

const GenerateSmartRepliesOutputSchema = z.object({
  replies: z.array(z.string()).describe('An array of suggested replies.'),
});
export type GenerateSmartRepliesOutput = z.infer<typeof GenerateSmartRepliesOutputSchema>;

export async function generateSmartReplies(input: GenerateSmartRepliesInput): Promise<GenerateSmartRepliesOutput> {
  return generateSmartRepliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSmartRepliesPrompt',
  input: {schema: GenerateSmartRepliesInputSchema},
  output: {schema: GenerateSmartRepliesOutputSchema},
  prompt: `You are an AI assistant that suggests smart replies for emails.

  Generate three brief, relevant replies based on the email content below:

  Email Content:
  {{emailContent}}`,
});

const generateSmartRepliesFlow = ai.defineFlow(
  {
    name: 'generateSmartRepliesFlow',
    inputSchema: GenerateSmartRepliesInputSchema,
    outputSchema: GenerateSmartRepliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
