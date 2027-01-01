export const dynamic = 'force-static';
import { PRESETS } from '@/config/presets';

export default async function sitemap() {
  const baseUrl = 'https://www.resizewala.in';
  const currentDate = new Date();

  // 1. Static root page
  const routes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // 2. Dynamic preset pages (deduped by slug)
  const seenSlugs = new Set();
  const presetRoutes = PRESETS.filter((preset) => {
    if (!preset?.slug || seenSlugs.has(preset.slug)) {
      return false;
    }
    seenSlugs.add(preset.slug);
    return true;
  }).map((preset) => ({
    url: `${baseUrl}/${preset.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: preset.category === 'Quick KB Tools' ? 0.9 : 0.8,
  }));

  return [...routes, ...presetRoutes];
}