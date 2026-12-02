import { PieceAuth } from '@activepieces/pieces-framework';

export const aceAuth = PieceAuth.SecretText({
  displayName: 'Ace Data Cloud API key',
  description: 'Use an Ace Data Cloud application with existing Midjourney API access. Open [Applications](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen) and copy its API KEY, or create a dedicated key under Manage Keys → Create. Check Allowed APIs, the application balance and current pricing. Paste only the API key without Bearer; a platform management token is not an application API key.',
  required: true,
});
