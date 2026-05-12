import type { EventConfig } from './event-config.types';

export const eventConfig: EventConfig = {
  eventName: 'Software en Beta',
  eventClaim: 'Tecnología que vale la pena compartir.',
  eventSubclaim:
    'Encuentros técnicos presenciales en Córdoba. Charlas, networking y comunidad para quienes construyen software.',
  eventDescription:
    'Software en Beta es un espacio bimestral donde la comunidad tech de Córdoba se reúne a compartir experiencias reales. Dos charlas técnicas, preguntas sin filtro y networking genuino en un formato cómodo de ~3 horas. Sin vendedores de humo, sin hype vacío — solo gente que hace software y quiere aprender de quienes también lo hacen.',
  location: 'Córdoba, Argentina',
  frequency: 'Bimestral',
  capacity: 'Entre 25 y 50 personas',
  price: 'Gratuito',
  nextEventDate: 'Próximamente',
  nextEventModalidad: 'Presencial',

  // TODO: Reemplazar con las URLs reales antes de publicar
  registrationUrl: 'https://example.com/registro',
  speakerFormUrl: 'https://example.com/speaker',
  sponsorContactUrl: 'mailto:hola@softwarebeta.ar',
  discordUrl: 'https://discord.gg/softwarebeta',
  linkedinUrl: 'https://linkedin.com/company/software-en-beta',
  instagramUrl: 'https://instagram.com/softwarebeta',

  agendaItems: [
    { time: '18:00', title: 'Apertura de puertas y bienvenida' },
    { time: '18:15', title: 'Primera charla técnica' },
    { time: '18:55', title: 'Preguntas y debate con el speaker' },
    { time: '19:15', title: 'Break y networking' },
    { time: '19:35', title: 'Segunda charla técnica' },
    { time: '20:15', title: 'Preguntas, cierre y más networking' },
  ],

  speakers: [
    {
      name: 'Por confirmar',
      role: 'Engineer',
      topic: 'TBD',
      bio: 'Los speakers de la próxima edición se anunciarán pronto. ¿Tenés algo que compartir? ¡Proponé tu charla!',
    },
  ],

  faqItems: [
    {
      question: '¿Es gratuito?',
      answer:
        'Sí, completamente gratuito. Solo pedimos que reserves tu lugar para poder gestionar el espacio.',
    },
    {
      question: '¿Dónde se realiza?',
      answer:
        'En Córdoba Capital. La dirección exacta del venue se confirma con la reserva.',
    },
    {
      question: '¿Con qué frecuencia se hace?',
      answer:
        'Es bimestral — aproximadamente cada dos meses. Seguí las redes para enterarte de cada edición.',
    },
    {
      question: '¿Puedo proponer una charla?',
      answer:
        'Por supuesto. Usá el formulario de "Quiero ser speaker" para proponernos un tema. Valoramos charlas con experiencia real sobre hype.',
    },
    {
      question: '¿Qué tipo de charlas se dan?',
      answer:
        'Técnicas y con foco práctico. Arquitectura, testing, IA aplicada, producto, DevOps, carrera — cualquier tema que aporte valor real a quienes hacen software.',
    },
    {
      question: '¿Puedo ir si soy estudiante?',
      answer:
        'Absolutamente. Es un espacio abierto a todos los niveles. Lo importante es la curiosidad y las ganas de aprender.',
    },
  ],
};
