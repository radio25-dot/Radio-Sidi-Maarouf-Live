export const STREAM_URL = 'https://mustaphi.ai.studio//stream.mp3';
export const STATION_NAME = 'Radio Sidi Maârouf';
export const FOUNDER_NAME = 'Aziz MUSTAPHI';
export const LOCATION_LABEL = 'Sidi Maârouf, Casablanca';

export type ProgramCategory = 'tous' | 'info' | 'musique' | 'culture' | 'communaute';

export interface ProgramPillar {
  index: string;
  id: string;
  title: string;
  category: Exclude<ProgramCategory, 'tous'>;
  categoryLabel: string;
  schedule: string;
  description: string;
}

export const PROGRAM_CATEGORIES: { id: ProgramCategory; label: string }[] = [
  { id: 'tous', label: 'Toute la grille' },
  { id: 'info', label: 'Proximité & Info' },
  { id: 'musique', label: 'Musique' },
  { id: 'culture', label: 'Patrimoine' },
  { id: 'communaute', label: 'Vie locale' },
];

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    index: '01',
    id: 'actualites-proximite',
    title: 'Actualités et informations de proximité',
    category: 'info',
    categoryLabel: 'Proximité & Info',
    schedule: '07h00 – 09h30 · Édition du matin',
    description:
      'Suivez la vie du quartier Sidi Maârouf et du Grand Casablanca : mobilité, services de proximité, rendez-vous citoyens et informations pratiques du quotidien.',
  },
  {
    index: '02',
    id: 'musique-decouvertes',
    title: 'Musique et découvertes musicales',
    category: 'musique',
    categoryLabel: 'Musique',
    schedule: '10h00 – 14h00 · Sélection continue',
    description:
      'Une programmation musicale équilibrée mêlant grands classiques marocains, scènes contemporaines casablancaises, créations indépendantes et coups de cœur d’ici et d’ailleurs.',
  },
  {
    index: '03',
    id: 'culture-patrimoine',
    title: 'Culture et patrimoine marocain',
    category: 'culture',
    categoryLabel: 'Patrimoine',
    schedule: '14h30 – 17h00 · Mémoire & Arts',
    description:
      'Rencontres avec les artistes, écrivains et acteurs culturels qui préservent et renouvellent l’héritage marocain, de la musique andalouse aux expressions urbaines actuelles.',
  },
  {
    index: '04',
    id: 'vie-sociale',
    title: 'Vie sociale et initiatives locales',
    category: 'communaute',
    categoryLabel: 'Vie locale',
    schedule: '17h00 – 19h30 · Voix du quartier',
    description:
      'Mise en lumière des associations, entrepreneurs, jeunes talents et projets solidaires qui animent et font rayonner Sidi Maârouf au quotidien.',
  },
  {
    index: '05',
    id: 'emissions-thematiques',
    title: 'Émissions thématiques et divertissement',
    category: 'culture',
    categoryLabel: 'Patrimoine',
    schedule: '19h30 – 22h00 · Soirées à thème',
    description:
      'Magazines d’échange, chroniques sportives, découvertes technologiques et moments de détente pensés pour accompagner toute la famille en soirée.',
  },
  {
    index: '06',
    id: 'messages-echanges',
    title: 'Messages et échanges avec les auditeurs',
    category: 'communaute',
    categoryLabel: 'Vie locale',
    schedule: '22h00 – 00h00 · Ligne ouverte',
    description:
      'Un espace direct de convivialité où chaque auditeur à Casablanca ou à l’étranger peut partager ses dédicaces, ses réflexions et sa voix à l’antenne.',
  },
];

export interface CurrentShowInfo {
  title: string;
  slot: string;
  casablancaTime: string;
}

export function getCasablancaLiveContext(now = new Date()): CurrentShowInfo {
  const timeFormatter = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Africa/Casablanca',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const hourFormatter = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Africa/Casablanca',
    hour: 'numeric',
    hour12: false,
  });

  const casablancaTime = timeFormatter.format(now);
  const hour = Number.parseInt(hourFormatter.format(now), 10);

  if (hour >= 7 && hour < 10) {
    return {
      title: 'Actualités et informations de proximité',
      slot: '07h00 – 10h00 · Matinale Sidi Maârouf',
      casablancaTime,
    };
  }
  if (hour >= 10 && hour < 14) {
    return {
      title: 'Musique et découvertes musicales',
      slot: '10h00 – 14h00 · Sélection musicale',
      casablancaTime,
    };
  }
  if (hour >= 14 && hour < 17) {
    return {
      title: 'Culture et patrimoine marocain',
      slot: '14h00 – 17h00 · L’après-midi culturel',
      casablancaTime,
    };
  }
  if (hour >= 17 && hour < 20) {
    return {
      title: 'Vie sociale et initiatives locales',
      slot: '17h00 – 20h00 · Au cœur du quartier',
      casablancaTime,
    };
  }
  if (hour >= 20 && hour < 22) {
    return {
      title: 'Émissions thématiques et divertissement',
      slot: '20h00 – 22h00 · Soirée casablancaise',
      casablancaTime,
    };
  }
  return {
    title: 'Nocturne · Messages et découvertes',
    slot: '22h00 – 07h00 · Flux continu en direct',
    casablancaTime,
  };
}
