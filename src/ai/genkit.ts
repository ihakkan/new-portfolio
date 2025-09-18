import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1'})],
  // Use gemini-2.5-flash-preview for faster responses
  model: 'googleai/gemini-2.5-flash-preview',
});
