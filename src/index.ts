import { createPiece } from '@activepieces/pieces-framework';
import { aceAuth } from './lib/auth';
import { generateImage } from './lib/actions/generate';
import { getTask } from './lib/actions/get-task';

export const midjourney = createPiece({
  displayName: 'Midjourney',
  description: 'Create and retrieve Midjourney images using an Ace Data Cloud application with existing Midjourney access.',
  logoUrl: 'https://raw.githubusercontent.com/AceDataCloud/MidjourneyDify/99e1849c4fb0a9028d1f9662914035e371cdcc72/_assets/icon.png',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [generateImage, getTask],
  triggers: [],
});
