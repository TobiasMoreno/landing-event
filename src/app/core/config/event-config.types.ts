export interface AgendaItem {
  time: string;
  title: string;
}

export interface Speaker {
  name: string;
  role: string;
  topic: string;
  bio: string;
  linkedinUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EventConfig {
  eventName: string;
  eventClaim: string;
  eventSubclaim: string;
  eventDescription: string;
  location: string;
  frequency: string;
  capacity: string;
  price: string;
  nextEventDate: string;
  nextEventModalidad: string;
  registrationUrl: string;
  speakerFormUrl: string;
  sponsorContactUrl: string;
  discordUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  agendaItems: AgendaItem[];
  speakers: Speaker[];
  faqItems: FaqItem[];
}
