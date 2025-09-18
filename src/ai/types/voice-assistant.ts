import {z} from 'zod';

/**
 * @fileOverview This file defines the types for the voice command flow.
 *
 * @interface VoiceAssistantInput - The input type for the voiceAssistant function, containing the user's question.
 * @interface VoiceAssistantOutput - The output type for the voiceAssistant function, containing the assistant's answer.
 */

export const VoiceAssistantInputSchema = z.object({
  question: z.string().describe('The question asked by the user.'),
});
export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;

export const VoiceAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The helpful and professional answer to the user\'s question, in the persona of an assistant for Hakkan Parbej Shah.'
    ),
    targetSection: z.string().optional().describe('If the user asks to navigate, this is the target section ID. e.g., "projects", "skills", "resume", "contact".')
});
export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;
