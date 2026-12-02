// Brand and contact details. Values marked SAMPLE are placeholders until confirmed.
export const site = {
  name: 'Living Yard',
  tagline: 'The Art of Outdoor Living',
  launchDate: '2027-03-01T09:00:00+04:00', // SAMPLE launch date (Dubai time)
  whatsapp: '971500000000', // SAMPLE number, digits only with country code
  whatsappLabel: '+971 50 000 0000', // SAMPLE
  email: 'hello@livingyard.ae',
  instagram: 'https://www.instagram.com/',
  locations: ['Dubai', 'Abu Dhabi'],
  services: ['Glass Rooms', 'Pergolas', 'Swimming Pools', 'Landscape Design', 'Outdoor Kitchens', 'Lighting'],
  // Where the email form posts: the Resend signup Lambda from amplify/ (filled in at build).
  // Empty = demo mode (shows a thank-you, stores nothing).
  // eslint-disable-next-line no-undef
  signupEndpoint: __SIGNUP_URL__,
}
