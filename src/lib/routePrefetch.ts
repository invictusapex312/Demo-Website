const ROUTE_LOADERS: Record<string, () => Promise<unknown>> = {
  '/': () => import('../pages/HomePage'),
  '/menu': () => import('../pages/MenuPage'),
  '/offers': () => import('../pages/OffersPage'),
  '/delivery': () => import('../pages/DeliveryPage'),
  '/reservations': () => import('../pages/ReservationsPage'),
  '/our-story': () => import('../pages/StoryPage'),
  '/contact': () => import('../pages/ContactPage'),
};

const prefetched = new Set<string>();

export function prefetchRoute(path: string) {
  const clean = path.split('#')[0] || '/';
  if (prefetched.has(clean)) return;
  const loader = ROUTE_LOADERS[clean];
  if (loader) {
    prefetched.add(clean);
    void loader().catch(() => {
      prefetched.delete(clean);
    });
  }
}
