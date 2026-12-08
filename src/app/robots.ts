import type {MetadataRoute} from 'next';
import {siteUrl} from '@/lib/metadata';

const BASE_URL = siteUrl;

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: '/api/',
            },
        ],
        sitemap: `${BASE_URL}/sitemap.xml`,
    };
}
