export type Lang = 'es' | 'en'
export type AreaKey = 'imm' | 'nonimm'

type Item = { title: string; body: string }

export type Copy = {
  nav: { modules: string; how: string; security: string; faq: string; demo: string; menu: string; close: string }
  hero: {
    title: string
    lead: string
    cta: string
    secondary: string
    toggleLabel: string
    areas: Record<AreaKey, string>
    mock: {
      caption: string
      imm: { process: string; steps: string[]; alert: string; alertMeta: string; forms: string; formsMeta: string }
      nonimm: { process: string; stages: string[]; current: string; reminder: string; reminderMeta: string; billing: string; billingMeta: string }
      step: string
    }
  }
  problem: { title: string; before: string; after: string; rows: { before: string; after: string }[] }
  modules: {
    title: string
    lead: string
    tabsLabel: string
    imm: Item[]
    nonimm: Item[]
    sharedTitle: string
    shared: Item[]
  }
  how: { title: string; steps: Item[] }
  security: { title: string; lead: string; items: Item[] }
  faq: { title: string; items: { q: string; a: string }[] }
  form: {
    title: string
    lead: string
    fields: {
      name: string
      firm: string
      email: string
      phone: string
      phoneHint: string
      area: string
      size: string
      sizePlaceholder: string
      sizes: string[]
      message: string
      consent: string
    }
    areaOptions: { imm: string; nonimm: string; both: string }
    optional: string
    errors: {
      name: string
      firm: string
      emailRequired: string
      emailInvalid: string
      phone: string
      area: string
      size: string
      message: string
      consent: string
      summary: (n: number) => string
    }
    submit: string
    sending: string
    successTitle: string
    successBody: string
    again: string
  }
  footer: { tagline: string; rights: string; langLabel: string }
}

export const copy: Record<Lang, Copy> = {
  es: {
    nav: {
      modules: 'Módulos',
      how: 'Cómo funciona',
      security: 'Seguridad',
      faq: 'Preguntas',
      demo: 'Solicitar demo',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
    },
    hero: {
      title: 'Cada expediente en orden, sin mezclar inmigración con lo demás.',
      lead:
        'Inkord es el sistema de gestión de casos para despachos que llevan Immigration y Non-Immigration. Cada área tiene sus procesos, plantillas, cobranza y reportes; el equipo trabaja en un solo lugar.',
      cta: 'Solicitar demo',
      secondary: 'Ver módulos',
      toggleLabel: 'Ver el expediente como',
      areas: { imm: 'Immigration', nonimm: 'Non-Immigration' },
      mock: {
        caption: 'Vista de ejemplo',
        step: 'Paso',
        imm: {
          process: 'Ajuste de estatus',
          steps: ['Cuestionario del cliente', 'Formularios I-485 / I-765', 'Envío del paquete', 'Aviso I-797C'],
          alert: 'RFE recibido',
          alertMeta: 'Alerta enviada al responsable y al cliente',
          forms: 'Formularios inteligentes',
          formsMeta: 'Respuestas compartidas entre formularios del paquete',
        },
        nonimm: {
          process: 'Divorcio de mutuo acuerdo',
          stages: ['Apertura', 'Documentación', 'Presentación', 'Audiencia', 'Cierre'],
          current: 'Etapa actual',
          reminder: 'Recordatorio de audiencia',
          reminderMeta: 'Plantilla del área civil',
          billing: 'Plan de pagos al día',
          billingMeta: 'Cargos sugeridos por proceso',
        },
      },
    },
    problem: {
      title: 'Lo que cambia en el día a día',
      before: 'Sin un sistema',
      after: 'Con Inkord',
      rows: [
        {
          before: 'Hojas de cálculo, correos y carpetas por persona.',
          after: 'Un expediente por caso con documentos, notas, tiempos y mensajes.',
        },
        {
          before: 'Los mismos datos del cliente se copian en cada formulario.',
          after: 'El cliente responde una vez y los datos llegan a todos los formularios del paquete.',
        },
        {
          before: 'Un RFE o una audiencia se descubren tarde.',
          after: 'Alertas y recordatorios con responsable, prioridad y fecha.',
        },
        {
          before: 'Cobranza y cartera se revisan a mano a fin de mes.',
          after: 'Planes de pago, trust, morosidad y reportes en Excel por área.',
        },
      ],
    },
    modules: {
      title: 'Un módulo para cada parte del despacho',
      lead: 'Las dos áreas comparten la base, pero cada una ve solo sus procesos, plantillas y datos.',
      tabsLabel: 'Área de práctica',
      imm: [
        {
          title: 'Formularios inteligentes',
          body: 'I-130, I-130A, I-485, I-765, I-864, N-400, I-90, I-751 y más, llenados desde un cuestionario compartido.',
        },
        {
          title: 'Paquetes por tipo de caso',
          body: 'Cada proceso trae su paquete de formularios y su lista de documentos requeridos.',
        },
        {
          title: 'Correspondencia y alertas',
          body: 'Registro de avisos I-797C, RFE y correspondencia por tipo, con alerta al equipo y al cliente.',
        },
        {
          title: 'Envíos y corte',
          body: 'Seguimiento de paquetes enviados, fechas de corte y enlace directo a la consulta EOIR.',
        },
      ],
      nonimm: [
        {
          title: 'Tablero de etapas',
          body: 'Cada matter avanza por las etapas de su proceso, configurables por área civil.',
        },
        {
          title: 'Plantillas de documentos',
          body: 'Listas de requisitos y plantillas propias del área, sin formularios migratorios.',
        },
        {
          title: 'Notas por tipo',
          body: 'Tipos de nota definidos por área para que el historial del caso sea fácil de leer.',
        },
        {
          title: 'Tiempo facturable',
          body: 'Las horas registradas en el caso se convierten en cargos de Billing.',
        },
      ],
      sharedTitle: 'En las dos áreas',
      shared: [
        { title: 'Billing y cartera', body: 'Facturas en PDF, planes de pago, trust, metas y seguimiento de mora.' },
        { title: 'Calendario personal', body: 'Recordatorios, fechas de casos y tareas privadas en una sola vista.' },
        { title: 'Mensajes a clientes', body: 'Chat desde la app y canal alterno por SMS, llamada o carta.' },
        { title: 'Colas de trabajo', body: 'Asignación, traspasos y tiempos de respuesta por equipo.' },
        { title: 'Reportes', body: 'Seguimiento de casos, prioridades, documentos pendientes y cartera.' },
        { title: 'Centro de ayuda', body: 'Guías en inglés y español para cada área.' },
      ],
    },
    how: {
      title: 'Cómo se pone en marcha',
      steps: [
        {
          title: 'Configuramos sus áreas',
          body: 'Áreas de práctica, procesos, etapas y plantillas según cómo trabaja su despacho.',
        },
        {
          title: 'Traemos su información',
          body: 'Clientes, casos y cartera se importan desde archivos, con revisión de calidad de datos.',
        },
        {
          title: 'Su equipo empieza a trabajar',
          body: 'Cada persona entra con su rol y su área, con guías en el centro de ayuda.',
        },
      ],
    },
    security: {
      title: 'Seguridad pensada para información legal',
      lead: 'Los datos de un expediente solo los ve quien tiene que verlos.',
      items: [
        {
          title: 'Acceso por rol y por área',
          body: 'Administración, Case Workers y Billing ven y editan solo lo que les corresponde.',
        },
        {
          title: 'Áreas separadas',
          body: 'Un caso de Immigration no se crea ni se edita desde Non-Immigration, y al revés.',
        },
        {
          title: 'Sesiones protegidas',
          body: 'Sesiones con expiración y límites de intentos en el inicio de sesión.',
        },
        {
          title: 'Historial del caso',
          body: 'Notas, actividades y cambios quedan registrados en el expediente.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Puedo usar Inkord si mi despacho solo lleva un área?',
          a: 'Sí. Se activan solo las áreas que usa. Si después suma la otra, se habilita sin migrar nada.',
        },
        {
          q: '¿Qué pasa con la información que ya tengo?',
          a: 'Importamos clientes, casos y cartera desde archivos. Antes de cargarlos, el sistema marca los datos incompletos para corregirlos.',
        },
        {
          q: '¿Mis clientes necesitan instalar algo?',
          a: 'No es obligatorio. Pueden usar la app, y quienes no la tengan reciben enlaces por SMS, llamadas o cartas desde el mismo expediente.',
        },
        {
          q: '¿El sistema está en español?',
          a: 'Sí. Cada persona elige inglés o español, y el centro de ayuda tiene guías en ambos idiomas.',
        },
        {
          q: '¿Cómo es la demo?',
          a: 'Una sesión con su equipo donde recorremos las áreas que lleva su despacho con casos de ejemplo.',
        },
      ],
    },
    form: {
      title: 'Agende una demo',
      lead: 'Cuéntenos sobre su despacho y le contactamos para coordinar la sesión.',
      fields: {
        name: 'Nombre completo',
        firm: 'Despacho',
        email: 'Correo de trabajo',
        phone: 'Teléfono',
        phoneHint: 'Con código de país, por ejemplo +1 555 010 0000',
        area: 'Áreas que lleva el despacho',
        size: 'Tamaño del equipo',
        sizePlaceholder: 'Seleccione una opción',
        sizes: ['1 a 5 personas', '6 a 15 personas', '16 a 50 personas', 'Más de 50 personas'],
        message: '¿Qué le gustaría resolver?',
        consent: 'Acepto que Inkord me contacte sobre esta solicitud.',
      },
      areaOptions: { imm: 'Immigration', nonimm: 'Non-Immigration', both: 'Ambas' },
      optional: 'opcional',
      errors: {
        name: 'Escriba su nombre y apellido.',
        firm: 'Escriba el nombre del despacho.',
        emailRequired: 'Escriba su correo.',
        emailInvalid: 'Revise el correo, por ejemplo nombre@despacho.com.',
        phone: 'Use solo números, espacios y el signo +, entre 7 y 15 dígitos.',
        area: 'Elija las áreas que lleva el despacho.',
        size: 'Elija el tamaño del equipo.',
        message: 'El mensaje supera los 500 caracteres.',
        consent: 'Necesitamos su autorización para contactarle.',
        summary: (n) => (n === 1 ? 'Hay 1 campo por corregir.' : `Hay ${n} campos por corregir.`),
      },
      submit: 'Solicitar demo',
      sending: 'Enviando…',
      successTitle: 'Solicitud recibida',
      successBody: 'Le escribiremos al correo indicado para coordinar la demo.',
      again: 'Enviar otra solicitud',
    },
    footer: {
      tagline: 'Gestión de casos para despachos legales.',
      rights: 'Todos los derechos reservados.',
      langLabel: 'Idioma',
    },
  },
  en: {
    nav: {
      modules: 'Modules',
      how: 'How it works',
      security: 'Security',
      faq: 'FAQ',
      demo: 'Request a demo',
      menu: 'Open menu',
      close: 'Close menu',
    },
    hero: {
      title: 'Every case file in order, with immigration kept apart from the rest.',
      lead:
        'Inkord is case management for firms that handle both Immigration and Non-Immigration work. Each area has its own processes, templates, billing and reports, and the team works in one place.',
      cta: 'Request a demo',
      secondary: 'See modules',
      toggleLabel: 'View the case file as',
      areas: { imm: 'Immigration', nonimm: 'Non-Immigration' },
      mock: {
        caption: 'Sample view',
        step: 'Step',
        imm: {
          process: 'Adjustment of status',
          steps: ['Client questionnaire', 'Forms I-485 / I-765', 'Package shipped', 'I-797C notice'],
          alert: 'RFE received',
          alertMeta: 'Alert sent to the owner and the client',
          forms: 'Smart forms',
          formsMeta: 'Answers shared across the package forms',
        },
        nonimm: {
          process: 'Uncontested divorce',
          stages: ['Intake', 'Documents', 'Filing', 'Hearing', 'Closing'],
          current: 'Current stage',
          reminder: 'Hearing reminder',
          reminderMeta: 'Civil area template',
          billing: 'Payment plan up to date',
          billingMeta: 'Suggested charges by process',
        },
      },
    },
    problem: {
      title: 'What changes day to day',
      before: 'Without a system',
      after: 'With Inkord',
      rows: [
        {
          before: 'Spreadsheets, emails and personal folders.',
          after: 'One file per case with documents, notes, time and messages.',
        },
        {
          before: 'The same client data is retyped on every form.',
          after: 'The client answers once and the data fills every form in the package.',
        },
        {
          before: 'An RFE or a hearing is noticed too late.',
          after: 'Alerts and reminders with an owner, priority and date.',
        },
        {
          before: 'Billing and receivables are checked by hand at month end.',
          after: 'Payment plans, trust, delinquency and Excel reports by area.',
        },
      ],
    },
    modules: {
      title: 'A module for every part of the firm',
      lead: 'Both areas share the foundation, but each one sees only its own processes, templates and data.',
      tabsLabel: 'Practice area',
      imm: [
        {
          title: 'Smart forms',
          body: 'I-130, I-130A, I-485, I-765, I-864, N-400, I-90, I-751 and more, filled from one shared questionnaire.',
        },
        {
          title: 'Packages by case type',
          body: 'Each process comes with its form package and its required documents checklist.',
        },
        {
          title: 'Correspondence and alerts',
          body: 'Log I-797C notices, RFEs and correspondence by type, with alerts to the team and the client.',
        },
        {
          title: 'Shipments and court',
          body: 'Track shipped packages, court dates and a direct link to the EOIR lookup.',
        },
      ],
      nonimm: [
        {
          title: 'Stages board',
          body: 'Each matter moves through the stages of its process, configurable per civil area.',
        },
        {
          title: 'Document templates',
          body: 'Requirement lists and templates for the area, with no immigration forms.',
        },
        {
          title: 'Note types',
          body: 'Note types defined per area so the case history is easy to read.',
        },
        {
          title: 'Billable time',
          body: 'Hours logged on the case turn into Billing charges.',
        },
      ],
      sharedTitle: 'In both areas',
      shared: [
        { title: 'Billing and receivables', body: 'PDF invoices, payment plans, trust, goals and delinquency follow-up.' },
        { title: 'Personal calendar', body: 'Reminders, case dates and private tasks in one view.' },
        { title: 'Client messages', body: 'In-app chat plus an alternate channel by SMS, call or letter.' },
        { title: 'Team queues', body: 'Assignment, handoffs and response times by team.' },
        { title: 'Reports', body: 'Case tracking, priorities, pending documents and receivables.' },
        { title: 'Help center', body: 'Guides in English and Spanish for each area.' },
      ],
    },
    how: {
      title: 'How you get started',
      steps: [
        {
          title: 'We set up your areas',
          body: 'Practice areas, processes, stages and templates based on how your firm works.',
        },
        {
          title: 'We bring in your data',
          body: 'Clients, cases and receivables are imported from files, with a data quality review.',
        },
        {
          title: 'Your team gets to work',
          body: 'Each person signs in with their role and area, with guides in the help center.',
        },
      ],
    },
    security: {
      title: 'Security built for legal information',
      lead: 'Case data is visible only to the people who need it.',
      items: [
        {
          title: 'Access by role and area',
          body: 'Admins, Case Workers and Billing see and edit only what belongs to them.',
        },
        {
          title: 'Separate areas',
          body: 'An Immigration case can’t be created or edited from Non-Immigration, and vice versa.',
        },
        {
          title: 'Protected sessions',
          body: 'Sessions expire, and sign-in attempts are rate limited.',
        },
        {
          title: 'Case history',
          body: 'Notes, activities and changes are recorded on the case file.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Can I use Inkord if my firm handles only one area?',
          a: 'Yes. Only the areas you use are turned on. If you add the other one later, it is enabled without migrating anything.',
        },
        {
          q: 'What happens to the data I already have?',
          a: 'We import clients, cases and receivables from files. Before loading them, the system flags incomplete data so you can fix it.',
        },
        {
          q: 'Do my clients need to install anything?',
          a: 'It is not required. They can use the app, and clients without it get links by SMS, calls or letters from the same case file.',
        },
        {
          q: 'Is the system available in Spanish?',
          a: 'Yes. Each person chooses English or Spanish, and the help center has guides in both languages.',
        },
        {
          q: 'What is the demo like?',
          a: 'A session with your team where we walk through the areas your firm handles using sample cases.',
        },
      ],
    },
    form: {
      title: 'Book a demo',
      lead: 'Tell us about your firm and we will contact you to schedule the session.',
      fields: {
        name: 'Full name',
        firm: 'Firm',
        email: 'Work email',
        phone: 'Phone',
        phoneHint: 'Include the country code, for example +1 555 010 0000',
        area: 'Areas your firm handles',
        size: 'Team size',
        sizePlaceholder: 'Select an option',
        sizes: ['1 to 5 people', '6 to 15 people', '16 to 50 people', 'More than 50 people'],
        message: 'What would you like to solve?',
        consent: 'I agree that Inkord may contact me about this request.',
      },
      areaOptions: { imm: 'Immigration', nonimm: 'Non-Immigration', both: 'Both' },
      optional: 'optional',
      errors: {
        name: 'Enter your first and last name.',
        firm: 'Enter your firm’s name.',
        emailRequired: 'Enter your email.',
        emailInvalid: 'Check the email, for example name@firm.com.',
        phone: 'Use only digits, spaces and +, between 7 and 15 digits.',
        area: 'Choose the areas your firm handles.',
        size: 'Choose your team size.',
        message: 'The message is over 500 characters.',
        consent: 'We need your permission to contact you.',
        summary: (n) => (n === 1 ? '1 field needs attention.' : `${n} fields need attention.`),
      },
      submit: 'Request a demo',
      sending: 'Sending…',
      successTitle: 'Request received',
      successBody: 'We will write to the email you entered to schedule the demo.',
      again: 'Send another request',
    },
    footer: {
      tagline: 'Case management for law firms.',
      rights: 'All rights reserved.',
      langLabel: 'Language',
    },
  },
}
