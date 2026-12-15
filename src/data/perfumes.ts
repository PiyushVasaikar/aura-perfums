export interface BotanicalProp {
  id: string;
  src: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
  depth: number;
  floatY: number;
  floatDuration: number;
  scatterX: number;
  scatterY: number;
  opacity?: number;
}

export interface PerfumeSpec {
  id: string;
  index: string;
  family: string;
  name: string;
  tagline: string;
  description: string;
  notesTags: string[];
  pyramid: {
    top: string;
    heart: string;
    base: string;
    sillage: number;
    longevity: number;
  };
  basePrice50ml: number;
  bottleImage: string;
  sceneImage: string;
  theme: {
    bgGradient: string;
    radialGlow: string;
    flareColor: string;
    moteColor: string;
    cardBg: string;
    isLight: boolean;
    accent: string;
    accentText: string;
  };
  botanicals: BotanicalProp[];
}

export const PERFUMES: PerfumeSpec[] = [
  {
    id: 'rose-noir',
    index: '01',
    family: 'FRAGRANCE 01 · FLORAL',
    name: 'Rose Noir',
    tagline: 'The essence of desire.',
    description:
      'Velvet dark petals, rich oud wood, deep lingering blackcurrant and Damascus rose — seductive, mysterious, and impossible to forget.',
    notesTags: ['ROSE PETALS', 'BLACKCURRANT', 'OUD WOOD'],
    pyramid: {
      top: 'Blackcurrant & Pink Pepper',
      heart: 'Damascus Rose & Velvet Peony',
      base: 'Smoked Oud & Warm Amber',
      sillage: 5,
      longevity: 5,
    },
    basePrice50ml: 185,
    bottleImage: './images/bottles/rose-noir.png',
    sceneImage: './images/backgrounds/rose-noir.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 45%, #5C0E1B 0%, #2B040A 54%, #0E0103 100%)',
      radialGlow: 'rgba(195, 28, 56, 0.42)',
      flareColor: 'rgba(255, 210, 145, 0.92)',
      moteColor: '#F7C2AA',
      cardBg: 'linear-gradient(160deg, #4D0B16 0%, #170205 100%)',
      isLight: false,
      accent: '#DDA19C',
      accentText: '#1F0409',
    },
    botanicals: [
      { id: 'rn1', src: './images/botanicals/rose-petal-1.png', x: -205, y: -125, size: 106, rotate: -18, depth: 1.4, floatY: 16, floatDuration: 3.7, scatterX: -320, scatterY: -195 },
      { id: 'rn2', src: './images/botanicals/rose-petal-2.png', x: 195, y: -135, size: 102, rotate: 24, depth: 1.5, floatY: 18, floatDuration: 3.5, scatterX: 300, scatterY: -200 },
      { id: 'rn3', src: './images/botanicals/rose-petal-3.png', x: -185, y: 125, size: 86, rotate: -34, depth: 1.2, floatY: 14, floatDuration: 4.0, scatterX: -305, scatterY: 190 },
      { id: 'rn4', src: './images/botanicals/rose-petal-1.png', x: 190, y: 110, size: 88, rotate: 142, depth: 1.35, floatY: 15, floatDuration: 4.2, scatterX: 310, scatterY: 185 },
    ],
  },
  {
    id: 'ocean-blue',
    index: '02',
    family: 'FRAGRANCE 02 · AQUATIC',
    name: 'Ocean Blue',
    tagline: 'Beyond the horizon.',
    description:
      'Cool night waters meet crisp sea salt, wild bergamot and weathered driftwood — pure, invigorating, and timelessly fresh.',
    notesTags: ['SEA SALT', 'BERGAMOT', 'DRIFTWOOD'],
    pyramid: {
      top: 'Calabrian Bergamot & Sea Spray',
      heart: 'Blue Cypress & Mineral Salt',
      base: 'Sunlit Driftwood & White Musk',
      sillage: 4,
      longevity: 4,
    },
    basePrice50ml: 175,
    bottleImage: './images/bottles/ocean-blue.png',
    sceneImage: './images/backgrounds/ocean-blue.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 45%, #0F3566 0%, #071936 54%, #020814 100%)',
      radialGlow: 'rgba(56, 146, 240, 0.42)',
      flareColor: 'rgba(205, 236, 255, 0.95)',
      moteColor: '#C9E6FF',
      cardBg: 'linear-gradient(160deg, #0D2E59 0%, #040D1E 100%)',
      isLight: false,
      accent: '#E2F1FF',
      accentText: '#05152E',
    },
    botanicals: [],
  },
  {
    id: 'vanilla-silk',
    index: '03',
    family: 'FRAGRANCE 03 · GOURMAND',
    name: 'Vanilla Silk',
    tagline: 'Effortlessly warm.',
    description:
      'Madagascar vanilla bean wrapped in creamy sandalwood, golden amber and cashmere silk — comforting, luminous, and softly addictive.',
    notesTags: ['MADAGASCAR VANILLA', 'SANDALWOOD', 'AMBER'],
    pyramid: {
      top: 'White Pear & Almond Blossom',
      heart: 'Madagascar Vanilla & Cashmere',
      base: 'Creamy Sandalwood & Tonka',
      sillage: 4,
      longevity: 5,
    },
    basePrice50ml: 180,
    bottleImage: './images/bottles/vanilla-silk.png',
    sceneImage: './images/backgrounds/vanilla-silk.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 45%, #FBF7F0 0%, #EFE4D4 58%, #E1CEB4 100%)',
      radialGlow: 'rgba(255, 232, 185, 0.55)',
      flareColor: 'rgba(255, 248, 226, 0.96)',
      moteColor: '#D6AE72',
      cardBg: 'linear-gradient(160deg, #F3E9DB 0%, #DFCEB6 100%)',
      isLight: true,
      accent: '#1F1711',
      accentText: '#FAF5EC',
    },
    botanicals: [
      { id: 'vs1', src: './images/botanicals/vanilla-1.png', x: -195, y: -125, size: 108, rotate: -14, depth: 1.4, floatY: 15, floatDuration: 3.8, scatterX: -310, scatterY: -195 },
      { id: 'vs2', src: './images/botanicals/vanilla-2.png', x: 195, y: 110, size: 125, rotate: 18, depth: 1.5, floatY: 16, floatDuration: 3.4, scatterX: 300, scatterY: 185 },
      { id: 'vs3', src: './images/botanicals/vanilla-1.png', x: 185, y: -145, size: 84, rotate: 28, depth: 1.15, floatY: 12, floatDuration: 4.1, scatterX: 290, scatterY: -190 },
    ],
  },
  {
    id: 'wild-forest',
    index: '04',
    family: 'FRAGRANCE 04 · WOODY',
    name: 'Wild Forest',
    tagline: 'Nature without boundaries.',
    description:
      'Sun-dappled pine needles, crushed moss, Haitian vetiver and smoky cedar — raw, grounding, and fiercely alive.',
    notesTags: ['GREEN TEA', 'PATCHOULI', 'VETIVER'],
    pyramid: {
      top: 'Crushed Cypress & Matcha Leaf',
      heart: 'Wild Oakmoss & Cedarwood',
      base: 'Haitian Vetiver & Dark Patchouli',
      sillage: 5,
      longevity: 5,
    },
    basePrice50ml: 190,
    bottleImage: './images/bottles/wild-forest.png',
    sceneImage: './images/backgrounds/wild-forest.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 45%, #194529 0%, #0D2415 54%, #040D07 100%)',
      radialGlow: 'rgba(84, 198, 118, 0.4)',
      flareColor: 'rgba(220, 250, 200, 0.94)',
      moteColor: '#D4F2B8',
      cardBg: 'linear-gradient(160deg, #163B23 0%, #07140C 100%)',
      isLight: false,
      accent: '#CEEFC3',
      accentText: '#07170C',
    },
    botanicals: [
      { id: 'wf1', src: './images/botanicals/leaf-1.png', x: -200, y: -125, size: 108, rotate: -18, depth: 1.4, floatY: 15, floatDuration: 3.7, scatterX: -315, scatterY: -195 },
      { id: 'wf2', src: './images/botanicals/leaf-2.png', x: 195, y: -135, size: 98, rotate: 24, depth: 1.5, floatY: 16, floatDuration: 3.4, scatterX: 295, scatterY: -200 },
      { id: 'wf3', src: './images/botanicals/leaf-3.png', x: -185, y: 125, size: 96, rotate: -28, depth: 1.25, floatY: 14, floatDuration: 4.0, scatterX: -305, scatterY: 190 },
      { id: 'wf4', src: './images/botanicals/leaf-2.png', x: 192, y: 112, size: 92, rotate: -145, depth: 1.35, floatY: 15, floatDuration: 4.1, scatterX: 305, scatterY: 185 },
    ],
  },
  {
    id: 'midnight',
    index: '05',
    family: 'FRAGRANCE 05 · ORIENTAL',
    name: 'Midnight',
    tagline: 'Mystery after dark.',
    description:
      'A violet portal into the edge of the night. Black orchid, smoked incense and warm ambergris — nocturnal, magnetic, and unforgettable.',
    notesTags: ['BLACK ORCHID', 'INCENSE', 'AMBER'],
    pyramid: {
      top: 'Spiced Plum & Saffron',
      heart: 'Black Velvet Orchid & Myrrh',
      base: 'Smoked Incense & Dark Ambergris',
      sillage: 5,
      longevity: 5,
    },
    basePrice50ml: 210,
    bottleImage: './images/bottles/midnight.png',
    sceneImage: './images/backgrounds/midnight.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 45%, #3D1A69 0%, #1B0A33 54%, #080212 100%)',
      radialGlow: 'rgba(155, 92, 240, 0.42)',
      flareColor: 'rgba(232, 204, 255, 0.94)',
      moteColor: '#E5CEFF',
      cardBg: 'linear-gradient(160deg, #341659 0%, #10051F 100%)',
      isLight: false,
      accent: '#DFC5FF',
      accentText: '#17072B',
    },
    botanicals: [
      { id: 'mn1', src: './images/botanicals/orchid-1.png', x: -200, y: -125, size: 112, rotate: -14, depth: 1.4, floatY: 15, floatDuration: 3.8, scatterX: -315, scatterY: -195 },
      { id: 'mn2', src: './images/botanicals/orchid-2.png', x: 195, y: 105, size: 126, rotate: 20, depth: 1.5, floatY: 16, floatDuration: 3.4, scatterX: 300, scatterY: 185 },
      { id: 'mn3', src: './images/botanicals/orchid-1.png', x: 185, y: -135, size: 88, rotate: 28, depth: 1.2, floatY: 13, floatDuration: 4.2, scatterX: 295, scatterY: -190 },
    ],
  },
];

export const BOTTLE_SIZES = [
  { id: '30ml', label: '30 ml', delta: -40 },
  { id: '50ml', label: '50 ml', delta: 0 },
  { id: '100ml', label: '100 ml', delta: 55 },
] as const;
