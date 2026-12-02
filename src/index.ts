import { createPiece } from '@activepieces/pieces-framework';
import { completeTextAction } from './lib/actions/complete-text';
import { aceAuth } from './lib/auth';

export const aceDeepSeek = createPiece({
  displayName: 'Ace Data Cloud DeepSeek',
  description: 'Run a DeepSeek Flash text completion with an Ace Data Cloud application key.',
  logoUrl: 'https://cdn.acedata.cloud/bc71ae.png',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [completeTextAction],
  triggers: []
});
