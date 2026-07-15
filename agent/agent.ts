import { defineAgent } from 'eve';
import { deepSeek } from '@ai-sdk/deepseek';

export default defineAgent({
  model: deepSeek('deepseek-v4-flash'),
});
