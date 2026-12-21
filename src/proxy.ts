import { NextResponse, type NextRequest } from 'next/server';
import { allServices, getSlug } from '@/app/loan-settlement-services/services-data';
import { locationData } from '@/app/lawyer-by-city/locationData';

// Template pages retired on 2026-12-21: any /loan-settlement-services/<slug> not listed in
// services-data.ts and any /lawyer-by-city/<slug> not listed in locationData.ts.
// Return 410 so search engines drop them instead of treating them as soft 404s.
const liveSlugs: Record<string, Set<string>> = {
  'loan-settlement-services': new Set(allServices.map(getSlug)),
  'lawyer-by-city': new Set(locationData.map((loc) => loc.slug)),
};

export function proxy(request: NextRequest) {
  const [, section = '', slug = ''] = request.nextUrl.pathname.split('/');
  if (liveSlugs[section]?.has(slug)) return NextResponse.next();
  return new NextResponse('This page has been permanently removed.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}

export const config = {
  matcher: ['/loan-settlement-services/:slug', '/lawyer-by-city/:slug'],
};
