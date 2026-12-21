import { NextResponse, type NextRequest } from 'next/server';
import { allServices, getSlug } from '@/app/loan-settlement-services/services-data';

// /loan-settlement-services/<slug> pages that are no longer listed in services-data.ts were retired
// on 2026-12-21. Return 410 so search engines drop them instead of treating them as soft 404s.
const liveServiceSlugs = new Set(allServices.map(getSlug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split('/')[2] ?? '';
  if (liveServiceSlugs.has(slug)) return NextResponse.next();
  return new NextResponse('This page has been permanently removed.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}

export const config = {
  matcher: '/loan-settlement-services/:slug',
};
