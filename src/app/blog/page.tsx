import BlogListing, { metadata } from './listing';
import { firstPageSearchParams } from '@/lib/pagedListing';

export { metadata };

// Posts saved in this site's admin panel refresh the listing straight away through
// /api/revalidate-sitemap. The CRM publishes without calling it, so the hourly refresh is
// the safety net. Every refresh is billed: do not shorten this.
export const revalidate = 3600;

export default function Page() {
  return <BlogListing searchParams={firstPageSearchParams()} />;
}
