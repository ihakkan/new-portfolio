'use server';

/**
 * @fileOverview This file implements the voice command navigation flow for the HakkanOS portfolio.
 *
 * It allows users to navigate the site using voice commands, such as "Show me Hakkan's projects".
 * The flow uses a Genkit prompt to interpret the voice command and determine the appropriate section to navigate to.
 *
 * @interface VoiceNavigationInput - The input type for the voiceNavigation function, containing the voice command.
 * @interface VoiceNavigationOutput - The output type for the voiceNavigation function, indicating the section to navigate to.
 * @function voiceNavigation - A function that processes the voice command and returns the target section.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceNavigationInputSchema = z.object({
  voiceCommand: z.string().describe('The voice command spoken by the user.'),
});
export type VoiceNavigationInput = z.infer<typeof VoiceNavigationInputSchema>;

const VoiceNavigationOutputSchema = z.object({
  targetSection: z
    .string()
    .describe(
      'The target section to navigate to, based on the voice command. e.g., "projects", "skills", "resume", "contact".' 
    ),
});
export type VoiceNavigationOutput = z.infer<typeof VoiceNavigationOutputSchema>;

export async function voiceNavigation(input: VoiceNavigationInput): Promise<VoiceNavigationOutput> {
  return voiceNavigationFlow(input);
}

const navigationPrompt = ai.definePrompt({
  name: 'navigationPrompt',
  input: {schema: VoiceNavigationInputSchema},
  output: {schema: VoiceNavigationOutputSchema},
  prompt: `You are a navigation assistant for a personal portfolio website. The website has the following sections: projects, skills, resume, contact.

  The user will provide a voice command, and you must determine which section the user wants to navigate to.

  Voice Command: {{{voiceCommand}}}

  Based on the voice command, determine the most appropriate section to navigate to. Return the name of the section. Possible values are: projects, skills, resume, contact. If the voice command is not clear, default to the home page (return an empty string).
  `,
});

const voiceNavigationFlow = ai.defineFlow(
  {
    name: 'voiceNavigationFlow',
    inputSchema: VoiceNavigationInputSchema,
    outputSchema: VoiceNavigationOutputSchema,
  },
  async input => {
    const {output} = await navigationPrompt(input);
    return output!;
  }
);
