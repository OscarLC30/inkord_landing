export type AreaKey = 'imm' | 'nonimm'
type Item = { title: string; body: string }

export const areaNames: Record<AreaKey, string> = { imm: 'Immigration', nonimm: 'Non-Immigration' }

export const t = {
  nav: {
    links: [
      { href: '#product', label: 'Product' },
      { href: '#practices', label: 'Practices' },
      { href: '#intake', label: 'Intake IA' },
      { href: '#mobile', label: 'Mobile' },
      { href: '#faq', label: 'FAQ' },
    ],
    demo: 'Book a demo',
    menu: 'Open menu',
    close: 'Close menu',
  },
  hero: {
    title: 'Every case file, in order.',
    lead: 'Inkord is case management for law firms with Immigration and Non‑Immigration practices. Forms, documents, deadlines, billing and client messages in one place.',
    cta: 'Book a demo',
    secondary: 'See how it works',
    frameLabel: 'Inkord dashboard',
    chips: {
      imm: [
        { title: 'RFE received', meta: 'Alert sent to the owner and the client' },
        { title: 'I-485 ready for review', meta: 'Filled from the client questionnaire' },
      ],
      nonimm: [
        { title: 'Hearing scheduled', meta: 'Reminder created from the area template' },
        { title: 'Matter moved to Filing', meta: 'Stage board updated' },
      ],
    } satisfies Record<AreaKey, { title: string; meta: string }[]>,
  },
  forms: {
    title: 'USCIS forms filled from one client questionnaire',
    codes: ['I-130', 'I-130A', 'I-485', 'I-765', 'I-131', 'I-864', 'N-400', 'I-90', 'I-751', 'G-1145', 'I-912'],
  },
  order: {
    title: 'From scattered to sorted.',
    before: 'Today a case lives in spreadsheets, inboxes, desktop folders and sticky notes.',
    after: 'In Inkord every piece lands on the case file, with an owner, a date and a next step.',
    fileTitle: 'Adjustment of status',
    items: [
      { icon: 'questionnaire', title: 'Client questionnaire', from: 'Paper form, retyped twice', to: 'Answered once, shared by every form' },
      { icon: 'forms', title: 'Form package', from: 'Desktop folder', to: 'Built from the case type' },
      { icon: 'alert', title: 'RFE response', from: 'Lost in the mail pile', to: 'Alert to the owner and the client' },
      { icon: 'calendar', title: 'Biometrics appointment', from: 'Sticky note', to: 'On the team calendar' },
      { icon: 'billing', title: 'Payment plan', from: 'Separate spreadsheet', to: 'Charges and payments on the case' },
      { icon: 'message', title: 'Client update', from: 'Personal phone', to: 'Logged in case messages' },
    ] as const,
  },
  tour: {
    title: 'A workday in Inkord',
    lead: 'Real screens from the product, shown with sample data.',
  },
  practices: {
    title: 'One platform. Two practices, kept apart.',
    lead: 'Immigration and Non-Immigration teams work in the same system, but each sees only its own processes, templates and data.',
    imm: [
      { title: 'Smart forms', body: 'USCIS forms filled from one shared questionnaire, reviewed by the team and exported as PDF.' },
      { title: 'Packages by case type', body: 'Each process brings its form package and required documents checklist.' },
      { title: 'Correspondence and RFE alerts', body: 'I-797C notices, RFEs and mail by type, with alerts to the team and the client.' },
      { title: 'Shipments and court dates', body: 'Tracked packages, hearing dates and a direct link to the EOIR case lookup.' },
    ] satisfies Item[],
    nonimm: [
      { title: 'Stage boards', body: 'Each matter moves through the stages of its process, configured per civil area.' },
      { title: 'Document templates', body: 'Requirement lists and templates for the area, with no immigration forms in the way.' },
      { title: 'Note types by area', body: 'Notes organized by type, so the case history reads clearly.' },
      { title: 'Billable time', body: 'Hours logged on the matter become Billing charges.' },
    ] satisfies Item[],
    sharedTitle: 'Shared by both practices',
    shared: [
      { title: 'Billing and receivables', body: 'PDF invoices, payment plans, trust and delinquency follow-up.' },
      { title: 'Personal calendar', body: 'Reminders, case dates and private tasks in one view.' },
      { title: 'Client messages', body: 'App chat plus SMS links, calls and letters.' },
      { title: 'Team queues', body: 'Assignment, handoffs and response times by team.' },
      { title: 'Reports', body: 'Case tracking, priorities and receivables, exportable to Excel.' },
      { title: 'Help center', body: 'Step-by-step guides in English and Spanish.' },
    ] satisfies Item[],
  },
  intake: {
    title: 'Intake IA: from first consultation to signed contract.',
    lead: 'Capture and qualify new clients before they become cases, with a workspace, accounts and sign-in of its own.',
    points: [
      { title: 'Guided questionnaires', body: 'Intake questionnaires for every new prospect.' },
      { title: 'AI consultation summaries', body: 'An AI-assisted summary of every consultation.' },
      { title: 'Follow-up by office and attorney', body: 'Every lead has an owner and a next step.' },
      { title: 'Contracts that fill themselves', body: 'Templates completed with client and case data, saved as versioned PDFs.' },
    ] satisfies Item[],
    dashAlt: 'Intake IA operations center',
    contractAlt: 'Contract editor in an Intake IA case',
  },
  mobile: {
    title: 'Clients stay informed without calling the office.',
    lead: 'Clients follow their case from the app. Your team works from any phone.',
    points: [
      { title: 'Messages on the case', body: 'Clients reply from the app and the whole case team is notified.' },
      { title: 'Correspondence alerts', body: 'Receipts, notices and RFEs reach the client as soon as they’re logged.' },
      { title: 'A channel for everyone', body: 'Clients without the app get SMS links, calls or letters.' },
    ] satisfies Item[],
    staffAlt: 'Inkord dashboard on a phone',
    app: {
      caseName: 'Adjustment of status',
      status: 'In progress',
      notifTitle: 'Receipt notice received',
      notifBody: 'USCIS sent your I-797C. Your legal team is reviewing it.',
      msgIn: 'Hi! Your biometrics appointment is confirmed for Dec 1 at 9:00 AM. Bring your ID and the appointment notice.',
      msgOut: 'Thank you, I’ll be there.',
      team: 'Your legal team',
      typing: 'Message your legal team',
    },
  },
  how: {
    title: 'Up and running in three steps',
    steps: [
      { title: 'We set up your practices', body: 'Areas, processes, stages and templates that match how your firm works.' },
      { title: 'We bring in your data', body: 'Clients, cases and receivables imported from files, with a data quality review first.' },
      { title: 'Your team gets to work', body: 'Everyone signs in with their role and area, with guides in the help center.' },
    ] satisfies Item[],
  },
  security: {
    title: 'Case data stays with the people who need it.',
    items: [
      { title: 'Access by role and area', body: 'Admins, case workers and billing staff see and edit only what belongs to them.' },
      { title: 'Separate practices', body: 'An Immigration case can’t be created or edited from Non-Immigration, and vice versa.' },
      { title: 'Protected sessions', body: 'Sessions expire, and sign-in attempts are rate limited.' },
      { title: 'Full case history', body: 'Notes, activities and changes are recorded on the case file.' },
    ] satisfies Item[],
  },
  faq: {
    title: 'Questions firms ask us',
    items: [
      { q: 'Can we use Inkord if we only handle one practice area?', a: 'Yes. Only the areas you use are turned on. If you add the other one later, it is enabled without migrating anything.' },
      { q: 'What happens to the data we already have?', a: 'We import clients, cases and receivables from files. Before anything loads, the system flags incomplete data so you can fix it.' },
      { q: 'Do our clients need to install an app?', a: 'No. Clients can use the app, and those who don’t get SMS links, calls or letters sent from the same case file.' },
      { q: 'Is Intake IA included?', a: 'Intake IA is the workspace for new prospects and consultations. We include it in the demo so you can see how a prospect becomes a case.' },
      { q: 'Can our team work in Spanish?', a: 'Yes. Each person chooses English or Spanish, and the help center has guides in both languages.' },
    ],
  },
  form: {
    title: 'See Inkord with your own cases in mind.',
    lead: 'Tell us about your firm and we’ll reach out to schedule a live demo.',
    fields: {
      name: 'Full name',
      firm: 'Firm name',
      email: 'Work email',
      phone: 'Phone',
      phoneHint: 'Include the country code, for example +1 555 010 0000',
      area: 'Practice areas',
      size: 'Team size',
      sizePlaceholder: 'Select team size',
      sizes: ['1 to 5 people', '6 to 15 people', '16 to 50 people', 'More than 50 people'],
      message: 'What would you like to solve?',
      consent: 'Inkord may contact me about this request.',
    },
    areaOptions: { imm: 'Immigration', nonimm: 'Non-Immigration', both: 'Both' },
    optional: 'optional',
    errors: {
      name: 'Enter your first and last name.',
      firm: 'Enter your firm’s name.',
      emailRequired: 'Enter your work email.',
      emailInvalid: 'Check the email format, for example name@firm.com.',
      phone: 'Use digits, spaces and +, between 7 and 15 digits.',
      area: 'Choose the practice areas your firm handles.',
      size: 'Choose your team size.',
      message: 'Keep the message under 500 characters.',
      consent: 'Check the box so we can contact you.',
      summary: (n: number) => (n === 1 ? '1 field needs attention.' : `${n} fields need attention.`),
    },
    submit: 'Book a demo',
    sending: 'Sending…',
    successTitle: 'Demo request received',
    successBody: 'We’ll email you to schedule the session.',
    again: 'Send another request',
  },
  footer: {
    tagline: 'Case management for law firms.',
    rights: 'All rights reserved.',
  },
}
