# Jamal ul Quran — official app website

This domain presents one digital product: the Jamal ul Quran mobile application for Android and iPhone. The homepage and /jamal-ul-quran render the same app landing page. Required app terms, privacy and contact information remain available. No book catalogue, publishing submissions or book checkout is offered. Old catalogue routes redirect to the homepage. Creem review is not submitted.

## Development
Use Node.js >=22.13. Run npm ci, npx next build and npx next start. The existing Vercel workflow uses Next.js rather than the historical starter build script. Production deploys from main to https://www.nadvipublications.online.

## Checks
Run npx tsc --noEmit and npx eslint app. Start the server on port 3210 and run node --test tests/*.test.mjs. TEST_BASE_URL can point to production for public-route checks.

## Content and contact
The owner approved support@nadvipublications.online, +92 343 2922442, and the Karachi postal address shown on the landing page. Namecheap receive-only forwarding to the owner Gmail was tested by the owner. It is not an outbound SMTP mailbox. Screenshots are compressed actual Android QA captures; text inside them was not regenerated. Original source app is a separate project and is not modified by website edits.

## Payments
The app remains free. A one-time pay-what-you-want checkout is proposed but not active. Do not show functional payment buttons or claim provider approval before onboarding is complete. Never commit credentials or personal verification documents.
