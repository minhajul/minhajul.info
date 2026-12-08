import type {MetadataRoute} from 'next';
import {tools} from '@/data/tools';
import {siteUrl} from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
    const toolRoutes = tools.map((tool) => tool.url.slice(1));

    return ['', 'contact', 'projects', 'experiences', 'tools', ...toolRoutes].map((route) => ({
        url: `${siteUrl}/${route}`.replace(/\/$/, ''),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }));
}
