// Brand and contact details. Values marked SAMPLE are placeholders until confirmed.
export const site = {
  name: 'Living Yard',
  tagline: 'The Art of Outdoor Living',
  launchDate: '2027-03-01T09:00:00+04:00', // SAMPLE launch date (Dubai time)
  whatsapp: '971500000000', // SAMPLE number, digits only with country code
  whatsappLabel: '+971 50 000 0000', // SAMPLE
  email: 'hello@livingyard.ae', // SAMPLE
  instagram: 'https://www.instagram.com/',
  locations: ['Dubai', 'Abu Dhabi'],
  services: ['Glass Rooms', 'Pergolas', 'Swimming Pools', 'Landscape Design', 'Outdoor Kitchens', 'Lighting'],
  // Where the email form posts. Empty = demo mode (shows a thank-you, stores nothing).
  // Set VITE_SIGNUP_ENDPOINT in Amplify env vars (e.g. a Formspree / API Gateway URL).
  signupEndpoint: import.meta.env.VITE_SIGNUP_ENDPOINT || '',
}
