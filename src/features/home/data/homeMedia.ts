/**
 * Centralized homepage imagery — swap paths when original photography is ready.
 * Sources currently mirror Pencil asset filenames under /public/home.
 */
export const homeMedia = {
  hero: {
    main: '/home/generated-1.png',
    detail: '/home/generated.png',
  },
  work: {
    villaAurelia: '/home/generated-9.png',
    oliveRoom: '/home/generated-4.png',
    ceremonyOfLight: '/home/generated-5.png',
    stillness: '/home/generated-3.png',
  },
  studio: '/home/generated-6.png',
  services: '/home/generated-7.png',
  process: [
    '/home/generated-23.png',
    '/home/generated-24.png',
    '/home/generated-21.png',
    '/home/generated-17.png',
  ],
  inquiry: '/home/generated-8.png',
} as const;

export const homeProjects = [
  {
    id: '01',
    slug: 'villa-aurelia',
    image: homeMedia.work.villaAurelia,
    aspect: '620 / 800',
    hasDescription: false,
  },
  {
    id: '02',
    slug: 'the-olive-room',
    image: homeMedia.work.oliveRoom,
    aspect: '544 / 680',
    hasDescription: false,
  },
  {
    id: '03',
    slug: 'ceremony-of-light',
    image: homeMedia.work.ceremonyOfLight,
    aspect: '748 / 540',
    hasDescription: true,
  },
  {
    id: '04',
    slug: 'stillness-in-white',
    image: homeMedia.work.stillness,
    aspect: '620 / 760',
    hasDescription: true,
  },
] as const;

export const homeServices = [
  { id: '01', key: 'weddings' as const },
  { id: '02', key: 'celebrations' as const },
  { id: '03', key: 'memorial' as const },
  { id: '04', key: 'styling' as const },
  { id: '05', key: 'balloons' as const },
] as const;

export const homeProcessSteps = [
  { id: 'I', key: 'conversation' as const, image: homeMedia.process[0] },
  { id: 'II', key: 'composition' as const, image: homeMedia.process[1] },
  { id: 'III', key: 'installation' as const, image: homeMedia.process[2] },
  { id: 'IV', key: 'after' as const, image: homeMedia.process[3] },
] as const;
