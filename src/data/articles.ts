import { getCollection } from 'astro:content';

// Drafts show only when SHOW_DRAFTS is set (npm run dev). Production builds leave them out.
export const getArticles = () => getCollection('articles', (a) => !a.data.draft || !!process.env.SHOW_DRAFTS);
