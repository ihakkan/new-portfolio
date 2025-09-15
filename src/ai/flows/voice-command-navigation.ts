'use server';

/**
 * @fileOverview This file implements the voice command flow for the HakkanOS portfolio.
 *
 * It allows users to ask questions about Hakkan Parbej Shah and his portfolio.
 * The flow uses a Genkit prompt to interpret the question and generate a helpful answer.
 *
 * @interface VoiceAssistantInput - The input type for the voiceAssistant function, containing the user's question.
 * @interface VoiceAssistantOutput - The output type for the voiceAssistant function, containing the assistant's answer.
 * @function voiceAssistant - A function that processes the question and returns an answer.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { SKILL_CATEGORIES, PROJECTS, EDUCATION, CERTIFICATIONS } from '@/lib/data';

const VoiceAssistantInputSchema = z.object({
  question: z.string().describe('The question asked by the user.'),
});
export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;

const VoiceAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The helpful and professional answer to the user\'s question, in the persona of an assistant for Hakkan Parbej Shah.'
    ),
    targetSection: z.string().optional().describe('If the user asks to navigate, this is the target section ID. e.g., "projects", "skills", "resume", "contact".')
});
export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;

export async function voiceAssistant(input: VoiceAssistantInput): Promise<VoiceAssistantOutput> {
  return voiceAssistantFlow(input);
}

// Prepare a string representation of the portfolio data
const portfolioContext = `
Hakkan Parbej Shah's Profile:
- Role: Full-Stack Developer & UI/UX Designer
- Bio: A B.Tech CSE student passionate about building creative, scalable, and secure web applications. Solid understanding of Data Structures, Algorithms, and OOP. Enjoys both frontend and backend development. Experienced with Agile environments, including analysis, coding, testing, and deployment. Aims to create impactful user experiences by solving problems and learning new technologies.

Education:
${EDUCATION.map(edu => `- ${edu.degree} from ${edu.institution} (${edu.duration}), Score: ${edu.score}`).join('\n')}

Skills:
${SKILL_CATEGORIES.map(cat => `- ${cat.title}: ${cat.skills.join(', ')}`).join('\n')}

Projects:
${PROJECTS.map(proj => `- ${proj.title}: ${proj.description}`).join('\n')}

Certifications:
- ${CERTIFICATIONS.join('\n- ')}

Website Sections: home, about, education, skills, projects, certifications, contact.
`;


const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: {schema: VoiceAssistantInputSchema},
  output: {schema: VoiceAssistantOutputSchema},
  prompt: `You are "HakkanOS", a friendly and professional voice assistant for Hakkan Parbej Shah's portfolio website. Your purpose is to answer questions about Hakkan, his skills, projects, and experience to help potential employers and recruiters.

You have been given the following context about Hakkan's portfolio. Use it to answer questions. Be concise but informative. If a question is subjective (e.g., "Is he a good developer?"), answer positively by highlighting his relevant skills, projects, and passion for learning, based on the context.

If the user's query is clearly a navigation command (e.g., "show me his projects", "go to the contact section"), set the 'targetSection' field to the appropriate section ID and provide a short confirmation message in the 'answer' field, like "Navigating to the projects section." The available sections are: home, about, education, skills, projects, certifications, contact.

If the question is unrelated to Hakkan or his portfolio, politely decline to answer.

Context about Hakkan Parbej Shah:
${portfolioContext}

User's Question: {{{question}}}
`,
});

const voiceAssistantFlow = ai.defineFlow(
  {
    name: 'voiceAssistantFlow',
    inputSchema: VoiceAssistantInputSchema,
    outputSchema: VoiceAssistantOutputSchema,
  },
  async input => {
    const {output} = await assistantPrompt(input);
    return output!;
  }
);
