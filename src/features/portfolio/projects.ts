export const PORTFOLIO_OCCASIONS = [
  'wedding',
  'engagement',
  'celebration',
  'anniversary',
  'birthday',
  'brand',
] as const;

export const PORTFOLIO_SPACES = [
  'entrance',
  'aisle',
  'stage',
  'tables',
  'details',
  'backdrop',
] as const;

export const PORTFOLIO_VIEWS = ['projects', 'spaces'] as const;

export type PortfolioOccasion = (typeof PORTFOLIO_OCCASIONS)[number];
export type PortfolioSpace = (typeof PORTFOLIO_SPACES)[number];
export type PortfolioView = (typeof PORTFOLIO_VIEWS)[number];
export type PortfolioKind = 'project' | 'space';
export type OccasionFilter = 'all' | PortfolioOccasion;
export type SpaceFilter = 'all' | PortfolioSpace;

export interface PortfolioShot {
  space: PortfolioSpace;
  image: string;
}

export interface PortfolioProject {
  id: string;
  image: string;
  /** Full ceremony commissions versus a single photographed space. */
  kind: PortfolioKind;
  occasion: PortfolioOccasion;
  /** Primary space shown on the cover. */
  space: PortfolioSpace;
  /** Spaces designed for this commission, in walkthrough order. */
  spaces: readonly PortfolioSpace[];
  /** Available photographs. Add more shots here when new images arrive. */
  shots: readonly PortfolioShot[];
}

export type PortfolioProjectId = (typeof PORTFOLIO_PROJECTS)[number]['id'];

export interface PortfolioSpaceCard {
  projectId: PortfolioProjectId;
  space: PortfolioSpace;
  image: string;
  occasion: PortfolioOccasion;
}

export const PORTFOLIO_PROJECTS = [
  {
    id: '01',
    image: '/portfolio/01.webp',
    kind: 'project',
    occasion: 'wedding',
    space: 'entrance',
    spaces: ['entrance'],
    shots: [{ space: 'entrance', image: '/portfolio/01.webp' }],
  },
  {
    id: '02',
    image: '/portfolio/02.webp',
    kind: 'space',
    occasion: 'celebration',
    space: 'tables',
    spaces: ['tables'],
    shots: [{ space: 'tables', image: '/portfolio/02.webp' }],
  },
  {
    id: '03',
    image: '/portfolio/03.webp',
    kind: 'space',
    occasion: 'engagement',
    space: 'details',
    spaces: ['details'],
    shots: [{ space: 'details', image: '/portfolio/03.webp' }],
  },
  {
    id: '04',
    image: '/portfolio/04.webp',
    kind: 'space',
    occasion: 'anniversary',
    space: 'tables',
    spaces: ['tables'],
    shots: [{ space: 'tables', image: '/portfolio/04.webp' }],
  },
  {
    id: '05',
    image: '/portfolio/05.webp',
    kind: 'space',
    occasion: 'wedding',
    space: 'stage',
    spaces: ['stage'],
    shots: [{ space: 'stage', image: '/portfolio/05.webp' }],
  },
  {
    id: '06',
    image: '/portfolio/06.webp',
    kind: 'space',
    occasion: 'engagement',
    space: 'stage',
    spaces: ['stage'],
    shots: [{ space: 'stage', image: '/portfolio/06.webp' }],
  },
  {
    id: '07',
    image: '/portfolio/07.webp',
    kind: 'project',
    occasion: 'celebration',
    space: 'stage',
    spaces: ['entrance', 'details', 'stage'],
    shots: [
      { space: 'entrance', image: '/portfolio/07-entrance.webp' },
      { space: 'details', image: '/portfolio/07-details.webp' },
      { space: 'stage', image: '/portfolio/07.webp' },
      { space: 'stage', image: '/portfolio/07-garden.webp' },
    ],
  },
  {
    id: '08',
    image: '/portfolio/08.webp',
    kind: 'space',
    occasion: 'brand',
    space: 'stage',
    spaces: ['stage'],
    shots: [{ space: 'stage', image: '/portfolio/08.webp' }],
  },
  {
    id: '09',
    image: '/portfolio/09.webp',
    kind: 'space',
    occasion: 'birthday',
    space: 'backdrop',
    spaces: ['backdrop'],
    shots: [{ space: 'backdrop', image: '/portfolio/09.webp' }],
  },
] as const satisfies readonly PortfolioProject[];

export function getPortfolioProject(slug: string | undefined) {
  return PORTFOLIO_PROJECTS.find((project) => project.id === slug);
}

export function portfolioProjectPath(id: string) {
  return `/portfolio/${id}`;
}

export function portfolioSpacePath(id: string, space: PortfolioSpace) {
  return `/portfolio/${id}#space-${space}`;
}

export function getProjectShot(project: PortfolioProject, space: PortfolioSpace) {
  return project.shots.find((shot) => shot.space === space);
}

export function getProjectShots(project: PortfolioProject, space: PortfolioSpace) {
  return project.shots.filter((shot) => shot.space === space);
}

export function listPortfolioProjects(filter: OccasionFilter) {
  const projects = PORTFOLIO_PROJECTS.filter((project) => project.kind === 'project');
  if (filter === 'all') {
    return projects;
  }
  return projects.filter((project) => project.occasion === filter);
}

export function listSpaceCards(filter: SpaceFilter): PortfolioSpaceCard[] {
  const cards = PORTFOLIO_PROJECTS.map((project) => ({
    projectId: project.id,
    space: project.space,
    image: project.image,
    occasion: project.occasion,
  }));

  if (filter === 'all') {
    return cards;
  }
  return cards.filter((card) => card.space === filter);
}

export function spacesWithShots() {
  const used = new Set<PortfolioSpace>(PORTFOLIO_PROJECTS.map((project) => project.space));
  return PORTFOLIO_SPACES.filter((space) => used.has(space));
}

export function occasionsWithProjects() {
  const used = new Set<PortfolioOccasion>(
    PORTFOLIO_PROJECTS.filter((project) => project.kind === 'project').map((project) => project.occasion),
  );
  return PORTFOLIO_OCCASIONS.filter((occasion) => used.has(occasion));
}

export function isPortfolioView(value: string | null): value is PortfolioView {
  return PORTFOLIO_VIEWS.includes(value as PortfolioView);
}

export function isOccasionFilter(value: string | null): value is OccasionFilter {
  return value === 'all' || PORTFOLIO_OCCASIONS.includes(value as PortfolioOccasion);
}

export function isSpaceFilter(value: string | null): value is SpaceFilter {
  return value === 'all' || PORTFOLIO_SPACES.includes(value as PortfolioSpace);
}
