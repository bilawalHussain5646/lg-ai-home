import type { Page } from '../types/page';

export const pagePaths: Record<Page, string> = {
  home: '/',
  rooms: '/experience/rooms',
  appliances: '/experience/appliances',
  goals: '/experience/goals',
  budget: '/experience/budget',
  scene: '/experience/scene',
  summary: '/experience/summary',
  nextSteps: '/experience/next-steps',
  packages: '/packages',
  showroom: '/showroom',
  contact: '/contact',
  blog: '/blog',
  profile: '/profile',
  menu: '/menu',
};

const pageByPath = Object.fromEntries(Object.entries(pagePaths).map(([page, path]) => [path, page])) as Record<string, Page>;

export function pageFromLocation() {
  return pageByPath[window.location.pathname] ?? 'home';
}

export function pushPage(next: Page) {
  window.history.pushState({ page: next }, '', pagePaths[next]);
}
