'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1'})],
  // Use gemini-1.5-flash for faster responses, with gemini-1.5-pro as a fallback for stability.
  model: {
    name: 'googleai/gemini-1.5-flash-latest',
    fallback: 'googleai/gemini-1.5-pro-latest',
  },
});
