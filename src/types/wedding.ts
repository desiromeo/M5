export type StepId =
  | 'home'
  | 'identity'
  | 'party'
  | 'drinks'
  | 'meal'
  | 'thanks'
  | 'ticket';

export type PartyType = 'Seul(e)' | 'Couple' | 'Famille';
export type FamilyMode = 'Adultes' | 'Avec enfants';

export interface RsvpData {
  fullName: string;
  phoneDigits: string;
  family: string;
  partyType: PartyType | null;
  familyMode: FamilyMode | null;
  adultsCount: number;
  childrenCount: number;
  drinks: string[];
  meal: string | null;
  ticketCode: string;
  createdAt: string;
}

export interface DrinkOption {
  id: string;
  label: string;
  category: string;
}

export interface MealOption {
  id: string;
  label: string;
  description: string;
  tag: string;
}

export const STEP_ORDER: StepId[] = [
  'home',
  'identity',
  'party',
  'drinks',
  'meal',
  'thanks',
  'ticket',
];

export const STEP_LABELS: Record<StepId, string> = {
  home: 'Accueil',
  identity: 'Identification',
  party: 'Présence',
  drinks: 'Boissons',
  meal: 'Repas',
  thanks: 'Confirmation',
  ticket: 'Billet',
};

export const FAMILIES: string[] = [
  'Amoya',
  'Dikambala',
  'Kahisha',
  'Kandolo',
  'Kiala',
  'Mabiala',
  'Muaka',
  'Mukuna',
  'Mwaba',
  'Ngidingidi',
  'Ntambwe',
  'Autre',
];

export const DRINKS: DrinkOption[] = [
  { id: 'cola', label: 'Cola', category: 'Soda frais' },
  { id: 'fanta', label: 'Fanta', category: 'Agrumes' },
  { id: 'sprite', label: 'Sprite', category: 'Citron & lime' },
  { id: 'eau', label: 'Eau', category: 'Minérale plate ou gazeuse' },
  { id: 'jus', label: 'Jus', category: 'Fruits pressés' },
  { id: 'malta', label: 'Malta', category: 'Boisson maltée' },
  { id: 'biere', label: 'Bière', category: 'Sélection fraîche' },
  { id: 'vin', label: 'Vin', category: 'Rouge ou blanc de table' },
  { id: 'bulles', label: 'Bulles', category: 'Champagne & mousseux' },
  { id: 'cafe', label: 'Café', category: 'Espresso & infusion' },
];

export const MEALS: MealOption[] = [
  {
    id: 'traditionnel',
    label: 'Traditionnel',
    description: 'Foufou, kwanga, pondu, liboke de poisson',
    tag: 'Saveurs du terroir',
  },
  {
    id: 'exterieur',
    label: 'Extérieur',
    description: 'Frites, makemba, poisson, poulet braisé',
    tag: 'Classiques grillés',
  },
  {
    id: 'mix',
    label: 'Mix',
    description: 'Foufou, pondu, frites, poulet braisé',
    tag: 'L’alliance des deux',
  },
  {
    id: 'surprise',
    label: 'Surprise',
    description: 'Le chef choisit pour vous',
    tag: 'Suggestion du jour',
  },
];

export const WEDDING_INFO = {
  bride: 'Grâce',
  groom: 'David',
  dateLabel: 'Samedi 13 mars 2027',
  shortDay: 'Sam',
  shortMonth: 'Mars',
  dayNumber: '13',
  year: '2027',
  ceremonyTime: '16h00',
  doorsOpen: '15h30',
  venueName: 'Salle Les Jardins',
  venueAddress: 'Gombe, Kinshasa',
  mapsUrl:
    'https://www.google.com/maps/search/Salle+Les+Jardins+Gombe+Kinshasa',
  dressCode: 'Chocolat, champagne & blanc',
  quote: 'L’amour est la plus belle des invitations.',
  targetIsoDate: '2027-03-13T16:00:00+01:00',
  images: {
    couple: '/src/assets/images/wedding_hero_couple_1796833332203.jpg',
    silk: '/assets/aistudio/2cf4fdf64f492fdf58a17e4238d98a9e_7eeee161.jpg',
    chocolateSilk: '/assets/aistudio/f0475c1383c06adf538889597465fbeb_f19b4e95.jpg',
    goldSilk: '/assets/aistudio/d1de3ba2c90f25a38a146fede824bd2a_ef56aa18.jpg',
    silverSilk: '/assets/aistudio/c9405dee4fcfba28ecb7225e96b38e85_dabf8c83.jpg',
    feathers: '/assets/aistudio/4d7e39a0356096e4af051c8f6a2f6e38_58296734.jpg',
    venue: '/src/assets/images/wedding_venue_jardins_1796833331544.jpg',
    floral: '/src/assets/images/wedding_floral_chocolate_1796833331178.jpg',
  },
  schedule: [
    { time: '15h30', title: 'Accueil des invités', note: 'Contrôle des billets & rafraîchissements' },
    { time: '16h00', title: 'Cérémonie nuptiale', note: 'Échange des vœux aux Jardins' },
    { time: '18h00', title: 'Cocktail & Dîner de gala', note: 'Service à table selon vos préférences' },
    { time: '21h00', title: 'Ouverture du bal', note: 'Soirée dansante jusqu’à l’aube' },
  ],
};

export const INITIAL_RSVP: RsvpData = {
  fullName: '',
  phoneDigits: '',
  family: '',
  partyType: null,
  familyMode: null,
  adultsCount: 1,
  childrenCount: 0,
  drinks: [],
  meal: null,
  ticketCode: '',
  createdAt: '',
};
