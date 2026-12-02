import forms from './assets/shots/forms.webp'
import packages from './assets/shots/packages.webp'
import tracking from './assets/shots/tracking.webp'
import stages from './assets/shots/stages.webp'
import billing from './assets/shots/billing.webp'
import calendar from './assets/shots/calendar.webp'
import messages from './assets/shots/messages.webp'

export type TourStop = { id: string; image: string; title: string; body: string; alt: string }

export const tour: TourStop[] = [
  {
    id: 'forms',
    image: forms,
    title: 'The client answers once',
    body: 'One questionnaire feeds every form in the package. Your team reviews, corrects and downloads a PDF ready to sign.',
    alt: 'Form I-485 questionnaire in Inkord',
  },
  {
    id: 'packages',
    image: packages,
    title: 'A package for every case type',
    body: 'Marriage, adjustment of status, naturalization: each process brings its forms and required documents.',
    alt: 'Form packages by case type in Inkord',
  },
  {
    id: 'tracking',
    image: tracking,
    title: 'Notices and appointments, on time',
    body: 'I-797C receipts, biometrics, RFEs and court dates live on the case, with alerts for the team and the client.',
    alt: 'USCIS notice tracking on an Inkord case',
  },
  {
    id: 'stages',
    image: stages,
    title: 'Civil matters, stage by stage',
    body: 'Non-Immigration boards show what is in intake, filing or hearing at a glance.',
    alt: 'Non-Immigration stages board in Inkord',
  },
  {
    id: 'billing',
    image: billing,
    title: 'Billing that stays current',
    body: 'Charges, PDF invoices, payments and payment plans on the same case, with receivables split by practice.',
    alt: 'Case billing summary in Inkord',
  },
  {
    id: 'calendar',
    image: calendar,
    title: 'One calendar per person',
    body: 'Reminders, case dates and private tasks together, by month, week or agenda.',
    alt: 'Personal calendar in Inkord',
  },
  {
    id: 'messages',
    image: messages,
    title: 'Client conversations on the case',
    body: 'Messages with English and Spanish templates, and an alternate channel for clients without the app.',
    alt: 'Client conversation in Inkord',
  },
]
