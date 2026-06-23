import { CATEGORIES } from '@/types';

/** Category metadata for UI display */
export const categoryMeta = CATEGORIES.map((name) => ({
  name,
  slug: name.toLowerCase(),
}));
