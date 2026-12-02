# Living Yard, coming soon page

Landing page: opening slat reveal (from mockup 1) + Sketch to build (mockup 3). React + Vite.

- `npm install` then `npm run dev` to work locally.
- `npm run build` makes the static site in `dist/` (what Amplify deploys).
- `npm run build:preview` makes a single self-contained HTML file in `dist-preview/`.

## Email signups (Resend)
`amplify/` is an Amplify Gen 2 backend with one Lambda (`amplify/functions/signup`). For each signup it:
- saves the email as a contact in the Resend segment "Living Yard launch list",
- sends the subscriber a welcome email from hello@livingyard.ae (replies go to the hello@livingyard.ae inbox in Resend),
- sends a notice of the signup to hello@livingyard.ae.

The Lambda's public Function URL is written to `amplify_outputs.json` during the Amplify build and baked into the form. The Resend API key lives only in the Amplify secret `RESEND_API_KEY`.

## Deploy on AWS Amplify
1. In Amplify, Create new app > GitHub > `fifty2-dxb/livingyard`, branch `main`. Let it create the service role it asks for.
2. Before (or right after) the first deploy, add the secret: Hosting > Secrets > Manage secrets > `RESEND_API_KEY` = a Resend API key with full access.
3. Deploy. `amplify.yml` deploys the backend first, then builds the site.

## Before launch
Edit `src/config.js`: launch date, WhatsApp number, Instagram link (sample values now).
Replace the photos in `src/assets/` with full-resolution originals (current ones are cropped from an Instagram screenshot).
