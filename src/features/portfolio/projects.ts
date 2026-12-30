export const PORTFOLIO_PROJECTS = [
  { id: '01', image: '/portfolio/01.webp' },
  { id: '02', image: '/portfolio/02.webp' },
  { id: '03', image: '/portfolio/03.webp' },
  { id: '04', image: '/portfolio/04.webp' },
  { id: '05', image: '/portfolio/05.webp' },
  { id: '06', image: '/portfolio/06.webp' },
  { id: '07', image: '/portfolio/07.webp' },
  { id: '08', image: '/portfolio/08.webp' },
  { id: '09', image: '/portfolio/09.webp' },
] as const;

export type PortfolioProjectId = (typeof PORTFOLIO_PROJECTS)[number]['id'];

export function getPortfolioProject(slug: string | undefined) {
  return PORTFOLIO_PROJECTS.find((project) => project.id === slug);
}

export function portfolioProjectPath(id: string) {
  return `/portfolio/${id}`;
}
