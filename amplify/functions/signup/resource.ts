import { defineFunction, secret } from '@aws-amplify/backend'

export const signup = defineFunction({
  name: 'signup',
  entry: './handler.ts',
  timeoutSeconds: 15,
  runtime: 22,
  environment: {
    RESEND_API_KEY: secret('RESEND_API_KEY'),
    RESEND_SEGMENT_ID: '5286ffbd-3159-4edd-8c77-fff789792e8e', // "Living Yard launch list"
    FROM_EMAIL: 'Living Yard <hello@livingyard.ae>',
    REPLY_TO: 'hello@livingyard.ae',
    NOTIFY_EMAIL: 'hello@livingyard.ae', // receives a notice for every signup
  },
})
