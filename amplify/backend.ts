import { defineBackend } from '@aws-amplify/backend'
import { FunctionUrlAuthType, HttpMethod } from 'aws-cdk-lib/aws-lambda'
import { signup } from './functions/signup/resource'

const backend = defineBackend({ signup })

// Public HTTPS endpoint the coming soon form posts to. The Resend key stays in the Lambda.
const url = backend.signup.resources.lambda.addFunctionUrl({
  authType: FunctionUrlAuthType.NONE,
  cors: {
    // Any origin: the endpoint is public anyway, and this also covers the *.amplifyapp.com preview URL.
    allowedOrigins: ['*'],
    allowedMethods: [HttpMethod.POST],
    allowedHeaders: ['content-type'],
  },
})

backend.addOutput({ custom: { signupUrl: url.url } })
