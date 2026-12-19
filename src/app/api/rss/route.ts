import { adminDb } from '../../../lib/firebase-admin';
import { NextResponse } from 'next/server';

export const revalidate = 3600; // Firestore-backed: served from cache, refreshed at most once an hour (sooner via /api/revalidate-sitemap)

// Add a Blog interface
interface Blog {
  id: string;
  title: string;
  slug: string;
  description: string;
  created: number;
  author: string;
  image?: string;
}

export async function GET() {
  try {
    // Fetch the most recent blogs (limit to 20)
    const blogsSnapshot = await adminDb.collection('blogs')
      .orderBy('created', 'desc')
      .limit(20)
      .get();
    
    // Use type assertion with the interface
    const blogs = blogsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Blog[];

    // Generate RSS XML
    const websiteUrl = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://www.amalegalsolutions.com';
    
    let rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>AMA Legal Solutions Blog</title>
    <link>${websiteUrl}</link>
    <description>Latest blog posts from AMA Legal Solutions</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
`;

    // Add items for each blog
    blogs.forEach(blog => {
      const pubDate = blog.created ? new Date(blog.created).toUTCString() : new Date().toUTCString();
      const blogUrl = `${websiteUrl}/blog/${blog.slug}`;
      
      // Create a clean excerpt from the HTML content (first 150 chars)
      let excerpt = blog.description
        ? blog.description
            .replace(/<[^>]*>/g, '') // Remove HTML tags
            .substring(0, 150)
        : '';
      
      if (excerpt.length === 150) {
        excerpt += '...';
      }
      
      rssXml += `
    <item>
      <title>${escapeXml(blog.title || '')}</title>
      <link>${blogUrl}</link>
      <guid>${blogUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(excerpt)}</description>
      <content:encoded><![CDATA[${blog.description || ''}]]></content:encoded>
      <dc:creator>${escapeXml(blog.author || 'AMA Legal Solutions')}</dc:creator>
      ${blog.image && blog.image.trim() !== '' ? 
        `<enclosure url="${escapeXml(blog.image)}" type="image/jpeg" length="0" />` : ''}
    </item>`;
    });

    // Close the XML
    rssXml += `
  </channel>
</rss>`;

    // Return the RSS feed with proper content type
    return new NextResponse(rssXml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=1800'
      }
    });
  } catch (error) {
    console.error('Error generating RSS feed:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    // Throw rather than return nothing: a failed refresh then keeps serving the last good cached page.
    throw error;
  }
}

// Helper function to escape XML special characters
function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}