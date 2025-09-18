import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({
      // Specify API version for stability
      apiVersion: 'v1beta',
  })],
  // Use gemini-2.5-flash-preview for faster responses
  model: 'googleai/gemini-2.5-flash-preview',
});

    