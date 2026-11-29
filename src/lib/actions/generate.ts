import { createAction, Property } from '@activepieces/pieces-framework';
import { aceAuth } from '../auth';
import { post } from '../client';
import { submission } from '../task';

const VERSIONS = ['8.2', '8.1', '8', '7', '6.1', '6', '5.2'];

export const generateImage = createAction({
  name: 'generate_image',
  displayName: 'Create a Midjourney image task',
  description: 'Submit one billable Midjourney Imagine request. Use Get Midjourney task to retrieve the image.',
  auth: aceAuth,
  props: {
    prompt: Property.LongText({
      displayName: 'Prompt',
      description: 'Describe the image. You can include Midjourney prompt parameters such as --ar 1:1.',
      required: true,
    }),
    version: Property.StaticDropdown({
      displayName: 'Version',
      description: 'Image model version. Defaults to 8.2.',
      required: false,
      options: { options: VERSIONS.map((version) => ({ label: version, value: version })) },
    }),
  },
  async run({ auth, propsValue }) {
    const prompt = propsValue.prompt?.trim();
    const version = propsValue.version ?? '8.2';
    if (!prompt) throw new Error('Enter a prompt.');
    if (!VERSIONS.includes(version)) throw new Error('Choose a supported Midjourney version.');
    return submission(await post(auth.secret_text, '/midjourney/imagine', {
      action: 'generate',
      async: true,
      mode: 'fast',
      prompt,
      version,
    }));
  },
});
