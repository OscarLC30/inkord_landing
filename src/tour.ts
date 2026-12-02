import forms from './assets/shots/forms.webp'
import packages from './assets/shots/packages.webp'
import tracking from './assets/shots/tracking.webp'
import stages from './assets/shots/stages.webp'
import billing from './assets/shots/billing.webp'
import calendar from './assets/shots/calendar.webp'
import messages from './assets/shots/messages.webp'
import type { Lang } from './content'

export type TourStop = {
  id: string
  image: string
  area: 'imm' | 'nonimm' | 'both'
  copy: Record<Lang, { title: string; body: string; alt: string }>
}

export const tourTitle: Record<Lang, { title: string; lead: string; areaTag: Record<TourStop['area'], string> }> = {
  es: {
    title: 'Así se ve un día de trabajo en Inkord',
    lead: 'Pantallas reales del sistema, con datos de ejemplo.',
    areaTag: { imm: 'Immigration', nonimm: 'Non-Immigration', both: 'Ambas áreas' },
  },
  en: {
    title: 'What a workday looks like in Inkord',
    lead: 'Real screens from the system, with sample data.',
    areaTag: { imm: 'Immigration', nonimm: 'Non-Immigration', both: 'Both areas' },
  },
}

export const tour: TourStop[] = [
  {
    id: 'forms',
    image: forms,
    area: 'imm',
    copy: {
      es: {
        title: 'El cliente responde una vez',
        body: 'El cuestionario alimenta todos los formularios del paquete. El equipo revisa, corrige y descarga el PDF listo para firmar.',
        alt: 'Cuestionario del formulario I-485 en Inkord',
      },
      en: {
        title: 'The client answers once',
        body: 'The questionnaire feeds every form in the package. The team reviews, corrects and downloads the PDF ready to sign.',
        alt: 'Form I-485 questionnaire in Inkord',
      },
    },
  },
  {
    id: 'packages',
    image: packages,
    area: 'imm',
    copy: {
      es: {
        title: 'Paquetes por tipo de caso',
        body: 'Matrimonio, ajuste de estatus, naturalización: cada proceso trae sus formularios y documentos requeridos.',
        alt: 'Paquetes de formularios por tipo de caso en Inkord',
      },
      en: {
        title: 'Packages by case type',
        body: 'Marriage, adjustment of status, naturalization: each process brings its forms and required documents.',
        alt: 'Form packages by case type in Inkord',
      },
    },
  },
  {
    id: 'tracking',
    image: tracking,
    area: 'imm',
    copy: {
      es: {
        title: 'Avisos y citas sin perder fechas',
        body: 'Recibos I-797C, biométricos, RFE y corte quedan en el caso, con alertas para el equipo y el cliente.',
        alt: 'Seguimiento de avisos USCIS en un caso de Inkord',
      },
      en: {
        title: 'Notices and appointments, no missed dates',
        body: 'I-797C receipts, biometrics, RFEs and court dates live on the case, with alerts for the team and the client.',
        alt: 'USCIS notice tracking on an Inkord case',
      },
    },
  },
  {
    id: 'stages',
    image: stages,
    area: 'nonimm',
    copy: {
      es: {
        title: 'Cada matter en su etapa',
        body: 'Tableros por proceso para las áreas civiles: se ve qué está en apertura, en presentación o en audiencia.',
        alt: 'Tablero de etapas de Non-Immigration en Inkord',
      },
      en: {
        title: 'Every matter at its stage',
        body: 'Boards by process for civil areas: see what is in intake, filing or hearing at a glance.',
        alt: 'Non-Immigration stages board in Inkord',
      },
    },
  },
  {
    id: 'billing',
    image: billing,
    area: 'both',
    copy: {
      es: {
        title: 'Cobranza al día',
        body: 'Cargos, facturas en PDF, pagos y planes de pago en el mismo caso, con la cartera separada por área.',
        alt: 'Resumen de Billing de un caso en Inkord',
      },
      en: {
        title: 'Billing that stays current',
        body: 'Charges, PDF invoices, payments and payment plans on the same case, with receivables split by area.',
        alt: 'Case Billing summary in Inkord',
      },
    },
  },
  {
    id: 'calendar',
    image: calendar,
    area: 'both',
    copy: {
      es: {
        title: 'Una agenda para cada persona',
        body: 'Recordatorios, fechas de los casos y tareas privadas juntos, por mes, semana o agenda.',
        alt: 'Calendario personal en Inkord',
      },
      en: {
        title: 'A calendar for each person',
        body: 'Reminders, case dates and private tasks together, by month, week or agenda.',
        alt: 'Personal calendar in Inkord',
      },
    },
  },
  {
    id: 'messages',
    image: messages,
    area: 'both',
    copy: {
      es: {
        title: 'Conversaciones con el cliente en el caso',
        body: 'Mensajes con plantillas en inglés o español, y un canal alterno para quien no usa la app.',
        alt: 'Conversación con un cliente en Inkord',
      },
      en: {
        title: 'Client conversations on the case',
        body: 'Messages with templates in English or Spanish, plus an alternate channel for clients without the app.',
        alt: 'Client conversation in Inkord',
      },
    },
  },
]
