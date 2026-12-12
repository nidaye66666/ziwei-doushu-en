import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// GitHub Pages 静态导出要求
export const dynamic = 'force-static';

const BASE_URL = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/preview-versions/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
