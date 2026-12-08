import type {MetadataRoute} from 'next';
import {tools} from '@/data/tools';
import {siteUrl} from '@/lib/metadata';

const BASE_URL = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
    const toolRoutes = tools.map((tool) => tool.url.slice(1));

    return ['', 'contact', 'projects', 'experiences', 'tools', ...toolRoutes].map((route) => ({
        url: `${BASE_URL}/${route}`.replace(/\/$/, ''),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }));
}
