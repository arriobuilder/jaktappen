import type { Href } from 'expo-router';

/** Adresser inom Slå upp. Samlade här så att andra delar kan länka hit. */
export const lookupRoutes = {
  index: '/sla-upp' as Href,
  category: (id: string) => `/sla-upp/${encodeURIComponent(id)}` as Href,
  article: (id: string) => `/sla-upp/artikel/${encodeURIComponent(id)}` as Href,
};
