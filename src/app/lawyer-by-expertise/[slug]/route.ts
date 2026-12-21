// The keyword x locality pages under /lawyer-by-expertise were retired on 2026-12-21:
// 68,769 template pages that earned 9 Search Console clicks in 90 days.
// 410 tells search engines the URL is permanently gone, so they drop it and stop crawling.
// The listing at /lawyer-by-expertise is redirected to /expertise in next.config.ts.
export function GET() {
  return new Response('This page has been permanently removed.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
