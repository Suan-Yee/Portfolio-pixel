import { profile, projects } from './portfolio';
export type ShowcaseSite = {
  id: string; name: string; description: string; url: string;
  routes: { name: string; path: string }[];
  mode: 'embed' | 'external'; example?: boolean;
};
export const showcaseSites: ShowcaseSite[] = [
  ...projects.filter(p => p.live.startsWith('https://')).map(p => ({
    id: p.id, name: p.name, description: p.description, url: p.live,
    routes: [{ name: 'Home', path: p.live }], mode: 'embed' as const,
  })),
  { id: 'github', name: 'GitHub', description: 'My public repositories and source code.', url: profile.github, routes: [{ name: 'Profile', path: profile.github }], mode: 'external' },
  { id: 'linkedin', name: 'LinkedIn', description: 'My professional profile and connections.', url: profile.linkedin, routes: [{ name: 'Profile', path: profile.linkedin }], mode: 'external' },
];
export function routeUrl(site: ShowcaseSite, path: string): string | null {
  try {
    const base = new URL(site.url), url = new URL(path, base);
    if (base.protocol !== 'https:' || url.protocol !== 'https:' || url.origin !== base.origin || url.username || url.password) return null;
    return url.href;
  } catch { return null; }
}
export function resolveDestination(input: string, sites = showcaseSites) {
  let url: URL;
  try { url = new URL(input); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  for (const site of sites) for (const route of site.routes) {
    if (routeUrl(site, route.path) === url.href) return { site, route, url: url.href };
  }
  return null;
}
export function searchSites(query: string) {
  const q = query.trim().toLowerCase();
  return showcaseSites.filter(s => `${s.name} ${s.description} ${s.url} ${s.routes.map(r => r.name).join(' ')}`.toLowerCase().includes(q));
}
